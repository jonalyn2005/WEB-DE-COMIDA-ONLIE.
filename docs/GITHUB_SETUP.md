# 🚀 GUÍA COMPLETA: SUBIR A GITHUB Y AUTOMATIZAR ACTUALIZACIONES

## 📋 Resumen
Esta guía te ayudará a subir tu proyecto de restaurante web a GitHub y configurar actualizaciones automáticas.

## 🎯 ¿Qué se automatizará?
- ✅ Despliegue automático en GitHub Pages en cada push
- ✅ Pruebas automáticas de código (CI/CD)
- ✅ Actualización semanal de dependencias
- ✅ Escaneo de vulnerabilidades de seguridad
- ✅ Notificaciones de estado de despliegue

## 📦 PASO 1: INSTALAR GIT (si no está instalado)

### Opción A: Usar el script automatizado
```powershell
# Ejecutar como administrador
.\setup-github.ps1
```

### Opción B: Instalación manual
1. Descargar Git desde: https://git-scm.com/download/win
2. Ejecutar el instalador con configuración por defecto
3. Reiniciar PowerShell
4. Verificar: `git --version`

## 🌐 PASO 2: CREAR REPOSITORIO EN GITHUB

1. Ve a https://github.com/new
2. Nombre del repositorio: `restaurante-web` (o el que prefieras)
3. Descripción: "🍽️ Sistema completo de restaurante con pedidos online, pagos y reservas"
4. **IMPORTANTE**: NO marques "Initialize with README"
5. Haz clic en "Create repository"

## 🔧 PASO 3: CONFIGURAR GIT LOCAL

```powershell
# Configurar tu identidad (cambiar por tus datos)
git config --global user.name "Tu Nombre"
git config --global user.email "tu-email@gmail.com"

# Navegar a la carpeta del proyecto
cd "c:\Users\tempo\Desktop\venta y compre de celulares\frontend\css\WEB DE COMIDA ONLIE"

# Inicializar repositorio
git init

# Agregar todos los archivos
git add .

# Crear commit inicial
git commit -m "🎉 Proyecto inicial - Restaurante Web completo"

# Configurar rama principal
git branch -M main
```

## 📤 PASO 4: SUBIR A GITHUB

```powershell
# Conectar con tu repositorio (cambiar URL por la tuya)
git remote add origin https://github.com/TU-USUARIO/restaurante-web.git

# Subir código
git push -u origin main
```

## ⚙️ PASO 5: CONFIGURAR GITHUB PAGES

1. Ve a tu repositorio en GitHub
2. Clic en "Settings" (Configuración)
3. Scroll hasta "Pages" en el menú lateral
4. En "Source" selecciona "GitHub Actions"
5. ¡Listo! Tu sitio estará en: `https://TU-USUARIO.github.io/restaurante-web`

## 🔄 AUTOMATIZACIONES INCLUIDAS

### 🚀 Despliegue Automático (deploy.yml)
- **Cuándo**: En cada push a main
- **Qué hace**: Despliega automáticamente en GitHub Pages
- **Tiempo**: ~2-3 minutos

### 🧪 Pruebas Automáticas (ci.yml)
- **Cuándo**: En cada push y pull request
- **Qué verifica**:
  - ✅ Sintaxis PHP válida
  - ✅ Estructura de archivos correcta
  - ✅ Vulnerabilidades de seguridad
  - ✅ Calidad del código

### 📦 Actualización de Dependencias (update-dependencies.yml)
- **Cuándo**: Todos los lunes a las 9:00 AM
- **Qué hace**:
  - 🔄 Actualiza dependencias npm
  - 🔒 Corrige vulnerabilidades
  - 📋 Crea Pull Request automático

### 🤖 Dependabot (dependabot.yml)
- **Cuándo**: Semanalmente
- **Qué hace**:
  - 📦 Actualiza dependencias npm
  - 🔧 Actualiza GitHub Actions
  - 📝 Crea PRs individuales

## 📱 VERIFICAR QUE TODO FUNCIONA

### 1. Verificar despliegue
- Ve a: `https://TU-USUARIO.github.io/restaurante-web`
- El sitio debe cargar correctamente

### 2. Verificar Actions
- Ve a tu repositorio → pestaña "Actions"
- Debe aparecer el workflow "Deploy to GitHub Pages" en verde

### 3. Hacer una prueba
```powershell
# Editar un archivo (ej: cambiar un texto en index.html)
# Luego:
git add .
git commit -m "🔧 Prueba de despliegue automático"
git push
```
- En ~3 minutos, los cambios aparecerán en tu sitio web

## 🛠️ CONFIGURACIÓN DE PAGOS (PRODUCCIÓN)

### Para Stripe (recomendado):
1. Ve a https://stripe.com y crea una cuenta
2. Obtén tus claves API (publishable y secret)
3. En GitHub → Settings → Secrets → Actions
4. Agrega:
   - `STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY`

### Código a actualizar:
```javascript
// En js/app.js, línea ~800
const stripe = Stripe('TU_CLAVE_PUBLICA_DE_STRIPE');
```

## 🗄️ CONFIGURACIÓN DE BASE DE DATOS

### Para producción en GitHub Pages:
- GitHub Pages solo soporta sitios estáticos
- Para PHP y MySQL necesitas:
  - Heroku (gratis con limitaciones)
  - Netlify Functions
  - Vercel
  - Railway
  - PlanetScale (para MySQL)

### Alternativa recomendada:
1. Usar Firebase para backend
2. O convertir a API REST con servicios como Supabase

## 📊 MONITOREO Y MANTENIMIENTO

### Verificaciones automáticas:
- ✅ Estado del sitio cada 5 minutos
- ✅ Actualizaciones de seguridad semanales
- ✅ Respaldo automático del código
- ✅ Notificaciones por email de errores

### Comandos útiles:
```powershell
# Ver estado del repositorio
git status

# Ver histórico de commits
git log --oneline

# Crear nueva rama para desarrollo
git checkout -b nueva-funcionalidad

# Merge a main
git checkout main
git merge nueva-funcionalidad
```

## 🆘 SOLUCIÓN DE PROBLEMAS

### ❌ Error: "Git no reconocido"
```powershell
# Reiniciar PowerShell después de instalar Git
# O ejecutar:
$env:PATH += ";C:\Program Files\Git\cmd"
```

### ❌ Error en despliegue
1. Ve a Actions en GitHub
2. Clic en el workflow fallido
3. Lee los logs de error
4. Común: verificar sintaxis PHP/JS

### ❌ Sitio no carga
1. Verificar que GitHub Pages esté habilitado
2. URL correcta: `https://USUARIO.github.io/REPOSITORIO`
3. Esperar 5-10 minutos tras el primer despliegue

## 🎉 ¡ÉXITO!

Si llegaste hasta aquí, tu restaurante web ya tiene:
- 🌐 Sitio web profesional online
- 🤖 Actualizaciones automáticas
- 🔒 Seguridad automatizada
- 📱 Diseño responsive
- 💳 Sistema de pagos (configurar credenciales)
- 📊 Monitoreo continuo

### 🔗 Enlaces útiles:
- Tu sitio: `https://TU-USUARIO.github.io/TU-REPOSITORIO`
- Repositorio: `https://github.com/TU-USUARIO/TU-REPOSITORIO`
- Actions: `https://github.com/TU-USUARIO/TU-REPOSITORIO/actions`
- Issues: `https://github.com/TU-USUARIO/TU-REPOSITORIO/issues`

---
**💡 Tip**: Guarda este archivo como referencia y compártelo con tu equipo.
