@echo off
title FXTALX - Local preview
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-downloads.ps1"
cd /d "%~dp0"
start "" http://localhost:8000
python -m http.server 8000 || py -m http.server 8000
pause
