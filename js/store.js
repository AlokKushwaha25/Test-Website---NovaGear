/* Cart, coupon, click-ID capture, and order state */
(function () {
  var CART_KEY = 'novagear_cart_v1';
  var COUPON_KEY = 'novagear_coupon_v1';
  var ORDER_KEY = 'novagear_last_order_v1';
  var GCLID_KEY = 'novagear_gclid_v1';

  var VALID_COUPONS = {
    'SAVE10': { type: 'percent', value: 10, label: '10% Off' },
    'WELCOME20': { type: 'fixed', value: 20, label: '$20 Off' }
  };

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }

  function captureClickIds() {
    var params = new URLSearchParams(window.location.search);
    var gclid = params.get('gclid');
    var fbclid = params.get('fbclid');
    if (gclid) localStorage.setItem(GCLID_KEY, gclid);
    if (fbclid) localStorage.setItem('novagear_fbclid_v1', fbclid);
  }

  function getCart() {
    return safeParse(localStorage.getItem(CART_KEY), []);
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('novagear:cart-updated', { detail: { cart: cart } }));
  }

  function addItem(productId, qty) {
    qty = Math.max(1, parseInt(qty, 10) || 1);
    var product = window.getProductById(productId);
    if (!product) return null;
    var cart = getCart();
    var existing = cart.find(function (item) { return item.id === productId; });
    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({ id: product.id, quantity: qty });
    }
    saveCart(cart);
    return { product: product, quantity: qty, cart: cart };
  }

  function updateQty(productId, qty) {
    qty = parseInt(qty, 10);
    var cart = getCart();
    if (!qty || qty <= 0) {
      cart = cart.filter(function (i) { return i.id !== productId; });
    } else {
      var target = cart.find(function (i) { return i.id === productId; });
      if (target) target.quantity = qty;
    }
    saveCart(cart);
    return cart;
  }

  function removeItem(productId) {
    var cart = getCart().filter(function (i) { return i.id !== productId; });
    saveCart(cart);
    return cart;
  }

  function clearCart() {
    saveCart([]);
    localStorage.removeItem(COUPON_KEY);
  }

  function getCouponCode() {
    return localStorage.getItem(COUPON_KEY) || '';
  }

  function applyCoupon(code) {
    var normalized = String(code || '').trim().toUpperCase();
    if (!normalized) {
      localStorage.removeItem(COUPON_KEY);
      return { ok: true, code: '', message: 'Promo code removed.' };
    }
    if (!VALID_COUPONS[normalized]) {
      return { ok: false, message: 'Invalid promo code. Try SAVE10 or WELCOME20.' };
    }
    localStorage.setItem(COUPON_KEY, normalized);
    return { ok: true, code: normalized, rule: VALID_COUPONS[normalized], message: 'Applied ' + normalized + ' (' + VALID_COUPONS[normalized].label + ').' };
  }

  function getDetailedItems() {
    return getCart().map(function (entry) {
      var p = window.getProductById(entry.id);
      if (!p) return null;
      return {
        product: p,
        quantity: entry.quantity,
        lineTotal: Number((p.price * entry.quantity).toFixed(2))
      };
    }).filter(Boolean);
  }

  function getTotals() {
    var items = getDetailedItems();
    var subtotal = items.reduce(function (sum, item) { return sum + item.lineTotal; }, 0);
    var couponCode = getCouponCode();
    var discount = 0;
    if (couponCode && VALID_COUPONS[couponCode] && subtotal > 0) {
      var rule = VALID_COUPONS[couponCode];
      discount = rule.type === 'percent' ? subtotal * (rule.value / 100) : Math.min(subtotal, rule.value);
    }
    var discountedSubtotal = Math.max(0, subtotal - discount);
    var shipping = discountedSubtotal === 0 ? 0 : (discountedSubtotal >= 150 ? 0 : 9.99);
    var tax = discountedSubtotal * 0.08;
    var total = discountedSubtotal + shipping + tax;
    var itemCount = items.reduce(function (sum, item) { return sum + item.quantity; }, 0);

    return {
      items: items,
      itemCount: itemCount,
      subtotal: Number(subtotal.toFixed(2)),
      couponCode: couponCode,
      discount: Number(discount.toFixed(2)),
      shipping: Number(shipping.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      total: Number(total.toFixed(2)),
      currency: 'USD'
    };
  }

  function toGA4Item(product, quantity, index) {
    var obj = {
      item_id: product.id,
      item_name: product.name,
      item_brand: product.brand,
      item_category: product.category,
      item_variant: product.variant,
      price: Number(product.price.toFixed(2)),
      quantity: quantity || 1
    };
    if (typeof index === 'number') obj.index = index;
    return obj;
  }

  function saveLastOrder(order) {
    sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
    localStorage.setItem(ORDER_KEY, JSON.stringify(order));
  }

  function getLastOrder() {
    return safeParse(sessionStorage.getItem(ORDER_KEY) || localStorage.getItem(ORDER_KEY), null);
  }

  function formatMoney(amount) {
    return '$' + Number(amount || 0).toFixed(2);
  }

  captureClickIds();

  window.ShopStore = {
    getCart: getCart,
    addItem: addItem,
    updateQty: updateQty,
    removeItem: removeItem,
    clearCart: clearCart,
    getCouponCode: getCouponCode,
    applyCoupon: applyCoupon,
    getDetailedItems: getDetailedItems,
    getTotals: getTotals,
    toGA4Item: toGA4Item,
    saveLastOrder: saveLastOrder,
    getLastOrder: getLastOrder,
    formatMoney: formatMoney,
    getGclid: function () { return localStorage.getItem(GCLID_KEY) || ''; },
    getFbclid: function () { return localStorage.getItem('novagear_fbclid_v1') || ''; }
  };
})();
