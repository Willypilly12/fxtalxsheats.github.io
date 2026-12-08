@echo off
title FXTALX - Update downloads
echo.
echo   Scanning download folders...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-downloads.ps1"
echo.
echo   Done. Upload the whole folder to your host (or refresh the page locally).
pause
