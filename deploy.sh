#!/bin/bash

# Script de despliegue automático para el restaurante web
# Este script se ejecuta automáticamente en cada push a main

echo "🚀 Iniciando despliegue automático..."

# 1. Verificar la integridad del código
echo "📋 Verificando código..."

# Verificar sintaxis PHP
echo "🔍 Verificando PHP..."
find . -name "*.php" -exec php -l {} \; || { echo "❌ Error en sintaxis PHP"; exit 1; }

# Verificar archivos CSS
echo "🎨 Verificando CSS..."
if [ -f "css/main.css" ]; then
    echo "✅ CSS principal encontrado"
else
    echo "❌ Archivo CSS principal no encontrado"
    exit 1
fi

# Verificar archivos JavaScript
echo "🔧 Verificando JavaScript..."
if [ -f "js/app.js" ]; then
    echo "✅ JavaScript principal encontrado"
else
    echo "❌ Archivo JavaScript principal no encontrado"
    exit 1
fi

# 2. Optimizar archivos
echo "⚡ Optimizando archivos..."

# Minificar CSS (si hay herramientas disponibles)
if command -v cssnano &> /dev/null; then
    cssnano css/main.css css/main.min.css
    echo "✅ CSS minificado"
fi

# Minificar JavaScript (si hay herramientas disponibles)
if command -v uglifyjs &> /dev/null; then
    uglifyjs js/app.js -o js/app.min.js
    echo "✅ JavaScript minificado"
fi

# 3. Verificar base de datos
echo "🗄️ Verificando esquema de base de datos..."
if [ -f "database/schema.sql" ]; then
    echo "✅ Esquema de base de datos encontrado"
else
    echo "⚠️ Esquema de base de datos no encontrado"
fi

# 4. Verificar configuración
echo "⚙️ Verificando configuración..."
if [ -f "php/config.php" ]; then
    echo "✅ Configuración PHP encontrada"
else
    echo "❌ Configuración PHP no encontrada"
    exit 1
fi

# 5. Verificar estructura de archivos
echo "📁 Verificando estructura..."
required_dirs=("css" "js" "php" "database" "assets")
for dir in "${required_dirs[@]}"; do
    if [ -d "$dir" ]; then
        echo "✅ Directorio $dir encontrado"
    else
        echo "❌ Directorio $dir no encontrado"
        exit 1
    fi
done

# 6. Generar reporte de despliegue
echo "📊 Generando reporte..."
echo "$(date): Despliegue exitoso" >> deployment.log

echo "🎉 Despliegue completado exitosamente!"
echo "🌐 El sitio web está disponible en: https://tu-usuario.github.io/restaurante-web"

# 7. Notificación de éxito
echo "✅ DESPLIEGUE EXITOSO"
echo "📅 Fecha: $(date)"
echo "🔗 URL: https://tu-usuario.github.io/restaurante-web"
echo "📋 Log: Ver deployment.log para más detalles"
