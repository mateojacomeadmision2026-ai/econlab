@echo off
title EconLab — Iniciando Aplicacion
chcp 65001 >nul

set "NODE_PATH=C:\Users\SILVIA\.gemini\antigravity\brain\a7029da3-729c-4889-a947-850cf0b71c4f\scratch\node-v20.18.1-win-x64"
set "PATH=%NODE_PATH%;%PATH%"
set "APP_DIR=%~dp0"

cd /d "%APP_DIR%"

netstat -ano | findstr :4173 >nul
if %ERRORLEVEL% equ 0 (
    goto OPEN_APP
)

echo Iniciando servidor offline de EconLab...
start /b "" "%NODE_PATH%\node.exe" "%APP_DIR%\node_modules\vite\bin\vite.js" preview --port 4173 --host 0.0.0.0 >nul 2>&1
timeout /t 2 /nobreak >nul

:OPEN_APP
echo Abriendo EconLab...

if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
    start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" --app=http://localhost:4173/
    exit /b
)
if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" (
    start "" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" --app=http://localhost:4173/
    exit /b
)
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
    start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --app=http://localhost:4173/
    exit /b
)
if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" (
    start "" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" --app=http://localhost:4173/
    exit /b
)

start http://localhost:4173/
exit /b
