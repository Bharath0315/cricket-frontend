@echo off
echo Starting Frontend Server...
echo ==========================
echo.
echo Opening http://localhost:3000
echo.
echo Press Ctrl+C to stop
echo.

:: Change to frontend directory
cd "%~dp0"

:: Start Python HTTP server on port 3000
python -m http.server 3000

pause
