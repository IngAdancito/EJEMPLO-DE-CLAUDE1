window.TIENDA = window.TIENDA || {};

window.TIENDA.productos = [
  {
    id: 1,
    nombre: "iPhone 15 Pro Max",
    categoria: "smartphones",
    precio: 1199,
    precioOriginal: 1399,
    descripcion: "El iPhone más avanzado con chip A17 Pro de 3nm, sistema de cámara pro de 48MP con zoom óptico 5x, cuerpo de titanio grado aeroespacial y pantalla Super Retina XDR ProMotion de 6.7\". Diseñado para los que exigen lo mejor.",
    imagen: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80",
    rating: 4.8,
    reviews: 2847,
    stock: 15,
    badge: "Más vendido",
    nuevo: false,
    specs: {
      "Chip": "A17 Pro (3nm)",
      "Pantalla": "6.7\" Super Retina XDR 120Hz",
      "Cámara principal": "48MP f/1.78",
      "Batería": "Hasta 29h reproducción video",
      "Almacenamiento": "256GB",
      "Material": "Titanio grado aeroespacial"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80",
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&q=80"
    ]
  },
  {
    id: 2,
    nombre: "Samsung Galaxy S24 Ultra",
    categoria: "smartphones",
    precio: 1099,
    precioOriginal: 1249,
    descripcion: "El Galaxy S24 Ultra integra IA generativa con Galaxy AI, cámara de 200MP, S Pen incorporado y pantalla Dynamic AMOLED 2X de 6.8\" con brillo máximo de 2600 nits. Productividad y creatividad sin límites.",
    imagen: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80",
    rating: 4.7,
    reviews: 1923,
    stock: 20,
    badge: "Galaxy AI",
    nuevo: true,
    specs: {
      "Procesador": "Snapdragon 8 Gen 3",
      "Pantalla": "6.8\" Dynamic AMOLED 2X 120Hz",
      "Cámara": "200MP + 50MP + 12MP + 10MP",
      "Batería": "5000mAh + carga 45W",
      "RAM": "12GB",
      "Almacenamiento": "256GB"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80",
      "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&q=80",
      "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=500&q=80"
    ]
  },
  {
    id: 3,
    nombre: "MacBook Pro M3 14\"",
    categoria: "laptops",
    precio: 2499,
    precioOriginal: 2699,
    descripcion: "El MacBook Pro con chip M3 redefine el rendimiento portátil. Hasta 22h de batería, pantalla Liquid Retina XDR de 14\" con Promotion 120Hz, y el motor de medios más avanzado de Apple. Para profesionales que no se conforman.",
    imagen: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80",
    rating: 4.9,
    reviews: 3102,
    stock: 8,
    badge: "Top Rendimiento",
    nuevo: false,
    specs: {
      "Chip": "Apple M3 Pro",
      "Pantalla": "14.2\" Liquid Retina XDR 120Hz",
      "RAM": "18GB unificada",
      "Almacenamiento": "512GB SSD",
      "Batería": "Hasta 22h",
      "Puertos": "3x Thunderbolt 4, HDMI, SD"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&q=80"
    ]
  },
  {
    id: 4,
    nombre: "Dell XPS 15 OLED",
    categoria: "laptops",
    precio: 1799,
    precioOriginal: 1999,
    descripcion: "El Dell XPS 15 OLED combina la elegancia ultradelgada con potencia extrema. Pantalla OLED 3.5K de 120Hz con cobertura DCI-P3 del 100%, procesador Intel Core i9 de 13ª generación y RTX 4060 para creación de contenido profesional.",
    imagen: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80",
    rating: 4.6,
    reviews: 876,
    stock: 12,
    badge: "OLED",
    nuevo: false,
    specs: {
      "Procesador": "Intel Core i9-13900H",
      "GPU": "NVIDIA RTX 4060 8GB",
      "Pantalla": "15.6\" OLED 3.5K 120Hz",
      "RAM": "32GB DDR5",
      "Almacenamiento": "1TB NVMe SSD",
      "Batería": "86Whr"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80",
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&q=80"
    ]
  },
  {
    id: 5,
    nombre: "Sony WH-1000XM5",
    categoria: "audio",
    precio: 349,
    precioOriginal: 399,
    descripcion: "Los mejores auriculares con cancelación de ruido del mercado. 8 micrófonos con procesadores duales, hasta 30h de batería, audio Hi-Res inalámbrico con LDAC y diseño ultraligero de 250g. Silencio perfecto, en cualquier lugar.",
    imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    rating: 4.8,
    reviews: 4521,
    stock: 30,
    badge: "Mejor valorado",
    nuevo: false,
    specs: {
      "Cancelación de ruido": "Dual Noise Sensor + 8 micrófonos",
      "Batería": "30h (ANC activado)",
      "Carga": "3h completa, 3 min = 3h",
      "Conexión": "Bluetooth 5.2 Multipoint",
      "Codec": "LDAC, AAC, SBC",
      "Peso": "250g"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&q=80"
    ]
  },
  {
    id: 6,
    nombre: "AirPods Pro 2ª Gen",
    categoria: "audio",
    precio: 249,
    precioOriginal: 279,
    descripcion: "Los AirPods Pro de segunda generación llevan el audio adaptativo al siguiente nivel con el chip H2. Cancelación de ruido activa 2x más potente, audio espacial personalizado y hasta 30h de batería con el estuche MagSafe.",
    imagen: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
    rating: 4.7,
    reviews: 6234,
    stock: 45,
    badge: "Apple",
    nuevo: false,
    specs: {
      "Chip": "Apple H2",
      "ANC": "2x más potente que gen 1",
      "Batería": "6h + 24h (estuche)",
      "Resistencia": "IP54",
      "Audio": "Espacial personalizado",
      "Conexión": "Bluetooth 5.3"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
      "https://images.unsplash.com/photo-1606741965326-cb990ae01bb2?w=500&q=80",
      "https://images.unsplash.com/photo-1631176093617-6a1e4e4d9e91?w=500&q=80"
    ]
  },
  {
    id: 7,
    nombre: "iPad Pro M2 12.9\"",
    categoria: "tablets",
    precio: 1099,
    precioOriginal: 1199,
    descripcion: "El iPad Pro con chip M2 ofrece un rendimiento similar al de una computadora de escritorio en un diseño ultradelgado. Pantalla Liquid Retina XDR con miniLED, conectividad Thunderbolt 4 y soporte para Apple Pencil hover.",
    imagen: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&q=80",
    rating: 4.8,
    reviews: 1567,
    stock: 10,
    badge: "Pro",
    nuevo: false,
    specs: {
      "Chip": "Apple M2",
      "Pantalla": "12.9\" Liquid Retina XDR",
      "RAM": "8GB",
      "Almacenamiento": "256GB",
      "Conectividad": "Thunderbolt 4 / USB 4",
      "Cámara": "12MP Wide + 10MP Ultra Wide"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&q=80",
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&q=80",
      "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=500&q=80"
    ]
  },
  {
    id: 8,
    nombre: "Samsung Galaxy Tab S9 Ultra",
    categoria: "tablets",
    precio: 899,
    precioOriginal: 1099,
    descripcion: "La Galaxy Tab S9 Ultra domina con su pantalla Dynamic AMOLED 2X de 14.6\", el mayor panel AMOLED en una tablet Samsung. S Pen incluido, diseño delgado de 5.5mm y resistencia IP68. La tablet para los más exigentes.",
    imagen: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&q=80",
    rating: 4.5,
    reviews: 892,
    stock: 7,
    badge: "Oferta",
    nuevo: true,
    specs: {
      "Procesador": "Snapdragon 8 Gen 2",
      "Pantalla": "14.6\" Dynamic AMOLED 2X 120Hz",
      "RAM": "12GB",
      "Almacenamiento": "256GB + microSD",
      "Batería": "11200mAh",
      "Resistencia": "IP68"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&q=80",
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&q=80",
      "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=500&q=80"
    ]
  },
  {
    id: 9,
    nombre: "Apple Watch Ultra 2",
    categoria: "wearables",
    precio: 799,
    precioOriginal: 899,
    descripcion: "El Apple Watch Ultra 2 está diseñado para atletas y aventureros extremos. Caja de titanio aeroespacial, pantalla más brillante de Apple Watch (3000 nits), GPS de doble frecuencia L1/L5 y batería para 60h en modo Bajo consumo.",
    imagen: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    rating: 4.7,
    reviews: 1203,
    stock: 18,
    badge: "Ultra",
    nuevo: false,
    specs: {
      "Chip": "S9 SiP dual-core",
      "Pantalla": "49mm LTPO OLED 3000 nits",
      "GPS": "Doble frecuencia L1/L5",
      "Batería": "Hasta 60h modo bajo consumo",
      "Resistencia": "100m agua, MIL-STD-810H",
      "Material": "Titanio aeroespacial"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=500&q=80",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80"
    ]
  },
  {
    id: 10,
    nombre: "PlayStation 5 Slim",
    categoria: "consolas",
    precio: 499,
    precioOriginal: 549,
    descripcion: "La PS5 Slim es 30% más compacta que la PS5 original manteniendo el mismo rendimiento brutal: SSD ultrarrápido de 825GB, gráficos 4K a 120fps, audio 3D Tempest y el revolucionario DualSense con retroalimentación háptica.",
    imagen: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500&q=80",
    rating: 4.9,
    reviews: 8901,
    stock: 5,
    badge: "Imprescindible",
    nuevo: true,
    specs: {
      "CPU": "AMD Zen 2, 8 cores 3.5GHz",
      "GPU": "AMD RDNA 2, 10.28 TFLOPS",
      "Resolución": "4K a 120fps, 8K compatible",
      "SSD": "825GB NVMe personalizado",
      "RAM": "16GB GDDR6",
      "Audio": "Tempest 3D AudioTech"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500&q=80",
      "https://images.unsplash.com/photo-1626525434900-b294ed303d7c?w=500&q=80",
      "https://images.unsplash.com/photo-1622297845775-5ff3fef71d13?w=500&q=80"
    ]
  },
  {
    id: 11,
    nombre: "Nintendo Switch OLED",
    categoria: "consolas",
    precio: 349,
    precioOriginal: 349,
    descripcion: "La Nintendo Switch OLED eleva la experiencia portátil con una pantalla OLED vibrante de 7\", base con puerto LAN integrado, 64GB de almacenamiento interno y altavoces mejorados. Juega en casa o en cualquier lugar.",
    imagen: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=500&q=80",
    rating: 4.8,
    reviews: 5432,
    stock: 22,
    badge: "Portátil",
    nuevo: false,
    specs: {
      "Pantalla": "7\" OLED multi-touch",
      "Almacenamiento": "64GB + microSD",
      "Batería": "4.5-9h (portátil)",
      "Resolución TV": "1080p",
      "Base": "Puerto LAN integrado",
      "Controles": "Joy-Con desmontables"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=500&q=80",
      "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=500&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80"
    ]
  },
  {
    id: 12,
    nombre: "GoPro HERO 12 Black",
    categoria: "camaras",
    precio: 399,
    precioOriginal: 449,
    descripcion: "La GoPro HERO12 Black captura video 5.3K con HDR increíble, fotos de 27MP y transmisión en vivo a 1080p. HyperSmooth 6.0 elimina vibraciones extremas. Resistente al agua hasta 10m sin carcasa. Inmortaliza cada aventura.",
    imagen: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&q=80",
    rating: 4.6,
    reviews: 2310,
    stock: 28,
    badge: "Acción",
    nuevo: false,
    specs: {
      "Video": "5.3K60 + 4K120 + 2.7K240",
      "Foto": "27MP RAW",
      "Estabilización": "HyperSmooth 6.0",
      "Resistencia": "IP68 10m sin carcasa",
      "Batería": "Enduro 1720mAh",
      "Transmisión": "1080p60 en vivo"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&q=80",
      "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=500&q=80",
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80"
    ]
  },
  {
    id: 13,
    nombre: "Sony Alpha A7 IV",
    categoria: "camaras",
    precio: 2499,
    precioOriginal: 2799,
    descripcion: "La Sony Alpha A7 IV combina fotografía y video de nivel profesional en un cuerpo compacto. Sensor BSI CMOS de 33MP, enfoque automático con IA en tiempo real, video 4K 60fps 10-bit y estabilización de 5.5 pasos para capturas perfectas.",
    imagen: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80",
    rating: 4.9,
    reviews: 1087,
    stock: 6,
    badge: "Profesional",
    nuevo: false,
    specs: {
      "Sensor": "BSI CMOS 33MP full-frame",
      "AF": "759 puntos fase + IA",
      "Video": "4K 60fps 10-bit S-Log",
      "Estabilización": "5.5 pasos IBIS",
      "Ráfaga": "10 fps mecánica",
      "Pantalla": "3\" 1.03M dots articulada"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&q=80",
      "https://images.unsplash.com/photo-1471897488648-5eae4ac6686b?w=500&q=80"
    ]
  },
  {
    id: 14,
    nombre: "Logitech MX Master 3S",
    categoria: "accesorios",
    precio: 99,
    precioOriginal: 119,
    descripcion: "El ratón MX Master 3S eleva la productividad a otro nivel. Rueda MagSpeed electromagnética ultrasilenciosa, seguimiento de 8000 DPI en cualquier superficie incluido vidrio, y el botón silencioso 90% más discreto. Ergonomía premium para jornadas largas.",
    imagen: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
    rating: 4.8,
    reviews: 7654,
    stock: 50,
    badge: null,
    nuevo: false,
    specs: {
      "Sensor": "Darkfield 8000 DPI",
      "Rueda": "MagSpeed electromagnética",
      "Batería": "500mAh, hasta 70 días",
      "Conexión": "Bluetooth + USB Logi Bolt",
      "Dispositivos": "Fácil switch 3 dispositivos",
      "Peso": "141g"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
      "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?w=500&q=80",
      "https://images.unsplash.com/photo-1615750173709-c40b1d23c456?w=500&q=80"
    ]
  },
  {
    id: 15,
    nombre: "ASUS ROG Swift 27\" 4K",
    categoria: "accesorios",
    precio: 699,
    precioOriginal: 849,
    descripcion: "El ASUS ROG Swift OLED PG27AQDM lleva el gaming competitivo a la cima. Panel OLED de 27\" con resolución QHD, tiempo de respuesta 0.03ms, 240Hz de refresco y cobertura DCI-P3 del 99%. Cada milisegundo cuenta.",
    imagen: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80",
    rating: 4.7,
    reviews: 1432,
    stock: 9,
    badge: "Gaming",
    nuevo: true,
    specs: {
      "Panel": "27\" QHD OLED",
      "Resolución": "2560x1440",
      "Tasa refresco": "240Hz",
      "Respuesta": "0.03ms GtG",
      "Color": "DCI-P3 99%",
      "HDR": "DisplayHDR True Black 400"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80",
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500&q=80",
      "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=500&q=80"
    ]
  },
  {
    id: 16,
    nombre: "DJI Mavic 3 Pro",
    categoria: "drones",
    precio: 2199,
    precioOriginal: 2399,
    descripcion: "El DJI Mavic 3 Pro es el primer drone de consumo con sistema de triple cámara Hasselblad. Sensor CMOS de 4/3\" con 20MP, teleobjetivo Medium 1/2\" y teleobjetivo Long 1/3\". Autonomía de 43 minutos y vídeo 5.1K. Cinematografía aérea profesional.",
    imagen: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500&q=80",
    rating: 4.8,
    reviews: 743,
    stock: 4,
    badge: "Pro",
    nuevo: true,
    specs: {
      "Cámara principal": "4/3\" CMOS 20MP Hasselblad",
      "Video": "5.1K DCI a 50fps",
      "Autonomía": "43 minutos",
      "Transmisión": "O3+ hasta 15km",
      "Obstáculos": "APAS 5.0 omni-direccional",
      "Peso": "895g"
    },
    imagenes: [
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500&q=80",
      "https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=500&q=80",
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=500&q=80"
    ]
  }
];

window.TIENDA.categorias = [
  {
    id: "todos",
    nombre: "Todos",
    icono: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>'
  },
  {
    id: "smartphones",
    nombre: "Smartphones",
    icono: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18" stroke-width="3"/></svg>'
  },
  {
    id: "laptops",
    nombre: "Laptops",
    icono: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>'
  },
  {
    id: "audio",
    nombre: "Audio",
    icono: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/></svg>'
  },
  {
    id: "tablets",
    nombre: "Tablets",
    icono: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18" stroke-width="3"/></svg>'
  },
  {
    id: "wearables",
    nombre: "Wearables",
    icono: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><polyline points="12 9 12 12 13.5 13.5"/><path d="M16.51 17.35l-.35 3.83a2 2 0 01-2 1.82H9.83a2 2 0 01-2-1.82l-.35-3.83m.01-10.7l.35-3.83A2 2 0 019.83 1h4.35a2 2 0 011.99 1.82l.35 3.83"/></svg>'
  },
  {
    id: "consolas",
    nombre: "Consolas",
    icono: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12C2 6.48 5.58 2 10 2h4c4.42 0 8 4.48 8 10s-3.58 10-8 10h-4C5.58 22 2 17.52 2 12z"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="16" cy="11" r="1" fill="currentColor"/><circle cx="18" cy="13" r="1" fill="currentColor"/></svg>'
  },
  {
    id: "camaras",
    nombre: "Cámaras",
    icono: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>'
  },
  {
    id: "accesorios",
    nombre: "Accesorios",
    icono: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="7"/><line x1="12" y1="2" x2="12" y2="10"/></svg>'
  },
  {
    id: "drones",
    nombre: "Drones",
    icono: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><circle cx="4.5" cy="4.5" r="1.5"/><circle cx="19.5" cy="4.5" r="1.5"/><circle cx="4.5" cy="19.5" r="1.5"/><circle cx="19.5" cy="19.5" r="1.5"/><line x1="6" y1="6" x2="9.5" y2="9.5"/><line x1="18" y1="6" x2="14.5" y2="9.5"/><line x1="6" y1="18" x2="9.5" y2="14.5"/><line x1="18" y1="18" x2="14.5" y2="14.5"/></svg>'
  }
];
