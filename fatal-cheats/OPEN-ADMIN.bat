@echo off
title FXTALX - Admin
cd /d "%~dp0"
echo.
echo   Opening the FXTALX admin panel...
echo   Keep this window open while you edit. Close it when you are done.
echo.
start "" http://localhost:8000/admin.html
python -m http.server 8000 || py -m http.server 8000
pause
