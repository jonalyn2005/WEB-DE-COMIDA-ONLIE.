@echo off
echo ================================================
echo    Restaurante Sabor y Tradicion - Servidor
echo ================================================
echo.

REM Cambiar al directorio del proyecto
cd /d "%~dp0"

REM Verificar si Python está instalado
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Error: Python no está instalado o no está en PATH
    echo 💡 Descarga Python desde: https://www.python.org/downloads/
    echo 💡 Asegúrate de marcar "Add Python to PATH" durante la instalación
    pause
    exit /b 1
)

echo ✅ Python encontrado
echo 🚀 Iniciando servidor del restaurante...
echo.
echo 🌐 La página estará disponible en: http://localhost:8000
echo 🛑 Para detener el servidor presiona Ctrl+C
echo.

REM Iniciar el servidor Python
python python_server.py

echo.
echo 👋 ¡Gracias por usar nuestro sistema!
pause
