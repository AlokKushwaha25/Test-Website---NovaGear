/* Shared Header, Footer, Toasts, and Subtle Link Tracking */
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
        'Free express shipping on orders over $150 &mdash; Use code <strong>SAVE10</strong> for 10% off.' +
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
            '<a href="' + href('products.html') + '" id="nav-products" class="' + (active === 'catalog' || active === 'product_detail' ? 'active' : '') + '">Shop</a>' +
            '<a href="' + href('index.html#support') + '" id="nav-support">Support</a>' +
            '<a href="' + href('index.html#faq') + '" id="nav-faq">FAQ</a>' +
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
              '<h4>NovaGear</h4>' +
              '<p style="font-size:0.88rem;color:#94a3b8;margin:0;">Thoughtfully engineered everyday gear for runners, creators, and modern commuters.</p>' +
            '</div>' +
            '<div>' +
              '<h4>Shop</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="' + href('products.html') + '">All Products</a></li>' +
                '<li><a href="' + href('products/aeropulse-running-shoes.html') + '">Footwear</a></li>' +
                '<li><a href="' + href('products/nimbus-anc-headphones.html') + '">Audio</a></li>' +
                '<li><a href="' + href('products/chronofit-smart-watch.html') + '">Wearables</a></li>' +
                '<li><a href="' + href('products/nomad-backpack.html') + '">Accessories</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4>Resources</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="' + href('downloads/novagear-catalog.pdf') + '" download data-file-type="pdf">Product Catalog (PDF)</a></li>' +
                '<li><a href="' + href('downloads/novagear-size-guide.csv') + '" download data-file-type="csv">Size &amp; Spec Sheet (CSV)</a></li>' +
                '<li><a href="' + href('downloads/warranty-info.txt') + '" download data-file-type="txt">Warranty Policy (TXT)</a></li>' +
                '<li><a href="' + href('index.html#faq') + '">Shipping &amp; Returns FAQ</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4>Connect</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="https://tagmanager.google.com/" target="_blank" rel="noopener" data-outbound="gtm">Google Partners</a></li>' +
                '<li><a href="https://analytics.google.com/" target="_blank" rel="noopener" data-outbound="ga4">Analytics</a></li>' +
                '<li><a href="https://ads.google.com/" target="_blank" rel="noopener" data-outbound="gads">Advertising</a></li>' +
                '<li><a href="https://business.facebook.com/" target="_blank" rel="noopener" data-outbound="meta">Meta Business</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>&copy; 2027 NovaGear Inc. All rights reserved.</span>' +
            '<span>San Francisco, CA &bull; support@novagear.example</span>' +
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

  function bindGlobalTracking() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a');
      if (!link) return;

      if (link.hasAttribute('data-track-promo')) {
        window.ShopDL.push({
          event: 'promo_banner_click',
          promo_location: link.getAttribute('data-track-promo'),
          link_url: link.href
        });
      }

      if (link.hasAttribute('download')) {
        window.ShopDL.push({
          event: 'file_download_custom',
          file_name: (link.getAttribute('href') || '').split('/').pop(),
          file_extension: link.getAttribute('data-file-type') || 'unknown',
          link_text: link.textContent.trim()
        });
      }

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
    bindGlobalTracking();
  });
})();
