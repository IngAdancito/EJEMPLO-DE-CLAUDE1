# TechStore Pro — E-Commerce de Tecnología

E-commerce completo de productos tecnológicos construido con HTML, CSS y JavaScript vanilla. Arquitectura modular, dark mode, completamente funcional con datos simulados.

## Estructura del proyecto

```
proyecto/
├── index.html                  # Dashboard principal (tienda)
├── pages/
│   ├── producto.html           # Detalle de producto
│   ├── carrito.html            # Carrito de compras
│   ├── checkout.html           # Proceso de pago (3 pasos)
│   └── confirmacion.html       # Confirmación de pedido
├── css/
│   ├── global.css              # Variables, reset, navbar, notificaciones
│   ├── dashboard.css           # Hero, filtros, grid de productos
│   ├── producto.css            # Página de detalle
│   ├── carrito.css             # Carrito
│   └── checkout.css            # Checkout + tarjeta 3D
└── js/
    ├── data/
    │   └── productos.js        # 16 productos tecnológicos con datos reales
    ├── utils/
    │   ├── storage.js          # LocalStorage (carrito y pedidos)
    │   └── helpers.js          # Formateo, utilidades
    ├── components/
    │   ├── carrito-state.js    # Estado global del carrito
    │   ├── notificacion.js     # Sistema de toasts
    │   └── navbar.js           # Barra de navegación dinámica
    └── pages/
        ├── dashboard.js        # Filtros, búsqueda, render de productos
        ├── producto.js         # Galería, cantidad, detalle
        ├── carrito.js          # Gestión de ítems, cupones
        └── checkout.js         # Wizard de pago, tarjeta 3D
```

## Funcionalidades

- **Dashboard**: búsqueda en vivo, filtros por categoría, rango de precio, ordenación
- **Producto**: galería de imágenes, especificaciones técnicas, cantidad, productos relacionados
- **Carrito**: agregar/quitar/modificar cantidades, código de cupón, envío gratis +$500
- **Checkout**: wizard 3 pasos, tarjeta 3D interactiva, PayPal simulado, transferencia bancaria
- **Confirmación**: número de pedido, estado de entrega, datos del pedido
- **Persistencia**: carrito y pedidos guardados en localStorage

## Categorías de productos

Smartphones, Laptops, Audio, Tablets, Wearables, Consolas, Cámaras, Accesorios, Drones

## Cupones de descuento disponibles

| Código     | Descuento |
|------------|-----------|
| TECHPRO10  | 10%       |
| BIENVENIDO | 15%       |
| SUMMER20   | 20%       |
| FLASH5     | 5%        |

## Cómo abrir

Abre `index.html` directamente en el navegador. No requiere servidor.
