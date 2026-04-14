/* ============================================================
   DASHBOARD — Lógica principal de la tienda
   ============================================================ */

let filtroActivo = 'todos';
let precioMin = 0;
let precioMax = 2800;
let ordenActual = 'destacados';
let vistaActual = 'grid';
let busquedaActual = '';

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
  window.TIENDA.CarritoState.init();
  window.TIENDA.Notificacion.init();
  window.TIENDA.Navbar.render({ pagina: 'dashboard' });

  // Recuperar búsqueda de URL
  const buscarParam = window.TIENDA.Helpers.getParamUrl('buscar');
  if (buscarParam) {
    busquedaActual = buscarParam;
    const buscador = document.getElementById('buscador-global');
    if (buscador) buscador.value = buscarParam;
  }

  renderCategorias();
  renderProductos();
  initFiltros();
});

/* ---- Categorías ---- */
function renderCategorias() {
  const lista = document.getElementById('cat-list');
  if (!lista) return;

  const conteos = {};
  window.TIENDA.productos.forEach(p => {
    conteos[p.categoria] = (conteos[p.categoria] || 0) + 1;
  });
  const total = window.TIENDA.productos.length;

  lista.innerHTML = window.TIENDA.categorias.map(cat => `
    <button
      class="cat-btn ${filtroActivo === cat.id ? 'active' : ''}"
      onclick="filtrarCategoria('${cat.id}')"
    >
      <span class="cat-icono">${cat.icono}</span>
      ${cat.nombre}
      <span class="cat-count">${cat.id === 'todos' ? total : (conteos[cat.id] || 0)}</span>
    </button>
  `).join('');
}

/* ---- Filtros ---- */
function initFiltros() {
  const rangeMin = document.getElementById('precio-min');
  const rangeMax = document.getElementById('precio-max');
  const labelMin = document.getElementById('label-min');
  const labelMax = document.getElementById('label-max');
  const rangeFill = document.getElementById('range-fill');

  function actualizarRange() {
    let min = parseInt(rangeMin.value);
    let max = parseInt(rangeMax.value);
    if (min > max - 100) { rangeMin.value = max - 100; min = max - 100; }
    precioMin = min;
    precioMax = max;
    labelMin.textContent = '$' + min.toLocaleString();
    labelMax.textContent = '$' + max.toLocaleString();
    const pct1 = (min / 2800) * 100;
    const pct2 = (max / 2800) * 100;
    rangeFill.style.left = pct1 + '%';
    rangeFill.style.width = (pct2 - pct1) + '%';
    renderProductos();
  }

  if (rangeMin) rangeMin.addEventListener('input', actualizarRange);
  if (rangeMax) rangeMax.addEventListener('input', actualizarRange);
  actualizarRange();

  const selectOrden = document.getElementById('ordenar');
  if (selectOrden) {
    selectOrden.addEventListener('change', (e) => {
      ordenActual = e.target.value;
      renderProductos();
    });
  }

  ['cb-stock', 'cb-oferta', 'cb-nuevo'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', renderProductos);
  });

  // Búsqueda en navbar
  const buscadorNav = document.getElementById('buscador-global');
  if (buscadorNav) {
    buscadorNav.addEventListener('input', (e) => {
      busquedaActual = e.target.value.trim().toLowerCase();
      renderProductos();
    });
  }
}

function filtrarCategoria(id) {
  filtroActivo = id;
  renderCategorias();
  renderProductos();
}

function limpiarFiltros() {
  filtroActivo = 'todos';
  precioMin = 0;
  precioMax = 2800;
  ordenActual = 'destacados';
  busquedaActual = '';

  const rangeMin = document.getElementById('precio-min');
  const rangeMax = document.getElementById('precio-max');
  const rangeFill = document.getElementById('range-fill');
  if (rangeMin) rangeMin.value = 0;
  if (rangeMax) rangeMax.value = 2800;
  if (rangeFill) { rangeFill.style.left = '0%'; rangeFill.style.width = '100%'; }
  document.getElementById('label-min').textContent = '$0';
  document.getElementById('label-max').textContent = '$2,800';

  const selectOrden = document.getElementById('ordenar');
  if (selectOrden) selectOrden.value = 'destacados';

  const buscador = document.getElementById('buscador-global');
  if (buscador) buscador.value = '';

  ['cb-stock', 'cb-nuevo'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.checked = id === 'cb-stock';
  });
  const cbOferta = document.getElementById('cb-oferta');
  if (cbOferta) cbOferta.checked = false;

  renderCategorias();
  renderProductos();
  window.TIENDA.Notificacion.info('Filtros eliminados');
}

function setVista(v) {
  vistaActual = v;
  const grid = document.getElementById('productos-grid');
  const btnGrid = document.getElementById('btn-grid');
  const btnLista = document.getElementById('btn-lista');

  if (v === 'lista') {
    grid.classList.add('lista');
    btnGrid.classList.remove('active');
    btnLista.classList.add('active');
  } else {
    grid.classList.remove('lista');
    btnGrid.classList.add('active');
    btnLista.classList.remove('active');
  }
}

/* ---- Render productos ---- */
function getProductosFiltrados() {
  let lista = [...window.TIENDA.productos];

  // Categoría
  if (filtroActivo !== 'todos') {
    lista = lista.filter(p => p.categoria === filtroActivo);
  }

  // Precio
  lista = lista.filter(p => p.precio >= precioMin && p.precio <= precioMax);

  // Búsqueda
  if (busquedaActual) {
    lista = lista.filter(p =>
      p.nombre.toLowerCase().includes(busquedaActual) ||
      p.categoria.toLowerCase().includes(busquedaActual) ||
      p.descripcion.toLowerCase().includes(busquedaActual)
    );
  }

  // Checkboxes
  const cbOferta = document.getElementById('cb-oferta');
  if (cbOferta && cbOferta.checked) {
    lista = lista.filter(p => p.precioOriginal && p.precioOriginal > p.precio);
  }
  const cbNuevo = document.getElementById('cb-nuevo');
  if (cbNuevo && cbNuevo.checked) {
    lista = lista.filter(p => p.nuevo);
  }

  // Ordenar
  switch (ordenActual) {
    case 'precio-asc':  lista.sort((a, b) => a.precio - b.precio); break;
    case 'precio-desc': lista.sort((a, b) => b.precio - a.precio); break;
    case 'rating':      lista.sort((a, b) => b.rating - a.rating); break;
    case 'nuevos':      lista.sort((a, b) => (b.nuevo ? 1 : 0) - (a.nuevo ? 1 : 0)); break;
    case 'descuento':
      lista.sort((a, b) => {
        const da = window.TIENDA.Helpers.calcularDescuento(a.precio, a.precioOriginal);
        const db = window.TIENDA.Helpers.calcularDescuento(b.precio, b.precioOriginal);
        return db - da;
      });
      break;
    default: break;
  }

  return lista;
}

function renderProductos() {
  const grid = document.getElementById('productos-grid');
  const sinRes = document.getElementById('sin-resultados');
  const countRes = document.getElementById('count-resultados');
  if (!grid) return;

  const lista = getProductosFiltrados();
  countRes.textContent = lista.length;

  if (lista.length === 0) {
    grid.innerHTML = '';
    sinRes.style.display = 'flex';
    return;
  }

  sinRes.style.display = 'none';
  grid.innerHTML = lista.map(p => crearTarjetaProducto(p)).join('');
}

function crearTarjetaProducto(p) {
  const H = window.TIENDA.Helpers;
  const enCarrito = window.TIENDA.CarritoState.tieneProducto(p.id);
  const descuento = H.calcularDescuento(p.precio, p.precioOriginal);
  const stockBajo = p.stock > 0 && p.stock <= 5;

  return `
    <article class="producto-card" onclick="irAProducto(${p.id})">

      <div class="card-imagen-wrapper">
        <img
          src="${p.imagen}"
          alt="${p.nombre}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=60'"
        >
        <div class="card-badges">
          ${p.badge ? `<span class="badge badge--primary">${p.badge}</span>` : ''}
          ${descuento > 0 ? `<span class="badge badge--success">-${descuento}%</span>` : ''}
          ${p.nuevo ? `<span class="badge badge--cyan">Nuevo</span>` : ''}
        </div>
        <div class="card-acciones">
          <button class="card-accion-btn" title="Vista rápida" onclick="event.stopPropagation();irAProducto(${p.id})">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        ${stockBajo ? `<div class="stock-bajo">⚡ ¡Solo ${p.stock} en stock!</div>` : ''}
      </div>

      <div class="card-body">
        <span class="card-categoria">${p.categoria}</span>
        <h3 class="card-nombre">${p.nombre}</h3>
        <div class="card-rating">
          <span class="stars" style="font-size:0.75rem;">
            ${H.generarEstrellasSVG(p.rating)}
          </span>
          <span>${p.rating}</span>
          <span>(${H.formatReviews(p.reviews)})</span>
        </div>
        <div class="card-footer">
          <div class="card-precios">
            <span class="precio-actual">${H.formatPrecio(p.precio)}</span>
            ${p.precioOriginal ? `<span class="precio-original">${H.formatPrecio(p.precioOriginal)}</span>` : ''}
          </div>
          <button
            class="btn-agregar ${enCarrito ? 'en-carrito' : ''}"
            onclick="event.stopPropagation(); agregarDesdeGrid(${p.id})"
            title="${enCarrito ? 'Ya en el carrito' : 'Agregar al carrito'}"
          >
            ${enCarrito
              ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`
              : `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
            }
            ${enCarrito ? 'En carrito' : 'Agregar'}
          </button>
        </div>
      </div>
    </article>
  `;
}

function agregarDesdeGrid(id) {
  const producto = window.TIENDA.productos.find(p => p.id === id);
  if (!producto) return;

  if (window.TIENDA.CarritoState.tieneProducto(id)) {
    window.location.href = 'pages/carrito.html';
    return;
  }

  window.TIENDA.CarritoState.agregar(producto, 1);
  window.TIENDA.Notificacion.exito(`<strong>${producto.nombre}</strong> agregado al carrito`);
  renderProductos();
}

function irAProducto(id) {
  window.location.href = `pages/producto.html?id=${id}`;
}
