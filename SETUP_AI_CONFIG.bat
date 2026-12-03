@echo off
setlocal
set "CFGDIR=%USERPROFILE%\.sft-scholar"
if not exist "%CFGDIR%" mkdir "%CFGDIR%"
if not exist "%CFGDIR%\ai-config.json" copy "%~dp0ai-config.example.json" "%CFGDIR%\ai-config.json" >nul
start "" notepad "%CFGDIR%\ai-config.json"
echo Add your own API key, save the JSON file, then run START_AI.bat.
echo This file is private and outside the website folder. Never upload it.
pause
