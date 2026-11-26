# PowerShell Launcher for E-Lawyers V2 on D: Drive
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

# Ensure D: drive temp and cache folders exist
if (-not (Test-Path "D:\temp")) { New-Item -ItemType Directory -Path "D:\temp" -Force | Out-Null }
if (-not (Test-Path "D:\.npm-cache")) { New-Item -ItemType Directory -Path "D:\.npm-cache" -Force | Out-Null }

# Redirect environment variables to D:
$env:TEMP = "D:\temp"
$env:TMP = "D:\temp"
$env:npm_config_cache = "D:\.npm-cache"
$env:npm_config_tmp = "D:\temp"

Write-Host "===================================================" -ForegroundColor Cyan
Write-Host "  Starting E-Lawyers V2 (Isolated on D: Drive)" -ForegroundColor Green
Write-Host "===================================================" -ForegroundColor Cyan
Write-Host "TEMP Directory      : $env:TEMP"
Write-Host "NPM Cache Directory : $env:npm_config_cache"
Write-Host "Working Directory   : $ScriptDir"
Write-Host ""

npm run dev
