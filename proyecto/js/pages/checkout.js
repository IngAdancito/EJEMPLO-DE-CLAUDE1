/* ============================================================
   CHECKOUT — Proceso de pago paso a paso
   ============================================================ */

let pasoActual = 1;
let metodoPagoActual = 'tarjeta';

document.addEventListener('DOMContentLoaded', () => {
  window.TIENDA.CarritoState.init();
  window.TIENDA.Notificacion.init();
  window.TIENDA.Navbar.render({ pagina: 'checkout' });

  const items = window.TIENDA.CarritoState.getItems();
  if (items.length === 0) {
    window.location.href = 'carrito.html';
    return;
  }

  renderResumenLateral();

  const numPedido = window.TIENDA.Helpers.generarNumPedido();
  const concEl = document.getElementById('concepto-transferencia');
  if (concEl) concEl.textContent = numPedido;
  document.head.dataset.pedido = numPedido;
});

/* ---- Resumen lateral ---- */
function renderResumenLateral() {
  const items = window.TIENDA.CarritoState.getItems();
  const H = window.TIENDA.Helpers;

  const resumenItemsEl = document.getElementById('resumen-items');
  resumenItemsEl.innerHTML = items.map(item => `
    <div class="resumen-item">
      <div class="ri-img">
        <img src="${item.imagen}" alt="${item.nombre}"
          onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?w=100&q=60'">
      </div>
      <div class="ri-info">
        <div class="ri-nombre">${item.nombre}</div>
        <div class="ri-cant">× ${item.cantidad}</div>
      </div>
      <div class="ri-precio">${H.formatPrecio(item.precio * item.cantidad)}</div>
    </div>
  `).join('');

  const subtotal = window.TIENDA.CarritoState.getSubtotal();
  const envio = window.TIENDA.CarritoState.getEnvio();
  const total = window.TIENDA.CarritoState.getTotal();

  document.getElementById('co-subtotal').textContent = H.formatPrecio(subtotal);
  document.getElementById('co-envio').textContent = envio === 0 ? 'GRATIS 🎉' : H.formatPrecio(envio);
  document.getElementById('co-total').textContent = H.formatPrecio(total);
}

/* ---- Navegación de pasos ---- */
function irPaso(num) {
  if (num > pasoActual) {
    if (!validarPaso(pasoActual)) return;
  }

  // Actualizar stepper
  document.querySelectorAll('.step').forEach((step, i) => {
    const n = i + 1;
    step.classList.remove('activo', 'completado');
    if (n === num) step.classList.add('activo');
    else if (n < num) step.classList.add('completado');
  });

  // Mostrar/ocultar paso
  document.querySelectorAll('.paso').forEach(p => p.classList.remove('activo'));
  const pasoEl = document.getElementById(`paso-${num}`);
  if (pasoEl) {
    pasoEl.classList.add('activo');
    pasoEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  pasoActual = num;

  if (num === 3) rellenarRevision();
}

/* ---- Validación ---- */
function validarPaso(num) {
  if (num === 1) {
    const campos = ['env-nombre', 'env-apellido', 'env-email', 'env-direccion', 'env-ciudad', 'env-cp'];
    for (const id of campos) {
      const el = document.getElementById(id);
      if (!el || !el.value.trim()) {
        el.focus();
        el.style.borderColor = 'var(--danger)';
        el.addEventListener('input', () => el.style.borderColor = '', { once: true });
        window.TIENDA.Notificacion.error('Por favor completa todos los campos obligatorios');
        return false;
      }
    }
    const email = document.getElementById('env-email').value;
    if (!/\S+@\S+\.\S+/.test(email)) {
      window.TIENDA.Notificacion.error('Ingresa un email válido');
      document.getElementById('env-email').focus();
      return false;
    }
    return true;
  }

  if (num === 2) {
    if (metodoPagoActual === 'tarjeta') {
      const num = document.getElementById('card-numero').value.replace(/\s/g, '');
      const nombre = document.getElementById('card-nombre').value;
      const exp = document.getElementById('card-expiracion').value;
      const cvv = document.getElementById('card-cvv').value;

      if (num.length < 16) {
        window.TIENDA.Notificacion.error('Número de tarjeta inválido');
        document.getElementById('card-numero').focus();
        return false;
      }
      if (!nombre.trim()) {
        window.TIENDA.Notificacion.error('Ingresa el nombre del titular');
        document.getElementById('card-nombre').focus();
        return false;
      }
      if (exp.length < 5) {
        window.TIENDA.Notificacion.error('Fecha de expiración inválida');
        document.getElementById('card-expiracion').focus();
        return false;
      }
      if (cvv.length < 3) {
        window.TIENDA.Notificacion.error('CVV inválido');
        document.getElementById('card-cvv').focus();
        return false;
      }
    }
    return true;
  }

  return true;
}

/* ---- Revisión ---- */
function rellenarRevision() {
  const nombre = document.getElementById('env-nombre').value;
  const apellido = document.getElementById('env-apellido').value;
  const email = document.getElementById('env-email').value;
  const dir = document.getElementById('env-direccion').value;
  const ciudad = document.getElementById('env-ciudad').value;
  const cp = document.getElementById('env-cp').value;
  const pais = document.getElementById('env-pais').value;
  const tel = document.getElementById('env-telefono').value;

  document.getElementById('revision-envio').innerHTML = `
    <strong style="color:var(--text)">${nombre} ${apellido}</strong><br>
    ${email}<br>
    ${dir}, ${ciudad} ${cp}<br>
    ${pais}${tel ? '<br>' + tel : ''}
  `;

  let metodoTexto = '';
  if (metodoPagoActual === 'tarjeta') {
    const numCard = document.getElementById('card-numero').value;
    const ultimos = numCard.replace(/\s/g, '').slice(-4);
    metodoTexto = `💳 Tarjeta terminada en <strong style="color:var(--text)">••••${ultimos}</strong>`;
  } else if (metodoPagoActual === 'paypal') {
    const pp = document.getElementById('paypal-email').value;
    metodoTexto = `🅿️ PayPal — <strong style="color:var(--text)">${pp || 'cuenta PayPal'}</strong>`;
  } else {
    metodoTexto = '🏦 Transferencia bancaria';
  }
  document.getElementById('revision-pago').innerHTML = metodoTexto;
}

/* ---- Método de pago ---- */
function seleccionarMetodo(metodo, btn) {
  metodoPagoActual = metodo;

  document.querySelectorAll('.metodo-btn').forEach(b => b.classList.remove('activo'));
  btn.classList.add('activo');

  document.querySelectorAll('.form-pago').forEach(f => f.classList.remove('activo'));
  const formEl = document.getElementById(`form-${metodo}`);
  if (formEl) formEl.classList.add('activo');
}

/* ---- Tarjeta visual ---- */
function formatearTarjeta(input) {
  const val = window.TIENDA.Helpers.formatTarjeta(input.value);
  input.value = val;
  const limpio = val.replace(/\s/g, '');
  const grupos = val.split(' ');
  const display = grupos.map(g => g || '••••').join(' ');
  document.getElementById('card-num-display').textContent =
    val.length > 0 ? val.padEnd(19, '•').replace(/-/g, '').substring(0, 19) : '•••• •••• •••• ••••';

  const grupos4 = [];
  for (let i = 0; i < 16; i += 4) {
    const segmento = limpio.slice(i, i + 4);
    grupos4.push(segmento.padEnd(4, '•'));
  }
  document.getElementById('card-num-display').textContent = grupos4.join(' ');

  const tipo = window.TIENDA.Helpers.detectarTipoTarjeta(val);
  const tipoNombres = { visa: 'VISA', mastercard: 'Mastercard', amex: 'Amex', generic: 'TechStore Pro' };
  document.getElementById('card-type-display').textContent = tipoNombres[tipo] || 'TechStore Pro';
}

function actualizarNombreCard(input) {
  const val = input.value.toUpperCase() || 'NOMBRE APELLIDO';
  document.getElementById('card-name-display').textContent = val.substring(0, 26);
}

function formatearExpiracion(input) {
  const val = window.TIENDA.Helpers.formatExpiracion(input.value);
  input.value = val;
  document.getElementById('card-exp-display').textContent = val || 'MM/AA';
}

function actualizarCVV(input) {
  const val = input.value.replace(/\D/g, '').slice(0, 4);
  input.value = val;
  document.getElementById('card-cvv-display').textContent = val ? '•'.repeat(val.length) : '•••';
}

function flipCard(mostrarAtras) {
  const card = document.getElementById('card-3d');
  if (!card) return;
  if (mostrarAtras) card.classList.add('flipped');
  else card.classList.remove('flipped');
}

/* ---- Confirmar pedido ---- */
function confirmarPedido() {
  const cbTerminos = document.getElementById('cb-terminos');
  if (!cbTerminos.checked) {
    window.TIENDA.Notificacion.advertencia('Debes aceptar los términos y condiciones');
    document.getElementById('terminos-label').style.animation = 'none';
    setTimeout(() => document.getElementById('terminos-label').style.animation = '', 100);
    return;
  }

  // Mostrar overlay procesando
  const overlay = document.getElementById('procesando-overlay');
  overlay.classList.add('visible');

  // Simular procesamiento
  const tiempos = [800, 1600, 2400];
  const mensajes = ['Verificando datos...', 'Procesando pago...', '¡Pago aprobado! 🎉'];

  tiempos.forEach((t, i) => {
    setTimeout(() => {
      const sub = overlay.querySelector('.procesando-sub');
      if (sub) sub.textContent = mensajes[i];
    }, t);
  });

  setTimeout(() => {
    overlay.classList.remove('visible');

    // Guardar pedido
    const H = window.TIENDA.Helpers;
    let metodoPago = 'Tarjeta de crédito';
    if (metodoPagoActual === 'paypal') metodoPago = 'PayPal';
    if (metodoPagoActual === 'transferencia') metodoPago = 'Transferencia bancaria';

    const pedido = {
      numeroPedido: document.head.dataset.pedido || H.generarNumPedido(),
      fecha: H.formatFecha(),
      email: document.getElementById('env-email').value,
      nombre: `${document.getElementById('env-nombre').value} ${document.getElementById('env-apellido').value}`,
      direccion: document.getElementById('env-direccion').value,
      ciudad: document.getElementById('env-ciudad').value,
      cp: document.getElementById('env-cp').value,
      pais: document.getElementById('env-pais').value,
      metodoPago,
      items: window.TIENDA.CarritoState.getItems(),
      subtotal: window.TIENDA.CarritoState.getSubtotal(),
      envio: window.TIENDA.CarritoState.getEnvio(),
      total: window.TIENDA.CarritoState.getTotal()
    };

    window.TIENDA.Storage.guardarPedido(pedido);
    window.TIENDA.CarritoState.vaciar();
    window.location.href = 'confirmacion.html';
  }, 3200);
}
