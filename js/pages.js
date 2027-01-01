/* Page-specific rendering & event wiring */
(function () {
  function buildProductCard(product, listName, index) {
    var href = window.ShopUI.href(product.url);
    return '<article class="product-card" data-product-id="' + product.id + '" data-category="' + product.category + '">' +
      '<a href="' + href + '" class="product-thumb" style="background:' + product.bgSoft + ';" data-select-product="' + product.id + '" data-list="' + listName + '" data-index="' + index + '">' +
        window.getProductSvg(product) +
      '</a>' +
      '<div class="product-body">' +
        '<div class="product-meta"><span>' + product.category + '</span><span>' + product.id + '</span></div>' +
        '<h3 class="product-title"><a href="' + href + '" data-select-product="' + product.id + '" data-list="' + listName + '" data-index="' + index + '">' + product.name + '</a></h3>' +
        '<p class="product-desc">' + product.shortDesc + '</p>' +
        '<div class="product-footer">' +
          '<div>' +
            '<span class="price">' + window.ShopStore.formatMoney(product.price) + '</span>' +
            '<span class="price-compare">' + window.ShopStore.formatMoney(product.compareAtPrice) + '</span>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-sm" data-add-to-cart="' + product.id + '">Add to Cart</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function bindProductCardActions(root) {
    root.addEventListener('click', function (e) {
      var addBtn = e.target.closest('[data-add-to-cart]');
      if (addBtn) {
        var pid = addBtn.getAttribute('data-add-to-cart');
        var res = window.ShopStore.addItem(pid, 1);
        if (res) {
          window.ShopDL.addToCart(res.product, 1);
          window.ShopUI.showToast('Added ' + res.product.name + ' to cart');
        }
        return;
      }
      var sel = e.target.closest('[data-select-product]');
      if (sel) {
        var prod = window.getProductById(sel.getAttribute('data-select-product'));
        if (prod) {
          window.ShopDL.selectItem(sel.getAttribute('data-list') || 'Products', prod, Number(sel.getAttribute('data-index') || 0));
        }
      }
    });
  }

  function initHomePage() {
    window.ShopDL.pushPageContext({ pageType: 'home', pageCategory: 'storefront' });
    var grid = document.getElementById('featured-products-grid');
    if (grid) {
      grid.innerHTML = window.NOVAGEAR_PRODUCTS.map(function (p, i) {
        return buildProductCard(p, 'Homepage Featured', i);
      }).join('');
      bindProductCardActions(grid);
      window.ShopDL.viewItemList('Homepage Featured', window.NOVAGEAR_PRODUCTS);
    }

    // Newsletter form
    var newsForm = document.getElementById('newsletter-form');
    if (newsForm) {
      newsForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var emailInput = document.getElementById('newsletter-email');
        var email = (emailInput.value || '').trim().toLowerCase();
        if (!email) return;
        window.ShopDL.push({
          event: 'newsletter_signup',
          form_id: 'newsletter-form',
          user_email_domain: email.split('@')[1] || '',
          user_data: { email: email }
        });
        document.getElementById('newsletter-feedback').innerHTML =
          '<div class="notice notice-success">Subscribed! Check <code>newsletter_signup</code> in GTM Preview or DataLayer Log.</div>';
        newsForm.reset();
        window.ShopUI.showToast('Newsletter signup tracked!');
      });
    }

    // Inquiry / Contact form
    var contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var topic = document.getElementById('contact-topic').value;
        var email = (document.getElementById('contact-email').value || '').trim().toLowerCase();
        window.ShopDL.push({
          event: 'generate_lead',
          form_id: 'contact-form',
          inquiry_topic: topic,
          value: 25,
          currency: 'USD',
          user_data: { email: email }
        });
        document.getElementById('contact-feedback').innerHTML =
          '<div class="notice notice-success">Inquiry sent (demo). Event <code>generate_lead</code> pushed to dataLayer!</div>';
        contactForm.reset();
      });
    }

    // FAQ accordions
    document.querySelectorAll('.faq-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        var opening = !item.classList.contains('open');
        item.classList.toggle('open');
        if (opening) {
          window.ShopDL.push({
            event: 'faq_toggle',
            faq_question: btn.textContent.replace('+', '').replace('−', '').trim()
          });
        }
      });
    });

    // Mock video engagement button
    var videoBtn = document.getElementById('demo-video-btn');
    if (videoBtn) {
      videoBtn.addEventListener('click', function () {
        window.ShopDL.push({
          event: 'video_start_custom',
          video_title: 'NovaGear Brand Showcase',
          video_duration: 60
        });
        window.ShopUI.showToast('Fired video_start_custom event!');
      });
    }
  }

  function initCatalogPage() {
    window.ShopDL.pushPageContext({ pageType: 'catalog', pageCategory: 'products' });
    var grid = document.getElementById('catalog-products-grid');
    var searchInput = document.getElementById('catalog-search');
    var sortSelect = document.getElementById('catalog-sort');
    var currentCategory = 'All';

    function render() {
      var query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      var sort = sortSelect ? sortSelect.value : 'featured';
      var list = window.NOVAGEAR_PRODUCTS.filter(function (p) {
        var matchCat = currentCategory === 'All' || p.category === currentCategory;
        var matchQuery = !query || p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query) || p.id.toLowerCase().includes(query);
        return matchCat && matchQuery;
      });
      if (sort === 'price_asc') list.sort(function (a, b) { return a.price - b.price; });
      if (sort === 'price_desc') list.sort(function (a, b) { return b.price - a.price; });

      if (!list.length) {
        grid.innerHTML = '<div class="empty-state card" style="grid-column:1/-1;"><h3>No matching products</h3><p>Try clearing your search or switching categories.</p></div>';
        return;
      }
      grid.innerHTML = list.map(function (p, i) { return buildProductCard(p, 'Catalog', i); }).join('');
    }

    document.querySelectorAll('[data-filter-category]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-filter-category]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        currentCategory = btn.getAttribute('data-filter-category');
        window.ShopDL.push({ event: 'product_filter', filter_category: currentCategory });
        render();
      });
    });

    if (searchInput) {
      var searchTimer;
      searchInput.addEventListener('input', function () {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(function () {
          if (searchInput.value.trim().length >= 2) {
            window.ShopDL.push({ event: 'search', search_term: searchInput.value.trim() });
          }
          render();
        }, 350);
      });
    }

    if (sortSelect) sortSelect.addEventListener('change', render);

    if (grid) {
      bindProductCardActions(grid);
      render();
      window.ShopDL.viewItemList('Catalog', window.NOVAGEAR_PRODUCTS);
    }
  }

  function initProductPage() {
    var productId = document.body.getAttribute('data-product-id');
    var product = window.getProductById(productId);
    if (!product) return;

    window.ShopDL.pushPageContext({
      pageType: 'product_detail',
      pageCategory: product.category,
      extra: { product_id: product.id, product_price: product.price }
    });
    window.ShopDL.viewItem(product);

    var media = document.getElementById('pdp-media');
    if (media) media.innerHTML = window.getProductSvg(product);

    var qtyInput = document.getElementById('pdp-qty');
    var decBtn = document.getElementById('pdp-qty-dec');
    var incBtn = document.getElementById('pdp-qty-inc');
    var addBtn = document.getElementById('pdp-add-to-cart');
    var buyNowBtn = document.getElementById('pdp-buy-now');

    if (decBtn && qtyInput) {
      decBtn.addEventListener('click', function () {
        qtyInput.value = String(Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1));
      });
    }
    if (incBtn && qtyInput) {
      incBtn.addEventListener('click', function () {
        qtyInput.value = String((parseInt(qtyInput.value, 10) || 1) + 1);
      });
    }
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        var qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : '1', 10) || 1);
        window.ShopStore.addItem(product.id, qty);
        window.ShopDL.addToCart(product, qty);
        window.ShopUI.showToast('Added ' + qty + ' × ' + product.name + ' to cart');
      });
    }
    if (buyNowBtn) {
      buyNowBtn.addEventListener('click', function () {
        var qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : '1', 10) || 1);
        window.ShopStore.addItem(product.id, qty);
        window.ShopDL.addToCart(product, qty);
        window.location.href = window.ShopUI.href('checkout.html');
      });
    }

    var related = document.getElementById('related-products-grid');
    if (related) {
      var others = window.NOVAGEAR_PRODUCTS.filter(function (p) { return p.id !== product.id; }).slice(0, 4);
      related.innerHTML = others.map(function (p, i) { return buildProductCard(p, 'Related Products', i); }).join('');
      bindProductCardActions(related);
    }
  }

  function initCartPage() {
    window.ShopDL.pushPageContext({ pageType: 'cart', pageCategory: 'checkout_funnel' });
    var totals = window.ShopStore.getTotals();
    window.ShopDL.viewCart(totals);

    function render() {
      var wrap = document.getElementById('cart-content');
      var t = window.ShopStore.getTotals();
      if (!t.items.length) {
        wrap.innerHTML =
          '<div class="card empty-state">' +
            '<h2>Your cart is empty</h2>' +
            '<p style="color:var(--text-muted);margin-bottom:20px;">Add any of the 5 demo products to practice Cart, Checkout, and Purchase tracking.</p>' +
            '<a href="products.html" class="btn btn-primary">Browse 5 Products</a>' +
          '</div>';
        return;
      }

      var rows = t.items.map(function (item) {
        return '<tr>' +
          '<td><strong><a href="' + item.product.url + '">' + item.product.name + '</a></strong><div style="font-size:0.8rem;color:var(--text-light);">' + item.product.id + ' &bull; ' + item.product.category + '</div></td>' +
          '<td>' + window.ShopStore.formatMoney(item.product.price) + '</td>' +
          '<td>' +
            '<div class="qty-control">' +
              '<button type="button" data-cart-dec="' + item.product.id + '">-</button>' +
              '<input type="number" min="1" value="' + item.quantity + '" data-cart-qty="' + item.product.id + '" />' +
              '<button type="button" data-cart-inc="' + item.product.id + '">+</button>' +
            '</div>' +
          '</td>' +
          '<td><strong>' + window.ShopStore.formatMoney(item.lineTotal) + '</strong></td>' +
          '<td><button type="button" class="btn btn-danger btn-sm" data-cart-remove="' + item.product.id + '">Remove</button></td>' +
        '</tr>';
      }).join('');

      wrap.innerHTML =
        '<div class="checkout-grid">' +
          '<div class="card">' +
            '<div class="table-wrap">' +
              '<table>' +
                '<thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Line Total</th><th></th></tr></thead>' +
                '<tbody>' + rows + '</tbody>' +
              '</table>' +
            '</div>' +
            '<div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;align-items:center;">' +
              '<a href="products.html" class="btn btn-secondary btn-sm">&larr; Continue Shopping</a>' +
              '<button type="button" class="btn btn-secondary btn-sm" id="clear-cart-btn">Clear Cart</button>' +
            '</div>' +
          '</div>' +
          '<div class="card">' +
            '<h3 style="margin-top:0;">Order Summary</h3>' +
            '<form id="coupon-form" class="form-group">' +
              '<label for="coupon-input">Promo Code (try <code>SAVE10</code> or <code>WELCOME20</code>)</label>' +
              '<div class="form-inline">' +
                '<input id="coupon-input" class="input" type="text" placeholder="Enter code" value="' + t.couponCode + '" />' +
                '<button type="submit" class="btn btn-secondary btn-sm">Apply</button>' +
              '</div>' +
              '<div id="coupon-msg" class="form-hint"></div>' +
            '</form>' +
            '<div class="summary-row"><span>Subtotal (' + t.itemCount + ' items)</span><span id="cart-subtotal">' + window.ShopStore.formatMoney(t.subtotal) + '</span></div>' +
            (t.discount > 0 ? '<div class="summary-row" style="color:var(--success);"><span>Discount (' + t.couponCode + ')</span><span>-' + window.ShopStore.formatMoney(t.discount) + '</span></div>' : '') +
            '<div class="summary-row"><span>Estimated Shipping</span><span>' + (t.shipping === 0 ? 'FREE' : window.ShopStore.formatMoney(t.shipping)) + '</span></div>' +
            '<div class="summary-row"><span>Estimated Tax (8%)</span><span>' + window.ShopStore.formatMoney(t.tax) + '</span></div>' +
            '<div class="summary-row total"><span>Total</span><span class="cart-total-value" id="cart-total">' + window.ShopStore.formatMoney(t.total) + '</span></div>' +
            '<a href="checkout.html" class="btn btn-primary btn-lg btn-block" id="proceed-to-checkout-btn" style="margin-top:18px;">Proceed to Checkout &rarr;</a>' +
          '</div>' +
        '</div>';

      // Events
      wrap.querySelectorAll('[data-cart-dec]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-cart-dec');
          var entry = window.ShopStore.getCart().find(function (i) { return i.id === id; });
          if (entry && entry.quantity > 1) {
            window.ShopStore.updateQty(id, entry.quantity - 1);
            render();
          }
        });
      });
      wrap.querySelectorAll('[data-cart-inc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-cart-inc');
          var entry = window.ShopStore.getCart().find(function (i) { return i.id === id; });
          if (entry) {
            window.ShopStore.updateQty(id, entry.quantity + 1);
            render();
          }
        });
      });
      wrap.querySelectorAll('[data-cart-remove]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-cart-remove');
          var entry = window.ShopStore.getCart().find(function (i) { return i.id === id; });
          var p = window.getProductById(id);
          window.ShopStore.removeItem(id);
          if (p && entry) window.ShopDL.removeFromCart(p, entry.quantity);
          render();
        });
      });
      var clearBtn = document.getElementById('clear-cart-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          window.ShopStore.clearCart();
          render();
        });
      }
      var couponForm = document.getElementById('coupon-form');
      if (couponForm) {
        couponForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var res = window.ShopStore.applyCoupon(document.getElementById('coupon-input').value);
          if (res.ok) {
            window.ShopDL.push({ event: 'coupon_applied', coupon: res.code });
            render();
            window.ShopUI.showToast(res.message);
          } else {
            document.getElementById('coupon-msg').textContent = res.message;
          }
        });
      }
    }

    render();
  }

  function initCheckoutPage() {
    window.ShopDL.pushPageContext({ pageType: 'checkout', pageCategory: 'checkout_funnel' });
    var t = window.ShopStore.getTotals();
    if (!t.items.length) {
      document.getElementById('checkout-content').innerHTML =
        '<div class="card empty-state">' +
          '<h2>No items in your cart yet</h2>' +
          '<p style="color:var(--text-muted);margin-bottom:20px;">Add a product first so <code>begin_checkout</code> and <code>purchase</code> carry real item data.</p>' +
          '<a href="products.html" class="btn btn-primary">Shop Products</a>' +
        '</div>';
      return;
    }

    window.ShopDL.beginCheckout(t);

    // Populate summary
    var itemsHtml = t.items.map(function (i) {
      return '<div class="summary-row"><span>' + i.quantity + ' × ' + i.product.name + '</span><span>' + window.ShopStore.formatMoney(i.lineTotal) + '</span></div>';
    }).join('');
    document.getElementById('checkout-summary-items').innerHTML = itemsHtml;
    document.getElementById('co-subtotal').textContent = window.ShopStore.formatMoney(t.subtotal);
    document.getElementById('co-discount').textContent = '-' + window.ShopStore.formatMoney(t.discount);
    document.getElementById('co-discount-row').style.display = t.discount > 0 ? 'flex' : 'none';
    document.getElementById('co-shipping').textContent = t.shipping === 0 ? 'FREE' : window.ShopStore.formatMoney(t.shipping);
    document.getElementById('co-tax').textContent = window.ShopStore.formatMoney(t.tax);
    document.getElementById('co-total').textContent = window.ShopStore.formatMoney(t.total);

    var shippingTier = document.getElementById('shipping-method');
    if (shippingTier) {
      shippingTier.addEventListener('change', function () {
        window.ShopDL.addShippingInfo(window.ShopStore.getTotals(), shippingTier.value);
      });
    }

    var form = document.getElementById('checkout-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var latestTotals = window.ShopStore.getTotals();
      var txId = 'ORD-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000);
      var paymentType = document.getElementById('payment-method').value;

      var userData = {
        email: (document.getElementById('co-email').value || '').trim().toLowerCase(),
        phone_number: (document.getElementById('co-phone').value || '').trim(),
        address: {
          first_name: (document.getElementById('co-first-name').value || '').trim(),
          last_name: (document.getElementById('co-last-name').value || '').trim(),
          street: (document.getElementById('co-street').value || '').trim(),
          city: (document.getElementById('co-city').value || '').trim(),
          region: (document.getElementById('co-state').value || '').trim(),
          postal_code: (document.getElementById('co-zip').value || '').trim(),
          country: (document.getElementById('co-country').value || 'US').trim().toUpperCase()
        }
      };

      window.ShopDL.addShippingInfo(latestTotals, shippingTier ? shippingTier.value : 'Standard Ground');
      window.ShopDL.addPaymentInfo(latestTotals, paymentType);

      var order = {
        transactionId: txId,
        createdAt: new Date().toISOString(),
        currency: latestTotals.currency,
        subtotal: latestTotals.subtotal,
        discount: latestTotals.discount,
        couponCode: latestTotals.couponCode,
        shipping: latestTotals.shipping,
        shippingTier: shippingTier ? shippingTier.value : 'Standard Ground',
        paymentType: paymentType,
        tax: latestTotals.tax,
        total: latestTotals.total,
        itemCount: latestTotals.itemCount,
        userData: userData,
        items: latestTotals.items.map(function (i) {
          return {
            id: i.product.id,
            name: i.product.name,
            brand: i.product.brand,
            category: i.product.category,
            variant: i.product.variant,
            price: i.product.price,
            quantity: i.quantity,
            lineTotal: i.lineTotal
          };
        })
      };

      window.ShopStore.saveLastOrder(order);
      window.ShopStore.clearCart();
      window.location.href = 'thank-you.html?order_id=' + encodeURIComponent(txId);
    });
  }

  function initThankYouPage() {
    var order = window.ShopStore.getLastOrder();
    window.ShopDL.pushPageContext({
      pageType: 'thank_you',
      pageCategory: 'conversion',
      extra: order ? { transaction_id: order.transactionId, order_value: order.total } : {}
    });

    var container = document.getElementById('thank-you-content');
    if (!order) {
      container.innerHTML =
        '<div class="card empty-state">' +
          '<h2>No recent order found</h2>' +
          '<p style="color:var(--text-muted);margin-bottom:20px;">Complete the dummy checkout flow to generate a real <code>purchase</code> event with a unique <code>transaction_id</code>.</p>' +
          '<a href="products.html" class="btn btn-primary">Start a Test Order</a>' +
        '</div>';
      return;
    }

    // Prevent duplicate purchase pushes on refresh in the same session if desired,
    // while keeping a manual re-fire button for GTM testing.
    var firedKey = 'novagear_fired_' + order.transactionId;
    var alreadyFired = sessionStorage.getItem(firedKey) === '1';
    if (!alreadyFired) {
      window.ShopDL.purchase(order);
      sessionStorage.setItem(firedKey, '1');
    }

    var itemRows = order.items.map(function (i) {
      return '<tr>' +
        '<td><strong>' + i.name + '</strong><div style="font-size:0.8rem;color:var(--text-light);">' + i.id + ' &bull; ' + i.category + '</div></td>' +
        '<td>' + i.quantity + '</td>' +
        '<td>' + window.ShopStore.formatMoney(i.price) + '</td>' +
        '<td><strong>' + window.ShopStore.formatMoney(i.lineTotal) + '</strong></td>' +
      '</tr>';
    }).join('');

    container.innerHTML =
      '<div class="thank-you-banner">' +
        '<div class="checkmark-circle">&#10003;</div>' +
        '<h1 style="margin:0 0 6px;">Thank you for your test order!</h1>' +
        '<p style="color:var(--text-muted);margin:0;">Order ID: <strong id="order-id-display">' + order.transactionId + '</strong> &bull; Total: <strong id="order-total-display">' + window.ShopStore.formatMoney(order.total) + '</strong></p>' +
        (alreadyFired ? '<p class="form-hint" style="margin-top:8px;">Refresh guard active: <code>purchase</code> already fired once for this order. Use the button below to re-fire during GTM testing.</p>' : '') +
        '<div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="refire-purchase-btn">Re-fire purchase event</button>' +
          '<a href="products.html" class="btn btn-primary btn-sm">Place Another Test Order</a>' +
        '</div>' +
      '</div>' +
      '<div class="checkout-grid">' +
        '<div class="card">' +
          '<h3 style="margin-top:0;">Items Ordered</h3>' +
          '<div class="table-wrap"><table><thead><tr><th>Product</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead><tbody>' + itemRows + '</tbody></table></div>' +
          '<div style="margin-top:18px;max-width:340px;margin-left:auto;">' +
            '<div class="summary-row"><span>Subtotal</span><span>' + window.ShopStore.formatMoney(order.subtotal) + '</span></div>' +
            (order.discount > 0 ? '<div class="summary-row" style="color:var(--success);"><span>Discount (' + order.couponCode + ')</span><span>-' + window.ShopStore.formatMoney(order.discount) + '</span></div>' : '') +
            '<div class="summary-row"><span>Shipping (' + order.shippingTier + ')</span><span>' + (order.shipping === 0 ? 'FREE' : window.ShopStore.formatMoney(order.shipping)) + '</span></div>' +
            '<div class="summary-row"><span>Tax</span><span>' + window.ShopStore.formatMoney(order.tax) + '</span></div>' +
            '<div class="summary-row total"><span>Order Total</span><span>' + window.ShopStore.formatMoney(order.total) + '</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<h3 style="margin-top:0;">Enhanced Conversions / Meta User Data</h3>' +
          '<p class="form-hint" style="margin-bottom:10px;">Pushed in <code>user_data</code> for Google Ads Enhanced Conversions &amp; Meta Advanced Matching:</p>' +
          '<pre>' + JSON.stringify(order.userData, null, 2) + '</pre>' +
          '<h4 style="margin-top:18px;margin-bottom:6px;">Click IDs Captured</h4>' +
          '<p class="form-hint"><code>gclid</code>: ' + (window.ShopStore.getGclid() || 'none (test with ?gclid=TEST123)') + '<br/><code>fbclid</code>: ' + (window.ShopStore.getFbclid() || 'none') + '</p>' +
        '</div>' +
      '</div>';

    document.getElementById('refire-purchase-btn').addEventListener('click', function () {
      window.ShopDL.purchase(order);
      window.ShopUI.showToast('Re-fired purchase event for ' + order.transactionId);
    });
  }

  function initGuidePage() {
    window.ShopDL.pushPageContext({ pageType: 'guide', pageCategory: 'documentation' });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var pageType = document.body.getAttribute('data-page-type');
    if (pageType === 'home') initHomePage();
    if (pageType === 'catalog') initCatalogPage();
    if (pageType === 'product_detail') initProductPage();
    if (pageType === 'cart') initCartPage();
    if (pageType === 'checkout') initCheckoutPage();
    if (pageType === 'thank_you') initThankYouPage();
    if (pageType === 'guide') initGuidePage();
  });
})();
