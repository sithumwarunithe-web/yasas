@echo off
setlocal
cd /d "%~dp0"
echo SFT Learning Lab V12 - Scholar Studio
where py >nul 2>&1
if not errorlevel 1 (
  py -3 -c "import sys; assert sys.version_info >= (3,10)" >nul 2>&1
  if not errorlevel 1 goto runpy
)
where python >nul 2>&1
if not errorlevel 1 (
  python -c "import sys; assert sys.version_info >= (3,10)" >nul 2>&1
  if not errorlevel 1 goto runpython
)
echo Python is optional for free search. Opening the website now.
start "" "%~dp0OPEN_TUTOR.html"
pause
exit /b 1
:runpy
py -3 server.py --open
pause
exit /b
:runpython
python server.py --open
pause
