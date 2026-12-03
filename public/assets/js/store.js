window.redlineStore = (() => {
  'use strict';

  const { products } = window.redlineCatalog;
  const key = 'redline-store-v1';
  const maxQuantity = 10;
  const freeShippingAt = 15000;
  const standardDelivery = 350;
  let session = { cart: {}, saved: [], orders: [], inquiry: null };
  let persistent = true;

  function read() {
    if (persistent) {
      try {
        const data = JSON.parse(localStorage.getItem(key));
        session = {
          cart: data?.cart || {},
          saved: Array.isArray(data?.saved) ? data.saved : [],
          orders: Array.isArray(data?.orders) ? data.orders : [],
          inquiry: data?.inquiry || null
        };
      } catch {
        persistent = false;
      }
    }
    return session;
  }

  function write(data) {
    session = data;
    if (persistent) {
      try {
        localStorage.setItem(key, JSON.stringify(data));
      } catch {
        persistent = false;
      }
    }
  }

  function items(cart = read().cart) {
    return products.map(product => ({
      product,
      quantity: Math.min(maxQuantity, Math.floor(cart[product.id]))
    })).filter(item => item.quantity > 0);
  }

  function setQuantity(id, amount) {
    if (!products.some(product => product.id === id)) return;
    const state = read();
    if (amount > 0) state.cart[id] = Math.min(maxQuantity, Math.floor(amount));
    else delete state.cart[id];
    write(state);
  }

  function toggleSaved(id) {
    const state = read();
    const isSaved = !state.saved.includes(id);
    state.saved = isSaved ? [...state.saved, id] : state.saved.filter(productId => productId !== id);
    write(state);
    return isSaved;
  }

  function totals(lines = items()) {
    const subtotal = lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
    const shipping = subtotal > 0 && subtotal < freeShippingAt ? standardDelivery : 0;
    return { subtotal, shipping, total: subtotal + shipping };
  }

  function cartSignature(lines = items()) {
    return lines.map(({ product, quantity }) => `${product.id}:${quantity}:${product.price}`).join('|');
  }

  function placeOrder(city, reviewedCart) {
    const state = read();
    const lines = items(state.cart);
    // Reject changes made to the bag while the payment page was open.
    if (!lines.length || cartSignature(lines) !== reviewedCart) return null;

    const reference = globalThis.crypto?.randomUUID?.().slice(0, 8) || Math.random().toString(36).slice(2, 10);
    const order = {
      id: 'RL-' + reference.toUpperCase(),
      date: new Date().toISOString(),
      city,
      items: lines.map(({ product, quantity }) => ({ name: product.name, price: product.price, quantity })),
      ...totals(lines)
    };
    // Commit the record and emptied cart in one storage write.
    write({ ...state, cart: {}, orders: [order, ...state.orders] });
    return order;
  }

  function saveInquiry(inquiry) {
    write({ ...read(), inquiry });
  }

  return { key, maxQuantity, freeShippingAt, standardDelivery, read, items, setQuantity, toggleSaved, totals, cartSignature, placeOrder, saveInquiry };
})();
