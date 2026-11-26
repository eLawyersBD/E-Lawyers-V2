@echo off
setlocal

:: Switch current drive and directory to script folder on D:
cd /d "%~dp0"

echo ===================================================
echo   Starting E-Lawyers V2 (Isolated on D: Drive)
echo ===================================================

:: Ensure D: drive temp and cache folders exist
if not exist "D:\temp" mkdir "D:\temp"
if not exist "D:\.npm-cache" mkdir "D:\.npm-cache"

:: Redirect all temporary files and caches entirely to D: drive
set "TEMP=D:\temp"
set "TMP=D:\temp"
set "npm_config_cache=D:\.npm-cache"
set "npm_config_tmp=D:\temp"

:: Print Environment
echo [OK] TEMP Directory      : %TEMP%
echo [OK] NPM Cache Directory : %npm_config_cache%
echo [OK] Working Directory   : %cd%
echo.

:: Start server via npm run dev
npm run dev

pause
