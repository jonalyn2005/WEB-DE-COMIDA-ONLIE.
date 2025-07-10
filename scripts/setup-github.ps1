# Script de PowerShell para subir el proyecto a GitHub
# Ejecutar como administrador si es necesario

Write-Host "🚀 Configurando proyecto para GitHub..." -ForegroundColor Green

# Función para verificar si Git está instalado
function Test-GitInstallation {
    try {
        git --version | Out-Null
        return $true
    }
    catch {
        return $false
    }
}

# Función para instalar Git si no está presente
function Install-Git {
    Write-Host "📦 Git no está instalado. Instalando..." -ForegroundColor Yellow
    
    try {
        # Intentar con winget
        winget install --id Git.Git -e --source winget
        Write-Host "✅ Git instalado con winget" -ForegroundColor Green
    }
    catch {
        Write-Host "⚠️ Winget no disponible. Descargando instalador..." -ForegroundColor Yellow
        
        # Descargar instalador de Git
        $gitUrl = "https://github.com/git-for-windows/git/releases/download/v2.42.0.windows.2/Git-2.42.0.2-64-bit.exe"
        $gitInstaller = "$env:TEMP\git-installer.exe"
        
        Invoke-WebRequest -Uri $gitUrl -OutFile $gitInstaller
        
        Write-Host "🔧 Ejecutando instalador de Git..." -ForegroundColor Yellow
        Start-Process -FilePath $gitInstaller -ArgumentList "/SILENT" -Wait
        
        Remove-Item $gitInstaller -Force
        Write-Host "✅ Git instalado correctamente" -ForegroundColor Green
    }
    
    # Actualizar PATH
    $env:PATH = [System.Environment]::GetEnvironmentVariable("PATH", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("PATH", "User")
    
    Write-Host "🔄 Reinicia PowerShell y ejecuta el script nuevamente" -ForegroundColor Yellow
    exit
}

# Verificar instalación de Git
if (-not (Test-GitInstallation)) {
    Install-Git
}

Write-Host "✅ Git está instalado" -ForegroundColor Green

# Configurar Git (cambiar por tus datos)
Write-Host "⚙️ Configurando Git..." -ForegroundColor Blue
$gitUser = Read-Host "Ingresa tu nombre de usuario de GitHub"
$gitEmail = Read-Host "Ingresa tu email de GitHub"

git config --global user.name "$gitUser"
git config --global user.email "$gitEmail"

# Inicializar repositorio
Write-Host "📁 Inicializando repositorio Git..." -ForegroundColor Blue
git init

# Agregar archivos
Write-Host "📋 Agregando archivos al repositorio..." -ForegroundColor Blue
git add .

# Crear commit inicial
Write-Host "💾 Creando commit inicial..." -ForegroundColor Blue
git commit -m "🎉 Proyecto inicial - Restaurante Web con sistema de pedidos online

✨ Características incluidas:
- 🍽️ Sistema de menú interactivo con imágenes
- 💳 Integración de pagos con Stripe
- 📱 Diseño responsive y moderno
- 🔐 Sistema de autenticación
- 📅 Sistema de reservas
- ⚡ Optimización de rendimiento y lazy loading
- 🛡️ Medidas de seguridad implementadas

🔧 Tecnologías:
- Frontend: HTML5, CSS3, JavaScript (ES6+)
- Backend: PHP 8.1+
- Base de datos: MySQL
- Automatización: GitHub Actions
- Despliegue: GitHub Pages

📚 Documentación completa en README.md"

# Configurar rama principal
git branch -M main

Write-Host "🌐 Configuración completada!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Próximos pasos:" -ForegroundColor Yellow
Write-Host "1. Ve a https://github.com/new para crear un nuevo repositorio" -ForegroundColor White
Write-Host "2. Nombra el repositorio (ej: restaurante-web)" -ForegroundColor White
Write-Host "3. NO inicialices con README, .gitignore o licencia" -ForegroundColor White
Write-Host "4. Copia la URL del repositorio" -ForegroundColor White
Write-Host "5. Ejecuta los siguientes comandos:" -ForegroundColor White
Write-Host ""
Write-Host "git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git" -ForegroundColor Cyan
Write-Host "git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "🚀 Después del push, GitHub Actions se ejecutará automáticamente!" -ForegroundColor Green
Write-Host "📱 Tu sitio estará disponible en: https://TU-USUARIO.github.io/TU-REPOSITORIO" -ForegroundColor Green
