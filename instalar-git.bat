@echo off
echo ================================
echo INSTALADOR DE GIT AUTOMATICO
echo ================================
echo.

echo Descargando Git para Windows...
powershell -Command "Invoke-WebRequest -Uri 'https://github.com/git-for-windows/git/releases/download/v2.42.0.windows.2/Git-2.42.0.2-64-bit.exe' -OutFile 'git-installer.exe'"

echo.
echo Instalando Git...
git-installer.exe /VERYSILENT /NORESTART

echo.
echo Limpiando archivos temporales...
del git-installer.exe

echo.
echo ================================
echo GIT INSTALADO CORRECTAMENTE
echo ================================
echo.
echo Reinicia PowerShell y ejecuta:
echo   .\setup-github.ps1
echo.
pause
