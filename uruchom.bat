@echo off
rem Uruchamia lokalny serwer BioKonkurs (dwuklik). Zamknij to okno, aby zatrzymac serwer.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0uruchom-serwer.ps1"
pause
