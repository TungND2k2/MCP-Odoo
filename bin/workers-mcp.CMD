@echo off
SETLOCAL
set SCRIPT_DIR=%~dp0
set NODE=%~dp0\..\node.exe
if exist "%NODE%" (
  "%NODE%" "%SCRIPT_DIR%..\dist\server.js" %*
) else (
  node "%SCRIPT_DIR%..\dist\server.js" %*
)