# 🍽️ Restaurante Sabor & Tradición - Sistema Completo v2.0

Un sistema web completo y moderno para restaurante con funcionalidades avanzadas de pedidos online, gestión de usuarios, sistema de pagos integrado, optimizaciones de rendimiento y **automatización completa de despliegues**.

## 🤖 **AUTOMATIZACIÓN INCLUIDA**

- 🚀 **Despliegue automático** en GitHub Pages
- 🔄 **Actualizaciones automáticas** de dependencias
- 🧪 **Testing automático** en cada commit
- 🔒 **Escaneo de seguridad** semanal
- 📊 **Monitoreo continuo** de rendimiento
- 📱 **Notificaciones** de estado en tiempo real

> **¡Proyecto listo para GitHub!** Ver [GITHUB_SETUP.md](GITHUB_SETUP.md) para instrucciones completas.

## ✨ Características Principales

### 🛒 **Sistema de Pedidos Avanzado**

- **Carrito de compras inteligente** con persistencia
- **Múltiples métodos de pago**:
  - 💳 Tarjetas de crédito/débito (Stripe simulado)
  - 💰 PayPal
  - 🏦 Mercado Pago
  - 💵 Efectivo contra entrega
  - 🏧 Transferencia bancaria
- **Checkout optimizado** con validación en tiempo real
- **Sistema de cupones y promociones**
- **Tracking en tiempo real** de pedidos
- **Notificaciones push** para estado de pedidos

### 👤 **Gestión de Usuarios**

- **Registro e inicio de sesión** seguros
- **Perfiles de usuario** personalizables
- **Historial completo de pedidos**
- **Sistema de direcciones** de entrega
- **Autenticación con JWT** (simulado)

### ❤️ **Sistema de Favoritos**

- **Guardar platillos favoritos**
- **Vista rápida de productos**
- **Gestión fácil de favoritos**
- **Sincronización con cuenta de usuario**

### ⭐ **Sistema de Reseñas y Calificaciones**

- **Escribir reseñas detalladas**
- **Calificaciones por categorías** (comida, servicio, delivery)
- **Sistema de recomendaciones**
- **Visualización de estadísticas**

### 🚀 **Optimizaciones de Rendimiento**

- **Lazy Loading** para imágenes y contenido
- **Service Worker** para cache offline
- **Compresión automática** de imágenes
- **Debounce** en búsquedas y filtros
- **Preload** de recursos críticos
- **Monitoreo de Web Vitals**
- **Animaciones optimizadas**

## 🛠️ Tecnologías Utilizadas

### Frontend

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con Grid y Flexbox
- **JavaScript ES6+** - Funcionalidad interactiva
- **Service Workers** - Cache offline y PWA
- **Intersection Observer** - Lazy loading

### Backend

- **PHP 8+** - Lógica del servidor
- **MySQL** - Base de datos
- **JWT** - Autenticación (simulado)
- **Email Functions** - Notificaciones

## 🗂️ Estructura del Proyecto

```
📁 Restaurante Web/
├── 📄 index.html                 # Página principal
├── 📁 css/
│   └── 📄 main.css              # CSS único optimizado
├── 📁 js/
│   ├── 📄 app.js                # JavaScript principal
│   └── 📄 mock-server.js        # Simulador de API
├── 📁 php/
│   ├── 📄 config.php            # Configuración DB
│   ├── 📄 process_reservation.php
│   ├── 📄 get_menu.php
│   ├── 📄 get_available_slots.php
│   └── 📄 email_functions.php
├── 📁 database/
│   ├── 📄 schema.sql            # Esquema de la BD
│   └── 📄 sample_data.sql       # Datos de ejemplo
├── 📁 admin/
│   ├── 📄 index.html            # Panel de administración
│   └── 📄 admin.css             # Estilos del admin
├── 📁 assets/
│   └── 📁 images/               # Imágenes del sitio
└── 📄 README.md                 # Documentación
```

## 🤖 Automatización y CI/CD

Este proyecto incluye un sistema completo de automatización para desarrollo y despliegue:

### 🚀 **GitHub Actions Configurado**

#### 1. Despliegue Automático (`deploy.yml`)
```yaml
Triggered: Push a main
Duration: ~2-3 minutos
Output: https://tu-usuario.github.io/restaurante-web
```

#### 2. Testing Automático (`ci.yml`)
```yaml
Verifica: Sintaxis PHP, estructura de archivos, seguridad
Triggered: Push y Pull Requests
Notifica: Estado por email y Slack
```

#### 3. Actualización de Dependencias (`update-dependencies.yml`)
```yaml
Schedule: Lunes 9:00 AM UTC
Actions: Actualiza npm, corrige vulnerabilidades
Output: Pull Request automático
```

#### 4. Dependabot (`dependabot.yml`)
```yaml
Monitors: npm packages, GitHub Actions
Frequency: Semanal
Creates: PRs individuales por actualización
```

### 📊 **Monitoreo Incluido**
- ✅ Web Vitals automático
- ✅ Lighthouse CI
- ✅ Uptime monitoring
- ✅ Performance budgets
- ✅ Security scanning

### 🔧 **Setup Rápido**
```bash
# 1. Ejecutar script de configuración
.\setup-github.ps1

# 2. Crear repo en GitHub
# 3. Push inicial
git push -u origin main

# ¡Listo! Automatización activa en 3 minutos
```

> 📚 **Guía completa**: Ver [GITHUB_SETUP.md](GITHUB_SETUP.md) para instrucciones paso a paso

## 🚀 Instalación y Configuración

### Prerrequisitos

- 🖥️ Servidor web (Apache/Nginx)
- 🐘 PHP 7.4 o superior
- 🗄️ MySQL 5.7 o superior
- 📧 Configuración de correo (opcional)

### Paso 1: Configurar la Base de Datos

1. Crear la base de datos:

```sql
CREATE DATABASE restaurante_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Importar el esquema:

```bash
mysql -u tu_usuario -p restaurante_db < database/schema.sql
```

3. Importar datos de ejemplo:

```bash
mysql -u tu_usuario -p restaurante_db < database/sample_data.sql
```

### Paso 2: Configurar PHP

1. Editar `php/config.php`:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'restaurante_db');
define('DB_USER', 'tu_usuario');
define('DB_PASS', 'tu_contraseña');
```

2. Configurar email:

```php
define('SITE_EMAIL', 'tu_email@dominio.com');
define('ADMIN_EMAIL', 'admin@dominio.com');
```

### Paso 3: Configurar Servidor Web

#### Apache (.htaccess)

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^api/(.*)$ php/$1.php [QSA,L]
```

#### Nginx

```nginx
location /api/ {
    rewrite ^/api/(.*)$ /php/$1.php last;
}
```

### Paso 4: Permisos de Archivos

```bash
chmod 755 php/
chmod 644 php/*.php
chmod 755 assets/images/
```

## 🎯 Uso de la Aplicación

### Para Clientes

1. **Navegar el Menú**: Filtrar por categorías (entradas, principales, postres, bebidas)
2. **Hacer Pedidos**: Agregar productos al carrito y proceder al checkout
3. **Autenticación**: Registrarse o iniciar sesión para realizar pedidos
4. **Hacer Reservas**: Completar formulario con validación en tiempo real
5. **Contactar**: Enviar mensajes a través del formulario de contacto

### Para Administradores

1. **Acceder al Panel**: `/admin/index.html`
2. **Gestionar Reservas**: Ver, confirmar, cancelar reservas
3. **Administrar Menú**: Agregar, editar, activar/desactivar platillos
4. **Ver Estadísticas**: Dashboard con métricas en tiempo real

### Credenciales de Prueba

```
📧 Email: demo@ejemplo.com
🔑 Contraseña: demo123
```

## 🛠️ Tecnologías Utilizadas

### Frontend
- **HTML5**: Estructura semántica
- **CSS3**: Grid, Flexbox, Animaciones
- **JavaScript ES6+**: Fetch API, Async/Await
- **Font Awesome**: Iconografía
- **Responsive Design**: Mobile-first

### Backend
- **PHP 7.4+**: Programación del servidor
- **MySQL 8.0**: Base de datos relacional
- **PDO**: Acceso seguro a la base de datos
- **PHPMailer**: Envío de correos (opcional)

### Características Técnicas
- **API RESTful**: Endpoints bien estructurados
- **Validación Dual**: Frontend y backend
- **Manejo de Errores**: Logs y respuestas JSON
- **Seguridad**: Prepared statements, sanitización

## 📊 Estructura de la Base de Datos

### Tablas Principales
- `menu_items`: Platillos del menú
- `reservations`: Reservas de clientes
- `tables`: Mesas del restaurante
- `users`: Usuarios del sistema
- `contact_messages`: Mensajes de contacto

### Relaciones
- `reservations` → `tables` (mesa asignada)
- `contact_messages` → `users` (respondido por)
- `orders` → `order_items` (items del pedido)

## 🔧 APIs Disponibles

### Endpoints Principales

#### Menú
```
GET /php/get_menu.php
GET /php/get_menu.php?category=entradas
GET /php/get_menu.php?vegetarian=true
```

#### Reservas
```
POST /php/process_reservation.php
GET /php/get_available_slots.php?date=2025-01-08
```

#### Respuestas JSON
```json
{
  "success": true,
  "message": "Operación exitosa",
  "data": { ... }
}
```

## 🎨 Personalización

### Colores
Editar en `css/style.css`:
```css
:root {
  --primary-color: #d4af37;    /* Dorado */
  --secondary-color: #333;      /* Gris oscuro */
  --accent-color: #f8f8f8;     /* Gris claro */
}
```

### Logo y Branding
1. Reemplazar imágenes en `assets/images/`
2. Actualizar textos en `index.html`
3. Modificar información en `php/config.php`

### Funcionalidades Adicionales
- Sistema de pedidos online
- Integración con pasarelas de pago
- Programa de lealtad
- Multiidioma
- Chat en vivo

## 🐛 Resolución de Problemas

### Problemas Comunes y Soluciones

#### ❌ Error de Prettier / Formato de Código
```
Problema: "npm no se reconoce" o errores de Prettier
Solución: Ver archivo PRETTIER_FIX.md para soluciones completas
- Opción 1: Instalar Node.js y npm
- Opción 2: Usar VS Code con extensión Prettier
- Opción 3: Los archivos ya están formateados manualmente
```

#### ❌ Error de Conexión a la BD
```
Problema: No se puede conectar a MySQL
Solución: Verificar credenciales en php/config.php
- Comprobar que MySQL esté ejecutándose
- Verificar usuario, contraseña y base de datos
- Importar schema.sql y sample_data.sql
```

#### ❌ Emails no se envían
```
Problema: Formularios no envían emails
Solución: Configurar SMTP o verificar función mail()
- Verificar configuración en php/email_functions.php
- Probar con servicios como SendGrid o Mailgun
```

#### ❌ Imágenes no cargan
```
Problema: Imágenes aparecen rotas
Solución: Verificar rutas y permisos
- Comprobar que assets/images/ existe
- Verificar permisos de directorio (755)
- Usar imágenes placeholder si es necesario
```

#### ❌ JavaScript no funciona
```
Problema: Funcionalidades no responden
Solución: Verificar consola del navegador (F12)
- Revisar errores en la consola
- Verificar que js/app.js se carga correctamente
- Comprobar que no hay conflictos de CSS
```

#### ❌ Modal de autenticación no aparece
```
Problema: Modal no se muestra o aparece borroso
Solución: Ya está solucionado en la versión actual
- CSS optimizado con !important
- Z-index alto (999999)
- Filtros eliminados
```

## 🔒 Consideraciones de Seguridad

### Implementadas
- ✅ Prepared Statements (SQL)
- ✅ Input Sanitization
- ✅ XSS Protection
- ✅ Error Handling
- ✅ Data Validation

### Recomendaciones Adicionales
- 🔐 Implementar HTTPS
- 🛡️ Agregar rate limiting
- 🔑 Usar contraseñas seguras
- 📝 Auditoría de logs
- 🔄 Backups regulares

## 📈 Performance

### Optimizaciones Incluidas
- ⚡ CSS/JS minificados (en producción)
- 🖼️ Lazy loading de imágenes
- 💾 Caché de consultas DB
- 📱 Imágenes responsivas
- 🗜️ Compresión GZIP

### Métricas Target
- 📊 Lighthouse Score: 90+
- ⏱️ Tiempo de carga: <3s
- 📱 Mobile-friendly: 100%
- ♿ Accesibilidad: A++

## 🤝 Contribuir

1. Fork el proyecto
2. Crear una rama (`git checkout -b feature/nueva-caracteristica`)
3. Commit cambios (`git commit -am 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Crear Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo `LICENSE` para detalles.

## 👥 Soporte

Para soporte técnico:
- 📧 Email: soporte@saboryrtradicion.com
- 💬 Issues: GitHub Issues
- 📖 Documentación: Wiki del proyecto

## 🗺️ Roadmap

### Versión 2.0
- [ ] Sistema de pedidos online
- [ ] Integración con delivery
- [ ] App móvil nativa
- [ ] Dashboard analytics
- [ ] Integración redes sociales

### Versión 1.5
- [ ] Chat en tiempo real
- [ ] Notificaciones push
- [ ] Sistema de reseñas
- [ ] Programa de puntos
- [ ] Multi-restaurante

---

**Desarrollado con ❤️ para restaurantes que valoran la calidad y la tradición**
