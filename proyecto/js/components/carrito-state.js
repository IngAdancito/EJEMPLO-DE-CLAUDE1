window.TIENDA = window.TIENDA || {};

window.TIENDA.CarritoState = {
  _items: [],
  _listeners: [],

  init() {
    this._items = window.TIENDA.Storage.getCarrito();
    this._notificar();
  },

  on(callback) {
    this._listeners.push(callback);
  },

  _notificar() {
    window.TIENDA.Storage.setCarrito(this._items);
    this._listeners.forEach(cb => cb(this._items));
    this._actualizarContadorNav();
  },

  _actualizarContadorNav() {
    const total = this._items.reduce((acc, i) => acc + i.cantidad, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = total;
      el.style.display = total > 0 ? 'flex' : 'none';
    });
  },

  agregar(producto, cantidad = 1) {
    const existente = this._items.find(i => i.id === producto.id);
    if (existente) {
      existente.cantidad = Math.min(existente.cantidad + cantidad, producto.stock);
    } else {
      this._items.push({
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        imagen: producto.imagen,
        stock: producto.stock,
        categoria: producto.categoria,
        cantidad
      });
    }
    this._notificar();
  },

  remover(id) {
    this._items = this._items.filter(i => i.id !== id);
    this._notificar();
  },

  actualizarCantidad(id, cantidad) {
    const item = this._items.find(i => i.id === id);
    if (!item) return;
    if (cantidad <= 0) {
      this.remover(id);
    } else {
      item.cantidad = Math.min(cantidad, item.stock);
      this._notificar();
    }
  },

  vaciar() {
    this._items = [];
    this._notificar();
  },

  getItems() {
    return [...this._items];
  },

  getTotalItems() {
    return this._items.reduce((acc, i) => acc + i.cantidad, 0);
  },

  getSubtotal() {
    return this._items.reduce((acc, i) => acc + (i.precio * i.cantidad), 0);
  },

  getEnvio() {
    const subtotal = this.getSubtotal();
    return subtotal >= 500 ? 0 : 19.99;
  },

  getTotal() {
    return this.getSubtotal() + this.getEnvio();
  },

  tieneProducto(id) {
    return this._items.some(i => i.id === id);
  }
};
