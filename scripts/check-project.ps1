Write-Host "🔍 VERIFICACIÓN RESTAURANTE WEB" -ForegroundColor Green

$files = @("index.html", "css/main.css", "js/app.js", "README.md", ".gitignore")
$missing = @()

foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "✅ $file" -ForegroundColor Green
    } else {
        Write-Host "❌ $file" -ForegroundColor Red
        $missing += $file
    }
}

if ($missing.Count -eq 0) {
    Write-Host "`n✅ PROYECTO LISTO PARA GITHUB" -ForegroundColor Green
    Write-Host "Ejecuta: .\setup-github.ps1" -ForegroundColor Cyan
} else {
    Write-Host "`n❌ Faltan archivos importantes" -ForegroundColor Red
}
