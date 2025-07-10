#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Servidor local simple para el restaurante
Compatible con Python 3.x
"""

import http.server
import socketserver
import json
import urllib.parse
import os
from datetime import datetime
import random

class RestaurantHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=os.getcwd(), **kwargs)
    
    def do_GET(self):
        if self.path == '/':
            self.path = '/index.html'
        
        # Manejar endpoints de la API
        if self.path.startswith('/php/get_menu.php'):
            self.serve_menu()
        elif self.path.startswith('/php/tracking.php'):
            self.serve_tracking()
        elif self.path.startswith('/php/get_available_slots.php'):
            self.serve_slots()
        else:
            # Servir archivos estáticos
            super().do_GET()
    
    def do_POST(self):
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length).decode('utf-8')
        
        if self.path == '/php/auth.php':
            self.handle_auth(post_data)
        elif self.path == '/php/orders.php':
            self.handle_orders(post_data)
        elif self.path == '/php/process_reservation.php':
            self.handle_reservation(post_data)
        else:
            self.send_error(404)
    
    def serve_menu(self):
        menu_data = {
            "entradas": [
                {
                    "id": 1,
                    "nombre": "Ceviche de Pescado",
                    "descripcion": "Pescado fresco marinado en limón con cebolla y ají",
                    "precio": 25.00,
                    "imagen": "assets/images/ceviche.jpg",
                    "disponible": True
                },
                {
                    "id": 2,
                    "nombre": "Causa Limeña",
                    "descripcion": "Papa amarilla con pollo, palta y mayonesa",
                    "precio": 18.00,
                    "imagen": "assets/images/causa.jpg",
                    "disponible": True
                }
            ],
            "principales": [
                {
                    "id": 3,
                    "nombre": "Lomo Saltado",
                    "descripcion": "Carne de res saltada con cebolla, tomate y papas fritas",
                    "precio": 32.00,
                    "imagen": "assets/images/lomo-saltado.jpg",
                    "disponible": True
                },
                {
                    "id": 4,
                    "nombre": "Arroz con Pollo",
                    "descripcion": "Arroz cocido con pollo, verduras y culantro",
                    "precio": 28.00,
                    "imagen": "assets/images/arroz-pollo.jpg",
                    "disponible": True
                }
            ],
            "bebidas": [
                {
                    "id": 5,
                    "nombre": "Chicha Morada",
                    "descripcion": "Bebida tradicional de maíz morado",
                    "precio": 8.00,
                    "imagen": "assets/images/chicha.jpg",
                    "disponible": True
                },
                {
                    "id": 6,
                    "nombre": "Pisco Sour",
                    "descripcion": "Cóctel tradicional peruano",
                    "precio": 15.00,
                    "imagen": "assets/images/pisco-sour.jpg",
                    "disponible": True
                }
            ],
            "postres": [
                {
                    "id": 7,
                    "nombre": "Suspiro a la Limeña",
                    "descripcion": "Postre cremoso con merengue",
                    "precio": 12.00,
                    "imagen": "assets/images/suspiro.jpg",
                    "disponible": True
                },
                {
                    "id": 8,
                    "nombre": "Tres Leches",
                    "descripcion": "Torta empapada en tres tipos de leche",
                    "precio": 14.00,
                    "imagen": "assets/images/tres-leches.jpg",
                    "disponible": True
                }
            ]
        }
        
        self.send_json_response(menu_data)
    
    def serve_tracking(self):
        query = urllib.parse.urlparse(self.path).query
        params = urllib.parse.parse_qs(query)
        tracking_code = params.get('code', [''])[0]
        
        response = {
            "success": True,
            "order": {
                "tracking_code": tracking_code,
                "status": "en_camino",
                "estimated_time": "25 minutos",
                "steps": [
                    {"status": "confirmado", "time": "18:30", "completed": True},
                    {"status": "preparando", "time": "18:35", "completed": True},
                    {"status": "en_camino", "time": "19:00", "completed": True},
                    {"status": "entregado", "time": "19:25", "completed": False}
                ]
            }
        }
        
        self.send_json_response(response)
    
    def serve_slots(self):
        slots = []
        # Generar horarios disponibles
        for hour in range(12, 23):
            for minute in [0, 30]:
                time_string = f"{hour:02d}:{minute:02d}"
                slots.append({
                    "time": time_string,
                    "available": random.random() > 0.3  # 70% disponibilidad
                })
        
        response = {
            "success": True,
            "slots": slots
        }
        
        self.send_json_response(response)
    
    def handle_auth(self, post_data):
        try:
            data = urllib.parse.parse_qs(post_data)
            action = data.get('action', [''])[0]
            email = data.get('email', [''])[0]
            password = data.get('password', [''])[0]
            name = data.get('name', [''])[0]
            
            if action == 'login':
                if email == 'demo@ejemplo.com' and password == 'demo123':
                    response = {
                        "success": True,
                        "user": {
                            "id": 1,
                            "name": "Usuario Demo",
                            "email": "demo@ejemplo.com"
                        },
                        "token": "demo_token_123"
                    }
                else:
                    response = {
                        "success": False,
                        "message": "Credenciales incorrectas"
                    }
            elif action == 'register':
                response = {
                    "success": True,
                    "message": "Usuario registrado exitosamente",
                    "user": {
                        "id": 2,
                        "name": name,
                        "email": email
                    }
                }
            else:
                response = {"success": False, "message": "Acción no válida"}
                
            self.send_json_response(response)
            
        except Exception as e:
            self.send_json_response({"success": False, "message": str(e)})
    
    def handle_orders(self, post_data):
        try:
            data = urllib.parse.parse_qs(post_data)
            action = data.get('action', [''])[0]
            
            if action == 'create':
                order_id = random.randint(1000, 9999)
                response = {
                    "success": True,
                    "order_id": order_id,
                    "message": "Pedido creado exitosamente",
                    "tracking_code": f"TRK{order_id}"
                }
            elif action == 'list':
                response = {
                    "success": True,
                    "orders": [
                        {
                            "id": 1001,
                            "total": 65.00,
                            "status": "preparando",
                            "date": "2024-01-15 18:30:00",
                            "items": [
                                {"name": "Lomo Saltado", "quantity": 1, "price": 32.00},
                                {"name": "Ceviche de Pescado", "quantity": 1, "price": 25.00},
                                {"name": "Chicha Morada", "quantity": 1, "price": 8.00}
                            ]
                        }
                    ]
                }
            else:
                response = {"success": False, "message": "Acción no válida"}
                
            self.send_json_response(response)
            
        except Exception as e:
            self.send_json_response({"success": False, "message": str(e)})
    
    def handle_reservation(self, post_data):
        try:
            data = urllib.parse.parse_qs(post_data)
            response = {
                "success": True,
                "message": "Reserva confirmada exitosamente",
                "reservation_id": random.randint(5000, 9999)
            }
            
            self.send_json_response(response)
            
        except Exception as e:
            self.send_json_response({"success": False, "message": str(e)})
    
    def send_json_response(self, data):
        self.send_response(200)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
        
        json_data = json.dumps(data, ensure_ascii=False, indent=2)
        self.wfile.write(json_data.encode('utf-8'))
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

def run_server(port=8000):
    try:
        with socketserver.TCPServer(("", port), RestaurantHandler) as httpd:
            print(f"🚀 Servidor iniciado en http://localhost:{port}")
            print(f"📁 Sirviendo archivos desde: {os.getcwd()}")
            print("🔧 Endpoints disponibles:")
            print("   - GET  /")
            print("   - GET  /php/get_menu.php")
            print("   - POST /php/auth.php")
            print("   - POST /php/orders.php")
            print("   - GET  /php/tracking.php")
            print("   - GET  /php/get_available_slots.php")
            print("   - POST /php/process_reservation.php")
            print("\n✅ Presiona Ctrl+C para detener el servidor")
            
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n🛑 Servidor detenido")
    except OSError as e:
        if e.errno == 10048:  # Address already in use
            print(f"❌ Error: Puerto {port} ya está en uso")
            print("💡 Intenta con otro puerto o cierra la aplicación que lo está usando")
        else:
            print(f"❌ Error: {e}")

if __name__ == "__main__":
    run_server()
