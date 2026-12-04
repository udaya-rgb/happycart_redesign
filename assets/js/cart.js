// =========================================================================
// HAPPYCART — SHOPPING CART PAGE CONTROLLER
// Builds on the shared state, helpers and cart drawer from app.js.
// =========================================================================
(function () {
  const page = document.getElementById('cartPage');
  if (!page) return;

  const FREE_DELIVERY_THRESHOLD = 499;
  const DELIVERY_FEE = 49;
  const MAX_QTY = 10;
  const SAVED_KEY = 'happycart_saved';
  const COUPON_KEY = 'happycart_coupon';

  const backdrop = document.getElementById('globalBackdrop');
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutBody = document.getElementById('checkoutModalBody');

  const el = {
    heroCount: document.getElementById('cartHeroCount'),
    heroCountLabel: document.getElementById('cartHeroCountLabel'),
    heroSavings: document.getElementById('cartHeroSavings'),
    deliveryCard: document.getElementById('cartDeliveryCard'),
    deliveryTitle: document.getElementById('cartDeliveryTitle'),
    deliverySub: document.getElementById('cartDeliverySub'),
    deliveryBadge: document.getElementById('cartDeliveryBadge'),
    deliveryFill: document.getElementById('cartDeliveryFill'),
    deliveryCity: document.getElementById('cartDeliveryCity'),
    itemsTitle: document.getElementById('cartItemsTitle'),
    itemsSubtitle: document.getElementById('cartItemsSubtitle'),
    clearBtn: document.getElementById('cartClearBtn'),
    itemsRoot: document.getElementById('cartPageItems'),
    emptyState: document.getElementById('cartPageEmpty'),
    couponCard: document.getElementById('cartCouponCard'),
    couponForm: document.getElementById('cartCouponForm'),
    couponInput: document.getElementById('cartPageCouponInput'),
    couponChips: document.getElementById('cartCouponChips'),
    savedSection: document.getElementById('cartSavedSection'),
    savedCount: document.getElementById('cartSavedCount'),
    savedGrid: document.getElementById('cartSavedGrid'),
    summary: document.getElementById('cartPageSummary'),
    savingsPill: document.getElementById('cartSummarySavingsPill'),
    mrpTotal: document.getElementById('cartMrpTotal'),
    productSavings: document.getElementById('cartProductSavings'),
    subtotal: document.getElementById('cartPageSubtotal'),
    couponRow: document.getElementById('cartPageCouponRow'),
    couponName: document.getElementById('cartPageCouponName'),
    couponDiscount: document.getElementById('cartPageCouponDiscount'),
    deliveryFee: document.getElementById('cartPageDeliveryFee'),
    total: document.getElementById('cartPageTotal'),
    savingsNote: document.getElementById('cartPageSavingsNote'),
    checkoutBtn: document.getElementById('cartCheckoutBtn'),
    mobileBar: document.getElementById('cartMobileCheckout'),
    mobileTotal: document.getElementById('cartMobileTotal'),
    mobileCheckoutBtn: document.getElementById('cartMobileCheckoutBtn'),
    recommendGrid: document.getElementById('cartRecommendGrid'),
    recommendSection: document.getElementById('cartRecommendSection')
  };

  let clearArmed = false;
  let clearTimer = null;
  let placingOrder = false;

  const clearBtnDefaultHTML = el.clearBtn ? el.clearBtn.innerHTML : '';
  const deliveryWindow = (function () {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  })();

  // -----------------------------------------------------------------------
  // Utilities
  // -----------------------------------------------------------------------
  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  function formatINR(value) {
    return '₹' + Number(value || 0).toLocaleString('en-IN');
  }

  function readSaved() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
      return Array.isArray(parsed) ? parsed.filter(function (item) { return item && item.id; }) : [];
    } catch (error) {
      return [];
    }
  }

  function writeSaved(items) {
    localStorage.setItem(SAVED_KEY, JSON.stringify(items));
  }

  function persistCoupon() {
    if (state.appliedCoupon) {
      localStorage.setItem(COUPON_KEY, JSON.stringify(state.appliedCoupon));
    } else {
      localStorage.removeItem(COUPON_KEY);
    }
  }

  function restoreCoupon() {
    if (state.appliedCoupon) return;
    try {
      const stored = JSON.parse(localStorage.getItem(COUPON_KEY) || 'null');
      if (stored && stored.code && Number(stored.discount) > 0) {
        state.appliedCoupon = { code: stored.code, discount: Number(stored.discount) };
      }
    } catch (error) {
      /* ignore malformed coupon */
    }
  }

  function cartCount() {
    return state.cart.reduce(function (sum, item) { return sum + (item.qty || 1); }, 0);
  }

  function activeCouponSavings(subtotal) {
    if (!state.appliedCoupon || subtotal <= 0) return 0;
    return Math.min(subtotal, Number(state.appliedCoupon.discount) || 0);
  }

  function getTotals() {
    const subtotal = state.cart.reduce(function (sum, item) {
      return sum + item.price * (item.qty || 1);
    }, 0);
    const mrpTotal = state.cart.reduce(function (sum, item) {
      return sum + (item.mrp || item.price) * (item.qty || 1);
    }, 0);
    const productSavings = Math.max(0, mrpTotal - subtotal);
    const couponSavings = activeCouponSavings(subtotal);
    const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = Math.max(0, subtotal - couponSavings + deliveryFee);
    return {
      subtotal: subtotal,
      mrpTotal: mrpTotal,
      productSavings: productSavings,
      couponSavings: couponSavings,
      deliveryFee: deliveryFee,
      total: total,
      savings: productSavings + couponSavings
    };
  }

  // -----------------------------------------------------------------------
  // Rendering — delivery progress
  // -----------------------------------------------------------------------
  function renderDelivery(totals) {
    if (!el.deliveryCard) return;
    if (totals.subtotal >= FREE_DELIVERY_THRESHOLD && totals.subtotal > 0) {
      el.deliveryCard.classList.add('is-complete');
      el.deliveryTitle.textContent = 'You unlocked FREE express delivery!';
      el.deliverySub.textContent = 'Your order ships free to ' + state.pincode + '.';
      el.deliveryBadge.textContent = 'FREE unlocked';
      el.deliveryFill.style.width = '100%';
    } else {
      el.deliveryCard.classList.remove('is-complete');
      const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - totals.subtotal);
      el.deliveryTitle.textContent = 'You’re ' + formatINR(remaining) + ' away from FREE delivery';
      el.deliverySub.textContent = totals.subtotal > 0
        ? 'Add a little more to unlock free express shipping to ' + state.pincode + '.'
        : 'Add items worth ' + formatINR(FREE_DELIVERY_THRESHOLD) + ' to unlock free express shipping.';
      el.deliveryBadge.textContent = formatINR(FREE_DELIVERY_THRESHOLD) + ' goal';
      const percent = Math.min(100, (totals.subtotal / FREE_DELIVERY_THRESHOLD) * 100);
      el.deliveryFill.style.width = percent + '%';
    }
  }

  // -----------------------------------------------------------------------
  // Rendering — cart items
  // -----------------------------------------------------------------------
  function itemHTML(item) {
    const qty = item.qty || 1;
    const price = Number(item.price) || 0;
    const mrp = Number(item.mrp) || price;
    const lineTotal = price * qty;
    const lineSaving = Math.max(0, (mrp - price) * qty);
    const id = escapeHtml(item.id);

    return `
      <article class="cart-item-card" data-id="${id}">
        <div class="cart-item-media" data-action="view" data-id="${id}" role="button" tabindex="0" aria-label="Quick view ${escapeHtml(item.title)}">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
          ${item.discount ? `<span class="cart-item-discount">-${Number(item.discount)}%</span>` : ''}
        </div>

        <div class="cart-item-info">
          <div class="cart-item-topline">
            <span class="cart-item-cat">${escapeHtml(item.category || 'HappyCart')}</span>
            <span class="cart-item-rating">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.94 6.26 6.56.56-4.98 4.36 1.49 6.44L12 16.4l-6.01 3.22 1.49-6.44L2.5 8.82l6.56-.56L12 2z"/></svg>
              ${escapeHtml(item.rating || '4.5')} <em>(${escapeHtml(item.reviews || 'verified')})</em>
            </span>
          </div>

          <h3 class="cart-item-title" data-action="view" data-id="${id}">${escapeHtml(item.title)}</h3>
          <p class="cart-item-sub">${escapeHtml(item.subtitle || '')}</p>

          <div class="cart-item-badges">
            ${lineSaving > 0 ? `<span class="cart-item-badge cart-item-badge--save">You save ${formatINR(lineSaving)}</span>` : ''}
            <span class="cart-item-badge cart-item-badge--delivery">Free delivery by ${deliveryWindow}</span>
          </div>

          <div class="cart-item-actions">
            <button type="button" class="cart-line-action" data-action="save" data-id="${id}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              Save for later
            </button>
            <button type="button" class="cart-line-action cart-line-action--danger" data-action="remove" data-id="${id}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>
              Remove
            </button>
          </div>
        </div>

        <div class="cart-item-side">
          <div class="cart-item-price">
            <strong>${formatINR(price)}</strong>
            ${mrp > price ? `<em>${formatINR(mrp)}</em>` : ''}
          </div>
          <div class="qty-stepper cart-qty-stepper">
            <button type="button" data-action="dec" data-id="${id}" aria-label="Decrease quantity of ${escapeHtml(item.title)}">−</button>
            <span aria-live="polite">${qty}</span>
            <button type="button" data-action="inc" data-id="${id}" aria-label="Increase quantity of ${escapeHtml(item.title)}">+</button>
          </div>
          <div class="cart-item-linetotal">
            ${qty > 1 ? `${qty} × ${formatINR(price)} = <strong>${formatINR(lineTotal)}</strong>` : `<strong>${formatINR(lineTotal)}</strong>`}
          </div>
        </div>
      </article>
    `;
  }

  function renderItems() {
    const isCartEmpty = state.cart.length === 0;

    if (el.itemsRoot) {
      el.itemsRoot.innerHTML = state.cart.map(itemHTML).join('');
      el.itemsRoot.style.display = isCartEmpty ? 'none' : '';
    }

    if (el.emptyState) el.emptyState.hidden = !isCartEmpty;
    if (el.couponCard) el.couponCard.hidden = isCartEmpty;
    if (el.clearBtn) {
      el.clearBtn.style.display = isCartEmpty ? 'none' : '';
      if (isCartEmpty) resetClearButton();
    }

    if (el.itemsSubtitle) {
      el.itemsSubtitle.textContent = isCartEmpty
        ? 'Your cart is empty — let’s find something you’ll love.'
        : cartCount() + ' item' + (cartCount() === 1 ? '' : 's') + ' ready for checkout';
    }
  }

  // -----------------------------------------------------------------------
  // Rendering — summary
  // -----------------------------------------------------------------------
  function renderSummary(totals) {
    const count = cartCount();
    const isEmpty = count === 0;

    if (el.heroCount) el.heroCount.textContent = count;
    if (el.heroCountLabel) el.heroCountLabel.textContent = count === 1 ? 'item' : 'items';
    if (el.heroSavings) el.heroSavings.textContent = formatINR(totals.savings);

    if (el.mrpTotal) el.mrpTotal.textContent = formatINR(totals.mrpTotal);
    if (el.productSavings) el.productSavings.textContent = '-' + formatINR(totals.productSavings);
    if (el.subtotal) el.subtotal.textContent = formatINR(totals.subtotal);
    if (el.deliveryFee) {
      el.deliveryFee.textContent = totals.deliveryFee === 0 ? 'FREE' : formatINR(totals.deliveryFee);
      el.deliveryFee.classList.toggle('cart-summary-free', totals.deliveryFee === 0);
    }
    if (el.total) el.total.textContent = formatINR(totals.total);
    if (el.mobileTotal) el.mobileTotal.textContent = formatINR(totals.total);

    if (el.couponRow && el.couponName && el.couponDiscount) {
      if (state.appliedCoupon && totals.couponSavings > 0) {
        el.couponRow.hidden = false;
        el.couponName.textContent = state.appliedCoupon.code;
        el.couponDiscount.textContent = '-' + formatINR(totals.couponSavings);
      } else {
        el.couponRow.hidden = true;
      }
    }

    if (el.savingsPill) {
      el.savingsPill.textContent = totals.savings > 0 ? 'You save ' + formatINR(totals.savings) : 'Start saving';
    }
    if (el.savingsNote) {
      el.savingsNote.textContent = totals.savings > 0
        ? 'You’re saving ' + formatINR(totals.savings) + ' on this order'
        : 'Add products to start saving on your order';
    }

    if (el.checkoutBtn) el.checkoutBtn.disabled = isEmpty;
    if (el.mobileCheckoutBtn) el.mobileCheckoutBtn.disabled = isEmpty;
    if (el.mobileBar) el.mobileBar.classList.toggle('is-hidden', isEmpty);
  }

  // -----------------------------------------------------------------------
  // Rendering — saved for later
  // -----------------------------------------------------------------------
  function savedCardHTML(item) {
    const id = escapeHtml(item.id);
    return `
      <article class="cart-saved-card" data-id="${id}">
        <div class="cart-saved-media" data-action="view" data-id="${id}" role="button" tabindex="0" aria-label="Quick view ${escapeHtml(item.title)}">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
        </div>
        <div class="cart-saved-info">
          <h3 data-action="view" data-id="${id}">${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.subtitle || '')}</p>
          <span class="cart-saved-price">${formatINR(item.price)}</span>
        </div>
        <div class="cart-saved-actions">
          <button type="button" class="cart-saved-move" data-action="move-to-cart" data-id="${id}">Move to cart</button>
          <button type="button" class="cart-saved-remove" data-action="remove-saved" data-id="${id}" aria-label="Remove ${escapeHtml(item.title)} from saved items">✕</button>
        </div>
      </article>
    `;
  }

  function renderSaved() {
    if (!el.savedSection || !el.savedGrid) return;
    const saved = readSaved();
    el.savedSection.hidden = saved.length === 0;
    if (el.savedCount) el.savedCount.textContent = saved.length + ' item' + (saved.length === 1 ? '' : 's');
    el.savedGrid.innerHTML = saved.map(savedCardHTML).join('');
  }

  // -----------------------------------------------------------------------
  // Rendering — coupons
  // -----------------------------------------------------------------------
  function renderCoupon() {
    if (!el.couponChips) return;
    const applied = state.appliedCoupon;
    const chips = COUPONS_DATA.map(function (coupon) {
      return `
        <button type="button" class="cart-coupon-chip" data-code="${escapeHtml(coupon.code)}">
          <span>${escapeHtml(coupon.code)}</span>
          <em>${escapeHtml(coupon.title)}</em>
        </button>
      `;
    }).join('');

    el.couponChips.innerHTML = `
      ${applied ? `
        <div class="cart-coupon-applied">
          <span class="cart-coupon-applied-info">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Applied <code>${escapeHtml(applied.code)}</code>
          </span>
          <button type="button" class="cart-coupon-remove" data-action="remove-coupon">Remove</button>
        </div>
      ` : chips}
    `;
    if (el.couponCard) el.couponCard.classList.toggle('is-applied', Boolean(applied));
  }

  // -----------------------------------------------------------------------
  // Rendering — recommendations
  // -----------------------------------------------------------------------
  function recommendCardHTML(product) {
    const id = escapeHtml(product.id);
    return `
      <article class="cart-recommend-card" data-id="${id}">
        <div class="cart-recommend-media" data-action="view" data-id="${id}" role="button" tabindex="0" aria-label="Quick view ${escapeHtml(product.title)}">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}" loading="lazy" />
          ${product.discount ? `<span class="cart-recommend-off">-${Number(product.discount)}%</span>` : ''}
        </div>
        <div class="cart-recommend-info">
          <span class="cart-recommend-cat">${escapeHtml(product.category || 'HappyCart')}</span>
          <h3 data-action="view" data-id="${id}">${escapeHtml(product.title)}</h3>
          <div class="cart-recommend-bottom">
            <div class="cart-recommend-price">
              <strong>${formatINR(product.price)}</strong>
              ${product.mrp > product.price ? `<em>${formatINR(product.mrp)}</em>` : ''}
            </div>
            <button type="button" class="cart-recommend-add" data-action="add" data-id="${id}" aria-label="Add ${escapeHtml(product.title)} to cart" title="Add to cart">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderRecommendations() {
    if (!el.recommendGrid) return;
    const inCart = new Set(state.cart.map(function (item) { return item.id; }));
    const saved = new Set(readSaved().map(function (item) { return item.id; }));
    const picked = [];
    const seen = new Set();

    (DISCOVERY_QUADS || []).forEach(function (quad) {
      (quad.items || []).forEach(function (id) {
        if (seen.has(id) || inCart.has(id) || saved.has(id)) return;
        const product = ALL_CATALOG.find(function (entry) { return entry.id === id; });
        if (product) {
          seen.add(id);
          picked.push(product);
        }
      });
    });

    ALL_CATALOG.forEach(function (product) {
      if (picked.length >= 8) return;
      if (seen.has(product.id) || inCart.has(product.id) || saved.has(product.id)) return;
      seen.add(product.id);
      picked.push(product);
    });

    const finalList = picked.slice(0, 8);
    el.recommendGrid.innerHTML = finalList.map(recommendCardHTML).join('');
    if (el.recommendSection) el.recommendSection.hidden = finalList.length === 0;
  }

  // -----------------------------------------------------------------------
  // Master render
  // -----------------------------------------------------------------------
  function renderAll() {
    const totals = getTotals();
    renderDelivery(totals);
    renderItems();
    renderSummary(totals);
    renderSaved();
    renderCoupon();
    renderRecommendations();
    if (el.deliveryCity) el.deliveryCity.textContent = state.pincode;
    if (typeof syncBadges === 'function') syncBadges();
    if (typeof renderCartDrawer === 'function') renderCartDrawer();
  }

  // -----------------------------------------------------------------------
  // Cart mutations
  // -----------------------------------------------------------------------
  function commitCart() {
    saveState();
    if (typeof syncBadges === 'function') syncBadges();
    if (typeof renderCartDrawer === 'function') renderCartDrawer();
    renderAll();
  }

  function changeQty(id, delta) {
    const item = state.cart.find(function (entry) { return entry.id === id; });
    if (!item) return;
    const nextQty = (item.qty || 1) + delta;
    if (nextQty > MAX_QTY) {
      showToast('You can add up to ' + MAX_QTY + ' units of this item.');
      return;
    }
    if (nextQty <= 0) {
      removeItem(id);
      return;
    }
    item.qty = nextQty;
    commitCart();
  }

  function removeItem(id) {
    const index = state.cart.findIndex(function (entry) { return entry.id === id; });
    if (index === -1) return;
    const item = state.cart[index];
    const card = el.itemsRoot ? el.itemsRoot.querySelector('.cart-item-card[data-id="' + id + '"]') : null;

    function finalize() {
      state.cart.splice(index, 1);
      commitCart();
      showToast('Removed “' + item.title + '” from your cart.');
    }

    if (card) {
      card.classList.add('is-removing');
      window.setTimeout(finalize, 180);
    } else {
      finalize();
    }
  }

  function saveForLater(id) {
    const index = state.cart.findIndex(function (entry) { return entry.id === id; });
    if (index === -1) return;
    const item = state.cart[index];
    const saved = readSaved();
    if (!saved.some(function (entry) { return entry.id === id; })) {
      saved.push(Object.assign({}, item, { qty: item.qty || 1 }));
      writeSaved(saved);
    }
    state.cart.splice(index, 1);
    commitCart();
    showToast('Moved “' + item.title + '” to saved for later.');
  }

  function moveToCart(id) {
    const saved = readSaved();
    const item = saved.find(function (entry) { return entry.id === id; });
    if (!item) return;
    const existing = state.cart.find(function (entry) { return entry.id === id; });
    if (existing) {
      existing.qty = Math.min(MAX_QTY, (existing.qty || 1) + (item.qty || 1));
    } else {
      state.cart.push(Object.assign({}, item, { qty: Math.min(MAX_QTY, item.qty || 1) }));
    }
    writeSaved(saved.filter(function (entry) { return entry.id !== id; }));
    commitCart();
    showToast('Moved “' + item.title + '” to your cart.');
  }

  function removeSaved(id) {
    const saved = readSaved();
    const item = saved.find(function (entry) { return entry.id === id; });
    writeSaved(saved.filter(function (entry) { return entry.id !== id; }));
    renderSaved();
    renderRecommendations();
    if (item) showToast('Removed “' + item.title + '” from saved items.');
  }

  function resetClearButton() {
    if (!el.clearBtn) return;
    clearArmed = false;
    if (clearTimer) {
      window.clearTimeout(clearTimer);
      clearTimer = null;
    }
    el.clearBtn.classList.remove('is-armed');
    el.clearBtn.innerHTML = clearBtnDefaultHTML;
  }

  function clearCart() {
    if (!state.cart.length) return;

    if (!clearArmed) {
      clearArmed = true;
      el.clearBtn.classList.add('is-armed');
      el.clearBtn.textContent = 'Tap again to clear';
      clearTimer = window.setTimeout(resetClearButton, 3200);
      return;
    }

    resetClearButton();
    state.cart = [];
    state.appliedCoupon = null;
    persistCoupon();
    commitCart();
    showToast('Your cart has been cleared.');
  }

  // -----------------------------------------------------------------------
  // Coupons
  // -----------------------------------------------------------------------
  function applyCoupon(code) {
    const normalized = String(code || '').trim().toUpperCase();
    if (!normalized) {
      showToast('Enter a promo code to apply.');
      return;
    }
    if (!state.cart.length) {
      showToast('Add an item before applying a promo code.');
      return;
    }

    const found = COUPONS_DATA.find(function (coupon) { return coupon.code === normalized; });
    let applied = null;

    if (found) {
      applied = { code: found.code, discount: found.discount };
    } else if (normalized === 'WELCOME100') {
      applied = { code: 'WELCOME100', discount: 100 };
    }

    if (!applied) {
      showToast('Invalid promo code. Try HAPPY500, BANK10, FIRST100 or SOUND250.');
      return;
    }

    if (state.appliedCoupon && state.appliedCoupon.code === applied.code) {
      showToast('Coupon “' + applied.code + '” is already applied.');
      return;
    }

    state.appliedCoupon = applied;
    persistCoupon();
    if (el.couponInput) el.couponInput.value = applied.code;
    if (typeof renderCartDrawer === 'function') renderCartDrawer();
    renderAll();
    showToast('Coupon “' + applied.code + '” applied — you save ' + formatINR(applied.discount) + '!');
  }

  function removeCoupon() {
    state.appliedCoupon = null;
    persistCoupon();
    if (typeof renderCartDrawer === 'function') renderCartDrawer();
    renderAll();
    showToast('Promo code removed.');
  }

  // -----------------------------------------------------------------------
  // Checkout
  // -----------------------------------------------------------------------
  const PAYMENT_LABELS = {
    upi: 'UPI',
    card: 'Credit / Debit Card',
    cod: 'Cash on Delivery'
  };

  function paymentOptionsHTML() {
    return [
      { id: 'upi', title: 'UPI', meta: 'Google Pay, PhonePe, Paytm & more' },
      { id: 'card', title: 'Credit / Debit Card', meta: 'Visa, Mastercard, RuPay & EMI' },
      { id: 'cod', title: 'Cash on Delivery', meta: 'Pay when your order arrives' }
    ].map(function (option, index) {
      const selected = index === 0;
      return `
        <label class="checkout-pay-option ${selected ? 'is-selected' : ''}">
          <input type="radio" name="payMethod" value="${option.id}" ${selected ? 'checked' : ''} />
          <span class="checkout-pay-radio" aria-hidden="true"></span>
          <span class="checkout-pay-body">
            <strong>${option.title}</strong>
            <em>${option.meta}</em>
          </span>
        </label>
      `;
    }).join('');
  }

  function checkoutReviewHTML(totals) {
    const items = state.cart.map(function (item) {
      return `
        <div class="checkout-review-item">
          <div class="checkout-review-thumb">
            <img src="${escapeHtml(item.image)}" alt="" />
            <span class="checkout-review-qty">${item.qty || 1}</span>
          </div>
          <div class="checkout-review-info">
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.subtitle || '')}</span>
          </div>
          <span class="checkout-review-price">${formatINR(item.price * (item.qty || 1))}</span>
        </div>
      `;
    }).join('');

    return `
      <div class="checkout-review">
        <div class="checkout-review-items">${items}</div>
        <div class="checkout-review-side">
          <div class="checkout-field">
            <div class="checkout-field-label">
              <span>Deliver to</span>
              <strong class="checkout-pincode-value">${escapeHtml(state.pincode)}</strong>
            </div>
            <button type="button" onclick="openPincodeModal()">Change</button>
          </div>

          <div>
            <span class="checkout-pay-label">Payment method</span>
            <div class="checkout-pay-options">${paymentOptionsHTML()}</div>
          </div>

          <div class="checkout-totals">
            <div><span>Items (${cartCount()})</span><span>${formatINR(totals.subtotal)}</span></div>
            <div><span>Delivery</span><span>${totals.deliveryFee === 0 ? 'FREE' : formatINR(totals.deliveryFee)}</span></div>
            ${totals.couponSavings > 0 ? `<div><span>Coupon savings</span><span>-${formatINR(totals.couponSavings)}</span></div>` : ''}
            <div class="checkout-total"><span>Total payable</span><span>${formatINR(totals.total)}</span></div>
          </div>

          <button type="button" class="cart-checkout-btn" data-action="place-order">Place Order Securely</button>
          <p class="checkout-note">By placing this order you agree to HappyCart’s Terms of Use &amp; Privacy Policy.</p>
        </div>
      </div>
    `;
  }

  function openCheckout() {
    if (!state.cart.length) {
      showToast('Add at least one item to proceed to checkout.');
      return;
    }
    if (!checkoutModal || !checkoutBody) return;

    if (typeof closeAllOverlays === 'function') closeAllOverlays();
    placingOrder = false;

    const totals = getTotals();
    checkoutBody.innerHTML = checkoutReviewHTML(totals);
    checkoutModal.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
  }

  function processOrder() {
    if (placingOrder) return;
    placingOrder = true;

    const totals = getTotals();
    const orderId = 'HC-' + Date.now().toString().slice(-8);
    const payable = formatINR(totals.total);
    const pincode = state.pincode;

    checkoutBody.innerHTML = `
      <div class="checkout-processing">
        <span class="checkout-spinner" aria-hidden="true"></span>
        <strong>Processing your order…</strong>
        <span>Securing your payment and confirming your items.</span>
      </div>
    `;

    window.setTimeout(function () {
      state.cart = [];
      state.appliedCoupon = null;
      persistCoupon();
      saveState();
      if (typeof syncBadges === 'function') syncBadges();
      if (typeof renderCartDrawer === 'function') renderCartDrawer();
      renderAll();

      checkoutBody.innerHTML = `
        <div class="checkout-success">
          <span class="checkout-success-badge" aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </span>
          <h4>Order placed successfully!</h4>
          <p>Thank you for shopping with HappyCart. Your order is confirmed and on its way to you.</p>
          <div class="checkout-success-card">
            <div><span>Order ID</span><strong>#${orderId}</strong></div>
            <div><span>Total paid</span><strong>${payable}</strong></div>
            <div><span>Delivering to</span><strong>${escapeHtml(pincode)}</strong></div>
            <div><span>Estimated delivery</span><strong>2–4 business days</strong></div>
          </div>
          <a class="cart-checkout-btn" href="index.html#deals">Continue Shopping</a>
        </div>
      `;
      placingOrder = false;
    }, 1200);
  }

  // -----------------------------------------------------------------------
  // Quick view helper (keyboard support for card media)
  // -----------------------------------------------------------------------
  function handleActionClick(event) {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;
    const action = trigger.dataset.action;
    const id = trigger.dataset.id;

    if (action === 'view') {
      event.preventDefault();
      if (typeof openQuickView === 'function' && id) openQuickView(id);
      return;
    }
    if (action === 'dec') { event.preventDefault(); changeQty(id, -1); return; }
    if (action === 'inc') { event.preventDefault(); changeQty(id, 1); return; }
    if (action === 'remove') { event.preventDefault(); removeItem(id); return; }
    if (action === 'save') { event.preventDefault(); saveForLater(id); return; }
    if (action === 'move-to-cart') { event.preventDefault(); moveToCart(id); return; }
    if (action === 'remove-saved') { event.preventDefault(); removeSaved(id); return; }
    if (action === 'add') {
      event.preventDefault();
      if (typeof addToCart === 'function' && id) {
        addToCart(id);
      }
    }
  }

  // -----------------------------------------------------------------------
  // Event wiring
  // -----------------------------------------------------------------------
  function bindEvents() {
    if (el.itemsRoot) {
      el.itemsRoot.addEventListener('click', handleActionClick);
      el.itemsRoot.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const trigger = event.target.closest('[data-action="view"]');
        if (!trigger) return;
        event.preventDefault();
        trigger.click();
      });
    }

    if (el.savedGrid) el.savedGrid.addEventListener('click', handleActionClick);

    if (el.recommendGrid) {
      el.recommendGrid.addEventListener('click', handleActionClick);
      el.recommendGrid.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const trigger = event.target.closest('[data-action="view"]');
        if (!trigger) return;
        event.preventDefault();
        trigger.click();
      });
    }

    if (el.clearBtn) el.clearBtn.addEventListener('click', clearCart);

    if (el.couponForm) {
      el.couponForm.addEventListener('submit', function (event) {
        event.preventDefault();
        applyCoupon(el.couponInput ? el.couponInput.value : '');
      });
    }

    if (el.couponChips) {
      el.couponChips.addEventListener('click', function (event) {
        const removeBtn = event.target.closest('[data-action="remove-coupon"]');
        if (removeBtn) {
          event.preventDefault();
          removeCoupon();
          return;
        }
        const chip = event.target.closest('.cart-coupon-chip[data-code]');
        if (chip) {
          event.preventDefault();
          applyCoupon(chip.dataset.code);
        }
      });
    }

    if (el.checkoutBtn) el.checkoutBtn.addEventListener('click', openCheckout);
    if (el.mobileCheckoutBtn) el.mobileCheckoutBtn.addEventListener('click', openCheckout);

    if (checkoutBody) {
      checkoutBody.addEventListener('change', function (event) {
        if (event.target.name !== 'payMethod') return;
        checkoutBody.querySelectorAll('.checkout-pay-option').forEach(function (option) {
          option.classList.toggle('is-selected', option.contains(event.target));
        });
      });

      checkoutBody.addEventListener('click', function (event) {
        const placeBtn = event.target.closest('[data-action="place-order"]');
        if (placeBtn) {
          event.preventDefault();
          processOrder();
        }
      });
    }

    document.addEventListener('happycart:catalogchange', function () {
      renderAll();
    });

    document.addEventListener('happycart:pincodechange', function () {
      if (el.deliveryCity) el.deliveryCity.textContent = state.pincode;
      const modalCity = checkoutBody ? checkoutBody.querySelector('.checkout-pincode-value') : null;
      if (modalCity) modalCity.textContent = state.pincode;
      renderDelivery(getTotals());
    });

    window.addEventListener('storage', function (event) {
      if (event.key === 'happycart_cart') {
        try {
          state.cart = JSON.parse(event.newValue || '[]');
        } catch (error) {
          state.cart = [];
        }
        renderAll();
      }
      if (event.key === SAVED_KEY) renderSaved();
    });

    if (el.itemsRoot) {
      el.itemsRoot.addEventListener('transitionend', function (event) {
        if (event.propertyName === 'opacity' && event.target.classList.contains('is-removing')) {
          event.target.classList.remove('is-removing');
        }
      });
    }
  }

  // -----------------------------------------------------------------------
  // Init
  // -----------------------------------------------------------------------
  function init() {
    restoreCoupon();
    bindEvents();
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
