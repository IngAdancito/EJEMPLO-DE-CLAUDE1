/* ============================================================
   CARRITO — Página del carrito de compras
   ============================================================ */

let descuentoAplicado = 0;

const CUPONES = {
  'TECHPRO10': 0.10,
  'BIENVENIDO': 0.15,
  'SUMMER20':  0.20,
  'FLASH5':    0.05
};

document.addEventListener('DOMContentLoaded', () => {
  window.TIENDA.CarritoState.init();
  window.TIENDA.Notificacion.init();
  window.TIENDA.Navbar.render({ pagina: 'carrito' });

  renderCarrito();

  // Escuchar cambios en el estado del carrito
  window.TIENDA.CarritoState.on(() => {
    renderCarrito();
  });
});

function renderCarrito() {
  const items = window.TIENDA.CarritoState.getItems();
  const lista = document.getElementById('carrito-lista');
  const vacioPanelEl = document.getElementById('carrito-vacio');
  const resumenPanel = document.getElementById('resumen-panel');
  const tituloCount = document.getElementById('titulo-count');

  const totalItems = window.TIENDA.CarritoState.getTotalItems();
  tituloCount.textContent = totalItems > 0 ? `(${totalItems})` : '';

  if (items.length === 0) {
    lista.innerHTML = '';
    vacioPanelEl.style.display = 'flex';
    resumenPanel.style.display = 'none';
    return;
  }

  vacioPanelEl.style.display = 'none';
  resumenPanel.style.display = 'flex';

  const H = window.TIENDA.Helpers;

  lista.innerHTML = items.map(item => `
    <div class="carrito-item" id="item-${item.id}">
      <div class="item-imagen">
        <img src="${item.imagen}" alt="${item.nombre}"
          onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&q=60'">
      </div>
      <div class="item-info">
        <div class="item-categoria">${item.categoria}</div>
        <div class="item-nombre">${item.nombre}</div>
        <div class="item-precio-unit">${H.formatPrecio(item.precio)} por unidad</div>
        <div class="item-acciones">
          <div class="item-cantidad">
            <button class="iq-btn" onclick="cambiarCantidad(${item.id}, ${item.cantidad - 1})">−</button>
            <span class="iq-valor">${item.cantidad}</span>
            <button class="iq-btn" onclick="cambiarCantidad(${item.id}, ${item.cantidad + 1})" ${item.cantidad >= item.stock ? 'disabled style="opacity:.4;cursor:not-allowed"' : ''}>+</button>
          </div>
          <button class="btn-eliminar-item" onclick="eliminarItem(${item.id})">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
            Eliminar
          </button>
        </div>
      </div>
      <div class="item-subtotal">${H.formatPrecio(item.precio * item.cantidad)}</div>
    </div>
  `).join('');

  actualizarResumen();
}

function actualizarResumen() {
  const H = window.TIENDA.Helpers;
  const subtotal = window.TIENDA.CarritoState.getSubtotal();
  const descuento = subtotal * descuentoAplicado;
  const subtotalConDesc = subtotal - descuento;
  const envio = subtotalConDesc >= 500 ? 0 : 19.99;
  const total = subtotalConDesc + envio;

  document.getElementById('r-subtotal').textContent = H.formatPrecio(subtotal);

  if (envio === 0) {
    document.getElementById('r-envio-linea').style.display = 'none';
    document.getElementById('r-envio-gratis').style.display = 'flex';
  } else {
    document.getElementById('r-envio-linea').style.display = 'flex';
    document.getElementById('r-envio-gratis').style.display = 'none';
    document.getElementById('r-envio').textContent = H.formatPrecio(envio);
  }

  document.getElementById('r-total').textContent = H.formatPrecio(total);

  // Mensaje envío gratis
  const envioInfoEl = document.getElementById('envio-info');
  const envioInfoTextEl = document.getElementById('envio-info-text');
  if (envio === 0) {
    if (envioInfoEl) envioInfoEl.style.display = 'none';
  } else {
    const falta = 500 - subtotalConDesc;
    if (envioInfoTextEl) envioInfoTextEl.textContent = `Agrega ${H.formatPrecio(falta)} más para obtener envío gratis`;
    if (envioInfoEl) envioInfoEl.style.display = 'block';
  }
}

function cambiarCantidad(id, nuevaCantidad) {
  window.TIENDA.CarritoState.actualizarCantidad(id, nuevaCantidad);
}

function eliminarItem(id) {
  const itemEl = document.getElementById(`item-${id}`);
  if (itemEl) {
    itemEl.classList.add('eliminando');
    setTimeout(() => {
      window.TIENDA.CarritoState.remover(id);
      window.TIENDA.Notificacion.info('Producto eliminado del carrito');
    }, 300);
  } else {
    window.TIENDA.CarritoState.remover(id);
  }
}

function vaciarCarrito() {
  if (window.TIENDA.CarritoState.getItems().length === 0) return;
  window.TIENDA.CarritoState.vaciar();
  window.TIENDA.Notificacion.info('Carrito vaciado');
}

function aplicarCupon() {
  const input = document.getElementById('cupon-input');
  const msgEl = document.getElementById('cupon-msg');
  const codigo = input.value.trim().toUpperCase();

  if (!codigo) {
    msgEl.textContent = 'Ingresa un código de descuento';
    msgEl.style.color = 'var(--danger)';
    return;
  }

  if (CUPONES[codigo]) {
    descuentoAplicado = CUPONES[codigo];
    const pct = (CUPONES[codigo] * 100).toFixed(0);
    msgEl.textContent = `✓ Cupón aplicado: ${pct}% de descuento`;
    msgEl.style.color = 'var(--success)';
    actualizarResumen();
    window.TIENDA.Notificacion.exito(`Cupón ${codigo} aplicado: ${pct}% OFF`);
  } else {
    msgEl.textContent = 'Código inválido. Prueba: TECHPRO10';
    msgEl.style.color = 'var(--danger)';
    descuentoAplicado = 0;
    actualizarResumen();
  }
}
