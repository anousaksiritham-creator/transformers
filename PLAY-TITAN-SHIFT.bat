@echo off
rem TITAN SHIFT - STEEL HORIZON: opens the offline build in Chrome or Edge. No installation and no internet needed.
setlocal
set "GAME=%~dp0dist\TITAN-SHIFT.html"
if not exist "%GAME%" (
  echo dist\TITAN-SHIFT.html was not found next to this file.
  echo Extract the whole ZIP first, or run "npm install" and "npm run build".
  pause
  exit /b 1
)
for %%B in (chrome.exe msedge.exe) do (
  for %%K in (HKLM HKCU) do (
    reg query "%%K\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\%%B" >nul 2>nul && (
      start "" %%B "%GAME%"
      exit /b 0
    )
  )
)
start "" "%GAME%"
