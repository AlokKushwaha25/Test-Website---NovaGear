/* Clean background dataLayer events for GTM / GA4 / Google Ads / Meta Pixel */
(function () {
  window.dataLayer = window.dataLayer || [];

  function push(payload) {
    window.dataLayer.push(payload);
  }

  function pushEcommerce(eventName, ecommerceData, extra) {
    push({ ecommerce: null });
    push(Object.assign({ event: eventName, ecommerce: ecommerceData }, extra || {}));
  }

  function pushPageContext(meta) {
    push(Object.assign({
      event: 'page_context_ready',
      page_type: meta.pageType || 'page',
      page_category: meta.pageCategory || 'general',
      page_title: document.title,
      currency: 'USD',
      user_logged_in: false,
      cart_item_count: window.ShopStore ? window.ShopStore.getTotals().itemCount : 0,
      gclid: window.ShopStore ? window.ShopStore.getGclid() : '',
      fbclid: window.ShopStore ? window.ShopStore.getFbclid() : ''
    }, meta.extra || {}));
  }

  window.ShopDL = {
    push: push,
    pushEcommerce: pushEcommerce,
    pushPageContext: pushPageContext,

    viewItemList: function (listName, products) {
      pushEcommerce('view_item_list', {
        item_list_id: listName.toLowerCase().replace(/\s+/g, '_'),
        item_list_name: listName,
        items: products.map(function (p, i) { return window.ShopStore.toGA4Item(p, 1, i); })
      });
    },

    selectItem: function (listName, product, index) {
      pushEcommerce('select_item', {
        item_list_id: listName.toLowerCase().replace(/\s+/g, '_'),
        item_list_name: listName,
        items: [window.ShopStore.toGA4Item(product, 1, index)]
      });
    },

    viewItem: function (product) {
      pushEcommerce('view_item', {
        currency: 'USD',
        value: Number(product.price.toFixed(2)),
        items: [window.ShopStore.toGA4Item(product, 1)]
      }, {
        content_ids: [product.id],
        content_name: product.name,
        content_category: product.category,
        content_type: 'product'
      });
    },

    addToCart: function (product, qty) {
      qty = qty || 1;
      pushEcommerce('add_to_cart', {
        currency: 'USD',
        value: Number((product.price * qty).toFixed(2)),
        items: [window.ShopStore.toGA4Item(product, qty)]
      }, {
        content_ids: [product.id],
        content_name: product.name,
        content_type: 'product',
        added_quantity: qty
      });
    },

    removeFromCart: function (product, qty) {
      qty = qty || 1;
      pushEcommerce('remove_from_cart', {
        currency: 'USD',
        value: Number((product.price * qty).toFixed(2)),
        items: [window.ShopStore.toGA4Item(product, qty)]
      });
    },

    viewCart: function (totals) {
      pushEcommerce('view_cart', {
        currency: totals.currency,
        value: totals.subtotal,
        coupon: totals.couponCode || undefined,
        items: totals.items.map(function (item) {
          return window.ShopStore.toGA4Item(item.product, item.quantity);
        })
      });
    },

    beginCheckout: function (totals) {
      pushEcommerce('begin_checkout', {
        currency: totals.currency,
        value: totals.total,
        coupon: totals.couponCode || undefined,
        items: totals.items.map(function (item) {
          return window.ShopStore.toGA4Item(item.product, item.quantity);
        })
      }, {
        content_ids: totals.items.map(function (i) { return i.product.id; }),
        num_items: totals.itemCount
      });
    },

    addShippingInfo: function (totals, shippingTier) {
      pushEcommerce('add_shipping_info', {
        currency: totals.currency,
        value: totals.total,
        shipping_tier: shippingTier || 'Standard Ground',
        items: totals.items.map(function (item) {
          return window.ShopStore.toGA4Item(item.product, item.quantity);
        })
      });
    },

    addPaymentInfo: function (totals, paymentType) {
      pushEcommerce('add_payment_info', {
        currency: totals.currency,
        value: totals.total,
        payment_type: paymentType || 'Credit Card',
        items: totals.items.map(function (item) {
          return window.ShopStore.toGA4Item(item.product, item.quantity);
        })
      });
    },

    purchase: function (order) {
      pushEcommerce('purchase', {
        transaction_id: order.transactionId,
        affiliation: 'NovaGear Online Store',
        value: order.total,
        tax: order.tax,
        shipping: order.shipping,
        currency: order.currency,
        coupon: order.couponCode || undefined,
        items: order.items.map(function (item) {
          return {
            item_id: item.id,
            item_name: item.name,
            item_brand: item.brand,
            item_category: item.category,
            item_variant: item.variant,
            price: item.price,
            quantity: item.quantity
          };
        })
      }, {
        user_data: order.userData,
        content_ids: order.items.map(function (i) { return i.id; }),
        content_type: 'product',
        num_items: order.itemCount
      });
    }
  };
})();
