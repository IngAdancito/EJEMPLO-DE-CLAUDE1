/* ============================================================
   PRODUCTO — Página de detalle
   ============================================================ */

let productoActual = null;
let cantidadActual = 1;

document.addEventListener('DOMContentLoaded', () => {
  window.TIENDA.CarritoState.init();
  window.TIENDA.Notificacion.init();
  window.TIENDA.Navbar.render({ pagina: 'producto' });

  const id = parseInt(window.TIENDA.Helpers.getParamUrl('id'));
  if (!id) { window.location.href = '../index.html'; return; }

  productoActual = window.TIENDA.productos.find(p => p.id === id);
  if (!productoActual) { window.location.href = '../index.html'; return; }

  document.title = `${productoActual.nombre} — TechStore Pro`;
  renderDetalle();
  renderRelacionados();
});

function renderDetalle() {
  const p = productoActual;
  const H = window.TIENDA.Helpers;
  const descuento = H.calcularDescuento(p.precio, p.precioOriginal);

  // Breadcrumb
  document.getElementById('bc-categoria').textContent = p.categoria.charAt(0).toUpperCase() + p.categoria.slice(1);
  document.getElementById('bc-nombre').textContent = p.nombre;

  // Galería
  document.getElementById('img-principal').src = p.imagen;
  document.getElementById('img-principal').alt = p.nombre;

  const thumbsEl = document.getElementById('galeria-thumbs');
  thumbsEl.innerHTML = p.imagenes.map((img, i) => `
    <div class="thumb ${i === 0 ? 'activo' : ''}" onclick="cambiarImagen('${img}', this)">
      <img src="${img}" alt="${p.nombre} ${i+1}" loading="lazy">
    </div>
  `).join('');

  // Ampliar imagen al clic
  document.getElementById('img-principal').addEventListener('click', () => {
    window.open(document.getElementById('img-principal').src, '_blank');
  });
  document.getElementById('img-principal').style.cursor = 'zoom-in';

  // Badges
  const badgesEl = document.getElementById('info-badges');
  let badgesHtml = '';
  if (p.badge) badgesHtml += `<span class="badge badge--primary">${p.badge}</span>`;
  if (p.nuevo) badgesHtml += `<span class="badge badge--cyan">Nuevo</span>`;
  if (descuento > 0) badgesHtml += `<span class="badge badge--success">-${descuento}% OFF</span>`;
  badgesEl.innerHTML = badgesHtml;

  // Nombre
  document.getElementById('info-nombre').textContent = p.nombre;

  // Rating
  document.getElementById('info-stars').innerHTML = H.generarEstrellasSVG(p.rating);
  document.getElementById('info-rating-num').textContent = p.rating;
  document.getElementById('info-reviews').textContent = `(${H.formatReviews(p.reviews)} reseñas)`;

  // Precios
  document.getElementById('info-precio').textContent = H.formatPrecio(p.precio);
  const origEl = document.getElementById('info-precio-orig');
  if (p.precioOriginal && p.precioOriginal > p.precio) {
    origEl.textContent = H.formatPrecio(p.precioOriginal);
    origEl.style.display = 'inline';
    document.getElementById('info-descuento').textContent = `-${descuento}%`;
    document.getElementById('info-descuento').style.display = 'inline';
  } else {
    origEl.style.display = 'none';
    document.getElementById('info-descuento').style.display = 'none';
  }

  // Descripción
  document.getElementById('info-descripcion').textContent = p.descripcion;

  // Stock
  const indicador = document.getElementById('stock-indicator');
  const textoStock = document.getElementById('stock-texto');
  if (p.stock === 0) {
    indicador.className = 'stock-indicator agotado';
    textoStock.textContent = 'Agotado';
    textoStock.style.color = 'var(--danger)';
    document.getElementById('btn-agregar-carrito').disabled = true;
  } else if (p.stock <= 5) {
    indicador.className = 'stock-indicator bajo';
    textoStock.textContent = `Solo ${p.stock} unidades disponibles`;
    textoStock.style.color = 'var(--warning)';
  } else {
    indicador.className = 'stock-indicator disponible';
    textoStock.textContent = 'En stock — Envío en 24h';
    textoStock.style.color = 'var(--success)';
  }

  // Cantidad inicial
  actualizarBotonesCantidad();

  // Specs
  const specsEl = document.getElementById('specs-table');
  specsEl.innerHTML = Object.entries(p.specs).map(([k, v]) => `
    <div class="spec-row">
      <span class="spec-key">${k}</span>
      <span class="spec-val">${v}</span>
    </div>
  `).join('');

  // Botón carrito
  if (window.TIENDA.CarritoState.tieneProducto(p.id)) {
    document.getElementById('btn-agregar-carrito').style.display = 'none';
    document.getElementById('btn-ir-carrito').style.display = 'flex';
  }
}

function renderRelacionados() {
  const p = productoActual;
  const relacionados = window.TIENDA.productos
    .filter(r => r.id !== p.id && r.categoria === p.categoria)
    .slice(0, 4);

  const grid = document.getElementById('relacionados-grid');
  if (!grid || relacionados.length === 0) return;

  const H = window.TIENDA.Helpers;
  grid.innerHTML = relacionados.map(r => {
    const desc = H.calcularDescuento(r.precio, r.precioOriginal);
    return `
      <article class="producto-card" onclick="window.location.href='producto.html?id=${r.id}'" style="cursor:pointer;">
        <div class="card-imagen-wrapper" style="aspect-ratio:1;">
          <img src="${r.imagen}" alt="${r.nombre}" loading="lazy">
          ${desc > 0 ? `<div class="card-badges"><span class="badge badge--success">-${desc}%</span></div>` : ''}
        </div>
        <div class="card-body">
          <span class="card-categoria">${r.categoria}</span>
          <h3 class="card-nombre">${r.nombre}</h3>
          <div class="card-footer">
            <span class="precio-actual">${H.formatPrecio(r.precio)}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function cambiarImagen(src, thumbEl) {
  document.getElementById('img-principal').style.opacity = '0.7';
  setTimeout(() => {
    document.getElementById('img-principal').src = src;
    document.getElementById('img-principal').style.opacity = '1';
  }, 150);

  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('activo'));
  thumbEl.classList.add('activo');
}

function cambiarCantidad(delta) {
  cantidadActual = Math.max(1, Math.min(productoActual.stock, cantidadActual + delta));
  document.getElementById('cant-valor').textContent = cantidadActual;
  actualizarBotonesCantidad();
}

function actualizarBotonesCantidad() {
  document.getElementById('btn-menos').disabled = cantidadActual <= 1;
  document.getElementById('btn-mas').disabled = cantidadActual >= productoActual.stock;
}

function agregarAlCarrito() {
  if (!productoActual || productoActual.stock === 0) return;

  window.TIENDA.CarritoState.agregar(productoActual, cantidadActual);
  window.TIENDA.Notificacion.exito(`<strong>${productoActual.nombre}</strong> × ${cantidadActual} agregado al carrito`);

  document.getElementById('btn-agregar-carrito').style.display = 'none';
  document.getElementById('btn-ir-carrito').style.display = 'flex';
}
