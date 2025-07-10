# Script de verificación pre-commit para el restaurante web
# Ejecutar antes de hacer commit para asegurar calidad del código

Write-Host "🔍 VERIFICACIÓN PRE-COMMIT - RESTAURANTE WEB" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green

$errorsFound = $false

# Función para verificar archivos
function Test-FileExists {
    param($filePath, $description)
    if (Test-Path $filePath) {
        Write-Host "✅ $description" -ForegroundColor Green
        return $true
    } else {
        Write-Host "❌ $description - FALTA" -ForegroundColor Red
        return $false
    }
}

# Función para verificar sintaxis PHP
function Test-PHPSyntax {
    param($phpFile)
    try {
        $result = php -l $phpFile 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ PHP: $phpFile" -ForegroundColor Green
            return $true
        } else {
            Write-Host "❌ PHP Error en $phpFile : $result" -ForegroundColor Red
            return $false
        }
    } catch {
        Write-Host "⚠️ PHP no disponible - saltando verificación de sintaxis" -ForegroundColor Yellow
        return $true
    }
}

Write-Host "`n📁 Verificando estructura de archivos..." -ForegroundColor Blue

# Verificar archivos principales
$mainFiles = @(
    @{Path="index.html"; Description="Página principal"},
    @{Path="css/main.css"; Description="CSS principal"},
    @{Path="js/app.js"; Description="JavaScript principal"},
    @{Path="README.md"; Description="Documentación principal"},
    @{Path="GITHUB_SETUP.md"; Description="Guía de GitHub"},
    @{Path=".gitignore"; Description="Archivo gitignore"},
    @{Path="package.json"; Description="Configuración npm"}
)

foreach ($file in $mainFiles) {
    if (-not (Test-FileExists $file.Path $file.Description)) {
        $errorsFound = $true
    }
}

Write-Host "`n🔧 Verificando archivos PHP..." -ForegroundColor Blue

# Verificar archivos PHP
$phpFiles = @(
    "php/config.php",
    "php/get_menu.php",
    "php/process_reservation.php",
    "php/auth.php",
    "php/orders.php"
)

foreach ($phpFile in $phpFiles) {
    if (Test-Path $phpFile) {
        if (-not (Test-PHPSyntax $phpFile)) {
            $errorsFound = $true
        }
    }
}

Write-Host "`n🤖 Verificando archivos de automatización..." -ForegroundColor Blue

# Verificar GitHub Actions
$githubFiles = @(
    @{Path=".github/workflows/deploy.yml"; Description="Workflow de despliegue"},
    @{Path=".github/workflows/ci.yml"; Description="Workflow de CI/CD"},
    @{Path=".github/workflows/update-dependencies.yml"; Description="Workflow de actualización"},
    @{Path=".github/dependabot.yml"; Description="Configuración Dependabot"},
    @{Path="setup-github.ps1"; Description="Script de configuración GitHub"}
)

foreach ($file in $githubFiles) {
    if (-not (Test-FileExists $file.Path $file.Description)) {
        $errorsFound = $true
    }
}

Write-Host "`n🗄️ Verificando base de datos..." -ForegroundColor Blue

# Verificar archivos de base de datos
$dbFiles = @(
    @{Path="database/schema.sql"; Description="Esquema de base de datos"},
    @{Path="database/sample_data.sql"; Description="Datos de ejemplo"}
)

foreach ($file in $dbFiles) {
    if (-not (Test-FileExists $file.Path $file.Description)) {
        $errorsFound = $true
    }
}

Write-Host "`n🎨 Verificando recursos..." -ForegroundColor Blue

# Verificar directorio de imágenes
if (Test-Path "assets/images") {
    $imageCount = (Get-ChildItem "assets/images" -File).Count
    Write-Host "✅ Directorio de imágenes: $imageCount archivos" -ForegroundColor Green
} else {
    Write-Host "❌ Directorio de imágenes faltante" -ForegroundColor Red
    $errorsFound = $true
}

Write-Host "`n🔒 Verificando seguridad..." -ForegroundColor Blue

# Verificar que no hay credenciales expuestas
$sensitivePatterns = @(
    "password\s*=\s*['`"].*['`"]",
    "api_key\s*=\s*['`"].*['`"]",
    "secret\s*=\s*['`"].*['`"]",
    "stripe.*sk_live",
    "mysql.*root.*password"
)

$sensitiveFound = $false
foreach ($pattern in $sensitivePatterns) {
    $matches = Select-String -Path "*.php", "*.js", "*.html" -Pattern $pattern -ErrorAction SilentlyContinue
    if ($matches) {
        Write-Host "⚠️ Posible credencial expuesta: $($matches.Pattern)" -ForegroundColor Yellow
        $sensitiveFound = $true
    }
}

if (-not $sensitiveFound) {
    Write-Host "✅ No se encontraron credenciales expuestas" -ForegroundColor Green
}

Write-Host "`n📊 Verificando tamaño de archivos..." -ForegroundColor Blue

# Verificar que los archivos no sean demasiado grandes
$largeFiles = Get-ChildItem -Recurse -File | Where-Object {$_.Length -gt 5MB}
if ($largeFiles) {
    Write-Host "⚠️ Archivos grandes encontrados (>5MB):" -ForegroundColor Yellow
    foreach ($file in $largeFiles) {
        $sizeMB = [math]::Round($file.Length / 1MB, 2)
        Write-Host "   - $($file.Name): $sizeMB MB" -ForegroundColor Yellow
    }
} else {
    Write-Host "✅ Todos los archivos tienen tamaño apropiado" -ForegroundColor Green
}

Write-Host "`n" -NoNewline

# Resultado final
if ($errorsFound) {
    Write-Host "❌ VERIFICACIÓN FALLIDA" -ForegroundColor Red -BackgroundColor White
    Write-Host "Por favor corrige los errores antes de hacer commit" -ForegroundColor Red
    Write-Host "`n📋 Lista de tareas:" -ForegroundColor Yellow
    Write-Host "1. Corregir errores marcados en rojo" -ForegroundColor White
    Write-Host "2. Ejecutar nuevamente la verificación" -ForegroundColor White
    Write-Host "3. Si todo está verde, proceder con commit" -ForegroundColor White
    exit 1
} else {
    Write-Host "✅ VERIFICACIÓN EXITOSA" -ForegroundColor Green -BackgroundColor Black
    Write-Host "`n🎉 El proyecto está listo para GitHub!" -ForegroundColor Green
    Write-Host "`n📋 Próximos pasos recomendados:" -ForegroundColor Blue
    Write-Host "1. git add ." -ForegroundColor Cyan
    Write-Host "2. git commit -m '🚀 Proyecto completo con automatización'" -ForegroundColor Cyan
    Write-Host "3. git push -u origin main" -ForegroundColor Cyan
    Write-Host "`n🌐 Tu sitio estará en: https://TU-USUARIO.github.io/restaurante-web" -ForegroundColor Green
    Write-Host "⏱️ Tiempo estimado de despliegue: 3-5 minutos" -ForegroundColor Gray
}

Write-Host "`n================================================" -ForegroundColor Green
Write-Host "🍽️ RESTAURANTE WEB - VERIFICACIÓN COMPLETADA" -ForegroundColor Green
