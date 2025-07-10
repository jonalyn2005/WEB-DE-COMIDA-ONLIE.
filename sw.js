// sw.js - Service Worker para cache offline y mejor rendimiento

const CACHE_NAME = 'restaurante-sabor-v1.0.0';
const STATIC_CACHE = 'static-v1';
const DYNAMIC_CACHE = 'dynamic-v1';
const IMAGE_CACHE = 'images-v1';

// Recursos estáticos para cache
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/css/style.css',
    '/css/responsive.css',
    '/js/main.js',
    '/js/menu.js',
    '/js/auth.js',
    '/js/payments.js',
    '/js/performance.js',
    '/js/reservations.js',
    '/assets/images/placeholder.jpg',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css'
];

// URLs de API para cache dinámico
const DYNAMIC_URLS = [
    '/php/get_menu.php',
    '/php/auth.php',
    '/php/orders.php',
    '/php/tracking.php'
];

// Instalar Service Worker
self.addEventListener('install', function(event) {
    console.log('SW: Installing...');
    
    event.waitUntil(
        Promise.all([
            // Cache estático
            caches.open(STATIC_CACHE).then(function(cache) {
                console.log('SW: Caching static assets');
                return cache.addAll(STATIC_ASSETS);
            }),
            
            // Cache de imágenes
            caches.open(IMAGE_CACHE).then(function(cache) {
                console.log('SW: Image cache ready');
                return cache;
            }),
            
            // Cache dinámico
            caches.open(DYNAMIC_CACHE).then(function(cache) {
                console.log('SW: Dynamic cache ready');
                return cache;
            })
        ]).then(function() {
            console.log('SW: Installation complete');
            return self.skipWaiting();
        })
    );
});

// Activar Service Worker
self.addEventListener('activate', function(event) {
    console.log('SW: Activating...');
    
    event.waitUntil(
        // Limpiar caches antiguos
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames.map(function(cacheName) {
                    if (cacheName !== STATIC_CACHE && 
                        cacheName !== DYNAMIC_CACHE && 
                        cacheName !== IMAGE_CACHE) {
                        console.log('SW: Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(function() {
            console.log('SW: Activation complete');
            return self.clients.claim();
        })
    );
});

// Interceptar requests
self.addEventListener('fetch', function(event) {
    const request = event.request;
    const url = new URL(request.url);
    
    // Solo manejar requests GET
    if (request.method !== 'GET') {
        return;
    }
    
    // Estrategia basada en el tipo de recurso
    if (isImageRequest(request)) {
        event.respondWith(handleImageRequest(request));
    } else if (isStaticAsset(request)) {
        event.respondWith(handleStaticAsset(request));
    } else if (isAPIRequest(request)) {
        event.respondWith(handleAPIRequest(request));
    } else {
        event.respondWith(handleGenericRequest(request));
    }
});

// Determinar si es una imagen
function isImageRequest(request) {
    return request.destination === 'image' || 
           request.url.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i);
}

// Determinar si es un asset estático
function isStaticAsset(request) {
    return STATIC_ASSETS.some(asset => request.url.includes(asset)) ||
           request.url.match(/\.(css|js|woff|woff2|ttf|eot)$/i);
}

// Determinar si es una petición de API
function isAPIRequest(request) {
    return request.url.includes('/php/') ||
           DYNAMIC_URLS.some(url => request.url.includes(url));
}

// Manejar imágenes - Cache First con fallback
function handleImageRequest(request) {
    return caches.open(IMAGE_CACHE).then(function(cache) {
        return cache.match(request).then(function(cachedResponse) {
            if (cachedResponse) {
                // Actualizar en background si es necesario
                updateImageInBackground(request, cache);
                return cachedResponse;
            }
            
            // Fetch y cache
            return fetch(request).then(function(networkResponse) {
                if (networkResponse.ok) {
                    cache.put(request, networkResponse.clone());
                }
                return networkResponse;
            }).catch(function() {
                // Fallback a imagen placeholder
                return cache.match('/assets/images/placeholder.jpg');
            });
        });
    });
}

// Actualizar imagen en background
function updateImageInBackground(request, cache) {
    fetch(request).then(function(networkResponse) {
        if (networkResponse.ok) {
            cache.put(request, networkResponse.clone());
        }
    }).catch(function() {
        // Fallo silencioso en background update
    });
}

// Manejar assets estáticos - Cache First
function handleStaticAsset(request) {
    return caches.open(STATIC_CACHE).then(function(cache) {
        return cache.match(request).then(function(cachedResponse) {
            if (cachedResponse) {
                return cachedResponse;
            }
            
            return fetch(request).then(function(networkResponse) {
                if (networkResponse.ok) {
                    cache.put(request, networkResponse.clone());
                }
                return networkResponse;
            });
        });
    });
}

// Manejar peticiones de API - Network First con cache fallback
function handleAPIRequest(request) {
    return caches.open(DYNAMIC_CACHE).then(function(cache) {
        return fetch(request).then(function(networkResponse) {
            // Solo cachear respuestas exitosas
            if (networkResponse.ok && request.method === 'GET') {
                // No cachear respuestas de autenticación sensibles
                if (!request.url.includes('auth.php') || 
                    request.url.includes('validate')) {
                    cache.put(request, networkResponse.clone());
                }
            }
            return networkResponse;
        }).catch(function() {
            // Fallback a cache si la red falla
            return cache.match(request).then(function(cachedResponse) {
                if (cachedResponse) {
                    return cachedResponse;
                }
                // Si no hay cache, retornar respuesta offline
                return createOfflineResponse(request);
            });
        });
    });
}

// Manejar requests genéricos
function handleGenericRequest(request) {
    return fetch(request).catch(function() {
        // Para páginas HTML, mostrar página offline
        if (request.headers.get('accept').includes('text/html')) {
            return caches.match('/offline.html') || 
                   createOfflineHTMLResponse();
        }
        return new Response('Offline', { status: 503 });
    });
}

// Crear respuesta offline para API
function createOfflineResponse(request) {
    if (request.url.includes('get_menu.php')) {
        return new Response(JSON.stringify({
            success: false,
            message: 'Sin conexión. Mostrando datos en cache.',
            offline: true,
            data: []
        }), {
            headers: { 'Content-Type': 'application/json' }
        });
    }
    
    return new Response(JSON.stringify({
        success: false,
        message: 'Sin conexión a internet',
        offline: true
    }), {
        headers: { 'Content-Type': 'application/json' }
    });
}

// Crear página HTML offline
function createOfflineHTMLResponse() {
    const offlineHTML = `
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Sin Conexión - Restaurante Sabor & Tradición</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    text-align: center;
                    padding: 50px 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    min-height: 100vh;
                    margin: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .offline-container {
                    background: rgba(255, 255, 255, 0.1);
                    padding: 40px;
                    border-radius: 20px;
                    backdrop-filter: blur(10px);
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
                }
                .offline-icon {
                    font-size: 4rem;
                    margin-bottom: 20px;
                }
                h1 { margin-bottom: 20px; }
                p { margin-bottom: 30px; line-height: 1.6; }
                .retry-btn {
                    background: #d4af37;
                    color: white;
                    padding: 12px 30px;
                    border: none;
                    border-radius: 25px;
                    cursor: pointer;
                    font-size: 1rem;
                    transition: all 0.3s ease;
                }
                .retry-btn:hover {
                    background: #b8941f;
                    transform: translateY(-2px);
                }
            </style>
        </head>
        <body>
            <div class="offline-container">
                <div class="offline-icon">🍽️</div>
                <h1>Sin Conexión</h1>
                <p>No hay conexión a internet en este momento.<br>
                   Por favor, verifica tu conexión e intenta nuevamente.</p>
                <button class="retry-btn" onclick="window.location.reload()">
                    Intentar de Nuevo
                </button>
            </div>
        </body>
        </html>
    `;
    
    return new Response(offlineHTML, {
        headers: { 'Content-Type': 'text/html' }
    });
}

// Manejar mensajes del cliente
self.addEventListener('message', function(event) {
    const message = event.data;
    
    switch (message.action) {
        case 'skipWaiting':
            self.skipWaiting();
            break;
            
        case 'clearCache':
            clearAllCaches().then(function() {
                event.ports[0].postMessage({ success: true });
            });
            break;
            
        case 'getCacheStatus':
            getCacheStatus().then(function(status) {
                event.ports[0].postMessage(status);
            });
            break;
    }
});

// Limpiar todos los caches
function clearAllCaches() {
    return caches.keys().then(function(cacheNames) {
        return Promise.all(
            cacheNames.map(function(cacheName) {
                return caches.delete(cacheName);
            })
        );
    });
}

// Obtener estado del cache
function getCacheStatus() {
    return Promise.all([
        caches.open(STATIC_CACHE).then(cache => cache.keys()),
        caches.open(DYNAMIC_CACHE).then(cache => cache.keys()),
        caches.open(IMAGE_CACHE).then(cache => cache.keys())
    ]).then(function([staticKeys, dynamicKeys, imageKeys]) {
        return {
            static: staticKeys.length,
            dynamic: dynamicKeys.length,
            images: imageKeys.length,
            total: staticKeys.length + dynamicKeys.length + imageKeys.length
        };
    });
}

// Notificaciones push (para futuras implementaciones)
self.addEventListener('push', function(event) {
    if (event.data) {
        const data = event.data.json();
        
        const options = {
            body: data.body,
            icon: '/assets/images/icon-192.png',
            badge: '/assets/images/badge-72.png',
            vibrate: [200, 100, 200],
            data: {
                url: data.url || '/'
            },
            actions: [
                {
                    action: 'open',
                    title: 'Ver Pedido'
                },
                {
                    action: 'close',
                    title: 'Cerrar'
                }
            ]
        };
        
        event.waitUntil(
            self.registration.showNotification(data.title, options)
        );
    }
});

// Manejar clicks en notificaciones
self.addEventListener('notificationclick', function(event) {
    event.notification.close();
    
    if (event.action === 'open') {
        event.waitUntil(
            clients.openWindow(event.notification.data.url)
        );
    }
});

// Sincronización en background
self.addEventListener('sync', function(event) {
    if (event.tag === 'background-sync') {
        event.waitUntil(doBackgroundSync());
    }
});

// Sincronización en background
function doBackgroundSync() {
    // Aquí se pueden sincronizar datos pendientes
    console.log('SW: Background sync');
    return Promise.resolve();
}
