$ErrorActionPreference = "Stop"

$git = "C:\Program Files\Git\cmd\git.exe"
$gh = "$env:TEMP\gh-cli\bin\gh.exe"

if (-not (Test-Path $gh)) {
    Write-Host "GitHub CLI not found. Downloading..."
    $ghZip = "$env:TEMP\gh.zip"
    $ghDir = "$env:TEMP\gh-cli"
    Invoke-WebRequest -Uri "https://github.com/cli/cli/releases/download/v2.95.0/gh_2.95.0_windows_amd64.zip" -OutFile $ghZip
    Expand-Archive -Path $ghZip -DestinationPath $ghDir -Force
    $gh = "$ghDir\bin\gh.exe"
}

Set-Location $PSScriptRoot

& $gh auth status
if ($LASTEXITCODE -ne 0) {
    Write-Host "`nSign in to GitHub first:"
    & $gh auth login --hostname github.com --git-protocol https --web
}

Write-Host "`nCreating repo and pushing..."
& $gh repo create ssc-prank --public --source=. --remote=origin --push

Write-Host "`nEnabling GitHub Pages..."
& $gh api repos/{owner}/ssc-prank/pages -X POST -f "build_type=legacy" -f "source[branch]=main" -f "source[path]=/"

$username = & $gh api user -q .login
Write-Host "`nDone! Your site should be live in 1-3 minutes at:"
Write-Host "https://$username.github.io/ssc-prank/"
