window.TIENDA = window.TIENDA || {};

window.TIENDA.Notificacion = {
  _contenedor: null,

  init() {
    if (!document.getElementById('notif-container')) {
      this._contenedor = document.createElement('div');
      this._contenedor.id = 'notif-container';
      document.body.appendChild(this._contenedor);
    } else {
      this._contenedor = document.getElementById('notif-container');
    }
  },

  _mostrar(mensaje, tipo = 'success', duracion = 3500) {
    if (!this._contenedor) this.init();

    const notif = document.createElement('div');
    notif.className = `notificacion notificacion--${tipo}`;

    const iconos = {
      success: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
      error: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
      info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
      warning: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
    };

    notif.innerHTML = `
      <div class="notif-icono">${iconos[tipo] || iconos.info}</div>
      <span class="notif-mensaje">${mensaje}</span>
      <button class="notif-cerrar" onclick="this.parentElement.remove()">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    `;

    this._contenedor.appendChild(notif);

    requestAnimationFrame(() => notif.classList.add('visible'));

    setTimeout(() => {
      notif.classList.remove('visible');
      notif.classList.add('saliendo');
      setTimeout(() => notif.remove(), 400);
    }, duracion);
  },

  exito(msg) { this._mostrar(msg, 'success'); },
  error(msg) { this._mostrar(msg, 'error'); },
  info(msg) { this._mostrar(msg, 'info'); },
  advertencia(msg) { this._mostrar(msg, 'warning'); }
};
