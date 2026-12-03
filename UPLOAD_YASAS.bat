@echo off
powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0upload-yasas.ps1"
pause
