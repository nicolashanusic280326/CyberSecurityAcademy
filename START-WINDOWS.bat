@echo off
setlocal
title Windows Power User Academy
cd /d "%~dp0"

if not exist "site\serve.py" (
    echo ERROR: site\serve.py was not found.
    echo Extract the complete repository before running this file.
    pause
    exit /b 1
)

where py >nul 2>nul
if not errorlevel 1 (
    py -3 site\serve.py
    goto :finished
)

where python >nul 2>nul
if not errorlevel 1 (
    python site\serve.py
    goto :finished
)

echo ERROR: Python 3 is required to run the local site.
echo Download it from https://www.python.org/downloads/
pause
exit /b 1

:finished
if errorlevel 1 (
    echo.
    echo The local site stopped with an error.
    pause
)
endlocal
