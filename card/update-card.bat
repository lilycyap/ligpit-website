@echo off
cd /d "%~dp0"
node build.js
if errorlevel 1 echo Something went wrong. Nothing was published. Please check config.js.
pause
