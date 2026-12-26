param(
  [string]$Repository = 'nsharpp/nsharpp.github.io',
  [string]$Branch = 'main',
  [int]$WorkflowTimeoutSeconds = 600
)

$ErrorActionPreference = 'Stop'

function Invoke-CheckedCommand {
  param(
    [Parameter(Mandatory = $true)][string]$Command,
    [Parameter(Mandatory = $true)][string[]]$Arguments
  )

  & $Command @Arguments
  if ($LASTEXITCODE -ne 0) {
    throw "Command failed ($LASTEXITCODE): $Command $($Arguments -join ' ')"
  }
}

Write-Host "Checking GitHub CLI authentication..."
Invoke-CheckedCommand 'gh' @('auth', 'status', '--hostname', 'github.com')

$currentBranch = (& git branch --show-current).Trim()
if ($LASTEXITCODE -ne 0) { throw 'Could not read the current Git branch.' }
if ($currentBranch -ne $Branch) {
  throw "Expected branch '$Branch', but the current branch is '$currentBranch'. Run this script from the website repository on '$Branch'."
}

$remoteUrl = (& git remote get-url origin).Trim()
if ($LASTEXITCODE -ne 0) { throw 'Could not read the origin remote.' }
if ($remoteUrl -notmatch '(^|[:/])nsharpp/nsharpp\.github\.io(?:\.git)?$') {
  throw "Origin does not point to nsharpp/nsharpp.github.io: $remoteUrl"
}

$headSha = (& git rev-parse HEAD).Trim()
if ($LASTEXITCODE -ne 0) { throw 'Could not read the current commit.' }

Write-Host "Pushing $headSha to origin/$Branch..."
Invoke-CheckedCommand 'git' @('push', 'origin', $Branch)

$deadline = (Get-Date).AddSeconds($WorkflowTimeoutSeconds)
$run = $null
do {
  $runsJson = (& gh run list --repo $Repository --workflow pages.yml --branch $Branch --commit $headSha --limit 1 --json databaseId,headSha,status,conclusion,url)
  if ($LASTEXITCODE -ne 0) { throw 'Could not query the GitHub Pages workflow.' }
  $jsonText = $runsJson -join [Environment]::NewLine
  if (-not [string]::IsNullOrWhiteSpace($jsonText)) {
    $runs = @($jsonText | ConvertFrom-Json)
    $run = $runs | Where-Object { $_.headSha -eq $headSha } | Select-Object -First 1
  }
  if ($run) { break }
  Start-Sleep -Seconds 5
} while ((Get-Date) -lt $deadline)

if (-not $run) {
  throw "No Pages workflow was created for commit $headSha within $WorkflowTimeoutSeconds seconds. Check Actions at https://github.com/$Repository/actions."
}

Write-Host "Watching Pages workflow run $($run.databaseId)..."
Invoke-CheckedCommand 'gh' @('run', 'watch', [string]$run.databaseId, '--repo', $Repository, '--exit-status')

$urls = @(
  'https://nsharpp.github.io/learn/',
  'https://nsharpp.github.io/learn/41-final-assessment/'
)
foreach ($url in $urls) {
  Write-Host "Checking $url ..."
  $response = Invoke-WebRequest -Uri $url -Method Get -MaximumRedirection 5 -TimeoutSec 30
  if ([int]$response.StatusCode -ne 200) {
    throw "Public page check failed for $url (HTTP $($response.StatusCode))."
  }
  if ($url.EndsWith('/learn/') -and $response.Content -notmatch '41-final-assessment') {
    throw 'The course index is reachable, but it does not contain the final lesson link yet.'
  }
  if ($url.EndsWith('/learn/41-final-assessment/') -and $response.Content -notmatch 'Final assessment') {
    throw 'The final lesson route is reachable, but the expected lesson content was not found.'
  }
}

Write-Host "Deployment verified. Commit $headSha is published at https://nsharpp.github.io/learn/." -ForegroundColor Green
