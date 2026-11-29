"""Regression checks for lesson data accepted from the model."""
import copy
import json
import unittest
import tempfile
from contextlib import closing
from pathlib import Path
from unittest.mock import patch
from question_canvas import build, connect, dispatch, DiagramError
from check_case import check_case, require_scene_review
from datetime import datetime
from company_cases import normalized_topic, slot_start
from generate import compile_lesson, apply_repairs


class ContractTest(unittest.TestCase):
    def setUp(self):
        self.scene = dict(short="Compare", title="Compare the scores", body="2 < 3, so the second wins.",
                          path=["input","compare","result"], payloads=["scores","choice"], before="2", after="3 > 2")
        self.spec = dict(title="Ranking scores", slug="ranking-scores", summary="Compare two items.",
                         source="reference", takeaways=["Check the order.", "Carry the result."],
                         actors=[dict(id=key,kind="block",label=key) for key in [*self.scene["path"],"extra"]],
                         scenes=[dict(copy.deepcopy(self.scene), title=f"Compare the scores {i}") for i in range(12)])

    def compile(self):
        return compile_lesson(self.spec,"2026-11-29",{"reference":"text"},[])

    def test_enhancement_preserves_original_for_cache_author_and_review(self):
        original="how instagram finds abou what ads to show which i want to buy"
        drift="How does Instagram pick posts for me?"
        hint="How does Instagram choose ads for things I might buy?"
        draft=dict(self.spec,title="Instagram ad selection",displayQuestion=drift,scenes=[
            dict(self.scene,title=f"Ad choice {i}",speaker="Leo" if i==1 else "Maya") for i in range(6)])
        with tempfile.TemporaryDirectory() as tmp, closing(connect(Path(tmp)/"trial.db")) as db:
            with patch("question_canvas.model",return_value={"question":drift}):
                self.assertEqual(dispatch(db,"enhance",dict(owner="a",question=original))["question"],original)
            stale=dispatch(db,"submit",dict(owner="a",question=hint))
            row=dispatch(db,"submit",dict(owner="a",original=original,question=hint))
            self.assertNotEqual(row["id"],stale["id"])
            with patch("question_canvas.model",side_effect=[draft,{"edits":[{"path":["displayQuestion"],"value":"How does Instagram pick my ads?"}]},{"pass":True}]) as infer:
                dispatch(db,"generate",dict(owner="a",id=row["id"],job=row["job"]))
            for call in infer.call_args_list:
                self.assertEqual(json.loads(call.args[1])["question"],original)
            self.assertEqual(json.loads(infer.call_args_list[0].args[1])["optionalWording"],hint)
            self.assertEqual(dispatch(db,"read",dict(owner="a",id=row["id"]))["diagram"]["displayQuestion"],"How does Instagram pick my ads?")

    def test_background_repair_is_logged_across_reopen(self):
        draft=dict(self.spec,displayQuestion="Which score wins?",scenes=[
            dict(self.scene,title=f"Score {i}",speaker="Leo" if i==1 else "Maya") for i in range(6)])
        with tempfile.TemporaryDirectory() as tmp:
            path=Path(tmp)/"trial.db"
            with closing(connect(path)) as db:
                row=dispatch(db,"submit",dict(owner="test",question="Which score wins?"))
                with patch("question_canvas.time.sleep"), patch("question_canvas.model",side_effect=[
                        TimeoutError(),{},dict(draft,title="Long "*12),
                        {"edits":[{"path":["title"],"value":draft["title"]}]},{"pass":True}]):
                    dispatch(db,"generate",dict(owner="test",id=row["id"],job=row["job"]))
            with closing(connect(path)) as db:
                self.assertEqual(dispatch(db,"read",dict(owner="test",id=row["id"]))["status"],"ready")
                events=db.execute("SELECT action FROM canvas_events WHERE diagram_id=? ORDER BY rowid",(row["id"],))
                self.assertEqual([r[0] for r in events],["retry","repair","repair","ready"])

    def test_canvas_resumes_targeted_repair_with_prior_findings(self):
        draft=dict(self.spec,displayQuestion="Which score wins?",scenes=[
            dict(self.scene,title=f"Score {i}",speaker="Leo" if i==1 else "Maya") for i in range(6)])
        def edit(text):
            return {"edits":[{"path":["scenes",1,"body"],"value":text}]}
        with tempfile.TemporaryDirectory() as tmp:
            path=Path(tmp)/"canvas.db"
            request=dict(owner="test",question="Explain the score")
            with closing(connect(path)) as db:
                row=dispatch(db,"submit",request)
                with patch("question_canvas.model",side_effect=[draft,{"pass":False,"issue":"Show the score"},
                        edit("Look at 3."),{"pass":False,"issue":"Show the old score too"},
                        edit("From 2 to 3."),{"pass":False,"issue":"Say which wins"}]):
                    dispatch(db,"generate",dict(owner="test",id=row["id"],job=row["job"]))
                self.assertEqual(dispatch(db,"read",dict(owner="test",id=row["id"]))["status"],"failed")
            with closing(connect(path)) as db:
                row=dispatch(db,"submit",request)
                with patch("question_canvas.model",side_effect=[edit("Three beats two."),{"pass":True}]) as infer:
                    dispatch(db,"generate",dict(owner="test",id=row["id"],job=row["job"]))
                resumed=json.loads(infer.call_args_list[0].args[1])
                self.assertEqual(resumed["draft"]["scenes"][1]["body"],"From 2 to 3.")
                self.assertEqual(len(resumed["checklist"]),3)
                reviewed=json.loads(infer.call_args_list[1].args[1])["diagram"]
                self.assertEqual(reviewed["scenes"][2:],draft["scenes"][2:])
                self.assertEqual(reviewed["scenes"][1]["body"],"Three beats two.")
                self.assertEqual(db.execute("select count(*) from canvas_drafts").fetchone()[0],0)

    def test_canvas_distinguishes_bad_output_from_a_declined_question(self):
        for responses, reason in [
            ([ValueError("Incomplete model response")]*3, "unreadable draft"),
            ([{}, {}, {}], "diagram requirements"),
            ([{"declined":True}], "declined this request"),
        ]:
            with self.subTest(reason=reason), patch("question_canvas.model", side_effect=responses):
                with self.assertRaisesRegex(DiagramError,reason):
                    build("How does Netflix stream quickly?")

    def test_canvas_scene_and_spoken_caption_limits(self):
        for count, words, valid in [(5,10,False),(6,22,True),(9,12,True),(12,10,True),(13,10,False),(8,23,False)]:
            with self.subTest(count=count, words=words):
                draft = dict(self.spec, displayQuestion="How do we pick a score?", scenes=[
                    dict(self.scene, title=f"Choice {i}", speaker="Leo" if i==1 else "Maya", body=" ".join(["word"]*words))
                    for i in range(count)])
                with patch("question_canvas.model", side_effect=[draft, {"pass":True}] if valid else [draft]*3) as infer:
                    if valid:
                        lesson=build("Which score wins?")
                        self.assertEqual(len(lesson["steps"]),count)
                    else:
                        with self.assertRaises(ValueError): build("Which score wins?")
                    self.assertEqual([call.kwargs["deployment"] for call in infer.call_args_list],["gpt-6.2-astra"]*(2 if valid else 3))

    def test_field_repair_preserves_other_scenes_and_validates_indices(self):
        edit={"path":["scenes",1,"short"],"value":"Score"}
        repaired=apply_repairs(self.spec,[edit])
        self.assertEqual(repaired["scenes"][1]["short"],"Score")
        self.assertEqual(repaired["scenes"][2:],self.spec["scenes"][2:])
        appended=apply_repairs(self.spec,[{"path":["scenes","12"],"value":repaired["scenes"][1]}])
        self.assertEqual(appended["scenes"][-1]["short"],"Score")
        with self.assertRaises(ValueError):
            apply_repairs(self.spec,[edit,{"path":["scenes",-1],"value":{}}])
        self.assertEqual(self.spec["scenes"][1]["short"],"Compare")

    def test_five_minute_window_and_topic_keys(self):
        self.assertEqual(slot_start(datetime.fromisoformat("2026-11-29T09:31:00+05:30")),
                         slot_start(datetime.fromisoformat("2026-11-29T04:04:59+00:00")))
        self.assertNotEqual(slot_start(datetime.fromisoformat("2026-11-29T04:04:59+00:00")),
                            slot_start(datetime.fromisoformat("2026-11-29T04:05:00+00:00")))
        self.assertEqual(normalized_topic("ETA-Based Pickup!"), normalized_topic("eta based pickup"))

    def test_checker_matches_sources_math_and_diagram(self):
        source="The endpoint returns predictions for incoming orders."
        evidence={"business":source,"azure":source}
        calc=dict(scene=1,operation="subtract",left=9,right=5,result=4,unit="min")
        lesson={"steps":[{"flows":[{"arrivalText":"Wait 4 min"}]}]}
        def check(item,quotes=evidence):
            return check_case(lesson,quotes,[item],source,source)
        self.assertEqual(check(calc)["calculations"][0]["result"],"4")
        for wrong in (dict(result=6),dict(operation="divide",right=0),dict(unit="hours")):
            with self.subTest(wrong=wrong),self.assertRaises(ValueError):
                check({**calc,**wrong})
        with self.assertRaises(ValueError):
            check(calc,{**evidence,"azure":"A fabricated source quotation about Azure."})
        with self.assertRaises(ValueError):
            require_scene_review({"pass":True,"scenes":[{"scene":1,"pass":False}]},1)

    def test_math_and_packet_identity(self):
        steps=self.compile()["steps"]
        self.assertEqual(steps[0]["flows"][0]["arrivalText"],"3 > 2")
        self.assertIn("&lt;",steps[0]["body"][0])
        self.assertEqual(len({s["flows"][0]["key"] for s in steps}),12)

    def test_rejects_invalid_scene(self):
        for field,value in [("body","<img src=x>"),("after","2"),("path",["input","unknown"])]:
            with self.subTest(field=field):
                self.spec["scenes"][0]={**self.scene,field:value}
                with self.assertRaises(ValueError): self.compile()

    def test_loop_and_parallel_route(self):
        first, second = self.spec["scenes"][:2]
        first.update(loop=True, payloads=["scores","estimate","update"])
        second.update(path=["input","compare"], payloads=["scores"],
                      branch=dict(from_="input",to="result",payload="copy",before="empty",after="stored"))
        second["branch"]["from"]=second["branch"].pop("from_")
        steps=self.compile()["steps"]
        self.assertEqual(steps[0]["flows"][0]["path"], ["input","compare","result","input"])
        self.assertEqual(steps[1]["flows"][1]["arrivalText"], "stored")


if __name__=="__main__":
    unittest.main()
