@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
    echo Node.js is required. Install Node.js 20.9 or newer from https://nodejs.org/
    pause
    exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
    echo npm is required. Reinstall Node.js from https://nodejs.org/ so npm is included.
    pause
    exit /b 1
)

if not exist "node_modules\next\package.json" (
    echo Installing project dependencies...
    call npm ci
    if errorlevel 1 (
        echo Dependency installation failed.
        pause
        exit /b 1
    )
)

echo Starting RuralConnect 2026...
start "RuralConnect 2026 Dev Server" /D "%~dp0" cmd /k "npm run dev -- --hostname 0.0.0.0"

for /l %%i in (1,1,45) do (
    curl.exe --silent --fail http://localhost:3000/ >nul 2>nul
    if not errorlevel 1 (
        start "" http://localhost:3000/
        exit /b 0
    )
    timeout /t 1 /nobreak >nul
)

echo The site did not become ready within 45 seconds. Check the server window for errors.
pause
exit /b 1