window.redlineViews = (() => {
  'use strict';

  const { products, categories } = window.redlineCatalog;
  const store = window.redlineStore;
  const currency = new Intl.NumberFormat('en-PK');
  const calendar = new Intl.DateTimeFormat('en-PK', { day: 'numeric', month: 'long', year: 'numeric' });
  const money = value => `Rs. ${currency.format(value)}`;

  const icons = {
    brand: '<path fill="currentColor" stroke="none" d="M13 3h5L9 21H4zm5 5h4l-6.5 13h-4z"/>',
    truck: '<path d="M2 6h13v11H2zm13 4h4l3 4v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    moon: '<path d="M20.4 15.1A8.3 8.3 0 0 1 8.9 3.6a8.6 8.6 0 1 0 11.5 11.5Z"/>',
    heart: '<path d="M20.8 8.5c0 4.4-8.8 9.6-8.8 9.6S3.2 12.9 3.2 8.5A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.8 1.8Z"/>',
    bag: '<path d="M5 8h14l1 12H4zM9 10V6a3 3 0 0 1 6 0v4"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    search: '<circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 5 5"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/>',
    wifi: '<path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0m-11 4a5.7 5.7 0 0 1 8 0"/><circle cx="12" cy="20" r=".75"/>',
    key: '<path d="M14.5 14a5.4 5.4 0 1 0-4.4-4.4L3 16.7V21h4v-2h2v-2h2z"/><circle cx="16.4" cy="7.6" r="1"/>',
    wave: '<path d="M2 12h4l2.4-7 4.9 14 2.5-7H22"/>',
    package: '<path d="m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4m-9 4v10M8 5l9 4"/>',
    message: '<path d="M4 4h16a1 1 0 0 1 1 1v12H9l-5 4v-4H3V5a1 1 0 0 1 1-1zM7 9h10m-10 4h7"/>',
    check: '<path d="m5 12 4 4L19 6"/>'
  };

  function icon(name) {
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
  }

  // Escape text from form fields, browser storage, and URLs before rendering it.
  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]
    );
  }

  const productLink = id => `#/product/${id}`;
  const categoryLink = id => `#/products?category=${id}`;
  const orderLink = id => `#/order/${encodeURIComponent(id)}`;
  const categoryName = id => categories.find(category => category.id === id)?.name || '';

  function photo(product, eager = false) {
    return `<img src="assets/images/${product.id}.jpg" alt="${product.alt}" width="414" height="414"
      ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
  }

  function saveButton(product) {
    return `<button class="icon-button save-button" type="button" data-action="save" data-id="${product.id}"
      aria-pressed="${store.read().saved.includes(product.id)}" aria-label="Save ${product.name}">${icon('heart')}</button>`;
  }

  function productCard(product) {
    return `<article class="product-card">
      <div class="card-image"><a href="${productLink(product.id)}" aria-label="View ${product.name}">${photo(product)}</a>${saveButton(product)}</div>
      <div class="card-body">
        <h3><a href="${productLink(product.id)}">${product.name}</a></h3><p class="product-type">${product.type}</p>
        <div class="card-bottom"><strong>${money(product.price)}</strong>
          <button class="icon-button quick-add" type="button" data-action="add" data-id="${product.id}" aria-label="Add ${product.name} to cart">${icon('plus')}</button>
        </div>
      </div>
    </article>`;
  }

  const grid = list => `<div class="product-grid">${list.map(productCard).join('')}</div>`;

  function sectionHeading(title, link = '') {
    return `<div class="section-heading"><h2>${title}</h2>${link}</div>`;
  }

  function pageHeading(title, copy = '') {
    return `<div class="page-heading"><h1>${title}</h1>${copy ? `<p>${copy}</p>` : ''}</div>`;
  }

  function home() {
    const signal = products[0];
    const featured = [signal, products[2], products[4]];
    return `<section class="hero">
      <div class="shell hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">${icon('wave')} Cybersecurity &amp; electronics hardware</p>
          <h1>Gear for the <em>security bench.</em></h1>
          <p>Build with development boards, connect with network gear, and test your work with bench instruments.</p>
          <div class="button-row"><a href="#/products" class="button primary">Explore products</a><a href="${productLink('signal-one')}" class="button hero-secondary">Meet Signal One</a></div>
        </div>
        <a class="hero-display" href="${productLink(signal.id)}" aria-label="View ${signal.name}">
          <div class="hero-media">
            <img src="assets/images/hero.jpg" alt="Signal One electronics tester standing on a red-lit workbench" width="1536" height="1024" fetchpriority="high">
          </div>
          <div class="hero-readout">
            <span class="hero-symbol">${icon('wave')}</span>
            <span class="hero-product"><strong>${signal.name}</strong><span>${signal.type}</span></span>
            <span class="hero-price">${money(signal.price)}</span>
          </div>
        </a>
      </div>
    </section>
    <nav class="category-strip" aria-label="Shop by category"><div class="shell category-grid">
      ${categories.map(category => `<a href="${categoryLink(category.id)}">${icon(category.icon)}<span>${category.name}</span></a>`).join('')}
    </div></nav>
    <section class="shell section-space featured-section" aria-label="Featured gear">
      ${sectionHeading('Featured gear', '<a class="text-link" href="#/products">View all products</a>')}
      ${grid(featured)}
    </section>
    <section class="shell section-space">
      <div class="bench-panel">
        <div class="bench-photo">${photo(products[5])}</div>
        <div class="bench-copy"><h2>Stock your workbench</h2>
          <p>Start with a development board for your build. Add the tools you need to network it, check its signals, and secure your accounts.</p>
          <a href="#/about" class="button secondary">About Redline Supply</a>
        </div>
      </div>
    </section>`;
  }

  function catalog(params) {
    const query = (params.get('q') || '').trim().slice(0, 100);
    const category = categories.some(item => item.id === params.get('category')) ? params.get('category') : '';
    const sort = params.get('sort') || '';
    const list = products.filter(product => (!category || product.category === category)
      && `${product.name} ${product.type} ${product.detail} ${categoryName(product.category)} ${product.sku}`.toLowerCase().includes(query.toLowerCase()));
    if (sort === 'price-up') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-down') list.sort((a, b) => b.price - a.price);

    return `<section class="shell page-space catalog-page">
      ${pageHeading('Products', 'Browse hardware for development, networking, authentication, and electronics testing.')}
      <form id="catalog-form" class="catalog-controls" aria-label="Find products">
        <div class="field catalog-search">
          <label for="catalog-search">Search products</label>
          <div class="search-field">${icon('search')}
            <input type="search" name="q" id="catalog-search" placeholder="Name, type, or SKU" maxlength="100" value="${escapeHtml(query)}">
            <button type="submit" class="button primary">Search</button>
          </div>
        </div>
        <label class="field"><span>Category</span><select name="category">
          <option value="">All categories</option>
          ${categories.map(item => `<option value="${item.id}"${item.id === category ? ' selected' : ''}>${item.name}</option>`).join('')}
        </select></label>
        <label class="field"><span>Sort by</span><select name="sort">
          <option value="">Featured</option><option value="price-up"${sort === 'price-up' ? ' selected' : ''}>Price, low to high</option>
          <option value="price-down"${sort === 'price-down' ? ' selected' : ''}>Price, high to low</option>
        </select></label>
      </form>
      <p class="results" role="status">${list.length} ${list.length === 1 ? 'product' : 'products'}${query ? ` for “${escapeHtml(query)}”` : ''}</p>
      ${list.length ? grid(list) : empty('search', 'No matching products', 'Try a different name or category.', 'Clear filters')}
    </section>`;
  }

  function quantity(id, amount, inCart = false) {
    return `<div class="quantity" aria-label="Quantity">
      <button type="button" data-action="quantity" data-id="${id}" data-step="-1" data-cart="${inCart}" aria-label="Decrease quantity"${amount <= 1 ? ' disabled' : ''}>${icon('minus')}</button>
      <output aria-label="Current quantity">${amount}</output>
      <button type="button" data-action="quantity" data-id="${id}" data-step="1" data-cart="${inCart}" aria-label="Increase quantity"${amount >= store.maxQuantity ? ' disabled' : ''}>${icon('plus')}</button>
    </div>`;
  }

  function productPage(product) {
    if (!product) return missing('Product unavailable', 'Browse the catalog to find another item.');
    const related = products.filter(item => item.category === product.category && item.id !== product.id).slice(0, 3);
    return `<section class="shell page-space">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/products">Products</a><span>/</span><span aria-current="page">${product.name}</span></nav>
      <div class="product-layout">
        <div class="product-photo">${photo(product, true)}</div>
        <div class="product-info">
          <p class="eyebrow">${product.type}</p><h1>${product.name}</h1>
          <p class="product-price">${money(product.price)}</p><p class="product-description">${product.detail}</p>
          <div class="purchase-row">${quantity(product.id, 1)}
            <button class="button primary" type="button" data-action="add" data-id="${product.id}" data-product="true">${icon('bag')} Add to cart</button>${saveButton(product)}
          </div>
          <p class="shipping-note">${icon('truck')} Free delivery at ${money(store.freeShippingAt)}.</p>
          <div class="details">
            <details open><summary>Specifications</summary><dl class="specs">${Object.entries({ SKU: product.sku, ...product.specs }).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl></details>
            <details><summary>In the box</summary><p>${product.box}</p></details>
          </div>
        </div>
      </div>
    </section>
    ${related.length ? `<section class="shell related section-space" aria-label="Related products">${sectionHeading('Related products')}${grid(related)}</section>` : ''}`;
  }

  function about() {
    return `<section class="shell page-space">
      ${pageHeading('About Redline Supply')}
      <div class="bench-panel about-panel">
        <div class="bench-photo">${photo(products[0], true)}</div>
        <div class="bench-copy"><h2>Hardware for hands-on work</h2>
          <p>Redline Supply brings development, connectivity, authentication, and test tools together in one shop. Look up the connector, supported platform, and box contents on each product page before choosing a tool.</p>
          <p>Whether you’re setting up a first breadboard or maintaining an electronics bench, start with the task and choose the gear that fits it.</p>
          <a href="#/products" class="button primary">Browse hardware</a>
        </div>
      </div>
      <div class="about-categories">${categories.map(category => `<a class="panel about-category" href="${categoryLink(category.id)}">
        ${icon(category.icon)}<span>${category.name}</span>
      </a>`).join('')}</div>
    </section>`;
  }

  function contact() {
    const draft = store.read().inquiry || {};
    const topics = ['Product compatibility', 'Order question', 'General inquiry'];
    return `<section class="shell page-space">
      ${pageHeading('Contact', 'Have a question about a product or an order? Prepare your inquiry here.')}
      <div class="checkout-layout">
        <form id="contact-form" class="panel form-panel">
          <div class="form-grid">
            <label class="field"><span>Name</span><input name="name" autocomplete="name" required maxlength="80" value="${escapeHtml(draft.name)}"></label>
            <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required maxlength="120" value="${escapeHtml(draft.email)}"></label>
            <label class="field wide"><span>Topic</span><select name="topic">${topics.map(topic => `<option${draft.topic === topic ? ' selected' : ''}>${topic}</option>`).join('')}</select></label>
            <label class="field wide"><span>Message</span><textarea name="message" rows="6" required maxlength="1500" placeholder="Include the product name or order reference if you have one.">${escapeHtml(draft.message)}</textarea></label>
          </div>
          <p class="form-note">Your inquiry is saved on this device.</p>
          <button type="submit" class="button primary">Save inquiry</button>
        </form>
        <aside class="panel support-panel"><h2>Find it faster</h2>
          <a href="#/products">${icon('chip')} Product specifications</a>
          <a href="#/orders">${icon('package')} Order history</a>
          <div class="details"><details><summary>Delivery charges</summary><p>Standard delivery is ${money(store.standardDelivery)} within Pakistan. Orders of ${money(store.freeShippingAt)} or more qualify for free delivery.</p></details></div>
        </aside>
      </div>
    </section>`;
  }

  function empty(symbol, title, copy, label = 'Explore products', link = '#/products') {
    return `<div class="panel empty"><span class="empty-icon">${icon(symbol)}</span><h2>${title}</h2><p>${copy}</p>
      <a class="button primary" href="${link}">${label}</a></div>`;
  }

  function missing(title, copy) {
    return `<section class="shell page-space">${pageHeading(title)}${empty('search', 'Explore the catalog', copy)}</section>`;
  }

  function saved() {
    const ids = store.read().saved;
    const list = products.filter(product => ids.includes(product.id));
    return `<section class="shell page-space">${pageHeading('Saved products', 'Keep track of the hardware you’re considering.')}
      ${list.length ? grid(list) : empty('heart', 'No saved products yet', 'Use the heart on a product to save it here.')}
    </section>`;
  }

  function breakdown({ subtotal, shipping, total }) {
    return `<dl class="totals">
      <div><dt>Subtotal</dt><dd>${money(subtotal)}</dd></div>
      <div><dt>Delivery</dt><dd>${shipping ? money(shipping) : 'Free'}</dd></div>
      <div class="total"><dt>Total <small>PKR</small></dt><dd>${money(total)}</dd></div>
    </dl>`;
  }

  function orderSummary(lines, action = '') {
    return `<aside class="panel summary" aria-label="Order summary"><h2>Order summary</h2>${breakdown(store.totals(lines))}${action}</aside>`;
  }

  function cart() {
    const lines = store.items();
    if (!lines.length) return `<section class="shell page-space">${pageHeading('Your cart')}${empty('bag', 'Your cart is empty', 'Find the right hardware for your bench.')}</section>`;

    const { subtotal } = store.totals(lines);
    const remaining = Math.max(0, store.freeShippingAt - subtotal);
    return `<section class="shell page-space">
      <div class="section-heading">${pageHeading('Your cart')}<a class="text-link" href="#/products">Continue shopping</a></div>
      <div class="checkout-layout">
        <div class="panel cart-panel">
          <p class="shipping-note">${icon('truck')} ${remaining ? `Add ${money(remaining)} to qualify for free delivery.` : 'Your cart qualifies for free delivery.'}</p>
          <ul class="cart-items">${lines.map(({ product, quantity: amount }) => `<li>
            <a class="cart-photo" href="${productLink(product.id)}">${photo(product)}</a>
            <div><h2><a href="${productLink(product.id)}">${product.name}</a></h2><p>${money(product.price)} each</p>${quantity(product.id, amount, true)}</div>
            <div class="cart-end"><strong>${money(product.price * amount)}</strong><button type="button" class="text-link" data-action="remove" data-id="${product.id}">Remove</button></div>
          </li>`).join('')}</ul>
        </div>
        ${orderSummary(lines, '<a class="button primary full" href="#/checkout">Go to checkout</a>')}
      </div>
    </section>`;
  }

  function steps(payment = false) {
    return `<ol class="steps" aria-label="Checkout progress">
      <li${payment ? '' : ' aria-current="step"'}><span>${payment ? icon('check') : '1'}</span>${payment ? '<a href="#/checkout">Delivery</a>' : 'Delivery'}</li>
      <li${payment ? ' aria-current="step"' : ''}><span>2</span> Payment</li><li><span>3</span> Confirmation</li>
    </ol>`;
  }

  function checkout(delivery) {
    const lines = store.items();
    if (!lines.length) return cart();
    return `<section class="shell page-space">
      ${pageHeading('Checkout')}${steps()}
      <div class="checkout-layout">
        <form id="checkout-form" class="panel form-panel">
          <h2>Delivery details</h2><p>Enter an address within Pakistan.</p>
          <div class="form-grid">
            <label class="field"><span>Full name</span><input name="name" autocomplete="name" required maxlength="80" value="${escapeHtml(delivery?.name)}"></label>
            <label class="field"><span>Email address</span><input name="email" type="email" autocomplete="email" required maxlength="120" value="${escapeHtml(delivery?.email)}"></label>
            <label class="field wide"><span>Street address</span><input name="address" autocomplete="street-address" required maxlength="160" value="${escapeHtml(delivery?.address)}"></label>
            <label class="field"><span>City</span><input name="city" autocomplete="address-level2" required maxlength="80" value="${escapeHtml(delivery?.city)}"></label>
            <label class="field"><span>Postal code</span><input name="postcode" autocomplete="postal-code" inputmode="numeric" pattern="[0-9]{5}" title="Enter a 5-digit postal code" required maxlength="5" value="${escapeHtml(delivery?.postcode)}"></label>
          </div>
          <button type="submit" class="button primary">Continue to payment</button>
        </form>
        ${orderSummary(lines)}
      </div>
    </section>`;
  }

  function payment(delivery) {
    const lines = store.items();
    if (!delivery || !lines.length) return `<section class="shell page-space">${pageHeading('Payment')}
      ${empty('truck', 'Start with delivery details', 'Review the cart and complete the delivery step.', 'Review cart', '#/cart')}</section>`;
    return `<section class="shell page-space">
      ${pageHeading('Payment')}${steps(true)}
      <div class="checkout-layout">
        <form id="payment-form" class="panel form-panel">
          <h2>Payment method</h2>
          <div class="method">${icon('truck')}<div><strong>Cash on delivery</strong><p>No payment is taken at checkout.</p></div></div>
          <p class="form-note">The order is saved in this browser.</p>
          <button type="submit" class="button primary">Place order</button>
        </form>
        ${orderSummary(lines, `<p class="shipping-note">${icon('truck')} Delivery to ${escapeHtml(delivery.city)}</p>`)}
      </div>
    </section>`;
  }

  function date(time) {
    const parsed = new Date(time);
    return Number.isNaN(parsed.getTime()) ? '' : calendar.format(parsed);
  }

  function receipt(id) {
    const order = store.read().orders.find(record => record.id === id);
    if (!order) return missing('Order unavailable', 'This order could not be found in this browser.');
    return `<section class="shell page-space receipt">
      ${pageHeading('Order saved', `${escapeHtml(order.id)} · ${date(order.date)}`)}
      <div class="panel summary"><h2>Order details</h2><p>Cash on delivery · ${escapeHtml(order.city)}</p>
        <ul class="receipt-items">${order.items.map(item => `<li><span>${item.quantity} × ${escapeHtml(item.name)}</span><strong>${money(item.price * item.quantity)}</strong></li>`).join('')}</ul>
        ${breakdown(order)}
      </div>
      <div class="button-row"><a href="#/orders" class="button secondary">My orders</a><a href="#/products" class="button primary">Continue shopping</a></div>
    </section>`;
  }

  function orders() {
    const records = store.read().orders;
    return `<section class="shell page-space">${pageHeading('My orders', 'Orders saved on this device.')}
      ${records.length ? `<ul class="order-list">${records.map(order => `<li class="panel"><div><strong>${escapeHtml(order.id)}</strong><p>${date(order.date)}</p></div>
        <strong>${money(order.total)}</strong><a href="${orderLink(order.id)}" class="button secondary">View order</a></li>`).join('')}</ul>`
        : empty('package', 'No orders yet', 'Your saved orders will appear here after checkout.')}
    </section>`;
  }

  return { icon, home, catalog, productPage, about, contact, saved, cart, checkout, payment, receipt, orders, missing, orderLink };
})();
