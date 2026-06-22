@echo off
cd /d "%~dp0"
echo Starting MengYi Electron dev mode with the latest copied user data...
echo.
echo Keep this window open while optimizing. Close it to stop dev mode.
echo.
npm.cmd run dev
pause
