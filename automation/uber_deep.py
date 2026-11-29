"""Authored second half of the courier lesson. Flow labels trace one record per scene."""

TRIP = "https://www.uber.com/en-US/blog/uber-eats-trip-optimization/"
MICHELANGELO = "https://www.uber.com/en-US/blog/michelangelo-machine-learning-platform/"
DEPLOY = "https://learn.microsoft.com/en-us/azure/machine-learning/how-to-deploy-mlflow-models-online-endpoints?view=azureml-api-2"


def expand(lesson):
    cast = lesson["cast"]
    for key, kind, label, tone, icon in [
        ("phone","block","Courier phone","blue","clock"), ("states","block","Trip states","violet","target"),
        ("history","docs","Restaurant history","green","clock"), ("boost","llm","Boosted trees","violet","brain"),
        ("eater","person","Customer","green","user"), ("ready","docs","Kitchen event","green","clock"),
        ("rows","docs","Joined orders","blue","file"), ("split","block","Time cutoff","violet","clock"),
        ("train","docs","Training rows","green","file"), ("fit","block","Line fit","violet","target"),
        ("holdout","docs","Later orders","blue","file"), ("score","block","Error check","green","target"),
        ("bundle","docs","MLflow model","blue","file"), ("registry","block","Model registry","violet","box"),
        ("blue","block","Deployment blue","green","brain"), ("app","block","Order client","blue","target"),
    ]:
        cast[key] = dict(kind=kind,label=label,tone=tone,at=[0,0],icon=icon)
    scenes = lesson["steps"]
    def scene(short, title, body, path, labels, before, after, note, detail, source=None):
        coords = [[-3,3],[3,-2]] if len(path)==2 else [[-1,3],[-2,-2],[3,-1]]
        end = path[-1]
        s = dict(short=short,title=title,chapter="flow",body=body,show=path,
                 set={node:{"at":xy} for node,xy in zip(path,coords)},
                 links=[{"from":a,"to":b,"route":"straight"} for a,b in zip(path,path[1:])],
                 notes=[dict(at=path[0],side="up",title=note,lines=detail,tone=cast[path[0]]["tone"])],
                 flows=[dict(key=f"pickup-deep-{len(scenes)+1}",path=path,kind="token",label=labels[0],
                             outputs=[dict(kind="data",label=x) for x in labels[1:]],
                             rate=.53,max=2,speed=1.15,arrivalText=after)])
        s["set"][end]["tag"] = before
        if source: s["reading"]=source
        scenes.append(s)

    scene("Infer trip states","Is the courier parking or waiting for food?",
          ["A location pin near a restaurant can mean several things. Uber Engineering described combining phone motion with GPS to distinguish driving, walking and waiting. An inferred state carries a timestamp and a restaurant identifier.",
           "Watch a phone observation become a state and then a historical record. Repeated visits can reveal where couriers spend time. Time near the entrance alone cannot tell you how long the kitchen cooked."],
          ["phone","states","history"],["GPS + motion","Timestamped wait"],"Awaiting state","Wait state recorded",
          "One visit",["Park the vehicle","Walk in, then wait"],TRIP)
    scene("Predict the whole trip","Why does a busy lunch change the ETA?",
          ["In Uber's published Michelangelo example, a gradient-boosted tree model estimated the entire delivery trip. It combined request details with historical averages, including restaurant prep over seven days and the past hour.",
           "The shorter window can reveal a lunch rush that the weekly average smooths out. The service could estimate delivery before ordering and update the estimate as the trip progressed. The following lab models only kitchen preparation."],
          ["history","boost","eater"],["Recent + weekly prep","Delivery estimate"],"Awaiting estimate","Delivery ETA shown",
          "Restaurant features",["Previous hour","Previous seven days"],MICHELANGELO)
    scene("Build the label","Give one training ticket a measured outcome",
          ["In our synthetic log, ticket B was accepted at 10:20 with two items. A separate kitchen event says B was ready at 10:29. Join on order ID so a different kitchen ticket cannot supply B's outcome.",
           "Subtract acceptance from readiness to get nine minutes. A courier pickup timestamp would mix cooking with any delay before collection. The notebook keeps the kitchen timestamp on the training side."],
          ["ready","rows"],["B ready at 10:29"],"B accepted 10:20","B label · 9 min",
          "Kitchen event",["Order ID B","Ready at 10:29"])
    scene("Freeze the split","Which rows are allowed to teach the model?",
          ["Sort the five joined tickets by acceptance time. Tickets A, B and C were ready before 11:00. Fit using those three. Reserve tickets D and E, accepted at 11:00 and 11:20, for a later test.",
           "Only item_count enters the predictor. Ready time and prep duration are outcomes learned after acceptance. Including those as inputs would let the model see the answer during training."],
          ["rows","split","train"],["Five ordered tickets","A, B, C only"],"No fit rows","3 training rows",
          "Chronological split",["A, B, C → fit","D, E → test"])
    scene("Fit the line","Where do the two threes in the formula come from?",
          ["Plot item count horizontally and measured prep vertically. From A to C, prep grows from 6 to 12 minutes as count grows from 1 to 3. The slope is (12 − 6) ÷ (3 − 1), or three minutes per extra item.",
           "The fitted line passes through (1, 6), so its intercept is 6 − 3 × 1 = 3 minutes. On these three synthetic rows all residuals are zero. Move the item count to read a prediction from the fitted line."],
          ["train","fit"],["(1,6) (2,9) (3,12)"],"Coefficients unset","Fit · 3 + 3 × items",
          "Training target",["Item count → minutes","Minimize squared errors"])
    scenes[-1]["experiment"]="prep-fit"
    scene("Test unseen orders","Does fitting perfectly help on the next two orders?",
          ["Ticket D has two items. Predict 9 minutes and observe 10. Ticket E has four items. Predict 15 minutes and observe 14. The errors go in opposite directions, so averaging signed errors would hide both misses.",
           "Mean absolute error is (1 + 1) ÷ 2 = 1 minute. Always guessing the training median of 9 gives errors of 1 and 5, averaging 3 minutes. Two held-out orders illustrate the test; they cannot establish production accuracy."],
          ["holdout","score"],["D and E outcomes"],"Errors pending","Mean error magnitude · 1 min",
          "Predicted / observed",["D   9 / 10 min","E   15 / 14 min"])
    scene("Export the model","What exactly gets deployed?",
          ["Run the notebook to save the fitted scikit-learn model in MLflow format. Its input example has one named integer column, item_count. The bundle includes the fitted estimator, its input signature and its environment requirements.",
           "Reload the bundle locally and pass the same two-item row. It must still return approximately 9 before you register the bundle in your Azure ML workspace. The registration command returns the versioned model ID used in the deployment."],
          ["fit","bundle","registry"],["Fitted estimator","Reload-tested bundle"],"No lab version","Version registered",
          "Local smoke test",["item_count = 2","round(prediction) = 9"],DEPLOY)
    scene("Serve a request","Follow one JSON request through Azure",
          ["Create a managed online endpoint in your workspace. Create a deployment named blue with the registered model and one VM, then route all endpoint traffic to blue. The endpoint supplies the address. The deployment runs inference.",
           "The notebook supplies the CLI commands and order.json. Its input_data names the item_count column and carries [[2]] as the data. Invoke the endpoint, read the predicted duration, and round to whole minutes for the pickup planner."],
          ["app","endpoint","blue"],["order.json · 2 items","Score this row"],"Waiting for row","Prediction · 9 min",
          "Request file",["columns: item_count","data: [[2]]"],DEPLOY)
    scene("Check the handoff","What happens when the kitchen runs late?",
          ["Replay the noon order with a five-minute trip. Predicted ready time was 12:09, so the courier left at 12:04 and arrived at 12:09. Now suppose the kitchen actually marks the ticket ready at 12:10.",
           "The handoff can happen only when both are there. The courier waits one minute. Record the outcome for later evaluation. When you finish the Azure lab, delete the practice endpoint and stop any notebook compute you started."],
          ["ready","planner","courier"],["Actual ready 12:10","Handoff 12:10"],"Arrived 12:09","Courier waits 1 min",
          "Reality check",["Predicted 12:09","Actual 12:10"])
    lesson.update(minutes=16,
                  summary="Time one synthetic lunch pickup, inspect Uber's published trip-state and ETA models, then train and test a smaller prep-time predictor and recreate it in Azure Machine Learning.",
                  labNotebook="uber-pickup",
                  goals=[dict(text=label,step=i) for i,label in [(1,"Follow a lunch order"),(5,"Change the courier trip"),(6,"Investigate Uber's published system"),(8,"Rebuild the training data"),(11,"Measure unseen errors"),(13,"Serve the model on Azure")]],
                  lab=["Download and run the pickup notebook using a Python 3.11 kernel.","Pair the five synthetic orders with their ready events. Fit on A–C and compare D–E with the training-median baseline.","Reload the saved MLflow model and reproduce the two-item prediction. Use the optional Azure CLI section to register, deploy, invoke and clean up the practice endpoint."])
