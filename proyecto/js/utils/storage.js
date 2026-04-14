window.TIENDA = window.TIENDA || {};

window.TIENDA.Storage = {
  CARRITO_KEY: 'tiendatech_carrito',
  PEDIDOS_KEY: 'tiendatech_pedidos',

  getCarrito() {
    try {
      const data = localStorage.getItem(this.CARRITO_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  setCarrito(items) {
    try {
      localStorage.setItem(this.CARRITO_KEY, JSON.stringify(items));
    } catch {
      console.error('Error al guardar carrito');
    }
  },

  clearCarrito() {
    localStorage.removeItem(this.CARRITO_KEY);
  },

  getPedidos() {
    try {
      const data = localStorage.getItem(this.PEDIDOS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  guardarPedido(pedido) {
    try {
      const pedidos = this.getPedidos();
      pedidos.unshift(pedido);
      localStorage.setItem(this.PEDIDOS_KEY, JSON.stringify(pedidos));
    } catch {
      console.error('Error al guardar pedido');
    }
  },

  getUltimoPedido() {
    const pedidos = this.getPedidos();
    return pedidos.length > 0 ? pedidos[0] : null;
  }
};
