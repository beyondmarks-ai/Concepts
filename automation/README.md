# Continuous company lessons on Azure

The Container App concepts-lesson-workers runs four independent writers in one always-on replica. Each owns a stable partition of the company directory. A writer starts its next case when its previous case finishes. There is no publication interval or daily count cap. Model quota, validation time, eligible companies and available credits govern throughput.

Each new lesson has 12–14 connected scenes, annotated diagrams, multiple checked calculations, an interactive numerical experiment and a downloadable Python notebook. GPT-6.2 Astra reviews the business evidence, proposed Azure workflow, student lab, comparison and recovery steps. The production player exercises each packet arrival and variant on desktop and mobile before publication.

Workers append to the same Azure blob with ETags. On conflict each reloads the feed and checks company, title, concept and lesson ID again. The [company table](http://127.0.0.1:3130/#/companies) includes existing lessons. Run py automation/directory.py to refresh the directory before deployment.

## Operate

Use the following commands from a signed-in Azure CLI session. The deployment builds the Next.js player and provisions the workers on the existing consumption environment with the existing identity, storage account and model deployment. It changes the former scheduled job to manual. Compute, inference, logs and storage consume Azure credits.

    powershell -ExecutionPolicy Bypass -File automation/deploy.ps1
    az containerapp logs show -g rg-concepts-lessons -n concepts-lesson-workers --container writer-0 --tail 20
    az containerapp logs show -g rg-concepts-lessons -n concepts-lesson-workers --container writer-1 --tail 20
    $appId = az containerapp show -g rg-concepts-lessons -n concepts-lesson-workers --query id -o tsv
    az rest --method post --url "https://management.azure.com${appId}/stop?api-version=2024-03-01"
    az rest --method post --url "https://management.azure.com${appId}/start?api-version=2024-03-01"

Stopping the app retains published lessons. Run py -m unittest discover -s automation to exercise the compiler, notebook and simultaneous publication checks.

The deployment script accepts -Workers 1 through 4. Its default is 4. Each writer requests one vCPU and 2 GiB of memory, and shares the same Foundry inference quota.

The Companies coverage ledger reads the published feed and refreshes every minute while visible. The directory can filter companies with and without a published lesson. Failed drafts do not create a coverage record. Generator retries request edits to specific JSON fields and then run the full set of checks again.
