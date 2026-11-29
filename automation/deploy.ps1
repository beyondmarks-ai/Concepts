# Deploy the current player + generator to the existing Concepts resources.
param([ValidateRange(1,4)][int]$Workers=4)
$ErrorActionPreference = 'Stop'
function Invoke-AzChecked {
    $result = & az @args
    if ($LASTEXITCODE) { throw "Azure CLI command failed: $($args[0]) $($args[1])" }
    return $result
}
Push-Location (Split-Path $PSScriptRoot -Parent)
$work = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid())
New-Item -Type Directory $work | Out-Null
try {
    npm.cmd run build | Out-Host
    if ($LASTEXITCODE) {throw "Next build failed"}
    $zip = Join-Path $work 'job.zip'
    $hash = py automation/package.py $zip
    if ($LASTEXITCODE) {throw "Job packaging failed"}
    $group = 'rg-concepts-lessons'
    $storage = 'conceptslessons617db5'
    $identity = Invoke-AzChecked identity show -g $group -n concepts-lesson-writer --query id -o tsv
    $client = Invoke-AzChecked identity show -g $group -n concepts-lesson-writer --query clientId -o tsv
    $environment = Invoke-AzChecked containerapp env show -g beyondmarks-workspace-rg -n beyondmarks-api-env --query id -o tsv
    $sub = Invoke-AzChecked account show --query id -o tsv
    $name = 'concepts-ai-daily'
    Invoke-AzChecked storage blob upload --account-name $storage -c code -n "$hash.zip" -f $zip --overwrite true --only-show-errors -o none
    $identities = @{}
    $identities[$identity] = @{}
    $containers = @(for ($lane=0; $lane -lt $Workers; $lane++) {
        @{name="writer-$lane";image='mcr.microsoft.com/playwright/python:v1.56.0-noble'
          resources=@{cpu=1.0;memory='2Gi'}
          command=@('python','-u','-c');args=@([IO.File]::ReadAllText((Resolve-Path automation/bootstrap.py)))
          env=@(@{name='LESSON_LANE';value="$lane"},@{name='LESSON_WORKERS';value="$Workers"},@{name='AZURE_CLIENT_ID';value=$client},@{name='PACKAGE_SHA';value=$hash},@{name='PACKAGE_URL';value="https://$storage.blob.core.windows.net/code/$hash.zip"})}
    })
    $spec = @{
        location='centralindia'
        identity=@{type='UserAssigned';userAssignedIdentities=$identities}
        properties=@{environmentId=$environment;workloadProfileName='Consumption'
            configuration=@{activeRevisionsMode='Single'}
            template=@{scale=@{minReplicas=1;maxReplicas=1};containers=$containers}}
    }
    $file = Join-Path $work 'job.json'
    [IO.File]::WriteAllText($file,($spec | ConvertTo-Json -Depth 12))
    $base="https://management.azure.com/subscriptions/$sub/resourceGroups/$group/providers/Microsoft.App"
    $app="$base/containerApps/concepts-lesson-workers" + '?api-version=2024-03-01'
    Invoke-AzChecked rest --method put --url $app --body "@$file" --query properties.provisioningState -o tsv
    for ($poll=0; $poll -lt 90; $poll++) {
        $state=Invoke-AzChecked rest --url $app --query properties -o json | ConvertFrom-Json
        if ($state.provisioningState -in 'Failed','Canceled') {throw "Worker deployment failed"}
        if ($state.latestRevisionName -and $state.latestReadyRevisionName -eq $state.latestRevisionName -and $state.provisioningState -eq 'Succeeded'){break}
        Start-Sleep -Seconds 5
    }
    if (!$state.latestReadyRevisionName -or $state.latestReadyRevisionName -ne $state.latestRevisionName){throw "Worker revision is not ready"}
    $job="$base/jobs/${name}?api-version=2024-03-01"
    $old=Invoke-AzChecked rest --url $job -o json | ConvertFrom-Json
    if($old.properties.configuration.triggerType -eq 'Schedule'){
        $config=$old.properties.configuration
        $config.triggerType='Manual'
        $config.PSObject.Properties.Remove('scheduleTriggerConfig')
        $config.manualTriggerConfig=@{parallelism=1;replicaCompletionCount=1}
        $old.properties.PSObject.Properties.Remove('provisioningState')
        $retired=@{location=$old.location;identity=@{type='UserAssigned';userAssignedIdentities=$identities};properties=$old.properties}
        [IO.File]::WriteAllText($file,($retired | ConvertTo-Json -Depth 18))
        Invoke-AzChecked rest --method put --url $job --body "@$file" --query properties.configuration.triggerType -o tsv
    }
} finally {
    Pop-Location
    Remove-Item -LiteralPath (Join-Path $work 'job.json'),(Join-Path $work 'job.zip') -ErrorAction SilentlyContinue
    [IO.Directory]::Delete($work)
}
