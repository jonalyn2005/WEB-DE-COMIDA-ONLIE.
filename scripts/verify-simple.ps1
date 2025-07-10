# Script de verificación simplificado para el restaurante web

Write-Host "🔍 VERIFICACIÓN RÁPIDA - RESTAURANTE WEB" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green

$errorsFound = $false

Write-Host "`n📁 Verificando archivos principales..." -ForegroundColor Blue

# Lista de archivos importantes
$files = @(
    "index.html",
    "css/main.css", 
    "js/app.js",
    "README.md",
    "GITHUB_SETUP.md",
    ".gitignore",
    "package.json"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "✅ $file" -ForegroundColor Green
    } else {
        Write-Host "❌ $file - FALTA" -ForegroundColor Red
        $errorsFound = $true
    }
}

Write-Host "`n🤖 Verificando automatización..." -ForegroundColor Blue

$automationFiles = @(
    ".github/workflows/deploy.yml",
    ".github/workflows/ci.yml", 
    ".github/dependabot.yml",
    "setup-github.ps1"
)

foreach ($file in $automationFiles) {
    if (Test-Path $file) {
        Write-Host "✅ $file" -ForegroundColor Green
    } else {
        Write-Host "❌ $file - FALTA" -ForegroundColor Red
        $errorsFound = $true
    }
}

Write-Host "`n🗄️ Verificando base de datos..." -ForegroundColor Blue

if (Test-Path "database/schema.sql") {
    Write-Host "✅ database/schema.sql" -ForegroundColor Green
} else {
    Write-Host "❌ database/schema.sql - FALTA" -ForegroundColor Red
    $errorsFound = $true
}

Write-Host "`n🎨 Verificando recursos..." -ForegroundColor Blue

if (Test-Path "assets/images") {
    $imageCount = (Get-ChildItem "assets/images" -File -ErrorAction SilentlyContinue).Count
    Write-Host "✅ Directorio assets/images: $imageCount archivos" -ForegroundColor Green
} else {
    Write-Host "❌ Directorio assets/images faltante" -ForegroundColor Red
    $errorsFound = $true
}

Write-Host "`n"

if ($errorsFound) {
    Write-Host "❌ VERIFICACIÓN FALLIDA" -ForegroundColor Red
    Write-Host "Corrige los errores antes de subir a GitHub" -ForegroundColor Red
} else {
    Write-Host "✅ VERIFICACIÓN EXITOSA" -ForegroundColor Green
    Write-Host "`n🎉 ¡El proyecto está listo para GitHub!" -ForegroundColor Green
    Write-Host "`n📋 Ejecuta estos comandos:" -ForegroundColor Blue
    Write-Host "   .\setup-github.ps1" -ForegroundColor Cyan
    Write-Host "`n🌐 Tu sitio estará en:" -ForegroundColor Blue  
    Write-Host "   https://TU-USUARIO.github.io/restaurante-web" -ForegroundColor Cyan
}

Write-Host "`n=========================================" -ForegroundColor Green
