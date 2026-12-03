(() => {
  'use strict';

  const { products } = window.redlineCatalog;
  const store = window.redlineStore;
  const views = window.redlineViews;
  const main = document.querySelector('#main');
  const navigation = document.querySelector('#navigation');
  const menuButton = document.querySelector('.menu-button');
  const themeButton = document.querySelector('[data-action="theme"]');
  const toast = document.querySelector('#toast');
  let toastTimer;
  let route;
  let filterFocus;
  // Delivery details stay in memory between checkout steps.
  let delivery = null;

  for (const element of document.querySelectorAll('[data-icon]')) {
    element.insertAdjacentHTML('afterbegin', views.icon(element.dataset.icon));
  }

  function notify(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('visible');
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2900);
  }

  function menu(open) {
    navigation.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menuButton.innerHTML = views.icon(open ? 'close' : 'menu');
  }

  function header() {
    const quantity = store.items().reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('#cart-count').textContent = quantity;
    document.querySelector('.cart-nav').setAttribute('aria-label', `Cart, ${quantity} ${quantity === 1 ? 'item' : 'items'}`);
    for (const link of document.querySelectorAll('[data-nav]')) {
      const tab = { product: 'products', order: 'orders' }[route] || route;
      if (link.dataset.nav === tab) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    const light = document.documentElement.dataset.theme === 'light';
    themeButton.innerHTML = views.icon(light ? 'moon' : 'sun');
    themeButton.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    document.querySelector('meta[name="theme-color"]').content = light ? '#f7f4f3' : '#101013';
  }

  // Hash links keep product and catalog pages directly accessible on static hosting.
  function render(navigate = false) {
    const [path, ...query] = location.hash.slice(1).split('?');
    const [section, id] = path.split('/').filter(Boolean);
    const params = new URLSearchParams(query.join('?'));
    const product = products.find(item => item.id === id);
    route = section || 'home';

    const pages = {
      home: ['Cybersecurity & Electronics Hardware', views.home],
      products: ['Products', () => views.catalog(params)],
      product: [product?.name || 'Product unavailable', () => views.productPage(product)],
      about: ['About', views.about],
      contact: ['Contact', views.contact],
      saved: ['Saved products', views.saved],
      cart: ['Your cart', views.cart],
      checkout: ['Checkout', () => views.checkout(delivery)],
      payment: ['Payment', () => views.payment(delivery)],
      order: ['Order details', () => views.receipt(id)],
      orders: ['My orders', views.orders]
    };
    const [title, view] = Object.hasOwn(pages, route) ? pages[route]
      : ['Page unavailable', () => views.missing('Page unavailable', 'Browse the catalog to find the hardware you’re looking for.')];
    document.title = route === 'home' ? `Redline Supply | ${title}` : `${title} | Redline Supply`;
    main.innerHTML = view();
    header();
    if (navigate) {
      menu(false);
      if (filterFocus && route === 'products') main.querySelector(`[name="${filterFocus}"]`)?.focus();
      else {
        window.scrollTo(0, 0);
        main.focus({ preventScroll: true });
      }
    }
    filterFocus = null;
  }

  function goTo(hash) {
    if (location.hash === hash) render(true);
    else location.hash = hash;
  }

  function changeFilters(form, focus) {
    const query = new URLSearchParams();
    for (const [name, value] of new FormData(form)) {
      if (value.trim()) query.set(name, value.trim());
    }
    filterFocus = focus;
    goTo(query.size ? `#/products?${query}` : '#/products');
  }

  function add(button) {
    const { id } = button.dataset;
    const product = products.find(item => item.id === id);
    const inCart = store.items().find(item => item.product.id === id)?.quantity || 0;
    const requested = button.dataset.product ? Number(main.querySelector('.quantity output').value) : 1;
    const amount = Math.min(requested, store.maxQuantity - inCart);
    if (!amount) return notify('Your cart already has the maximum quantity for this product.');
    store.setQuantity(id, inCart + amount);
    header();
    notify(`${amount > 1 ? amount + ' × ' : ''}${product.name} added to cart.`);
  }

  function changeQuantity(button) {
    const { id, step, cart } = button.dataset;
    const group = button.closest('.quantity');
    const output = group.querySelector('output');
    const amount = Number(output.value) + Number(step);
    if (cart === 'true') {
      store.setQuantity(id, amount);
      render();
      const matching = main.querySelector(`[data-action="quantity"][data-id="${id}"][data-step="${step}"]`);
      if (matching?.disabled) matching.closest('.quantity').querySelector('button:not(:disabled)')?.focus();
      else matching?.focus();
    } else {
      output.value = amount;
      group.querySelector('[data-step="-1"]').disabled = amount <= 1;
      group.querySelector('[data-step="1"]').disabled = amount >= store.maxQuantity;
      if (button.disabled) group.querySelector('button:not(:disabled)')?.focus();
    }
  }

  const actions = {
    skip(event) { event.preventDefault(); main.focus(); },
    menu() { menu(!navigation.classList.contains('open')); },
    theme() {
      const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = theme;
      try { localStorage.setItem('redline-theme', theme); } catch {}
      header();
    },
    add(event, button) { add(button); },
    quantity(event, button) { changeQuantity(button); },
    remove(event, button) {
      store.setQuantity(button.dataset.id, 0);
      render();
      (main.querySelector('[data-action="remove"], .empty a') || main).focus();
      notify('Product removed from cart.');
    },
    save(event, button) {
      const isSaved = store.toggleSaved(button.dataset.id);
      if (route === 'saved') {
        render();
        (main.querySelector('[data-action="save"], .empty a') || main).focus();
      } else {
        button.setAttribute('aria-pressed', String(isSaved));
      }
      notify(isSaved ? 'Product saved.' : 'Product removed from saved products.');
    }
  };

  // Delegate actions to the document so they also work on newly rendered pages.
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-action]');
    if (trigger) actions[trigger.dataset.action]?.(event, trigger);
    if (event.target.closest('#navigation a')) menu(false);
  });

  document.addEventListener('change', event => {
    const field = event.target;
    if (field.matches('#catalog-form select')) changeFilters(field.form, field.name);
  });

  function trimFields(form) {
    for (const field of form.querySelectorAll('input, textarea')) field.value = field.value.trim();
    return form.reportValidity();
  }

  const forms = {
    'catalog-form'(form) { changeFilters(form, 'q'); },
    'contact-form'(form) {
      if (!trimFields(form)) return;
      store.saveInquiry(Object.fromEntries(new FormData(form)));
      notify('Inquiry saved on this device.');
    },
    'checkout-form'(form) {
      if (!trimFields(form)) return;
      delivery = { ...Object.fromEntries(new FormData(form)), reviewedCart: store.cartSignature() };
      goTo('#/payment');
    },
    'payment-form'() {
      if (!delivery) return;
      const order = store.placeOrder(delivery.city, delivery.reviewedCart);
      if (!order) {
        notify('Your cart changed. Review it before placing the order.');
        goTo('#/cart');
        return;
      }
      delivery = null;
      goTo(views.orderLink(order.id));
    }
  };

  document.addEventListener('submit', event => {
    const handle = forms[event.target.id];
    if (!handle) return;
    event.preventDefault();
    handle(event.target);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      menu(false);
      menuButton.focus();
    }
  });

  window.addEventListener('hashchange', () => render(true));
  window.addEventListener('storage', event => {
    if (event.key === 'redline-theme') {
      document.documentElement.dataset.theme = event.newValue === 'light' ? 'light' : 'dark';
      header();
    }
    if (event.key !== store.key) return;
    if (['cart', 'saved', 'orders'].includes(route)) render();
    else {
      header();
      const saved = store.read().saved;
      for (const button of main.querySelectorAll('[data-action="save"]')) {
        button.setAttribute('aria-pressed', String(saved.includes(button.dataset.id)));
      }
    }
  });

  render();
})();
