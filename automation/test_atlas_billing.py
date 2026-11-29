import io
import json
import unittest
from unittest.mock import patch
from urllib.error import HTTPError
import question_canvas as canvas

class AtlasBillingTest(unittest.TestCase):
    def test_session_is_required_and_reset(self):
        with patch("question_canvas.urlopen") as gateway:
            with self.assertRaises(canvas.BillingError):
                canvas.model("instructions", "topic", 600, deployment=canvas.MODEL, request_id="test-request")
            gateway.assert_not_called()
            with patch("question_canvas._dispatch", side_effect=lambda *_: canvas.session.get()):
                self.assertEqual(canvas.dispatch(None, "chat", {"session":"example.fixture"}), "example.fixture")
            self.assertEqual(canvas.session.get(), "")

    @patch.dict("os.environ", {"CANVAS_SERVICE_TOKEN":"test-service"})
    def test_network_retry_reuses_id_and_dashboard_denial_stops(self):
        requests=[]
        def gateway(req, **_):
            requests.append(req)
            if len(requests)==1:raise TimeoutError()
            raise HTTPError(req.full_url,402,"",{},io.BytesIO())
        binding=canvas.session.set("example.fixture")
        try:
            with patch("question_canvas.urlopen",side_effect=gateway), patch("question_canvas.time.sleep"):
                with self.assertRaises(canvas.BillingError) as err:
                    canvas.invoke("author","instructions","topic",9500,lambda *_:None)
            self.assertEqual(err.exception.status,402)
            a,b=requests
            self.assertEqual(a.full_url,"https://dashboard.beyondmarks.ai/api/atlas")
            self.assertEqual(a.get_header("Idempotency-key"),b.get_header("Idempotency-key"))
            self.assertEqual(a.get_header("Cookie"),"beyondmarks_session=example.fixture")
            self.assertNotIn("Cookie",a.headers)
            self.assertEqual(json.loads(a.data)["body"]["max_output_tokens"],8192)
        finally:
            canvas.session.reset(binding)
