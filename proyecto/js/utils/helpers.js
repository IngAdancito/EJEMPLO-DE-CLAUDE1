window.TIENDA = window.TIENDA || {};

window.TIENDA.Helpers = {
  formatPrecio(precio) {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(precio);
  },

  calcularDescuento(precio, precioOriginal) {
    if (!precioOriginal || precioOriginal <= precio) return 0;
    return Math.round(((precioOriginal - precio) / precioOriginal) * 100);
  },

  generarEstrellas(rating) {
    const llenas = Math.floor(rating);
    const media = rating % 1 >= 0.5 ? 1 : 0;
    const vacias = 5 - llenas - media;
    return '★'.repeat(llenas) + (media ? '½' : '') + '☆'.repeat(vacias);
  },

  generarEstrellasSVG(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        html += '<span class="star filled">★</span>';
      } else if (i === Math.ceil(rating) && rating % 1 > 0) {
        html += '<span class="star half">★</span>';
      } else {
        html += '<span class="star">★</span>';
      }
    }
    return html;
  },

  formatReviews(n) {
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
    return n.toString();
  },

  generarNumPedido() {
    const ts = Date.now().toString(36).toUpperCase();
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `TT-${ts}-${rand}`;
  },

  getParamUrl(param) {
    const params = new URLSearchParams(window.location.search);
    return params.get(param);
  },

  formatFecha(date = new Date()) {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  },

  formatTarjeta(valor) {
    const limpio = valor.replace(/\D/g, '').slice(0, 16);
    return limpio.replace(/(.{4})/g, '$1 ').trim();
  },

  formatExpiracion(valor) {
    const limpio = valor.replace(/\D/g, '').slice(0, 4);
    if (limpio.length >= 2) {
      return limpio.slice(0, 2) + '/' + limpio.slice(2);
    }
    return limpio;
  },

  detectarTipoTarjeta(numero) {
    const n = numero.replace(/\s/g, '');
    if (/^4/.test(n)) return 'visa';
    if (/^5[1-5]/.test(n)) return 'mastercard';
    if (/^3[47]/.test(n)) return 'amex';
    return 'generic';
  }
};
