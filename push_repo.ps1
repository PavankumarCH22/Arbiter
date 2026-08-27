param(
  [string]$RemoteUrl = 'https://github.com/PavankumarCH22/Arbiter.git',
  [string]$CommitMessage = 'Initial Arbiter demo'
)

Write-Host "Running push script from: $PWD"

# Ensure git is available
try {
  git --version > $null 2>&1
} catch {
  Write-Error "git is not installed or not in PATH. Install Git and re-run this script."
  exit 2
}

$repoPath = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $repoPath

if (-not (Test-Path .git)) {
  Write-Host "Initializing git repository..."
  git init || { Write-Error "git init failed"; exit 3 }
  git branch -M main
} else {
  Write-Host "Existing git repository detected."
}

# Ensure remote is set correctly
$existingRemote = $null
try { $existingRemote = git remote get-url origin } catch { $existingRemote = $null }
if ($existingRemote) {
  if ($existingRemote -ne $RemoteUrl) {
    Write-Host "Updating origin remote to $RemoteUrl"
    git remote remove origin
    git remote add origin $RemoteUrl
  } else {
    Write-Host "Origin remote already set to $RemoteUrl"
  }
} else {
  Write-Host "Adding origin remote: $RemoteUrl"
  git remote add origin $RemoteUrl
}

# Stage, commit
Write-Host "Staging files..."
git add . || { Write-Error "git add failed"; exit 4 }

# Commit only if there are staged changes
$hasChanges = (git status --porcelain) -ne ''
if ($hasChanges) {
  Write-Host "Committing: $CommitMessage"
  git commit -m "$CommitMessage" || { Write-Error "git commit failed"; exit 5 }
} else {
  Write-Host "No changes to commit."
}

# Pull remote main (if exists) to avoid conflicts, then push
Write-Host "Fetching remote..."
$remoteExists = $false
try {
  git ls-remote --exit-code origin main > $null 2>&1; $remoteExists = $true
} catch { $remoteExists = $false }

if ($remoteExists) {
  Write-Host "Remote branch 'main' exists — attempting to pull/rebase"
  git pull --rebase origin main || Write-Warning "git pull --rebase failed; you may need to resolve conflicts locally"
}

Write-Host "Pushing to origin main..."
try {
  git push -u origin main
  Write-Host "Push completed."
} catch {
  Write-Error "git push failed. If authentication is required, ensure you have configured credentials (PAT or SSH)."
  exit 6
}
