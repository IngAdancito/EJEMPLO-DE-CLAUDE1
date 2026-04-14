window.TIENDA = window.TIENDA || {};

window.TIENDA.Navbar = {
  render(opciones = {}) {
    const { pagina = 'dashboard' } = opciones;

    const esSubpagina = ['producto', 'carrito', 'checkout', 'confirmacion'].includes(pagina);
    const base = esSubpagina ? '../' : '';

    const totalItems = window.TIENDA.CarritoState.getTotalItems();

    const html = `
      <nav class="navbar">
        <div class="navbar-inner">
          <a href="${base}index.html" class="navbar-logo">
            <div class="logo-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            </div>
            <span class="logo-text">TechStore<span class="logo-pro">Pro</span></span>
          </a>

          <div class="navbar-search" id="navbar-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" id="buscador-global" placeholder="Buscar productos, marcas..." autocomplete="off">
            <kbd>⌘K</kbd>
          </div>

          <div class="navbar-actions">
            <a href="${base}index.html" class="nav-btn ${pagina === 'dashboard' ? 'active' : ''}" title="Tienda">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              <span>Tienda</span>
            </a>

            <a href="${base}pages/carrito.html" class="nav-btn nav-carrito ${pagina === 'carrito' ? 'active' : ''}" title="Carrito">
              <div class="carrito-wrapper">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
                <span class="cart-count" style="display:${totalItems > 0 ? 'flex' : 'none'}">${totalItems}</span>
              </div>
              <span>Carrito</span>
            </a>
          </div>
        </div>
      </nav>
    `;

    const target = document.getElementById('navbar-placeholder');
    if (target) target.innerHTML = html;

    this._bindBuscador(esSubpagina ? '../' : '');
  },

  _bindBuscador(base) {
    const input = document.getElementById('buscador-global');
    if (!input) return;

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        window.location.href = `${base}index.html?buscar=${encodeURIComponent(input.value.trim())}`;
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        input.focus();
      }
      if (e.key === 'Escape') input.blur();
    });
  }
};
