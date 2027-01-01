/* Shared Header, Footer, Toasts, Global Event Listeners, and Live DataLayer Inspector */
(function () {
  var basePath = document.body.getAttribute('data-base') || '';

  function href(path) {
    return basePath + path;
  }

  function renderHeader() {
    var container = document.getElementById('site-header');
    if (!container) return;
    var active = document.body.getAttribute('data-page-type') || '';

    container.innerHTML =
      '<div class="promo-bar">' +
        'Demo Tracking Store: Use code <strong>SAVE10</strong> (10% off) or <strong>WELCOME20</strong> ($20 off) at cart.' +
        '<a href="' + href('products.html') + '" id="promo-bar-link" data-track-promo="header_bar">Shop Now &rarr;</a>' +
      '</div>' +
      '<header class="site-header">' +
        '<div class="container header-inner">' +
          '<a href="' + href('index.html') + '" class="brand" id="nav-brand">' +
            '<span class="brand-mark">NG</span>' +
            '<span>NovaGear</span>' +
          '</a>' +
          '<nav class="nav-links" aria-label="Main navigation">' +
            '<a href="' + href('index.html') + '" id="nav-home" class="' + (active === 'home' ? 'active' : '') + '">Home</a>' +
            '<a href="' + href('products.html') + '" id="nav-products" class="' + (active === 'catalog' || active === 'product_detail' ? 'active' : '') + '">Products (5)</a>' +
            '<a href="' + href('cart.html') + '" id="nav-cart" class="' + (active === 'cart' ? 'active' : '') + '">Cart</a>' +
            '<a href="' + href('checkout.html') + '" id="nav-checkout" class="' + (active === 'checkout' ? 'active' : '') + '">Checkout</a>' +
            '<a href="' + href('tracking-guide.html') + '" id="nav-guide" class="' + (active === 'guide' ? 'active' : '') + '">GTM Lab (33 Topics)</a>' +
          '</nav>' +
          '<div class="header-actions">' +
            '<a href="' + href('cart.html') + '" class="cart-link" id="header-cart-btn">' +
              '<span>Cart</span>' +
              '<span class="cart-badge" id="header-cart-count">0</span>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</header>';

    updateCartBadge();
  }

  function renderFooter() {
    var container = document.getElementById('site-footer');
    if (!container) return;

    container.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="grid-4">' +
            '<div>' +
              '<h4>NovaGear Demo Store</h4>' +
              '<p style="font-size:0.88rem;color:#94a3b8;margin:0;">A static e-commerce sandbox built for learning GTM, GA4, Google Ads, Meta Pixel, and Meta Tags end-to-end.</p>' +
            '</div>' +
            '<div>' +
              '<h4>Store Pages</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="' + href('index.html') + '">Homepage</a></li>' +
                '<li><a href="' + href('products.html') + '">All 5 Products</a></li>' +
                '<li><a href="' + href('cart.html') + '">Cart Page</a></li>' +
                '<li><a href="' + href('checkout.html') + '">Checkout Page</a></li>' +
                '<li><a href="' + href('thank-you.html') + '">Thank You Page</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4>Downloads &amp; Tracking Links</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="' + href('downloads/novagear-catalog.pdf') + '" download data-file-type="pdf">Catalog PDF (.pdf)</a></li>' +
                '<li><a href="' + href('downloads/novagear-size-guide.csv') + '" download data-file-type="csv">Size Guide (.csv)</a></li>' +
                '<li><a href="' + href('downloads/warranty-info.txt') + '" download data-file-type="txt">Warranty Info (.txt)</a></li>' +
                '<li><a href="' + href('tracking-guide.html') + '">33-Topic GTM Checklist</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4>Outbound &amp; Cross-Domain</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="https://tagmanager.google.com/" target="_blank" rel="noopener" data-outbound="gtm">Google Tag Manager</a></li>' +
                '<li><a href="https://analytics.google.com/" target="_blank" rel="noopener" data-outbound="ga4">Google Analytics 4</a></li>' +
                '<li><a href="https://ads.google.com/" target="_blank" rel="noopener" data-outbound="gads">Google Ads</a></li>' +
                '<li><a href="https://business.facebook.com/" target="_blank" rel="noopener" data-outbound="meta">Meta Business Suite</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>&copy; 2027 NovaGear Dummy Store &mdash; No real orders or payments are processed.</span>' +
            '<span>Built for Google Tag Manager Practice</span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  function updateCartBadge() {
    var badge = document.getElementById('header-cart-count');
    if (badge && window.ShopStore) {
      badge.textContent = String(window.ShopStore.getTotals().itemCount);
    }
  }

  function showToast(message, type) {
    var wrap = document.getElementById('toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toast-container';
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    var toast = document.createElement('div');
    toast.className = 'toast ' + (type || 'success');
    toast.textContent = message;
    wrap.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 3200);
  }

  function renderDataLayerDrawer() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dl-toggle-btn';
    btn.id = 'dl-inspector-toggle';
    btn.innerHTML = '<span class="dl-dot"></span>DataLayer Log (<span id="dl-count">0</span>)';

    var drawer = document.createElement('aside');
    drawer.className = 'dl-drawer';
    drawer.id = 'dl-inspector-drawer';
    drawer.innerHTML =
      '<div class="dl-drawer-header">' +
        '<span>Live window.dataLayer Inspector</span>' +
        '<div class="dl-drawer-actions">' +
          '<button type="button" id="dl-clear-btn">Clear</button>' +
          '<button type="button" id="dl-close-btn">Close</button>' +
        '</div>' +
      '</div>' +
      '<div class="dl-drawer-body" id="dl-drawer-body"></div>';

    document.body.appendChild(btn);
    document.body.appendChild(drawer);

    function sync() {
      var list = window.__DL_HISTORY || [];
      document.getElementById('dl-count').textContent = String(list.length);
      var body = document.getElementById('dl-drawer-body');
      if (!list.length) {
        body.innerHTML = '<div style="color:#94a3b8;">No events recorded yet. Interact with the page!</div>';
        return;
      }
      body.innerHTML = list.slice().reverse().map(function (entry) {
        var eventLabel = entry.payload && entry.payload.event ? entry.payload.event : '(state update)';
        return '<div class="dl-entry">' +
          '<div class="dl-entry-head"><span>' + eventLabel + '</span><span>' + entry.time + '</span></div>' +
          '<pre>' + JSON.stringify(entry.payload, null, 2).replace(/</g, '&lt;') + '</pre>' +
        '</div>';
      }).join('');
    }

    btn.addEventListener('click', function () {
      drawer.classList.toggle('open');
      sync();
    });
    document.getElementById('dl-close-btn').addEventListener('click', function () {
      drawer.classList.remove('open');
    });
    document.getElementById('dl-clear-btn').addEventListener('click', function () {
      window.__DL_HISTORY = [];
      sync();
    });
    window.addEventListener('novagear:datalayer-push', sync);
    sync();
  }

  function bindGlobalTracking() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a');
      if (!link) return;

      // Promo bar click
      if (link.hasAttribute('data-track-promo')) {
        window.ShopDL.push({
          event: 'promo_banner_click',
          promo_location: link.getAttribute('data-track-promo'),
          link_url: link.href
        });
      }

      // File download tracking helper event
      if (link.hasAttribute('download')) {
        window.ShopDL.push({
          event: 'file_download_custom',
          file_name: (link.getAttribute('href') || '').split('/').pop(),
          file_extension: link.getAttribute('data-file-type') || 'unknown',
          link_text: link.textContent.trim()
        });
      }

      // Outbound link tracking helper event
      if (link.hasAttribute('data-outbound')) {
        window.ShopDL.push({
          event: 'outbound_click_custom',
          outbound_platform: link.getAttribute('data-outbound'),
          link_url: link.href,
          link_text: link.textContent.trim()
        });
      }
    });
  }

  window.ShopUI = {
    href: href,
    showToast: showToast,
    updateCartBadge: updateCartBadge
  };

  window.addEventListener('novagear:cart-updated', updateCartBadge);

  document.addEventListener('DOMContentLoaded', function () {
    renderHeader();
    renderFooter();
    renderDataLayerDrawer();
    bindGlobalTracking();
  });
})();
