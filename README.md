# Redline Supply

An electronics and cybersecurity hardware storefront built with HTML, CSS, and JavaScript.

## Run locally

Open `public/index.html` in a browser. The site uses relative asset paths and hash links, so you can browse every page from that entry point.

## Project layout

```text
public/
  index.html             Page shell, navigation, and footer
  assets/
    css/styles.css       Page layouts, responsive rules, and themes
    images/              Hero, product photos, and favicon
    js/
      theme.js           Applies the saved theme before rendering
      catalog.js         Products, categories, and specifications
      store.js           Cart, saved products, and order and inquiry storage
      views.js           Page templates and shared components
      app.js             Navigation, forms, and shopper interactions
vercel.json              Static hosting configuration
```

## Deploy

Import the repository into Vercel with the repository root selected. The configuration serves `public/` with the **Other** preset and no build step. There are no dependencies or environment variables.

Cart contents, saved products, orders, inquiry drafts, and theme preferences are stored in the visitor’s browser. Checkout saves an order record without charging a payment method or transmitting the order. The contact form saves an inquiry on the same device.
