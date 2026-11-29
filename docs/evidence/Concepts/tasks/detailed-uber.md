# Uber Eats pickup timing deep dive
 
The published Uber lesson now has 14 silent scenes. Five follow the pickup decision, two describe Uber Engineering's historical trip-state and Michelangelo systems, and seven reconstruct and test a synthetic prep-time model. Existing scene-five links still open the courier experiment. Scene ten adds a keyboard-accessible fitted-line graph.

The companion Python 3.11 notebook ran end-to-end locally. It joined five events, trained on three, scored two held-out orders (1 minute MAE versus 3 for the median), and reloaded the exported MLflow model. Optional Azure CLI commands cover registry, managed deployment, invocation and cleanup. A new paid endpoint was not provisioned.

Astra requested a correction to the intercept wording before its 14-scene review passed. Production build and five automation unit tests passed. Edge verified packet motion, arrival states, silence and horizontal bounds across every scene at 1440 and 390 pixels before the feed update. After publication, the [live check](../artifacts/check_uber_deep.py) passed for the graph and downloaded notebook on both sizes.

[Open lesson](http://127.0.0.1:3130/#/ai-lab-uber-eats-courier-departure-time/1) · [Notebook](http://127.0.0.1:3130/assets/labs/uber-pickup.ipynb) · [Desktop](../artifacts/uber-deep-fit-1440.png) · [Mobile](../artifacts/uber-deep-fit-390.png)
