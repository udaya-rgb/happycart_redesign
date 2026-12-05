(function () {
  'use strict';

  const KEYS = {
    user: 'happycart_user',
    theme: 'happycart_theme',
    cart: 'happycart_cart',
    wishlist: 'happycart_wishlist',
    history: 'happycart_history',
    savedLater: 'happycart_saved_later',
    orders: 'happycart_orders',
    addresses: 'happycart_addresses',
    payments: 'happycart_payments',
    coupons: 'happycart_coupons',
    rewards: 'happycart_rewards',
    reviews: 'happycart_reviews',
    preferences: 'happycart_preferences',
    loginHistory: 'happycart_login_history',
    coupon: 'happycart_coupon',
    seeded: 'happycart_account_seeded_v1'
  };

  const page = document.body.getAttribute('data-account-page') || 'profile';

  let user = null;
  let orders = [];
  let addresses = [];
  let payments = null;
  let coupons = [];
  let rewards = null;
  let reviews = [];
  let prefs = null;
  let sessions = [];
  let savedLater = [];
  let historyIds = [];

  const state = {
    orderFilter: 'all',
    orderQuery: '',
    wishTab: 'wishlist',
    couponTab: 'available'
  };

  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.3 7 12 12 20.7 7"/><line x1="12" y1="22" x2="12" y2="12"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="15" x2="10" y2="15"/>',
    gift: '<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5" rx="1"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    settings: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    truck: '<rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    chevron: '<polyline points="9 18 15 12 9 6"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    close: '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',
    print: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
    mobile: '<rect x="5" y="2" width="14" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/>',
    wallet: '<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
    sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    ban: '<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>',
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="M16.71 13.88l.7.71-2.82 2.82"/>',
    refreshSmall: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    upi: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 12h8"/><path d="M12 8v8"/>'
  };

  function icon(name, size) {
    var s = size || 18;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.grid) + '</svg>';
  }

  function starIcon(filled, size) {
    var s = size || 14;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="' + (filled ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  }

  function starsRow(rating, size) {
    var rounded = Math.round(Number(rating) || 0);
    var out = '<span class="ac-stars" aria-label="' + rounded + ' out of 5 stars">';
    for (var i = 1; i <= 5; i += 1) out += starIcon(i <= rounded);
    return out + '</span>';
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (raw == null) return fallback;
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (error) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {}
  }

  function formatINR(value) {
    return '\u20B9' + Number(value || 0).toLocaleString('en-IN');
  }

  function formatDate(value, withTime) {
    var date = value ? new Date(value) : new Date();
    if (isNaN(date.getTime())) return '';
    var opts = withTime
      ? { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }
      : { day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-IN', opts);
  }

  function isoAgo(days, hours) {
    var date = new Date();
    date.setDate(date.getDate() - (days || 0));
    if (hours) date.setHours(date.getHours() - hours);
    return date.toISOString();
  }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function initialsOf(name) {
    var parts = String(name || 'HappyCart Shopper').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'HC';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function firstNameOf(name) {
    return String(name || 'Shopper').trim().split(/\s+/)[0] || 'Shopper';
  }

  function catalog() {
    if (typeof ALL_CATALOG !== 'undefined' && Array.isArray(ALL_CATALOG)) return ALL_CATALOG;
    return [];
  }

  function findProduct(id) {
    var list = catalog();
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function getCart() {
    return readJSON(KEYS.cart, []);
  }

  function getWishlist() {
    return readJSON(KEYS.wishlist, []);
  }

  function toast(message) {
    var container = document.getElementById('toastContainer');
    if (!container) return;
    var el = document.createElement('div');
    el.className = 'toast';
    var span = document.createElement('span');
    span.textContent = message;
    el.appendChild(span);
    container.appendChild(el);
    window.setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 220ms ease';
      window.setTimeout(function () {
        el.remove();
      }, 230);
    }, 3000);
  }

  function applyAvatar(el, person, sizeClass) {
    if (!el) return;
    if (sizeClass) el.className = 'ac-avatar ' + sizeClass;
    el.textContent = initialsOf(person && person.name);
    el.classList.toggle('has-image', Boolean(person && person.avatar));
    if (person && person.avatar) {
      el.style.backgroundImage = "url('" + person.avatar + "')";
    } else {
      el.style.backgroundImage = '';
    }
  }

  function avatarHTML(sizeClass) {
    var cls = 'ac-avatar' + (sizeClass ? ' ' + sizeClass : '');
    if (user && user.avatar) {
      return '<span class="' + cls + ' has-image" style="background-image:url(\'' + esc(user.avatar) + '\')">' + esc(initialsOf(user.name)) + '</span>';
    }
    return '<span class="' + cls + '">' + esc(initialsOf(user && user.name)) + '</span>';
  }

  function getStoredTheme() {
    try {
      return localStorage.getItem(KEYS.theme) || 'light';
    } catch (error) {
      return 'light';
    }
  }

  function applyTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(KEYS.theme, next);
    } catch (error) {}
    document.querySelectorAll('[data-ac-theme-icon]').forEach(function (el) {
      el.textContent = next === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
    });
  }

  function currentPageFile() {
    var parts = window.location.pathname.split('/');
    var file = parts[parts.length - 1] || 'profile.html';
    return file + window.location.search + window.location.hash;
  }

  function requireAuth() {
    var stored = readJSON(KEYS.user, null);
    if (!stored || !stored.loggedIn) {
      window.location.replace('login.html?redirect=' + encodeURIComponent(currentPageFile()));
      return null;
    }
    return stored;
  }

  function normalizeUser(input) {
    var data = input || {};
    if (!data.name) data.name = 'HappyCart Shopper';
    if (!data.email) data.email = 'shopper@happycart.in';
    if (!data.phone) {
      if (!data.email.indexOf('@') && /\d{10,}/.test(data.email.replace(/\D/g, ''))) {
        var digits = data.email.replace(/\D/g, '').slice(-10);
        data.phone = digits.slice(0, 5) + ' ' + digits.slice(5);
      } else {
        data.phone = '98401 22334';
      }
    }
    if (!data.gender) data.gender = 'Prefer not to say';
    if (!data.dob) data.dob = '1996-08-14';
    if (!data.joinedAt) data.joinedAt = data.at || Date.now();
    if (!data.tier) data.tier = 'Plus';
    if (typeof data.avatar !== 'string') data.avatar = '';
    if (typeof data.twoFactor !== 'boolean') data.twoFactor = false;
    writeJSON(KEYS.user, data);
    return data;
  }

  function seedIfNull(key, value) {
    try {
      if (localStorage.getItem(key) == null) writeJSON(key, value);
    } catch (error) {}
  }

  function snap(id, qty) {
    var p = findProduct(id);
    return {
      id: id,
      title: p ? p.title : id,
      image: p ? p.image : 'assets/images/favicon.svg',
      price: p ? p.price : 0,
      qty: qty || 1
    };
  }

  function orderTotals(items, discount) {
    var subtotal = items.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);
    var shipping = subtotal >= 499 || subtotal === 0 ? 0 : 49;
    var disc = discount || 0;
    return { subtotal: subtotal, delivery: shipping, discount: disc, total: subtotal + shipping - disc };
  }

  function seedOrders() {
    var first = firstNameOf(user.name);
    var o1Items = [snap('smartwatch-bt', 1), snap('gan-charger-65w', 1)];
    var o1 = orderTotals(o1Items, 0);
    var o2Items = [snap('earbuds-anc', 1), snap('powerbank-20k', 1)];
    var o2 = orderTotals(o2Items, 500);
    var o3Items = [snap('air-fryer-45l', 1)];
    var o3 = orderTotals(o3Items, 0);
    var o4Items = [snap('laptop-14-i5', 1)];
    var o4 = orderTotals(o4Items, 1500);
    var o5Items = [snap('portable-speaker-20w', 1)];
    var o5 = orderTotals(o5Items, 0);
    var o6Items = [snap('gaming-headset', 1)];
    var o6 = orderTotals(o6Items, 0);

    return [
      {
        id: 'HC-90412',
        placedAt: isoAgo(2, 3),
        status: 'In Transit',
        items: o1Items,
        subtotal: o1.subtotal,
        delivery: o1.delivery,
        discount: o1.discount,
        total: o1.total,
        payment: 'UPI \u00B7 Google Pay',
        addressId: 'addr-home',
        eta: 'Arriving tomorrow, by 7 PM',
        reviewed: false,
        carrier: 'Delhivery',
        awb: 'DLV8841209341',
        steps: [
          { label: 'Order confirmed', at: formatDate(isoAgo(2, 3), true), done: true },
          { label: 'Packed at HappyCart fulfilment centre', at: formatDate(isoAgo(2, 1), true), done: true },
          { label: 'Shipped \u00B7 In transit to Chennai hub', at: formatDate(isoAgo(1, 5), true), done: true, current: true },
          { label: 'Out for delivery', at: 'Expected tomorrow morning', done: false },
          { label: 'Delivered', at: 'Expected tomorrow by 7 PM', done: false }
        ]
      },
      {
        id: 'HC-89365',
        placedAt: isoAgo(6, 2),
        status: 'Delivered',
        items: o2Items,
        subtotal: o2.subtotal,
        delivery: o2.delivery,
        discount: o2.discount,
        total: o2.total,
        payment: 'HDFC Credit Card \u00B7 4821',
        addressId: 'addr-home',
        eta: 'Delivered on ' + formatDate(isoAgo(3)),
        reviewed: true,
        carrier: 'Ekart',
        awb: 'EK7029384510',
        steps: [
          { label: 'Order confirmed', at: formatDate(isoAgo(6, 2), true), done: true },
          { label: 'Packed', at: formatDate(isoAgo(6), true), done: true },
          { label: 'Shipped', at: formatDate(isoAgo(5), true), done: true },
          { label: 'Out for delivery', at: formatDate(isoAgo(3), true), done: true },
          { label: 'Delivered', at: formatDate(isoAgo(3), true), done: true, current: true }
        ]
      },
      {
        id: 'HC-88514',
        placedAt: isoAgo(12),
        status: 'Delivered',
        items: o3Items,
        subtotal: o3.subtotal,
        delivery: o3.delivery,
        discount: o3.discount,
        total: o3.total,
        payment: 'HappyCart Pay',
        addressId: 'addr-work',
        eta: 'Delivered on ' + formatDate(isoAgo(8)),
        reviewed: false,
        carrier: 'Delhivery',
        awb: 'DLV7738120455',
        steps: [
          { label: 'Order confirmed', at: formatDate(isoAgo(12), true), done: true },
          { label: 'Packed', at: formatDate(isoAgo(11), true), done: true },
          { label: 'Shipped', at: formatDate(isoAgo(10), true), done: true },
          { label: 'Out for delivery', at: formatDate(isoAgo(8), true), done: true },
          { label: 'Delivered', at: formatDate(isoAgo(8), true), done: true, current: true }
        ]
      },
      {
        id: 'HC-87620',
        placedAt: isoAgo(4),
        status: 'Out for Delivery',
        items: o4Items,
        subtotal: o4.subtotal,
        delivery: o4.delivery,
        discount: o4.discount,
        total: o4.total,
        payment: 'ICICI Net Banking',
        addressId: 'addr-work',
        eta: 'Arriving today by 9 PM',
        reviewed: false,
        carrier: 'Blue Dart',
        awb: 'BD2219043211',
        steps: [
          { label: 'Order confirmed', at: formatDate(isoAgo(4), true), done: true },
          { label: 'Packed', at: formatDate(isoAgo(3), true), done: true },
          { label: 'Shipped', at: formatDate(isoAgo(2), true), done: true },
          { label: 'Out for delivery', at: formatDate(new Date().toISOString(), true), done: true, current: true },
          { label: 'Delivered', at: 'Expected today by 9 PM', done: false }
        ]
      },
      {
        id: 'HC-86207',
        placedAt: isoAgo(24),
        status: 'Cancelled',
        items: o5Items,
        subtotal: o5.subtotal,
        delivery: o5.delivery,
        discount: o5.discount,
        total: o5.total,
        payment: 'UPI \u00B7 PhonePe',
        addressId: 'addr-home',
        eta: 'Refund of ' + formatINR(o5.total) + ' completed',
        reviewed: false,
        carrier: '',
        awb: '',
        steps: [
          { label: 'Order placed', at: formatDate(isoAgo(24), true), done: true },
          { label: 'Cancelled by you', at: formatDate(isoAgo(24, 2), true), done: true, current: true },
          { label: 'Refund completed', at: formatDate(isoAgo(22), true), done: true }
        ]
      },
      {
        id: 'HC-84933',
        placedAt: isoAgo(35),
        status: 'Returned',
        items: o6Items,
        subtotal: o6.subtotal,
        delivery: o6.delivery,
        discount: o6.discount,
        total: o6.total,
        payment: 'HappyCart Pay',
        addressId: 'addr-home',
        eta: 'Refund completed on ' + formatDate(isoAgo(26)),
        reviewed: false,
        returnStatus: 'Refund completed',
        carrier: 'Ekart',
        awb: 'EK5512098431',
        steps: [
          { label: 'Delivered', at: formatDate(isoAgo(31), true), done: true },
          { label: 'Return requested', at: formatDate(isoAgo(29), true), done: true },
          { label: 'Pickup completed', at: formatDate(isoAgo(27), true), done: true },
          { label: 'Refund completed', at: formatDate(isoAgo(26), true), done: true, current: true }
        ]
      }
    ];
  }

  function seedAddresses() {
    return [
      {
        id: 'addr-home',
        label: 'Home',
        name: user.name,
        phone: user.phone,
        line1: '12/4, Lake View Residency',
        line2: '2nd Cross Street, Adyar',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600020',
        isDefault: true
      },
      {
        id: 'addr-work',
        label: 'Work',
        name: user.name,
        phone: user.phone,
        line1: 'Olympia Tech Park, Tower B',
        line2: 'Guindy Industrial Estate',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600032',
        isDefault: false
      }
    ];
  }

  function seedPayments() {
    return {
      wallet: 1250,
      giftCard: 500,
      cards: [
        { id: 'card-1', brand: 'Visa', last4: '4821', holder: user.name.toUpperCase(), expiry: '08/29', variant: 'visa', isDefault: true },
        { id: 'card-2', brand: 'Mastercard', last4: '9134', holder: user.name.toUpperCase(), expiry: '11/27', variant: 'master', isDefault: false }
      ],
      upi: [
        { id: 'upi-1', handle: firstNameOf(user.name).toLowerCase() + '@okhdfcbank', provider: 'Google Pay', isDefault: true },
        { id: 'upi-2', handle: user.phone.replace(/\s/g, '') + '@ybl', provider: 'PhonePe', isDefault: false }
      ],
      transactions: [
        { id: 'tx-1', label: 'Money added to HappyCart Pay', detail: 'UPI \u00B7 HDFC Bank', amount: 1000, type: 'in', at: isoAgo(2) },
        { id: 'tx-2', label: 'Order HC-89365', detail: 'Payment via HappyCart Pay', amount: 1687, type: 'out', at: isoAgo(6) },
        { id: 'tx-3', label: 'Refund for HC-84933', detail: 'Return picked up', amount: 1649, type: 'in', at: isoAgo(26) },
        { id: 'tx-4', label: 'Order HC-90412', detail: 'Payment via UPI', amount: 2799, type: 'out', at: isoAgo(2) }
      ]
    };
  }

  function seedCoupons() {
    return [
      { id: 'cp-1', code: 'HAPPY500', title: 'Flat \u20B9500 off', desc: 'On orders above \u20B92,999 across electronics and appliances.', minOrder: 2999, expires: '2026-12-31', status: 'available' },
      { id: 'cp-2', code: 'WELCOME100', title: 'Flat \u20B9100 off', desc: 'Welcome gift on your first HappyCart order.', minOrder: 0, expires: '2026-12-31', status: 'available' },
      { id: 'cp-3', code: 'FESTIVE15', title: '15% off up to \u20B91,500', desc: 'Festive season special on fashion and home essentials.', minOrder: 1499, expires: '2027-01-15', status: 'available' },
      { id: 'cp-4', code: 'BIGSAVE750', title: 'Flat \u20B9750 off', desc: 'Applied on your laptop purchase.', minOrder: 25000, expires: '2026-10-31', status: 'used' },
      { id: 'cp-5', code: 'SUMMER20', title: '20% off up to \u20B92,000', desc: 'Summer sale coupon.', minOrder: 1999, expires: '2026-06-30', status: 'expired' }
    ];
  }

  function seedRewards() {
    return {
      coins: 1280,
      tier: 'Plus',
      tierSpend: 42500,
      nextTierSpend: 60000,
      streak: 3,
      lastClaim: '',
      history: [
        { id: 'rw-1', label: 'Coins earned on order HC-90412', detail: '2% reward on \u20B92,799', amount: 56, type: 'in', at: isoAgo(2) },
        { id: 'rw-2', label: 'Daily check-in bonus', detail: 'Day 2 streak', amount: 10, type: 'in', at: isoAgo(2) },
        { id: 'rw-3', label: 'Redeemed on order HC-89365', detail: 'Applied at checkout', amount: 300, type: 'out', at: isoAgo(6) },
        { id: 'rw-4', label: 'Coins earned on order HC-88514', detail: '2% reward on \u20B911,499', amount: 230, type: 'in', at: isoAgo(12) },
        { id: 'rw-5', label: 'Referral bonus \u00B7 Sneha joined', detail: 'Friend completed first order', amount: 200, type: 'in', at: isoAgo(18) }
      ]
    };
  }

  function seedReviews() {
    return [
      {
        id: 'rev-1',
        orderId: 'HC-89365',
        productId: 'earbuds-anc',
        productTitle: 'Wireless Earbuds',
        image: 'assets/images/products/earbuds-anc.jpg',
        rating: 4,
        title: 'Excellent ANC for the price',
        text: 'Battery easily lasts my full work week and the noise cancellation is genuinely impressive on the Chennai metro. Comfort is great too.',
        at: isoAgo(2),
        helpful: 14
      },
      {
        id: 'rev-2',
        orderId: '',
        productId: 'espresso-maker',
        productTitle: 'Espresso Maker',
        image: 'assets/images/products/espresso-maker.jpg',
        rating: 5,
        title: 'Cafe-quality coffee at home',
        text: 'Heats up fast, pulls a rich crema and looks beautiful on the counter. Worth every rupee.',
        at: isoAgo(15),
        helpful: 27
      },
      {
        id: 'rev-3',
        orderId: '',
        productId: 'gaming-headset',
        productTitle: 'Gaming Headset',
        image: 'assets/images/products/gaming-headset.jpg',
        rating: 4,
        title: 'Great surround sound',
        text: 'Positional audio in shooters is spot on and the mic is clear. Earcups get slightly warm after long sessions.',
        at: isoAgo(28),
        helpful: 9
      }
    ];
  }

  function defaultPrefs() {
    return {
      notifications: {
        orderUpdates: { email: true, sms: true, push: true },
        offers: { email: true, sms: false, push: true },
        priceDrops: { email: true, sms: false, push: true },
        recommendations: { email: false, sms: false, push: true },
        newsletter: { email: true, sms: false, push: false }
      },
      language: 'English (India)',
      currency: 'INR (\u20B9)',
      theme: getStoredTheme(),
      privacy: {
        personalizedAds: true,
        shareActivity: false,
        cookies: true
      },
      reduceMotion: false
    };
  }

  function seedLoginHistory() {
    return [
      { id: 'ss-1', device: 'Chrome on Windows', kind: 'laptop', location: 'Chennai, Tamil Nadu', ip: '103.87.44.21', at: isoAgo(0, 1), current: true },
      { id: 'ss-2', device: 'Safari on iPhone 15', kind: 'mobile', location: 'Chennai, Tamil Nadu', ip: '49.207.12.88', at: isoAgo(2, 4), current: false },
      { id: 'ss-3', device: 'HappyCart Android App', kind: 'mobile', location: 'Bengaluru, Karnataka', ip: '157.51.9.3', at: isoAgo(9, 2), current: false }
    ];
  }

  function ensureSeed() {
    seedIfNull(KEYS.orders, seedOrders());
    seedIfNull(KEYS.addresses, seedAddresses());
    seedIfNull(KEYS.payments, seedPayments());
    seedIfNull(KEYS.coupons, seedCoupons());
    seedIfNull(KEYS.rewards, seedRewards());
    seedIfNull(KEYS.reviews, seedReviews());
    seedIfNull(KEYS.preferences, defaultPrefs());
    seedIfNull(KEYS.loginHistory, seedLoginHistory());
    seedIfNull(KEYS.savedLater, ['mirrorless-camera', 'air-purifier-hepa']);
    seedIfNull(KEYS.wishlist, ['earbuds-anc', 'laptop-14-i5', 'vitamin-c-serum', 'air-fryer-45l', 'mirrorless-camera']);
    seedIfNull(KEYS.history, ['smartwatch-bt', 'gan-charger-65w', 'espresso-maker', 'powerbank-20k', 'nvme-ssd-1tb', 'portable-speaker-20w']);
    try {
      localStorage.setItem(KEYS.seeded, '1');
    } catch (error) {}
  }

  function loadAll() {
    orders = readJSON(KEYS.orders, []);
    addresses = readJSON(KEYS.addresses, []);
    payments = readJSON(KEYS.payments, seedPayments());
    coupons = readJSON(KEYS.coupons, []);
    rewards = readJSON(KEYS.rewards, seedRewards());
    reviews = readJSON(KEYS.reviews, []);
    prefs = readJSON(KEYS.preferences, defaultPrefs());
    sessions = readJSON(KEYS.loginHistory, []);
    savedLater = readJSON(KEYS.savedLater, []);
    historyIds = readJSON(KEYS.history, []);
  }

  function saveOrders() { writeJSON(KEYS.orders, orders); }
  function saveAddresses() { writeJSON(KEYS.addresses, addresses); }
  function savePayments() { writeJSON(KEYS.payments, payments); }
  function saveCoupons() { writeJSON(KEYS.coupons, coupons); }
  function saveRewards() { writeJSON(KEYS.rewards, rewards); }
  function saveReviews() { writeJSON(KEYS.reviews, reviews); }
  function savePrefs() { writeJSON(KEYS.preferences, prefs); }
  function saveSessions() { writeJSON(KEYS.loginHistory, sessions); }
  function saveSavedLater() { writeJSON(KEYS.savedLater, savedLater); }
  function saveUser() { writeJSON(KEYS.user, user); }

  function updateBadges() {
    var cart = getCart();
    var cartCount = cart.reduce(function (sum, item) {
      return sum + (Number(item.qty) || 1);
    }, 0);
    var wishCount = getWishlist().length;

    document.querySelectorAll('[data-ac-cart-count]').forEach(function (el) {
      el.textContent = cartCount;
      el.classList.toggle('is-zero', cartCount === 0);
    });
    document.querySelectorAll('[data-ac-wish-count]').forEach(function (el) {
      el.textContent = wishCount;
      el.classList.toggle('is-zero', wishCount === 0);
    });
    document.querySelectorAll('[data-nav-count]').forEach(function (el) {
      var key = el.getAttribute('data-nav-count');
      if (key === 'orders') el.textContent = orders.length;
      if (key === 'wishlist') el.textContent = wishCount;
      if (key === 'reviews') el.textContent = reviews.length;
    });
  }

  var NAV = [
    {
      group: 'Account',
      items: [
        { key: 'profile', href: 'profile.html', label: 'Overview', icon: 'grid' },
        { key: 'orders', href: 'orders.html', label: 'My Orders', icon: 'box', count: 'orders' },
        { key: 'wishlist', href: 'wishlist.html', label: 'Wishlist', icon: 'heart', count: 'wishlist' },
        { key: 'reviews', href: 'reviews.html', label: 'Reviews & Ratings', icon: 'star', count: 'reviews' }
      ]
    },
    {
      group: 'Personal',
      items: [
        { key: 'addresses', href: 'addresses.html', label: 'Addresses', icon: 'pin' },
        { key: 'payments', href: 'payments.html', label: 'Payments & Wallet', icon: 'card' },
        { key: 'rewards', href: 'rewards.html', label: 'Rewards & Coupons', icon: 'gift' }
      ]
    },
    {
      group: 'Settings',
      items: [
        { key: 'security', href: 'security.html', label: 'Login & Security', icon: 'lock' },
        { key: 'preferences', href: 'preferences.html', label: 'Preferences', icon: 'settings' }
      ]
    }
  ];

  function renderSidebar() {
    var el = document.getElementById('acSidebar');
    if (!el) return;
    var nav = '';
    NAV.forEach(function (group) {
      nav += '<div class="ac-nav-group-label">' + esc(group.group) + '</div>';
      group.items.forEach(function (item) {
        var active = item.key === page ? ' is-active' : '';
        var count = '';
        if (item.count === 'orders') count = '<span class="ac-nav-count" data-nav-count="orders">' + orders.length + '</span>';
        if (item.count === 'wishlist') count = '<span class="ac-nav-count" data-nav-count="wishlist">' + getWishlist().length + '</span>';
        if (item.count === 'reviews') count = '<span class="ac-nav-count" data-nav-count="reviews">' + reviews.length + '</span>';
        nav += '<a href="' + item.href + '" class="ac-nav-link' + active + '">' + icon(item.icon, 18) + '<span>' + esc(item.label) + '</span>' + count + '</a>';
      });
    });
    nav += '<div class="ac-nav-sep"></div>';
    nav += '<button type="button" class="ac-nav-link ac-nav-link--danger" data-ac-signout>' + icon('logout', 18) + '<span>Sign out</span></button>';

    el.innerHTML =
      '<div class="ac-sidebar-mobile-head"><h2>My Account</h2><button type="button" class="ac-icon-btn" data-ac-close-sidebar aria-label="Close menu">' + icon('close', 18) + '</button></div>' +
      '<a href="profile.html" class="ac-user-card">' +
        avatarHTML('ac-avatar--md') +
        '<span class="ac-user-meta">' +
          '<span class="ac-user-name">' + esc(user.name) + '</span>' +
          '<span class="ac-user-email">' + esc(user.email) + '</span>' +
          '<span class="ac-tier-pill">' + icon('sparkle', 11) + esc(user.tier || 'Plus') + ' Member</span>' +
        '</span>' +
      '</a>' +
      '<nav class="ac-nav" aria-label="Account sections">' + nav + '</nav>' +
      '<div class="ac-sidebar-help">' +
        '<h4>Need a hand?</h4>' +
        '<p>Our HappyCart support team is available 24/7 for order, payment and returns help.</p>' +
        '<button type="button" class="ac-btn ac-btn--soft ac-btn--sm" data-open-support>' + icon('help', 15) + 'Get help</button>' +
      '</div>';
  }

  function renderMobileNav() {
    var el = document.getElementById('acMobileNav');
    if (!el) return;
    var html = '';
    NAV.forEach(function (group) {
      group.items.forEach(function (item) {
        var active = item.key === page ? ' class="is-active"' : '';
        html += '<a href="' + item.href + '"' + active + '>' + icon(item.icon, 15) + esc(item.label) + '</a>';
      });
    });
    el.innerHTML = html;
  }

  function fillIdentity() {
    document.querySelectorAll('[data-ac-top-name]').forEach(function (el) {
      el.textContent = firstNameOf(user.name);
    });
    document.querySelectorAll('[data-ac-avatar]').forEach(function (el) {
      applyAvatar(el, user, el.getAttribute('data-size') || '');
    });
    document.querySelectorAll('[data-ac-name]').forEach(function (el) {
      el.textContent = user.name;
    });
    document.querySelectorAll('[data-ac-email]').forEach(function (el) {
      el.textContent = user.email;
    });
    document.querySelectorAll('[data-ac-phone]').forEach(function (el) {
      el.textContent = user.phone;
    });
    document.querySelectorAll('[data-ac-tier-name]').forEach(function (el) {
      el.textContent = (user.tier || 'Plus') + ' Member';
    });
  }

  function openModal(opts) {
    var host = document.getElementById('acModalRoot');
    if (!host) {
      host = document.createElement('div');
      host.id = 'acModalRoot';
      document.body.appendChild(host);
    }
    host.innerHTML =
      '<div class="ac-modal is-open" data-modal-overlay>' +
        '<div class="ac-modal-card' + (opts.wide ? ' ac-modal-card--wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.title) + '">' +
          '<div class="ac-modal-head">' +
            '<div><h3>' + esc(opts.title) + '</h3>' + (opts.subtitle ? '<p>' + opts.subtitle + '</p>' : '') + '</div>' +
            '<button type="button" class="ac-modal-close" data-modal-close aria-label="Close dialog">' + icon('close', 18) + '</button>' +
          '</div>' +
          '<div class="ac-modal-body">' + (opts.body || '') + '</div>' +
          (opts.footer ? '<div class="ac-modal-foot">' + opts.footer + '</div>' : '') +
        '</div>' +
      '</div>';
    document.body.style.overflow = 'hidden';

    var overlay = host.querySelector('[data-modal-overlay]');
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) closeModal();
    });
    host.querySelectorAll('[data-modal-close]').forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });

    var card = host.querySelector('.ac-modal-card');
    if (opts.onMount) opts.onMount(card, closeModal);
    window.setTimeout(function () {
      var focusEl = card.querySelector('input:not([type="hidden"]):not([type="file"]), select, textarea, button');
      if (focusEl) focusEl.focus({ preventScroll: true });
    }, 60);
  }

  function closeModal() {
    var host = document.getElementById('acModalRoot');
    if (host) host.innerHTML = '';
    document.body.style.overflow = '';
  }

  function confirmDialog(opts) {
    openModal({
      title: opts.title,
      body: '<p class="ac-review-text">' + opts.message + '</p>',
      footer: '<button type="button" class="ac-btn" data-modal-close>Cancel</button>' +
        '<button type="button" class="ac-btn ' + (opts.danger ? 'ac-btn--danger' : 'ac-btn--primary') + '" data-confirm>' + esc(opts.confirmLabel || 'Confirm') + '</button>',
      onMount: function (card, close) {
        card.querySelector('[data-confirm]').addEventListener('click', function () {
          close();
          if (opts.onConfirm) opts.onConfirm();
        });
      }
    });
  }

  function openSupport() {
    openModal({
      title: 'HappyCart Help Center',
      subtitle: 'We are here 24/7 for orders, payments, returns and account help.',
      body:
        '<div class="ac-stack">' +
          '<div class="ac-hint">' + icon('phone' in ICONS ? 'phone' : 'help', 18) + '<span>Call us at <strong>1800-120-CART</strong> or write to <strong>care@happycart.in</strong>. Average response time under 2 minutes.</span></div>' +
          '<details class="ac-faq" open><summary>Where is my order?</summary><p>Open <strong>My Orders</strong>, select the order and tap <strong>Track</strong> to see live carrier milestones and the expected delivery window.</p></details>' +
          '<details class="ac-faq"><summary>How do returns and refunds work?</summary><p>Most items are eligible for a 7-day easy return. Raise a return from the order card; pickup is scheduled within 24 hours and refunds land in 3-5 business days.</p></details>' +
          '<details class="ac-faq"><summary>How do I change my delivery address?</summary><p>Go to <strong>Addresses</strong> to add, edit or set a default address. You can also switch the address while placing a new order.</p></details>' +
          '<details class="ac-faq"><summary>Is my payment information safe?</summary><p>Yes. Card details are stored tokenised and masked, and every payment is protected with 256-bit encryption.</p></details>' +
          '<details class="ac-faq"><summary>How do HappyCoins work?</summary><p>Earn 2% back as HappyCoins on eligible orders. Redeem coins at checkout or in the Rewards section, and keep your daily streak going for bonus coins.</p></details>' +
        '</div>',
      footer: '<a class="ac-btn ac-btn--soft" href="index.html#footer">Visit help center</a><button type="button" class="ac-btn ac-btn--primary" data-modal-close>Done</button>'
    });
  }

  function signOut() {
    confirmDialog({
      title: 'Sign out of HappyCart?',
      message: 'You can sign back in anytime. Your cart, wishlist and saved details stay safe.',
      confirmLabel: 'Sign out',
      danger: true,
      onConfirm: function () {
        try {
          user.loggedIn = false;
          writeJSON(KEYS.user, user);
        } catch (error) {}
        window.location.href = 'login.html';
      }
    });
  }

  function addProductToCart(id, qty) {
    var product = findProduct(id);
    if (!product) {
      toast('This item is currently unavailable.');
      return;
    }
    var cart = getCart();
    var existing = cart.find(function (item) { return item.id === id; });
    if (existing) {
      existing.qty = (Number(existing.qty) || 1) + (qty || 1);
    } else {
      cart.push(Object.assign({}, product, { qty: qty || 1 }));
    }
    writeJSON(KEYS.cart, cart);
    updateBadges();
    toast('Added "' + product.title + '" to your cart');
  }

  function addItemsToCart(items) {
    var cart = getCart();
    (items || []).forEach(function (entry) {
      var product = findProduct(entry.id);
      if (!product) return;
      var existing = cart.find(function (item) { return item.id === entry.id; });
      if (existing) {
        existing.qty = (Number(existing.qty) || 1) + (entry.qty || 1);
      } else {
        cart.push(Object.assign({}, product, { qty: entry.qty || 1 }));
      }
    });
    writeJSON(KEYS.cart, cart);
    updateBadges();
  }

  function toggleWishlist(id) {
    var list = getWishlist();
    var idx = list.indexOf(id);
    var product = findProduct(id);
    if (idx === -1) {
      list.push(id);
      toast('Saved "' + (product ? product.title : 'item') + '" to your wishlist');
    } else {
      list.splice(idx, 1);
      toast('Removed from your wishlist');
    }
    writeJSON(KEYS.wishlist, list);
    updateBadges();
    return idx === -1;
  }

  function productCard(product, options) {
    var opts = options || {};
    var discount = product.discount || (product.mrp ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0);
    var removeBtn = opts.removable
      ? '<button type="button" class="ac-product-remove" data-wish-remove="' + esc(product.id) + '" data-context="' + esc(opts.context || 'wishlist') + '" aria-label="Remove from list">' + icon('close', 14) + '</button>'
      : '';
    var extra = '';
    if (opts.context === 'wishlist') {
      extra = '<div class="ac-row" style="gap:12px"><button type="button" class="ac-link-btn" data-wish-later="' + esc(product.id) + '">Save for later</button><button type="button" class="ac-link-btn ac-link-btn--danger" data-wish-remove="' + esc(product.id) + '" data-context="wishlist">Remove</button></div>';
    } else if (opts.context === 'saved') {
      extra = '<div class="ac-row" style="gap:12px"><button type="button" class="ac-link-btn" data-wish-move="' + esc(product.id) + '">Move to wishlist</button><button type="button" class="ac-link-btn ac-link-btn--danger" data-wish-remove="' + esc(product.id) + '" data-context="saved">Remove</button></div>';
    } else if (opts.context === 'history') {
      extra = '<button type="button" class="ac-link-btn ac-link-btn--danger" data-history-remove="' + esc(product.id) + '">Remove from history</button>';
    }
    return '<article class="ac-product">' +
      '<div class="ac-product-media">' +
        '<a href="product.html?id=' + encodeURIComponent(product.id) + '"><img src="' + esc(product.image) + '" alt="' + esc(product.title) + '" /></a>' +
        (discount ? '<span class="ac-product-discount">' + discount + '% off</span>' : '') +
        removeBtn +
      '</div>' +
      '<div class="ac-product-body">' +
        '<a class="ac-product-title" href="product.html?id=' + encodeURIComponent(product.id) + '">' + esc(product.title) + '</a>' +
        '<span class="ac-product-sub">' + esc(product.subtitle || product.category || '') + '</span>' +
        '<span class="ac-rating">' + starIcon(true) + ' ' + esc(product.rating || '4.5') + ' <span>(' + esc(product.reviews || '0') + ')</span></span>' +
        '<div class="ac-price-row"><span class="ac-price">' + formatINR(product.price) + '</span>' +
          (product.mrp ? '<span class="ac-price-mrp">' + formatINR(product.mrp) + '</span>' : '') +
          (discount ? '<span class="ac-price-off">' + discount + '% off</span>' : '') +
        '</div>' +
        '<div class="ac-product-actions"><button type="button" class="ac-btn ac-btn--primary ac-btn--sm" data-add-to-cart="' + esc(product.id) + '">Add to cart</button>' + extra + '</div>' +
      '</div>' +
    '</article>';
  }

  function emptyHTML(iconName, title, text, actionHTML) {
    return '<div class="ac-empty">' +
      '<span class="ac-empty-icon">' + icon(iconName, 30) + '</span>' +
      '<h3>' + esc(title) + '</h3>' +
      '<p>' + esc(text) + '</p>' +
      (actionHTML || '') +
    '</div>';
  }

  function statusClass(status) {
    if (/return/i.test(status)) return 'ac-status--returned';
    if (/cancel/i.test(status)) return 'ac-status--cancelled';
    if (/deliver/i.test(status)) return 'ac-status--delivered';
    if (/transit|out for|shipped|packed|processing/i.test(status)) return 'ac-status--transit';
    return 'ac-status--info';
  }

  function orderItemHTML(item) {
    return '<div class="ac-order-item">' +
      '<a href="product.html?id=' + encodeURIComponent(item.id) + '"><img class="ac-order-thumb" src="' + esc(item.image) + '" alt="' + esc(item.title) + '" /></a>' +
      '<div class="ac-order-item-info"><strong>' + esc(item.title) + '</strong><span>Qty ' + item.qty + ' \u00B7 ' + formatINR(item.price) + '</span></div>' +
      '<div class="ac-order-item-price"><strong>' + formatINR(item.price * item.qty) + '</strong><span>incl. taxes</span></div>' +
    '</div>';
  }

  function orderCardHTML(order) {
    var items = order.items.map(orderItemHTML).join('');
    var actions = '';
    if (order.status !== 'Cancelled' && order.returnStatus !== 'Refund completed') {
      actions += '<button type="button" class="ac-btn ac-btn--sm" data-track-order="' + esc(order.id) + '">' + icon('truck', 15) + 'Track</button>';
    }
    actions += '<button type="button" class="ac-btn ac-btn--sm" data-invoice-order="' + esc(order.id) + '">' + icon('print', 15) + 'Invoice</button>';
    if (order.status === 'Cancelled') {
      actions += '<button type="button" class="ac-btn ac-btn--sm ac-btn--primary" data-reorder-order="' + esc(order.id) + '">' + icon('refresh', 15) + 'Reorder</button>';
    } else if (order.status === 'Delivered') {
      if (!order.returnStatus) actions += '<button type="button" class="ac-btn ac-btn--sm" data-return-order="' + esc(order.id) + '">Return</button>';
      if (!order.reviewed) actions += '<button type="button" class="ac-btn ac-btn--sm ac-btn--soft" data-review-order="' + esc(order.id) + '">Write a review</button>';
      actions += '<button type="button" class="ac-btn ac-btn--sm ac-btn--primary" data-reorder-order="' + esc(order.id) + '">Buy again</button>';
    } else if (/transit|out for/i.test(order.status)) {
      actions += '<button type="button" class="ac-btn ac-btn--sm ac-btn--danger" data-cancel-order="' + esc(order.id) + '">Cancel</button>';
    } else if (order.returnStatus) {
      actions += '<button type="button" class="ac-btn ac-btn--sm" data-refund-order="' + esc(order.id) + '">Refund status</button>';
    }

    var etaClass = /transit|out for/i.test(order.status) ? ' is-warn' : '';
    return '<article class="ac-order">' +
      '<div class="ac-order-head">' +
        '<div class="ac-order-id"><strong>Order ' + esc(order.id) + '</strong><span>Placed ' + formatDate(order.placedAt) + ' \u00B7 ' + esc(order.payment) + '</span></div>' +
        '<span class="ac-status ' + statusClass(order.status) + '">' + esc(order.status) + '</span>' +
      '</div>' +
      '<div class="ac-order-body">' + items + '</div>' +
      '<div class="ac-order-foot">' +
        '<div>' +
          '<div class="ac-order-total">Total <strong>' + formatINR(order.total) + '</strong></div>' +
          '<div class="ac-order-eta' + etaClass + '">' + icon('truck', 14) + esc(order.eta) + '</div>' +
        '</div>' +
        '<div class="ac-order-actions">' + actions + '</div>' +
      '</div>' +
    '</article>';
  }

  function findOrder(id) {
    return orders.find(function (order) { return order.id === id; }) || null;
  }

  function renderOrderTabs() {
    var el = document.getElementById('orderTabs');
    if (!el) return;
    var filters = [
      { key: 'all', label: 'All Orders' },
      { key: 'transit', label: 'In Transit' },
      { key: 'delivered', label: 'Delivered' },
      { key: 'cancelled', label: 'Cancelled' },
      { key: 'returns', label: 'Returns' }
    ];
    el.innerHTML = filters.map(function (filter) {
      return '<button type="button" class="ac-tab' + (state.orderFilter === filter.key ? ' is-active' : '') + '" data-order-filter="' + filter.key + '">' + filter.label + '</button>';
    }).join('');
    el.querySelectorAll('[data-order-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.orderFilter = btn.getAttribute('data-order-filter');
        renderOrderTabs();
        renderOrders();
      });
    });
  }

  function orderMatches(order, filter) {
    if (filter === 'all') return true;
    if (filter === 'transit') return /in transit|out for|shipped|packed|processing/i.test(order.status);
    if (filter === 'delivered') return order.status === 'Delivered';
    if (filter === 'cancelled') return order.status === 'Cancelled';
    if (filter === 'returns') return /return/i.test(order.status);
    return true;
  }

  function renderOrders() {
    var list = document.getElementById('ordersList');
    if (!list) return;
    var query = state.orderQuery.toLowerCase();
    var filtered = orders.filter(function (order) {
      if (!orderMatches(order, state.orderFilter)) return false;
      if (!query) return true;
      var haystack = order.id + ' ' + order.status + ' ' + order.items.map(function (item) { return item.title; }).join(' ');
      return haystack.toLowerCase().indexOf(query) > -1;
    }).sort(function (a, b) { return new Date(b.placedAt) - new Date(a.placedAt); });

    var countEl = document.getElementById('ordersCount');
    if (countEl) countEl.textContent = filtered.length + (filtered.length === 1 ? ' order' : ' orders');

    if (!filtered.length) {
      list.innerHTML = emptyHTML('box', 'No orders here yet', 'When you place an order it will appear here with live tracking, invoices and easy returns.', '<a class="ac-btn ac-btn--primary" href="products.html">Start shopping</a>');
      return;
    }
    list.innerHTML = filtered.map(orderCardHTML).join('');
  }

  function openTrack(order) {
    var steps = (order.steps || []).map(function (step) {
      var cls = step.done ? ' is-done' : '';
      if (step.current) cls += ' is-current';
      return '<div class="ac-timeline-step' + cls + '">' +
        '<span class="ac-timeline-dot"></span>' +
        '<div class="ac-timeline-copy"><strong>' + esc(step.label) + '</strong><span>' + esc(step.at || '') + '</span></div>' +
      '</div>';
    }).join('');

    openModal({
      title: 'Track order ' + order.id,
      subtitle: esc(order.eta),
      body:
        '<div class="ac-stack">' +
          '<div class="ac-hint">' + icon('truck', 18) + '<span><strong>' + esc(order.carrier || 'HappyCart Logistics') + '</strong> \u00B7 AWB ' + esc(order.awb || 'Pending') + '</span></div>' +
          '<div class="ac-timeline">' + steps + '</div>' +
          '<div class="ac-hint ac-hint--success">' + icon('shield', 18) + '<span>Delivery is contactless and OTP-verified. Keep your phone handy.</span></div>' +
        '</div>',
      footer: '<button type="button" class="ac-btn ac-btn--primary" data-modal-close>Done</button>'
    });
  }

  function openInvoice(order) {
    var addr = addresses.find(function (a) { return a.id === order.addressId; }) || addresses[0];
    var lines = order.items.map(function (item) {
      return '<div class="ac-invoice-line"><span>' + esc(item.title) + ' \u00D7 ' + item.qty + '</span><strong>' + formatINR(item.price * item.qty) + '</strong></div>';
    }).join('');
    var addressLine = addr ? esc(addr.name + ', ' + addr.line1 + ', ' + addr.line2 + ', ' + addr.city + ' ' + addr.pincode) : 'HappyCart delivery address';
    openModal({
      title: 'Tax invoice',
      subtitle: 'Invoice #INV-' + esc(order.id),
      wide: true,
      body:
        '<div class="ac-invoice">' +
          '<div class="ac-invoice-head">' +
            '<div><h4>HappyCart Marketplace Pvt. Ltd.</h4><span>Tower B, Olympia Tech Park, Chennai 600032 \u00B7 GSTIN 33AABCH1234K1Z5</span></div>' +
            '<div style="text-align:right"><span>Order ' + esc(order.id) + '</span><br /><span>Placed ' + formatDate(order.placedAt) + '</span></div>' +
          '</div>' +
          '<div style="display:flex;gap:16px;flex-wrap:wrap;padding:16px 0;border-bottom:1px dashed var(--border-medium)">' +
            '<div style="flex:1;min-width:220px"><span style="font-size:.7rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-muted)">Billed to</span><br /><strong style="color:var(--text-primary)">' + esc(user.name) + '</strong><br />' + addressLine + '</div>' +
            '<div style="text-align:right"><span style="font-size:.7rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-muted)">Payment</span><br /><strong style="color:var(--text-primary)">' + esc(order.payment) + '</strong></div>' +
          '</div>' +
          '<div class="ac-invoice-lines">' + lines + '</div>' +
          '<div class="ac-invoice-lines" style="border-bottom:none;padding-bottom:0">' +
            '<div class="ac-invoice-line"><span>Subtotal</span><strong>' + formatINR(order.subtotal) + '</strong></div>' +
            '<div class="ac-invoice-line"><span>Delivery</span><strong>' + (order.delivery ? formatINR(order.delivery) : 'FREE') + '</strong></div>' +
            '<div class="ac-invoice-line"><span>Coupon savings</span><strong>-' + formatINR(order.discount) + '</strong></div>' +
          '</div>' +
          '<div class="ac-invoice-total"><span>Total paid</span><span>' + formatINR(order.total) + '</span></div>' +
        '</div>',
      footer: '<button type="button" class="ac-btn" data-modal-close>Close</button><button type="button" class="ac-btn ac-btn--primary" data-print-invoice>' + icon('print', 15) + 'Print / Save PDF</button>',
      onMount: function (card) {
        card.querySelector('[data-print-invoice]').addEventListener('click', function () {
          window.print();
        });
      }
    });
  }

  function openReviewModal(options) {
    var opts = options || {};
    var existing = opts.existing || null;
    var rating = existing ? existing.rating : 0;
    var title = existing ? existing.title : '';
    var text = existing ? existing.text : '';
    var stars = '';
    for (var i = 1; i <= 5; i += 1) {
      stars += '<button type="button" class="ac-star-btn' + (i <= rating ? ' is-on' : '') + '" data-star="' + i + '" aria-label="' + i + ' star">' + starIcon(i <= rating) + '</button>';
    }
    openModal({
      title: existing ? 'Edit your review' : 'Write a review',
      subtitle: esc(opts.productTitle || ''),
      body:
        '<form class="ac-stack" data-review-form novalidate>' +
          '<div class="ac-field"><label>Your rating</label><div class="ac-stars ac-star-input" data-star-input>' + stars + '</div><span class="ac-field-error">Please choose a rating.</span></div>' +
          '<div class="ac-field"><label>Review title</label><input type="text" name="title" maxlength="80" value="' + esc(title) + '" placeholder="Sum it up in a line" required /></div>' +
          '<div class="ac-field"><label>Your review</label><textarea name="text" maxlength="600" placeholder="What did you like or dislike? How was the quality and delivery?" required>' + esc(text) + '</textarea></div>' +
        '</form>',
      footer: '<button type="button" class="ac-btn" data-modal-close>Cancel</button><button type="button" class="ac-btn ac-btn--primary" data-save-review>' + (existing ? 'Save changes' : 'Submit review') + '</button>',
      onMount: function (card, close) {
        var selected = rating;
        var input = card.querySelector('[data-star-input]');
        input.querySelectorAll('[data-star]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            selected = Number(btn.getAttribute('data-star'));
            input.querySelectorAll('[data-star]').forEach(function (b) {
              var on = Number(b.getAttribute('data-star')) <= selected;
              b.classList.toggle('is-on', on);
              b.innerHTML = starIcon(on);
            });
            input.closest('.ac-field').classList.remove('has-error');
          });
        });

        card.querySelector('[data-save-review]').addEventListener('click', function () {
          var form = card.querySelector('[data-review-form]');
          var titleInput = form.querySelector('[name="title"]');
          var textInput = form.querySelector('[name="text"]');
          var valid = true;
          if (!selected) {
            input.closest('.ac-field').classList.add('has-error');
            valid = false;
          }
          if (titleInput.value.trim().length < 3) {
            titleInput.closest('.ac-field').classList.add('has-error');
            valid = false;
          }
          if (textInput.value.trim().length < 10) {
            textInput.closest('.ac-field').classList.add('has-error');
            valid = false;
          }
          if (!valid) return;

          if (existing) {
            existing.rating = selected;
            existing.title = titleInput.value.trim();
            existing.text = textInput.value.trim();
            existing.at = new Date().toISOString();
          } else {
            reviews.unshift({
              id: 'rev-' + Date.now(),
              orderId: opts.orderId || '',
              productId: opts.productId || '',
              productTitle: opts.productTitle || 'HappyCart product',
              image: opts.image || 'assets/images/favicon.svg',
              rating: selected,
              title: titleInput.value.trim(),
              text: textInput.value.trim(),
              at: new Date().toISOString(),
              helpful: 0
            });
          }
          saveReviews();
          if (opts.orderId) {
            var ord = findOrder(opts.orderId);
            if (ord) {
              ord.reviewed = true;
              saveOrders();
            }
          }
          close();
          toast(existing ? 'Your review was updated' : 'Thanks! Your review is live');
          if (page === 'orders') renderOrders();
          if (page === 'reviews') renderReviewsPage();
          if (page === 'profile') renderProfile();
          updateBadges();
        });
      }
    });
  }

  function addAllToCart(ids) {
    var added = 0;
    (ids || []).forEach(function (id) {
      if (findProduct(id)) added += 1;
    });
    if (!added) {
      toast('No items available to add.');
      return;
    }
    addItemsToCart(ids.map(function (id) { return { id: id, qty: 1 }; }));
    toast(added + (added === 1 ? ' item added to cart' : ' items added to cart'));
  }

  function copyText(text, message) {
    var done = function () { toast(message || 'Copied to clipboard'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (error) {}
    ta.remove();
    done();
  }

  function ledgerRow(entry) {
    var inType = entry.type === 'in';
    return '<div class="ac-ledger-row">' +
      '<span class="ac-ledger-icon ' + (inType ? 'ac-ledger-icon--in' : 'ac-ledger-icon--out') + '">' + icon(inType ? 'check' : 'arrow', 16) + '</span>' +
      '<div class="ac-ledger-copy"><strong>' + esc(entry.label) + '</strong><span>' + esc(entry.detail || '') + ' \u00B7 ' + formatDate(entry.at) + '</span></div>' +
      '<span class="ac-ledger-amount ' + (inType ? 'ac-ledger-amount--in' : 'ac-ledger-amount--out') + '">' + (inType ? '+' : '-') + formatINR(entry.amount) + '</span>' +
    '</div>';
  }

  function renderProfile() {
    var greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 17 ? 'Good afternoon' : 'Good evening';
    document.querySelectorAll('[data-ac-hero-greeting]').forEach(function (el) {
      el.textContent = greeting;
    });
    document.querySelectorAll('[data-ac-member-since]').forEach(function (el) {
      el.textContent = formatDate(user.joinedAt);
    });
    document.querySelectorAll('[data-ac-avatar-lg]').forEach(function (el) {
      applyAvatar(el, user, 'ac-avatar--lg');
    });

    var delivered = orders.filter(function (o) { return o.status === 'Delivered'; }).length;
    setText('[data-stat-orders]', String(orders.length));
    setText('[data-stat-delivered]', String(delivered));
    setText('[data-stat-wishlist]', String(getWishlist().length));
    setText('[data-stat-addresses]', String(addresses.length));
    setText('[data-stat-coins]', Number(rewards.coins).toLocaleString('en-IN'));
    setText('[data-stat-wallet]', formatINR(payments.wallet));

    var checklist = [
      { done: true, label: 'Account created' },
      { done: Boolean(user.avatar), label: 'Profile photo' },
      { done: Boolean(user.phone), label: 'Mobile number' },
      { done: Boolean(user.dob), label: 'Date of birth' },
      { done: addresses.length > 0, label: 'Delivery address' },
      { done: (payments.cards || []).length + (payments.upi || []).length > 0, label: 'Payment method' },
      { done: Boolean(user.twoFactor), label: 'Two-factor auth' }
    ];
    var doneCount = checklist.filter(function (c) { return c.done; }).length;
    var pct = Math.round((doneCount / checklist.length) * 100);
    var ring = document.getElementById('acRing');
    if (ring) ring.style.setProperty('--pct', pct);
    setText('[data-complete-pct]', pct + '%');
    var checklistEl = document.getElementById('acChecklist');
    if (checklistEl) {
      checklistEl.innerHTML = checklist.map(function (c) {
        return '<span class="ac-check-item' + (c.done ? ' is-done' : '') + '">' + icon(c.done ? 'check' : 'plus', 12) + esc(c.label) + '</span>';
      }).join('');
    }
    var completeCopy = document.querySelector('[data-complete-copy]');
    if (completeCopy) {
      completeCopy.innerHTML = '<strong>' + (pct >= 100 ? 'Your account is fully set up' : 'Complete your profile') + '</strong><p>' + (pct >= 100 ? 'You are all set for faster checkouts and personalised deals.' : 'Add the missing details to unlock faster checkout and a more personal HappyCart.') + '</p>';
    }

    var tierPct = Math.min(100, Math.round((rewards.tierSpend / rewards.nextTierSpend) * 100));
    document.querySelectorAll('[data-tier-progress]').forEach(function (el) {
      el.style.width = tierPct + '%';
    });
    setText('[data-tier-spend]', formatINR(rewards.tierSpend));
    setText('[data-tier-next]', formatINR(rewards.nextTierSpend));
    setText('[data-tier-progress-label]', tierPct + '% to next tier');

    var recentEl = document.getElementById('profileOrders');
    if (recentEl) {
      var recent = orders.slice().sort(function (a, b) { return new Date(b.placedAt) - new Date(a.placedAt); }).slice(0, 2);
      recentEl.innerHTML = recent.length
        ? recent.map(orderCardHTML).join('')
        : emptyHTML('box', 'No orders yet', 'Your recent orders will show up here.', '<a class="ac-btn ac-btn--primary ac-btn--sm" href="products.html">Shop now</a>');
    }

    var wishEl = document.getElementById('profileWishlist');
    if (wishEl) {
      var wish = getWishlist().map(findProduct).filter(Boolean).slice(0, 4);
      wishEl.innerHTML = wish.length
        ? wish.map(function (p) { return productCard(p, { context: 'preview' }); }).join('')
        : emptyHTML('heart', 'Your wishlist is empty', 'Tap the heart on any product to save it here.', '<a class="ac-btn ac-btn--primary ac-btn--sm" href="products.html">Discover products</a>');
    }

    var addrEl = document.getElementById('profileAddresses');
    if (addrEl) {
      var defaultAddr = addresses.find(function (a) { return a.isDefault; }) || addresses[0];
      addrEl.innerHTML = defaultAddr
        ? '<div class="ac-address is-default"><div class="ac-address-head"><span class="ac-address-type">' + icon(defaultAddr.label === 'Work' ? 'box' : 'pin', 13) + esc(defaultAddr.label) + '</span><span class="ac-default-badge">' + icon('check', 11) + 'Default</span></div>' +
          '<div class="ac-address-name">' + esc(defaultAddr.name) + '</div>' +
          '<div class="ac-address-lines">' + esc(defaultAddr.line1) + '<br />' + esc(defaultAddr.line2) + '<br />' + esc(defaultAddr.city) + ', ' + esc(defaultAddr.state) + ' \u2013 ' + esc(defaultAddr.pincode) + '</div>' +
          '<div class="ac-address-phone">' + esc(defaultAddr.phone) + '</div>' +
          '<div class="ac-address-actions"><a class="ac-btn ac-btn--sm" href="addresses.html">Manage addresses</a></div></div>'
        : emptyHTML('pin', 'No address saved', 'Add a delivery address for a faster checkout.', '<a class="ac-btn ac-btn--primary ac-btn--sm" href="addresses.html">Add address</a>');
    }

    var rewardsEl = document.getElementById('profileRewards');
    if (rewardsEl) {
      var topCoupon = coupons.find(function (c) { return c.status === 'available'; });
      rewardsEl.innerHTML =
        '<div class="ac-coin-card ac-coin-card--gold" style="padding:16px"><span class="ac-coin-label">HappyCoins</span><span class="ac-coin-value" style="font-size:1.45rem">' + icon('coins', 20) + Number(rewards.coins).toLocaleString('en-IN') + '</span><span class="ac-coin-sub">Worth ' + formatINR(rewards.coins / 10) + ' at checkout</span></div>' +
        (topCoupon ? '<div class="ac-coupon"><div class="ac-coupon-left"><div class="ac-coupon-value">' + esc(topCoupon.title) + '</div><div class="ac-coupon-desc">' + esc(topCoupon.desc) + '</div><div class="ac-coupon-meta"><span>Coupon \u00B7 ' + esc(topCoupon.code) + '</span></div></div><div class="ac-coupon-right"><button type="button" class="ac-btn ac-btn--sm" data-copy-coupon="' + esc(topCoupon.code) + '">Copy</button></div></div>' : '') +
        '<div class="ac-row"><a class="ac-link" href="rewards.html">View all rewards ' + icon('chevron', 14) + '</a></div>';
    }

    var recEl = document.getElementById('profileRecommendations');
    if (recEl) {
      var wishIds = getWishlist();
      var recs = catalog().filter(function (p) { return wishIds.indexOf(p.id) === -1; }).slice(0, 5);
      recEl.innerHTML = recs.map(function (p) { return productCard(p, { context: 'recommendation' }); }).join('');
    }

    var secEl = document.getElementById('profileSecurity');
    if (secEl) {
      var current = sessions.find(function (s) { return s.current; }) || sessions[0];
      secEl.innerHTML = current
        ? '<div class="ac-session"><span class="ac-session-icon">' + icon(current.kind === 'mobile' ? 'mobile' : 'laptop', 18) + '</span><div class="ac-session-copy"><strong>' + esc(current.device) + ' <span class="ac-status ac-status--delivered" style="font-size:.62rem">Current</span></strong><span>' + esc(current.location) + ' \u00B7 ' + formatDate(current.at, true) + '</span></div></div>' +
          '<div class="ac-hint ac-hint--success">' + icon('shield', 18) + '<span>Two-factor authentication is <strong>' + (user.twoFactor ? 'on' : 'off') + '</strong>. ' + (user.twoFactor ? 'Your account is well protected.' : 'Turn it on for extra security.') + '</span></div>' +
          '<a class="ac-link" href="security.html">Review login & security ' + icon('chevron', 14) + '</a>'
        : emptyHTML('shield', 'No login activity', 'Session details appear once you sign in.', '');
    }
  }

  function setText(selector, value) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.textContent = value;
    });
  }

  function openEditProfile() {
    openModal({
      title: 'Edit profile',
      subtitle: 'Keep your details up to date for smoother deliveries.',
      wide: true,
      body:
        '<form class="ac-form-grid" data-profile-form novalidate>' +
          '<div class="ac-form-grid--full ac-row" style="gap:14px;align-items:center">' +
            '<span class="ac-avatar ac-avatar--lg' + (user.avatar ? ' has-image' : '') + '" id="editAvatarPreview" style="' + (user.avatar ? "background-image:url('" + esc(user.avatar) + "')" : '') + '">' + esc(initialsOf(user.name)) + '</span>' +
            '<div class="ac-stack" style="gap:8px">' +
              '<label class="ac-btn ac-btn--soft ac-btn--sm" style="cursor:pointer">' + icon('camera', 15) + 'Change photo<input type="file" accept="image/*" id="editAvatarInput" hidden /></label>' +
              '<span style="font-size:.72rem;color:var(--text-muted)">JPG or PNG, up to 2 MB.</span>' +
            '</div>' +
          '</div>' +
          '<div class="ac-field"><label for="editName">Full name</label><input id="editName" name="name" type="text" value="' + esc(user.name) + '" required /><span class="ac-field-error">Please enter your name.</span></div>' +
          '<div class="ac-field"><label for="editEmail">Email address</label><input id="editEmail" name="email" type="email" value="' + esc(user.email) + '" required /><span class="ac-field-error">Enter a valid email.</span></div>' +
          '<div class="ac-field"><label for="editPhone">Mobile number</label><input id="editPhone" name="phone" type="tel" value="' + esc(user.phone) + '" required /><span class="ac-field-error">Enter a valid 10-digit number.</span></div>' +
          '<div class="ac-field"><label for="editGender">Gender</label><select id="editGender" name="gender">' +
            ['Prefer not to say', 'Female', 'Male', 'Non-binary'].map(function (g) { return '<option' + (user.gender === g ? ' selected' : '') + '>' + g + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="ac-field"><label for="editDob">Date of birth</label><input id="editDob" name="dob" type="date" value="' + esc(user.dob) + '" /></div>' +
        '</form>',
      footer: '<button type="button" class="ac-btn" data-modal-close>Cancel</button><button type="button" class="ac-btn ac-btn--primary" data-save-profile>Save changes</button>',
      onMount: function (card, close) {
        var preview = card.querySelector('#editAvatarPreview');
        var pendingAvatar = user.avatar || '';
        card.querySelector('#editAvatarInput').addEventListener('change', function (event) {
          var file = event.target.files && event.target.files[0];
          if (!file) return;
          if (file.size > 2 * 1024 * 1024) {
            toast('Please choose an image under 2 MB.');
            event.target.value = '';
            return;
          }
          var reader = new FileReader();
          reader.onload = function () {
            pendingAvatar = String(reader.result);
            preview.style.backgroundImage = "url('" + pendingAvatar + "')";
            preview.classList.add('has-image');
          };
          reader.readAsDataURL(file);
        });

        card.querySelector('[data-save-profile]').addEventListener('click', function () {
          var form = card.querySelector('[data-profile-form]');
          var nameInput = form.querySelector('[name="name"]');
          var emailInput = form.querySelector('[name="email"]');
          var phoneInput = form.querySelector('[name="phone"]');
          var valid = true;
          if (nameInput.value.trim().length < 2) { nameInput.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) { emailInput.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (phoneInput.value.replace(/\D/g, '').length < 10) { phoneInput.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (!valid) return;
          user.name = nameInput.value.trim();
          user.email = emailInput.value.trim();
          user.phone = phoneInput.value.trim();
          user.gender = form.querySelector('[name="gender"]').value;
          user.dob = form.querySelector('[name="dob"]').value;
          user.avatar = pendingAvatar;
          saveUser();
          close();
          toast('Profile updated successfully');
          renderSidebar();
          fillIdentity();
          updateBadges();
          if (page === 'profile') renderProfile();
        });
      }
    });
  }

  function initProfile() {
    renderProfile();
  }

  function refreshOrderSurfaces() {
    if (page === 'orders') renderOrders();
    if (page === 'profile') renderProfile();
    if (page === 'reviews') renderReviewsPage();
    updateBadges();
  }

  function handleOrderAction(event) {
    var trackBtn = event.target.closest('[data-track-order]');
    if (trackBtn) {
      var trackOrder = findOrder(trackBtn.getAttribute('data-track-order'));
      if (trackOrder) openTrack(trackOrder);
      return true;
    }
    var invoiceBtn = event.target.closest('[data-invoice-order]');
    if (invoiceBtn) {
      var invOrder = findOrder(invoiceBtn.getAttribute('data-invoice-order'));
      if (invOrder) openInvoice(invOrder);
      return true;
    }
    var reorderBtn = event.target.closest('[data-reorder-order]');
    if (reorderBtn) {
      var ord = findOrder(reorderBtn.getAttribute('data-reorder-order'));
      if (ord) {
        addItemsToCart(ord.items);
        toast('Items from ' + ord.id + ' added to your cart');
      }
      return true;
    }
    var cancelBtn = event.target.closest('[data-cancel-order]');
    if (cancelBtn) {
      var cancelOrder = findOrder(cancelBtn.getAttribute('data-cancel-order'));
      if (!cancelOrder) return true;
      confirmDialog({
        title: 'Cancel this order?',
        message: 'Order ' + cancelOrder.id + ' has not shipped yet. The refund will be processed to your original payment method.',
        confirmLabel: 'Cancel order',
        danger: true,
        onConfirm: function () {
          cancelOrder.status = 'Cancelled';
          cancelOrder.eta = 'Refund of ' + formatINR(cancelOrder.total) + ' is being processed';
          cancelOrder.steps = [
            { label: 'Order placed', at: formatDate(cancelOrder.placedAt, true), done: true },
            { label: 'Cancelled by you', at: formatDate(new Date().toISOString(), true), done: true, current: true },
            { label: 'Refund initiated', at: '3-5 business days', done: false }
          ];
          saveOrders();
          refreshOrderSurfaces();
          toast('Order ' + cancelOrder.id + ' cancelled');
        }
      });
      return true;
    }
    var returnBtn = event.target.closest('[data-return-order]');
    if (returnBtn) {
      var returnOrder = findOrder(returnBtn.getAttribute('data-return-order'));
      if (!returnOrder) return true;
      confirmDialog({
        title: 'Request a return?',
        message: 'We will schedule a free pickup within 24 hours. Refunds are issued after quality check.',
        confirmLabel: 'Request return',
        onConfirm: function () {
          returnOrder.status = 'Returned';
          returnOrder.returnStatus = 'Return requested';
          returnOrder.eta = 'Pickup scheduled within 24 hours';
          saveOrders();
          refreshOrderSurfaces();
          toast('Return requested for ' + returnOrder.id);
        }
      });
      return true;
    }
    var reviewBtn = event.target.closest('[data-review-order]');
    if (reviewBtn) {
      var revOrder = findOrder(reviewBtn.getAttribute('data-review-order'));
      if (!revOrder) return true;
      var item = revOrder.items[0];
      openReviewModal({ orderId: revOrder.id, productId: item.id, productTitle: item.title, image: item.image });
      return true;
    }
    var refundBtn = event.target.closest('[data-refund-order]');
    if (refundBtn) {
      var refundOrder = findOrder(refundBtn.getAttribute('data-refund-order'));
      if (refundOrder) toast(refundOrder.returnStatus + ' \u00B7 ' + refundOrder.eta);
      return true;
    }
    return false;
  }

  function initOrders() {
    renderOrderTabs();
    renderOrders();
    var search = document.getElementById('orderSearch');
    if (search) {
      search.addEventListener('input', function () {
        state.orderQuery = search.value.trim();
        renderOrders();
      });
    }
  }

  function renderWishTabs() {
    var el = document.getElementById('wishTabs');
    if (!el) return;
    var tabs = [
      { key: 'wishlist', label: 'Wishlist' },
      { key: 'saved', label: 'Saved for later' },
      { key: 'history', label: 'Recently viewed' }
    ];
    el.innerHTML = tabs.map(function (tab) {
      return '<button type="button" class="ac-tab' + (state.wishTab === tab.key ? ' is-active' : '') + '" data-wish-tab="' + tab.key + '">' + tab.label + '</button>';
    }).join('');
    el.querySelectorAll('[data-wish-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.wishTab = btn.getAttribute('data-wish-tab');
        renderWishTabs();
        renderWishlistPage();
      });
    });
  }

  function currentWishIds() {
    if (state.wishTab === 'saved') return savedLater;
    if (state.wishTab === 'history') return historyIds;
    return getWishlist();
  }

  function renderWishlistPage() {
    renderWishTabs();
    var grid = document.getElementById('wishGrid');
    if (!grid) return;
    var ids = currentWishIds();
    var products = ids.map(findProduct).filter(Boolean);
    var countEl = document.getElementById('wishCountLabel');
    if (countEl) countEl.textContent = products.length + (products.length === 1 ? ' item' : ' items');
    var dealsEl = document.querySelector('[data-wish-deals]');
    if (dealsEl) dealsEl.textContent = String(getWishlist().length);

    if (!products.length) {
      var emptyCopy = state.wishTab === 'history'
        ? emptyHTML('eye', 'No browsing history yet', 'Products you view will appear here so you can pick up where you left off.', '<a class="ac-btn ac-btn--primary" href="products.html">Browse products</a>')
        : state.wishTab === 'saved'
          ? emptyHTML('box', 'Nothing saved for later', 'Move a wishlist item to saved for later to keep it on your radar.', '<a class="ac-btn ac-btn--primary" href="wishlist.html">Go to wishlist</a>')
          : emptyHTML('heart', 'Your wishlist is empty', 'Tap the heart on any product to save it for later.', '<a class="ac-btn ac-btn--primary" href="products.html">Discover products</a>');
      grid.innerHTML = emptyCopy;
      return;
    }

    grid.innerHTML = products.map(function (product) {
      return productCard(product, { context: state.wishTab, removable: true });
    }).join('');
  }

  function initWishlist() {
    renderWishlistPage();
    var addAll = document.getElementById('wishAddAll');
    if (addAll) {
      addAll.addEventListener('click', function () {
        addAllToCart(currentWishIds());
      });
    }
    var clearBtn = document.getElementById('wishClear');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        confirmDialog({
          title: 'Clear this list?',
          message: 'This removes every item from the current list. You can always save them again.',
          confirmLabel: 'Clear list',
          danger: true,
          onConfirm: function () {
            if (state.wishTab === 'saved') { savedLater = []; saveSavedLater(); }
            else if (state.wishTab === 'history') { historyIds = []; writeJSON(KEYS.history, historyIds); }
            else { writeJSON(KEYS.wishlist, []); }
            updateBadges();
            renderWishlistPage();
            renderSidebar();
            toast('List cleared');
          }
        });
      });
    }
  }

  function renderAddresses() {
    var grid = document.getElementById('addressGrid');
    if (!grid) return;
    var countEl = document.getElementById('addressCount');
    if (countEl) countEl.textContent = addresses.length + (addresses.length === 1 ? ' address' : ' addresses');
    if (!addresses.length) {
      grid.innerHTML = emptyHTML('pin', 'No addresses yet', 'Add your home or work address so checkout takes seconds.', '<button type="button" class="ac-btn ac-btn--primary" data-add-address>Add address</button>');
      return;
    }
    grid.innerHTML = addresses.map(function (addr) {
      return '<article class="ac-address' + (addr.isDefault ? ' is-default' : '') + '">' +
        '<div class="ac-address-head"><span class="ac-address-type">' + icon(addr.label === 'Work' ? 'box' : 'pin', 13) + esc(addr.label) + '</span>' + (addr.isDefault ? '<span class="ac-default-badge">' + icon('check', 11) + 'Default</span>' : '') + '</div>' +
        '<div class="ac-address-name">' + esc(addr.name) + '</div>' +
        '<div class="ac-address-lines">' + esc(addr.line1) + '<br />' + esc(addr.line2) + '<br />' + esc(addr.city) + ', ' + esc(addr.state) + ' \u2013 ' + esc(addr.pincode) + '</div>' +
        '<div class="ac-address-phone">' + esc(addr.phone) + '</div>' +
        '<div class="ac-address-actions">' +
          '<button type="button" class="ac-btn ac-btn--sm" data-edit-address="' + esc(addr.id) + '">' + icon('edit', 14) + 'Edit</button>' +
          (!addr.isDefault ? '<button type="button" class="ac-btn ac-btn--sm" data-default-address="' + esc(addr.id) + '">Set default</button>' : '') +
          '<button type="button" class="ac-btn ac-btn--sm ac-btn--danger" data-delete-address="' + esc(addr.id) + '">' + icon('trash', 14) + 'Delete</button>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  var PINCODE_MAP = {
    '600001': ['Chennai', 'Tamil Nadu'],
    '600020': ['Chennai', 'Tamil Nadu'],
    '600032': ['Chennai', 'Tamil Nadu'],
    '560001': ['Bengaluru', 'Karnataka'],
    '400001': ['Mumbai', 'Maharashtra'],
    '110001': ['New Delhi', 'Delhi'],
    '500001': ['Hyderabad', 'Telangana'],
    '411001': ['Pune', 'Maharashtra'],
    '700001': ['Kolkata', 'West Bengal'],
    '380001': ['Ahmedabad', 'Gujarat']
  };

  function openAddressModal(existing) {
    var addr = existing || { label: 'Home', name: user.name, phone: user.phone, line1: '', line2: '', city: '', state: '', pincode: '', isDefault: !addresses.length };
    openModal({
      title: existing ? 'Edit address' : 'Add a new address',
      subtitle: 'Accurate details help deliveries arrive on time.',
      wide: true,
      body:
        '<form class="ac-form-grid" data-address-form novalidate>' +
          '<div class="ac-form-grid--full ac-field"><label>Address type</label><div class="ac-radio-row">' +
            ['Home', 'Work', 'Other'].map(function (label) {
              return '<label class="ac-radio"><input type="radio" name="label" value="' + label + '"' + (addr.label === label ? ' checked' : '') + ' /><span>' + icon(label === 'Work' ? 'box' : 'pin', 14) + label + '</span></label>';
            }).join('') +
          '</div></div>' +
          '<div class="ac-field"><label for="addrName">Full name</label><input id="addrName" name="name" type="text" value="' + esc(addr.name) + '" required /><span class="ac-field-error">Please enter the recipient name.</span></div>' +
          '<div class="ac-field"><label for="addrPhone">Mobile number</label><input id="addrPhone" name="phone" type="tel" value="' + esc(addr.phone) + '" required /><span class="ac-field-error">Enter a valid 10-digit mobile number.</span></div>' +
          '<div class="ac-field"><label for="addrPincode">Pincode</label><input id="addrPincode" name="pincode" type="text" inputmode="numeric" maxlength="6" value="' + esc(addr.pincode) + '" required /><span class="ac-field-error">Enter a valid 6-digit pincode.</span></div>' +
          '<div class="ac-field"><label for="addrCity">City</label><input id="addrCity" name="city" type="text" value="' + esc(addr.city) + '" required /><span class="ac-field-error">Please enter your city.</span></div>' +
          '<div class="ac-form-grid--full ac-field"><label for="addrLine1">Flat / house / building</label><input id="addrLine1" name="line1" type="text" value="' + esc(addr.line1) + '" required /><span class="ac-field-error">Please enter your building details.</span></div>' +
          '<div class="ac-form-grid--full ac-field"><label for="addrLine2">Area / street / landmark</label><input id="addrLine2" name="line2" type="text" value="' + esc(addr.line2) + '" /></div>' +
          '<div class="ac-field"><label for="addrState">State</label><input id="addrState" name="state" type="text" value="' + esc(addr.state) + '" required /><span class="ac-field-error">Please enter your state.</span></div>' +
          '<div class="ac-field" style="justify-content:flex-end"><label class="ac-checkline"><input type="checkbox" name="isDefault"' + (addr.isDefault ? ' checked' : '') + ' /> Set as default delivery address</label></div>' +
        '</form>',
      footer: '<button type="button" class="ac-btn" data-modal-close>Cancel</button><button type="button" class="ac-btn ac-btn--primary" data-save-address>' + (existing ? 'Save address' : 'Add address') + '</button>',
      onMount: function (card, close) {
        var pincode = card.querySelector('#addrPincode');
        pincode.addEventListener('input', function () {
          if (pincode.value.length === 6 && PINCODE_MAP[pincode.value]) {
            card.querySelector('#addrCity').value = PINCODE_MAP[pincode.value][0];
            card.querySelector('#addrState').value = PINCODE_MAP[pincode.value][1];
          }
        });

        card.querySelector('[data-save-address]').addEventListener('click', function () {
          var form = card.querySelector('[data-address-form]');
          var fields = {
            name: form.querySelector('[name="name"]'),
            phone: form.querySelector('[name="phone"]'),
            pincode: form.querySelector('[name="pincode"]'),
            city: form.querySelector('[name="city"]'),
            line1: form.querySelector('[name="line1"]'),
            state: form.querySelector('[name="state"]')
          };
          var valid = true;
          if (fields.name.value.trim().length < 2) { fields.name.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (fields.phone.value.replace(/\D/g, '').length < 10) { fields.phone.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (!/^\d{6}$/.test(fields.pincode.value.trim())) { fields.pincode.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (fields.city.value.trim().length < 2) { fields.city.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (fields.line1.value.trim().length < 3) { fields.line1.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (fields.state.value.trim().length < 2) { fields.state.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (!valid) return;

          var makeDefault = form.querySelector('[name="isDefault"]').checked;
          var payload = {
            id: existing ? existing.id : 'addr-' + Date.now(),
            label: (form.querySelector('[name="label"]:checked') || {}).value || 'Home',
            name: fields.name.value.trim(),
            phone: fields.phone.value.trim(),
            line1: fields.line1.value.trim(),
            line2: form.querySelector('[name="line2"]').value.trim(),
            city: fields.city.value.trim(),
            state: fields.state.value.trim(),
            pincode: fields.pincode.value.trim(),
            isDefault: makeDefault
          };

          if (existing) {
            var idx = addresses.findIndex(function (a) { return a.id === existing.id; });
            if (idx > -1) addresses[idx] = payload;
          } else {
            addresses.push(payload);
          }
          if (makeDefault) {
            addresses.forEach(function (a) { a.isDefault = a.id === payload.id; });
          } else if (!addresses.some(function (a) { return a.isDefault; })) {
            addresses[0].isDefault = true;
          }
          saveAddresses();
          close();
          toast(existing ? 'Address updated' : 'Address added');
          renderAddresses();
          if (page === 'profile') renderProfile();
        });
      }
    });
  }

  function initAddresses() {
    renderAddresses();
    var grid = document.getElementById('addressGrid');
    var addBtn = document.getElementById('addAddressBtn');
    if (addBtn) addBtn.addEventListener('click', function () { openAddressModal(null); });
    if (!grid) return;
    grid.addEventListener('click', function (event) {
      var add = event.target.closest('[data-add-address]');
      if (add) { openAddressModal(null); return; }
      var edit = event.target.closest('[data-edit-address]');
      if (edit) {
        var addr = addresses.find(function (a) { return a.id === edit.getAttribute('data-edit-address'); });
        if (addr) openAddressModal(addr);
        return;
      }
      var setDefault = event.target.closest('[data-default-address]');
      if (setDefault) {
        var id = setDefault.getAttribute('data-default-address');
        addresses.forEach(function (a) { a.isDefault = a.id === id; });
        saveAddresses();
        renderAddresses();
        if (page === 'profile') renderProfile();
        toast('Default address updated');
        return;
      }
      var del = event.target.closest('[data-delete-address]');
      if (del) {
        var delId = del.getAttribute('data-delete-address');
        var target = addresses.find(function (a) { return a.id === delId; });
        if (!target) return;
        confirmDialog({
          title: 'Delete this address?',
          message: 'This address will be removed from your account. You can add it again anytime.',
          confirmLabel: 'Delete',
          danger: true,
          onConfirm: function () {
            addresses = addresses.filter(function (a) { return a.id !== delId; });
            if (target.isDefault && addresses.length) addresses[0].isDefault = true;
            saveAddresses();
            renderAddresses();
            if (page === 'profile') renderProfile();
            toast('Address deleted');
          }
        });
      }
    });
  }

  function cardVariant(brand) {
    var b = String(brand || '').toLowerCase();
    if (b.indexOf('master') > -1) return 'master';
    if (b.indexOf('rupay') > -1) return 'rupay';
    if (b.indexOf('amex') > -1 || b.indexOf('american') > -1) return 'amex';
    return 'visa';
  }

  function renderPayments() {
    if (!payments) payments = seedPayments();
    setText('[data-wallet-balance]', formatINR(payments.wallet));
    setText('[data-wallet-gift]', formatINR(payments.giftCard));
    setText('[data-wallet-cards]', String((payments.cards || []).length + (payments.upi || []).length));

    var ledger = document.getElementById('walletLedger');
    if (ledger) {
      var txs = (payments.transactions || []).slice().sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
      ledger.innerHTML = txs.length ? txs.map(ledgerRow).join('') : emptyHTML('wallet', 'No transactions yet', 'Add money to HappyCart Pay to see your transaction history here.', '');
    }

    var cardsEl = document.getElementById('cardsGrid');
    if (cardsEl) {
      var cards = payments.cards || [];
      cardsEl.innerHTML = cards.length
        ? cards.map(function (card) {
          return '<div><div class="ac-pay-card ac-pay-card--' + cardVariant(card.variant || card.brand) + '">' +
            '<div class="ac-pay-card-top"><span class="ac-pay-card-brand">' + esc(card.brand) + '</span><span class="ac-pay-card-chip"></span></div>' +
            '<div class="ac-pay-card-number">\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 ' + esc(card.last4) + '</div>' +
            '<div class="ac-pay-card-bottom"><div><small>Card holder</small><strong>' + esc(card.holder) + '</strong></div><div style="text-align:right"><small>Expires</small><strong>' + esc(card.expiry) + '</strong></div></div>' +
          '</div><div class="ac-pay-card-actions">' +
            (card.isDefault ? '<span class="ac-default-badge">' + icon('check', 11) + 'Default</span>' : '<button type="button" class="ac-btn ac-btn--sm" data-default-card="' + esc(card.id) + '">Set default</button>') +
            '<button type="button" class="ac-btn ac-btn--sm ac-btn--danger" data-remove-card="' + esc(card.id) + '">' + icon('trash', 13) + 'Remove</button>' +
          '</div></div>';
        }).join('')
        : emptyHTML('card', 'No saved cards', 'Save a card to check out faster next time.', '<button type="button" class="ac-btn ac-btn--primary" data-add-card>Add card</button>');
    }

    var upiEl = document.getElementById('upiList');
    if (upiEl) {
      var upis = payments.upi || [];
      upiEl.innerHTML = upis.length
        ? upis.map(function (upi) {
          return '<div class="ac-upi"><span class="ac-upi-mark">' + icon('upi', 18) + '</span><div class="ac-upi-info"><strong>' + esc(upi.handle) + '</strong><span>' + esc(upi.provider) + (upi.isDefault ? ' \u00B7 Default' : '') + '</span></div>' +
            (!upi.isDefault ? '<button type="button" class="ac-btn ac-btn--sm" data-default-upi="' + esc(upi.id) + '">Set default</button>' : '<span class="ac-default-badge">' + icon('check', 11) + 'Default</span>') +
            '<button type="button" class="ac-btn ac-btn--sm ac-btn--danger" data-remove-upi="' + esc(upi.id) + '">' + icon('trash', 13) + '</button>' +
          '</div>';
        }).join('')
        : emptyHTML('upi', 'No UPI IDs saved', 'Link a UPI ID for one-tap payments.', '<button type="button" class="ac-btn ac-btn--primary" data-add-upi>Add UPI</button>');
    }
  }

  function openAddMoney() {
    openModal({
      title: 'Add money to HappyCart Pay',
      subtitle: 'Instant, secure top-up. Use it across every HappyCart order.',
      body:
        '<form class="ac-stack" data-money-form novalidate>' +
          '<div class="ac-radio-row">' +
            [100, 500, 1000, 2000].map(function (amt) {
              return '<button type="button" class="ac-tab" data-money-preset="' + amt + '">' + formatINR(amt) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="ac-field"><label for="moneyAmount">Amount</label><input id="moneyAmount" name="amount" type="number" min="1" max="50000" placeholder="Enter amount" required /><span class="ac-field-error">Enter an amount between \u20B91 and \u20B950,000.</span></div>' +
          '<div class="ac-hint">' + icon('shield', 18) + '<span>Payments are processed over a secure 256-bit encrypted connection.</span></div>' +
        '</form>',
      footer: '<button type="button" class="ac-btn" data-modal-close>Cancel</button><button type="button" class="ac-btn ac-btn--primary" data-confirm-money>Add money</button>',
      onMount: function (card, close) {
        var input = card.querySelector('#moneyAmount');
        card.querySelectorAll('[data-money-preset]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            input.value = btn.getAttribute('data-money-preset');
            card.querySelectorAll('[data-money-preset]').forEach(function (b) { b.classList.remove('is-active'); });
            btn.classList.add('is-active');
          });
        });
        card.querySelector('[data-confirm-money]').addEventListener('click', function () {
          var amount = Number(input.value);
          if (!amount || amount < 1 || amount > 50000) {
            input.closest('.ac-field').classList.add('has-error');
            return;
          }
          payments.wallet = (Number(payments.wallet) || 0) + amount;
          payments.transactions.unshift({ id: 'tx-' + Date.now(), label: 'Money added to HappyCart Pay', detail: 'Secure top-up', amount: amount, type: 'in', at: new Date().toISOString() });
          savePayments();
          close();
          renderPayments();
          toast(formatINR(amount) + ' added to your wallet');
        });
      }
    });
  }

  function openRedeemGift() {
    openModal({
      title: 'Redeem a gift card',
      subtitle: 'Enter the 16-character code from your HappyCart gift card.',
      body:
        '<form class="ac-stack" data-gift-form novalidate>' +
          '<div class="ac-field"><label for="giftCode">Gift card code</label><input id="giftCode" name="code" type="text" placeholder="HAPPYGIFT500" autocomplete="off" required /><span class="ac-field-error">Enter a valid gift card code.</span></div>' +
          '<div class="ac-hint">' + icon('gift', 18) + '<span>Try the demo code <strong>HAPPYGIFT500</strong> to add \u20B9500 to your gift balance.</span></div>' +
        '</form>',
      footer: '<button type="button" class="ac-btn" data-modal-close>Cancel</button><button type="button" class="ac-btn ac-btn--primary" data-confirm-gift>Redeem</button>',
      onMount: function (card, close) {
        card.querySelector('[data-confirm-gift]').addEventListener('click', function () {
          var input = card.querySelector('#giftCode');
          var code = input.value.trim().toUpperCase();
          if (code === 'HAPPYGIFT500') {
            payments.giftCard = (Number(payments.giftCard) || 0) + 500;
            savePayments();
            close();
            renderPayments();
            toast('\u20B9500 added to your gift card balance');
          } else {
            input.closest('.ac-field').classList.add('has-error');
            input.closest('.ac-field').querySelector('.ac-field-error').textContent = 'That code is invalid or already used.';
          }
        });
      }
    });
  }

  function openAddCard() {
    openModal({
      title: 'Add a debit or credit card',
      subtitle: 'Your card details are tokenised and stored securely.',
      wide: true,
      body:
        '<form class="ac-form-grid" data-card-form novalidate>' +
          '<div class="ac-form-grid--full ac-field"><label for="cardNumber">Card number</label><input id="cardNumber" name="number" type="text" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456" required /><span class="ac-field-error">Enter a valid card number.</span></div>' +
          '<div class="ac-form-grid--full ac-field"><label for="cardHolder">Name on card</label><input id="cardHolder" name="holder" type="text" placeholder="' + esc(user.name.toUpperCase()) + '" required /><span class="ac-field-error">Enter the name on the card.</span></div>' +
          '<div class="ac-field"><label for="cardExpiry">Expiry (MM/YY)</label><input id="cardExpiry" name="expiry" type="text" inputmode="numeric" maxlength="5" placeholder="MM/YY" required /><span class="ac-field-error">Use MM/YY format.</span></div>' +
          '<div class="ac-field"><label for="cardCvv">CVV</label><input id="cardCvv" name="cvv" type="password" inputmode="numeric" maxlength="4" placeholder="\u2022\u2022\u2022" required /><span class="ac-field-error">Enter the 3-4 digit CVV.</span></div>' +
          '<div class="ac-form-grid--full"><label class="ac-checkline"><input type="checkbox" name="isDefault" checked /> Set as default payment method</label></div>' +
          '<div class="ac-form-grid--full ac-hint">' + icon('lock', 18) + '<span>This is a demo. Only the last 4 digits are saved; full card data is never stored.</span></div>' +
        '</form>',
      footer: '<button type="button" class="ac-btn" data-modal-close>Cancel</button><button type="button" class="ac-btn ac-btn--primary" data-save-card>Save card</button>',
      onMount: function (card, close) {
        var numberInput = card.querySelector('#cardNumber');
        numberInput.addEventListener('input', function () {
          numberInput.value = numberInput.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
        });
        var expiryInput = card.querySelector('#cardExpiry');
        expiryInput.addEventListener('input', function () {
          var digits = expiryInput.value.replace(/\D/g, '').slice(0, 4);
          expiryInput.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
        });

        card.querySelector('[data-save-card]').addEventListener('click', function () {
          var form = card.querySelector('[data-card-form]');
          var digits = numberInput.value.replace(/\D/g, '');
          var holder = form.querySelector('[name="holder"]');
          var expiry = expiryInput.value.trim();
          var cvv = form.querySelector('[name="cvv"]').value.trim();
          var valid = true;
          if (digits.length < 16) { numberInput.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (holder.value.trim().length < 2) { holder.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) { expiryInput.closest('.ac-field').classList.add('has-error'); valid = false; }
          if (!/^\d{3,4}$/.test(cvv)) { form.querySelector('[name="cvv"]').closest('.ac-field').classList.add('has-error'); valid = false; }
          if (!valid) return;

          var first = digits.charAt(0);
          var brand = first === '4' ? 'Visa' : first === '5' ? 'Mastercard' : first === '6' ? 'RuPay' : first === '3' ? 'American Express' : 'Card';
          var makeDefault = form.querySelector('[name="isDefault"]').checked;
          var newCard = {
            id: 'card-' + Date.now(),
            brand: brand,
            last4: digits.slice(-4),
            holder: holder.value.trim().toUpperCase(),
            expiry: expiry,
            variant: cardVariant(brand),
            isDefault: makeDefault
          };
          payments.cards.push(newCard);
          if (makeDefault) payments.cards.forEach(function (c) { c.isDefault = c === newCard; });
          savePayments();
          close();
          renderPayments();
          toast('Card ending ' + digits.slice(-4) + ' saved');
        });
      }
    });
  }

  function openAddUpi() {
    openModal({
      title: 'Add a UPI ID',
      subtitle: 'Link your UPI ID for one-tap payments on HappyCart.',
      body:
        '<form class="ac-stack" data-upi-form novalidate>' +
          '<div class="ac-field"><label for="upiHandle">UPI ID</label><input id="upiHandle" name="handle" type="text" placeholder="yourname@bank" required /><span class="ac-field-error">Enter a valid UPI ID (for example name@okhdfcbank).</span></div>' +
          '<div class="ac-field"><label for="upiProvider">Provider</label><select id="upiProvider" name="provider">' +
            ['Google Pay', 'PhonePe', 'Paytm', 'BHIM', 'Amazon Pay'].map(function (p) { return '<option>' + p + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="ac-form-grid--full"><label class="ac-checkline"><input type="checkbox" name="isDefault" checked /> Set as default UPI ID</label></div>' +
        '</form>',
      footer: '<button type="button" class="ac-btn" data-modal-close>Cancel</button><button type="button" class="ac-btn ac-btn--primary" data-save-upi>Link UPI</button>',
      onMount: function (card, close) {
        card.querySelector('[data-save-upi]').addEventListener('click', function () {
          var form = card.querySelector('[data-upi-form]');
          var handle = form.querySelector('[name="handle"]');
          var value = handle.value.trim();
          if (!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(value)) {
            handle.closest('.ac-field').classList.add('has-error');
            return;
          }
          var makeDefault = form.querySelector('[name="isDefault"]').checked;
          payments.upi.push({
            id: 'upi-' + Date.now(),
            handle: value,
            provider: form.querySelector('[name="provider"]').value,
            isDefault: makeDefault
          });
          if (makeDefault) payments.upi.forEach(function (u) { u.isDefault = u.handle === value; });
          savePayments();
          close();
          renderPayments();
          toast('UPI ID ' + value + ' linked');
        });
      }
    });
  }

  function initPayments() {
    renderPayments();

    document.addEventListener('click', function (event) {
      if (event.target.closest('#addMoneyBtn, [data-add-money]')) { openAddMoney(); return; }
      if (event.target.closest('#redeemGiftBtn, [data-redeem-gift]')) { openRedeemGift(); return; }
      if (event.target.closest('#addCardBtn, [data-add-card]')) { openAddCard(); return; }
      if (event.target.closest('#addUpiBtn, [data-add-upi]')) { openAddUpi(); return; }
      var defaultCard = event.target.closest('[data-default-card]');
      if (defaultCard) {
        var cardId = defaultCard.getAttribute('data-default-card');
        payments.cards.forEach(function (card) { card.isDefault = card.id === cardId; });
        savePayments();
        renderPayments();
        toast('Default card updated');
        return;
      }
      var removeCard = event.target.closest('[data-remove-card]');
      if (removeCard) {
        var removeId = removeCard.getAttribute('data-remove-card');
        confirmDialog({
          title: 'Remove this card?',
          message: 'The card will be removed from your saved payment methods.',
          confirmLabel: 'Remove card',
          danger: true,
          onConfirm: function () {
            var wasDefault = (payments.cards.find(function (c) { return c.id === removeId; }) || {}).isDefault;
            payments.cards = payments.cards.filter(function (c) { return c.id !== removeId; });
            if (wasDefault && payments.cards.length) payments.cards[0].isDefault = true;
            savePayments();
            renderPayments();
            toast('Card removed');
          }
        });
        return;
      }
      var defaultUpi = event.target.closest('[data-default-upi]');
      if (defaultUpi) {
        var upiId = defaultUpi.getAttribute('data-default-upi');
        payments.upi.forEach(function (upi) { upi.isDefault = upi.id === upiId; });
        savePayments();
        renderPayments();
        toast('Default UPI updated');
        return;
      }
      var removeUpi = event.target.closest('[data-remove-upi]');
      if (removeUpi) {
        var upiRemoveId = removeUpi.getAttribute('data-remove-upi');
        var upiWasDefault = (payments.upi.find(function (u) { return u.id === upiRemoveId; }) || {}).isDefault;
        payments.upi = payments.upi.filter(function (u) { return u.id !== upiRemoveId; });
        if (upiWasDefault && payments.upi.length) payments.upi[0].isDefault = true;
        savePayments();
        renderPayments();
        toast('UPI ID removed');
      }
    });
  }

  function bindClick(selector, handler) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.addEventListener('click', function (event) {
        event.preventDefault();
        handler();
      });
    });
  }

  function renderRewards() {
    if (!rewards) rewards = seedRewards();
    setText('[data-coins]', Number(rewards.coins).toLocaleString('en-IN'));
    setText('[data-coins-worth]', formatINR(rewards.coins / 10));
    setText('[data-streak]', String(rewards.streak));
    setText('[data-tier-name]', (user.tier || 'Plus') + ' Member');
    var tierPct = Math.min(100, Math.round((rewards.tierSpend / rewards.nextTierSpend) * 100));
    document.querySelectorAll('[data-tier-progress]').forEach(function (el) { el.style.width = tierPct + '%'; });
    setText('[data-tier-progress-label]', tierPct + '% to next tier');
    setText('[data-tier-spend]', formatINR(rewards.tierSpend));
    setText('[data-tier-next]', formatINR(rewards.nextTierSpend));

    var ledger = document.getElementById('rewardsLedger');
    if (ledger) {
      var items = (rewards.history || []).slice().sort(function (a, b) { return new Date(b.at) - new Date(a.at); }).slice(0, 6);
      ledger.innerHTML = items.length ? items.map(ledgerRow).join('') : emptyHTML('coins', 'No coin activity yet', 'Earn coins on every eligible order.', '');
    }

    var claimBtn = document.getElementById('claimStreakBtn');
    if (claimBtn) {
      var claimedToday = rewards.lastClaim === todayKey();
      claimBtn.classList.toggle('is-disabled', claimedToday);
      claimBtn.disabled = claimedToday;
      claimBtn.innerHTML = claimedToday ? icon('check', 15) + 'Claimed today' : icon('sparkle', 15) + 'Claim +10 coins';
    }

    renderCouponTabs();
    renderCoupons();

    var refEl = document.querySelector('[data-referral-code]');
    if (refEl) refEl.textContent = referralCode();
  }

  function referralCode() {
    var letters = initialsOf(user.name).replace(/[^A-Z]/g, '');
    var digits = (user.phone || '').replace(/\D/g, '').slice(-4) || '2026';
    return 'HC-' + (letters || 'HC') + digits;
  }

  function renderCouponTabs() {
    var el = document.getElementById('couponTabs');
    if (!el) return;
    var tabs = [
      { key: 'available', label: 'Available' },
      { key: 'used', label: 'Used' },
      { key: 'expired', label: 'Expired' }
    ];
    el.innerHTML = tabs.map(function (tab) {
      return '<button type="button" class="ac-tab' + (state.couponTab === tab.key ? ' is-active' : '') + '" data-coupon-tab="' + tab.key + '">' + tab.label + '</button>';
    }).join('');
    el.querySelectorAll('[data-coupon-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.couponTab = btn.getAttribute('data-coupon-tab');
        renderCouponTabs();
        renderCoupons();
      });
    });
  }

  function renderCoupons() {
    var el = document.getElementById('couponList');
    if (!el) return;
    var list = coupons.filter(function (c) { return c.status === state.couponTab; });
    if (!list.length) {
      el.innerHTML = emptyHTML('gift', 'No ' + state.couponTab + ' coupons', 'Keep an eye on Deals & Offers for fresh coupons.', '<a class="ac-btn ac-btn--primary ac-btn--sm" href="index.html#deals">Browse offers</a>');
      return;
    }
    el.innerHTML = list.map(function (coupon) {
      var usable = coupon.status === 'available';
      return '<div class="ac-coupon' + (usable ? '' : ' is-used') + '">' +
        '<div class="ac-coupon-left">' +
          '<div class="ac-coupon-value">' + esc(coupon.title) + '</div>' +
          '<div class="ac-coupon-desc">' + esc(coupon.desc) + '</div>' +
          '<div class="ac-coupon-meta"><span class="ac-coupon-code">' + esc(coupon.code) + '</span><span>Valid till ' + formatDate(coupon.expires) + '</span></div>' +
        '</div>' +
        '<div class="ac-coupon-right">' +
          '<button type="button" class="ac-btn ac-btn--sm" data-copy-coupon="' + esc(coupon.code) + '">' + icon('copy', 13) + 'Copy</button>' +
          (usable ? '<button type="button" class="ac-btn ac-btn--sm ac-btn--primary" data-apply-coupon="' + esc(coupon.code) + '">Apply</button>' : '') +
        '</div>' +
      '</div>';
    }).join('');
  }

  function initRewards() {
    renderRewards();
    var claimBtn = document.getElementById('claimStreakBtn');
    if (claimBtn) {
      claimBtn.addEventListener('click', function () {
        if (rewards.lastClaim === todayKey()) return;
        var yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        var yesterdayKey = yesterday.getFullYear() + '-' + String(yesterday.getMonth() + 1).padStart(2, '0') + '-' + String(yesterday.getDate()).padStart(2, '0');
        rewards.streak = rewards.lastClaim === yesterdayKey ? rewards.streak + 1 : 1;
        rewards.lastClaim = todayKey();
        rewards.coins = (Number(rewards.coins) || 0) + 10;
        rewards.history.unshift({ id: 'rw-' + Date.now(), label: 'Daily check-in bonus', detail: 'Day ' + rewards.streak + ' streak', amount: 10, type: 'in', at: new Date().toISOString() });
        saveRewards();
        renderRewards();
        toast('+10 HappyCoins claimed. Streak: ' + rewards.streak + ' days');
      });
    }

    var copyBtn = document.getElementById('copyReferralBtn');
    if (copyBtn) copyBtn.addEventListener('click', function () { copyText(referralCode(), 'Referral code copied'); });
    var shareBtn = document.getElementById('shareReferralBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var text = 'Join HappyCart with my code ' + referralCode() + ' and get \u20B9100 off your first order!';
        if (navigator.share) {
          navigator.share({ title: 'HappyCart', text: text }).catch(function () {});
        } else {
          copyText(text, 'Invite message copied');
        }
      });
    }
  }

  function renderReviewsPage() {
    var avgEl = document.querySelector('[data-review-avg]');
    var countEl = document.querySelector('[data-review-count]');
    var total = reviews.length;
    var avg = total ? reviews.reduce(function (sum, r) { return sum + r.rating; }, 0) / total : 0;
    if (avgEl) avgEl.textContent = avg ? avg.toFixed(1) : '0.0';
    if (countEl) countEl.textContent = total + (total === 1 ? ' review' : ' reviews');

    var barsEl = document.getElementById('ratingBars');
    if (barsEl) {
      var counts = [0, 0, 0, 0, 0];
      reviews.forEach(function (r) { counts[5 - r.rating] += 1; });
      barsEl.innerHTML = counts.map(function (count, idx) {
        var starValue = 5 - idx;
        var pct = total ? Math.round((count / total) * 100) : 0;
        return '<div class="ac-dist-row"><span>' + starValue + ' \u2605</span><div class="ac-dist-track"><span style="width:' + pct + '%"></span></div><span>' + count + '</span></div>';
      }).join('');
    }

    var listEl = document.getElementById('reviewsList');
    if (listEl) {
      var sorted = reviews.slice().sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
      listEl.innerHTML = sorted.length
        ? sorted.map(function (review) {
          return '<div class="ac-review">' +
            '<img class="ac-review-thumb" src="' + esc(review.image) + '" alt="' + esc(review.productTitle) + '" />' +
            '<div class="ac-review-body">' +
              '<div class="ac-review-head"><strong>' + esc(review.productTitle) + '</strong>' + starsRow(review.rating) + '</div>' +
              '<div class="ac-review-text"><strong style="color:var(--text-primary)">' + esc(review.title) + '</strong><br />' + esc(review.text) + '</div>' +
              '<div class="ac-review-meta"><span>' + formatDate(review.at) + '</span><span>' + Number(review.helpful || 0) + ' people found this helpful</span></div>' +
              '<div class="ac-review-actions">' +
                '<button type="button" class="ac-link-btn" data-edit-review="' + esc(review.id) + '">Edit</button>' +
                '<button type="button" class="ac-link-btn ac-link-btn--danger" data-delete-review="' + esc(review.id) + '">Delete</button>' +
              '</div>' +
            '</div>' +
          '</div>';
        }).join('')
        : emptyHTML('star', 'No reviews yet', 'Share your experience on products you have bought to help other shoppers.', '<a class="ac-btn ac-btn--primary" href="orders.html">Review an order</a>');
    }

    var pendingEl = document.getElementById('pendingReviews');
    if (pendingEl) {
      var pending = orders.filter(function (o) { return o.status === 'Delivered' && !o.reviewed; });
      var pendingCount = document.querySelector('[data-pending-count]');
      if (pendingCount) pendingCount.textContent = String(pending.length);
      pendingEl.innerHTML = pending.length
        ? pending.map(function (order) {
          var item = order.items[0];
          return '<div class="ac-order-item">' +
            '<img class="ac-order-thumb" src="' + esc(item.image) + '" alt="' + esc(item.title) + '" />' +
            '<div class="ac-order-item-info"><strong>' + esc(item.title) + '</strong><span>Order ' + esc(order.id) + ' \u00B7 delivered ' + formatDate(order.placedAt) + '</span></div>' +
            '<button type="button" class="ac-btn ac-btn--sm ac-btn--primary" data-write-review="' + esc(order.id) + '">Write review</button>' +
          '</div>';
        }).join('')
        : '<div class="ac-hint ac-hint--success">' + icon('check', 18) + '<span>You are all caught up. No pending reviews right now.</span></div>';
    }
  }

  function initReviews() {
    renderReviewsPage();
    document.addEventListener('click', function (event) {
      var write = event.target.closest('[data-write-review]');
      if (write) {
        var order = findOrder(write.getAttribute('data-write-review'));
        if (order) {
          var item = order.items[0];
          openReviewModal({ orderId: order.id, productId: item.id, productTitle: item.title, image: item.image });
        }
        return;
      }
      var edit = event.target.closest('[data-edit-review]');
      if (edit) {
        var review = reviews.find(function (r) { return r.id === edit.getAttribute('data-edit-review'); });
        if (review) {
          openReviewModal({ existing: review, productTitle: review.productTitle, productId: review.productId, image: review.image });
        }
        return;
      }
      var del = event.target.closest('[data-delete-review]');
      if (del) {
        var reviewId = del.getAttribute('data-delete-review');
        confirmDialog({
          title: 'Delete this review?',
          message: 'Your review will be removed from the product page. This cannot be undone.',
          confirmLabel: 'Delete review',
          danger: true,
          onConfirm: function () {
            reviews = reviews.filter(function (r) { return r.id !== reviewId; });
            saveReviews();
            renderReviewsPage();
            updateBadges();
            toast('Review deleted');
          }
        });
      }
    });
  }

  function setFieldError(input, message) {
    var field = input.closest('.ac-field');
    if (!field) return;
    field.classList.add('has-error');
    var err = field.querySelector('.ac-field-error');
    if (err && message) err.textContent = message;
  }

  function renderSessions() {
    var list = document.getElementById('sessionsList');
    if (!list) return;
    list.innerHTML = sessions.map(function (session) {
      return '<div class="ac-session">' +
        '<span class="ac-session-icon">' + icon(session.kind === 'mobile' ? 'mobile' : 'laptop', 18) + '</span>' +
        '<div class="ac-session-copy"><strong>' + esc(session.device) + (session.current ? ' <span class="ac-status ac-status--delivered" style="font-size:.6rem">This device</span>' : '') + '</strong><span>' + esc(session.location) + ' \u00B7 ' + formatDate(session.at, true) + '</span></div>' +
        (session.current ? '' : '<button type="button" class="ac-btn ac-btn--sm ac-btn--danger" data-end-session="' + esc(session.id) + '">Sign out</button>') +
      '</div>';
    }).join('');
  }

  function renderLoginHistory() {
    var body = document.getElementById('loginHistoryBody');
    if (!body) return;
    body.innerHTML = sessions.map(function (session) {
      return '<tr><td><strong>' + esc(session.device) + '</strong></td><td>' + esc(session.location) + '</td><td>' + esc(session.ip) + '</td><td>' + formatDate(session.at, true) + '</td><td>' + (session.current ? '<span class="ac-status ac-status--delivered">Active now</span>' : '<span class="ac-status ac-status--info">Signed in</span>') + '</td></tr>';
    }).join('');
  }

  function update2FA() {
    document.querySelectorAll('[data-2fa-switch]').forEach(function (el) {
      el.classList.toggle('is-on', Boolean(user.twoFactor));
      el.setAttribute('aria-checked', user.twoFactor ? 'true' : 'false');
    });
    document.querySelectorAll('[data-2fa-status]').forEach(function (el) {
      el.textContent = user.twoFactor ? 'Enabled' : 'Disabled';
      el.className = 'ac-status ' + (user.twoFactor ? 'ac-status--delivered' : 'ac-status--transit');
    });
  }

  function initSecurity() {
    update2FA();
    renderSessions();
    renderLoginHistory();

    var passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
      var newPassword = document.getElementById('newPassword');
      var strengthEl = document.querySelector('[data-pw-strength]');
      if (newPassword && strengthEl) {
        newPassword.addEventListener('input', function () {
          var value = newPassword.value;
          var score = 0;
          if (value.length >= 8) score += 1;
          if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
          if (/\d/.test(value)) score += 1;
          if (/[^A-Za-z0-9]/.test(value)) score += 1;
          var labels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];
          strengthEl.textContent = value ? labels[Math.min(score, 4)] : '';
          strengthEl.style.color = score >= 3 ? 'var(--success)' : score === 2 ? 'var(--warning)' : 'var(--text-muted)';
        });
      }
      passwordForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var current = document.getElementById('currentPassword');
        var confirm = document.getElementById('confirmPassword');
        var valid = true;
        passwordForm.querySelectorAll('.ac-field.has-error').forEach(function (f) { f.classList.remove('has-error'); });
        if (current.value.length < 4) { setFieldError(current); valid = false; }
        if (newPassword.value.length < 8) { setFieldError(newPassword, 'Use at least 8 characters.'); valid = false; }
        if (confirm.value !== newPassword.value || !confirm.value) { setFieldError(confirm, 'Passwords do not match.'); valid = false; }
        if (valid && current.value === newPassword.value) { setFieldError(newPassword, 'Choose a password different from your current one.'); valid = false; }
        if (!valid) return;
        passwordForm.reset();
        if (strengthEl) strengthEl.textContent = '';
        toast('Password updated. Use it next time you sign in.');
      });
    }

    document.querySelectorAll('[data-2fa-switch]').forEach(function (el) {
      el.addEventListener('click', function () {
        user.twoFactor = !user.twoFactor;
        saveUser();
        update2FA();
        toast(user.twoFactor ? 'Two-factor authentication turned on' : 'Two-factor authentication turned off');
        if (page === 'profile') renderProfile();
      });
    });

    var signOutOthers = document.getElementById('signOutOthersBtn');
    if (signOutOthers) {
      signOutOthers.addEventListener('click', function () {
        var others = sessions.filter(function (s) { return !s.current; });
        if (!others.length) {
          toast('No other active sessions.');
          return;
        }
        confirmDialog({
          title: 'Sign out other devices?',
          message: 'All other devices will be signed out of your HappyCart account immediately.',
          confirmLabel: 'Sign out others',
          danger: true,
          onConfirm: function () {
            sessions = sessions.filter(function (s) { return s.current; });
            saveSessions();
            renderSessions();
            renderLoginHistory();
            toast('Other devices signed out');
          }
        });
      });
    }

    document.addEventListener('click', function (event) {
      var end = event.target.closest('[data-end-session]');
      if (end) {
        var id = end.getAttribute('data-end-session');
        sessions = sessions.filter(function (s) { return s.id !== id; });
        saveSessions();
        renderSessions();
        renderLoginHistory();
        toast('Device signed out');
      }
    });

    bindClick('#downloadDataBtn', downloadAccountData);
    bindClick('#deactivateBtn', function () {
      confirmDialog({
        title: 'Deactivate your account?',
        message: 'You will be signed out and your account will be hidden until you sign in again. Your data is kept safe.',
        confirmLabel: 'Deactivate',
        danger: true,
        onConfirm: function () {
          user.loggedIn = false;
          saveUser();
          window.location.href = 'index.html';
        }
      });
    });
    bindClick('#deleteAccountBtn', function () {
      confirmDialog({
        title: 'Delete your HappyCart account?',
        message: 'This permanently removes your profile, orders, saved cards, addresses, coins and reviews from this demo. This cannot be undone.',
        confirmLabel: 'Delete forever',
        danger: true,
        onConfirm: function () {
          clearAccountData();
          window.location.href = 'index.html';
        }
      });
    });
  }

  function downloadAccountData() {
    var dump = {
      exportedAt: new Date().toISOString(),
      profile: user,
      orders: orders,
      addresses: addresses,
      payments: payments,
      rewards: rewards,
      coupons: coupons,
      reviews: reviews,
      preferences: prefs,
      loginHistory: sessions
    };
    var blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'happycart-account-data.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
    toast('Your account data is downloading');
  }

  function clearAccountData() {
    ['user', 'theme', 'cart', 'wishlist', 'history', 'savedLater', 'orders', 'addresses', 'payments', 'coupons', 'rewards', 'reviews', 'preferences', 'loginHistory', 'coupon', 'seeded'].forEach(function (key) {
      try { localStorage.removeItem(KEYS[key]); } catch (error) {}
    });
    try {
      localStorage.removeItem('happycart_pincode');
      localStorage.removeItem('happycart_compare');
      localStorage.removeItem('happycart_remember_email');
    } catch (error) {}
  }

  var NOTIFICATION_ROWS = [
    { key: 'orderUpdates', title: 'Order updates', desc: 'Confirmations, shipping, delivery and returns.' },
    { key: 'offers', title: 'Deals & offers', desc: 'Flash sales, coupons and festive campaigns.' },
    { key: 'priceDrops', title: 'Price drops', desc: 'Alerts when wishlist items get cheaper.' },
    { key: 'recommendations', title: 'Personalised picks', desc: 'Recommendations based on your activity.' },
    { key: 'newsletter', title: 'HappyCart newsletter', desc: 'Weekly edits, launches and buying guides.' }
  ];

  function renderPreferenceControls() {
    var matrix = document.getElementById('notificationMatrix');
    if (matrix) {
      var html = '<div class="ac-row" style="justify-content:flex-end;gap:18px;font-size:.7rem;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em"><span>Email</span><span>SMS</span><span>Push</span></div>';
      NOTIFICATION_ROWS.forEach(function (row) {
        var channels = prefs.notifications[row.key] || { email: false, sms: false, push: false };
        html += '<div class="ac-toggle-row">' +
          '<div class="ac-toggle-copy"><strong>' + esc(row.title) + '</strong><span>' + esc(row.desc) + '</span></div>' +
          '<div class="ac-row" style="gap:18px">' +
            ['email', 'sms', 'push'].map(function (channel) {
              return '<button type="button" class="ac-switch' + (channels[channel] ? ' is-on' : '') + '" role="switch" aria-checked="' + (channels[channel] ? 'true' : 'false') + '" aria-label="' + esc(row.title + ' ' + channel) + '" data-pref-path="notifications.' + row.key + '.' + channel + '"></button>';
            }).join('') +
          '</div>' +
        '</div>';
      });
      matrix.innerHTML = html;
    }

    var privacy = document.getElementById('privacyList');
    if (privacy) {
      var privacyRows = [
        { key: 'personalizedAds', title: 'Personalised advertising', desc: 'Use my browsing activity to show more relevant ads.' },
        { key: 'shareActivity', title: 'Share activity with partners', desc: 'Allow HappyCart partners to improve recommendations.' },
        { key: 'cookies', title: 'Functional cookies', desc: 'Remember preferences, cart and session across visits.' }
      ];
      privacy.innerHTML = privacyRows.map(function (row) {
        var on = Boolean(prefs.privacy[row.key]);
        return '<div class="ac-toggle-row"><div class="ac-toggle-copy"><strong>' + esc(row.title) + '</strong><span>' + esc(row.desc) + '</span></div><button type="button" class="ac-switch' + (on ? ' is-on' : '') + '" role="switch" aria-checked="' + (on ? 'true' : 'false') + '" data-pref-path="privacy.' + row.key + '"></button></div>';
      }).join('');
    }

    var language = document.getElementById('languageSelect');
    if (language) language.value = prefs.language || 'English (India)';
    var currency = document.getElementById('currencySelect');
    if (currency) currency.value = prefs.currency || 'INR (\u20B9)';
    var themeSelect = document.getElementById('themeSelect');
    if (themeSelect) themeSelect.value = prefs.theme || getStoredTheme();
    var reduce = document.querySelector('[data-reduce-motion]');
    if (reduce) {
      reduce.classList.toggle('is-on', Boolean(prefs.reduceMotion));
      reduce.setAttribute('aria-checked', prefs.reduceMotion ? 'true' : 'false');
    }
  }

  function setPrefByPath(path, value) {
    var parts = path.split('.');
    var target = prefs;
    for (var i = 0; i < parts.length - 1; i += 1) {
      if (!target[parts[i]]) target[parts[i]] = {};
      target = target[parts[i]];
    }
    target[parts[parts.length - 1]] = value;
    savePrefs();
  }

  function getPrefByPath(path) {
    var parts = path.split('.');
    var target = prefs;
    for (var i = 0; i < parts.length; i += 1) {
      if (target == null) return undefined;
      target = target[parts[i]];
    }
    return target;
  }

  function initPreferences() {
    renderPreferenceControls();

    document.addEventListener('click', function (event) {
      var switchEl = event.target.closest('[data-pref-path]');
      if (switchEl) {
        var path = switchEl.getAttribute('data-pref-path');
        var next = !getPrefByPath(path);
        setPrefByPath(path, next);
        switchEl.classList.toggle('is-on', next);
        switchEl.setAttribute('aria-checked', next ? 'true' : 'false');
        return;
      }
      var reduce = event.target.closest('[data-reduce-motion]');
      if (reduce) {
        prefs.reduceMotion = !prefs.reduceMotion;
        savePrefs();
        reduce.classList.toggle('is-on', prefs.reduceMotion);
        reduce.setAttribute('aria-checked', prefs.reduceMotion ? 'true' : 'false');
        document.documentElement.classList.toggle('ac-reduce-motion', prefs.reduceMotion);
      }
    });

    var language = document.getElementById('languageSelect');
    if (language) {
      language.addEventListener('change', function () {
        prefs.language = language.value;
        savePrefs();
        toast('Language set to ' + language.value);
      });
    }
    var currency = document.getElementById('currencySelect');
    if (currency) {
      currency.addEventListener('change', function () {
        prefs.currency = currency.value;
        savePrefs();
        toast('Currency preference saved');
      });
    }
    var themeSelect = document.getElementById('themeSelect');
    if (themeSelect) {
      themeSelect.addEventListener('change', function () {
        prefs.theme = themeSelect.value;
        savePrefs();
        var resolved = themeSelect.value;
        if (resolved === 'system') {
          resolved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        applyTheme(resolved);
        toast('Appearance updated');
      });
    }

    bindClick('#savePreferencesBtn', function () {
      savePrefs();
      toast('Preferences saved');
    });
    bindClick('#resetPreferencesBtn', function () {
      confirmDialog({
        title: 'Reset preferences?',
        message: 'Notification, privacy and appearance settings will return to their defaults.',
        confirmLabel: 'Reset',
        onConfirm: function () {
          prefs = defaultPrefs();
          savePrefs();
          renderPreferenceControls();
          applyTheme(getStoredTheme());
          toast('Preferences reset to defaults');
        }
      });
    });

    if (prefs.reduceMotion) document.documentElement.classList.add('ac-reduce-motion');
  }

  var INITERS = {
    profile: initProfile,
    orders: initOrders,
    wishlist: initWishlist,
    addresses: initAddresses,
    payments: initPayments,
    rewards: initRewards,
    reviews: initReviews,
    security: initSecurity,
    preferences: initPreferences
  };

  function bindGlobal() {
    document.addEventListener('click', function (event) {
      var themeBtn = event.target.closest('[data-ac-theme]');
      if (themeBtn) {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        return;
      }
      var signOutBtn = event.target.closest('[data-ac-signout]');
      if (signOutBtn) {
        event.preventDefault();
        signOut();
        return;
      }
      var closeSidebarBtn = event.target.closest('[data-ac-close-sidebar]');
      if (closeSidebarBtn) {
        closeSidebar();
        return;
      }
      var supportBtn = event.target.closest('[data-open-support]');
      if (supportBtn) {
        event.preventDefault();
        openSupport();
        return;
      }
      var editProfileBtn = event.target.closest('[data-edit-profile]');
      if (editProfileBtn) {
        event.preventDefault();
        openEditProfile();
        return;
      }
      if (handleOrderAction(event)) return;
      var copyCoupon = event.target.closest('[data-copy-coupon]');
      if (copyCoupon) {
        copyText(copyCoupon.getAttribute('data-copy-coupon'), 'Coupon code copied');
        return;
      }
      var applyCoupon = event.target.closest('[data-apply-coupon]');
      if (applyCoupon) {
        var couponCode = applyCoupon.getAttribute('data-apply-coupon');
        writeJSON(KEYS.coupon, { code: couponCode });
        toast('Coupon ' + couponCode + ' applied. Redirecting to cart\u2026');
        window.setTimeout(function () { window.location.href = 'cart.html'; }, 700);
        return;
      }
      var addBtn = event.target.closest('[data-add-to-cart]');
      if (addBtn) {
        addProductToCart(addBtn.getAttribute('data-add-to-cart'));
        return;
      }
      var wishRemove = event.target.closest('[data-wish-remove]');
      if (wishRemove) {
        var id = wishRemove.getAttribute('data-wish-remove');
        var context = wishRemove.getAttribute('data-context');
        if (context === 'saved') {
          savedLater = savedLater.filter(function (x) { return x !== id; });
          saveSavedLater();
        } else if (context === 'history') {
          historyIds = historyIds.filter(function (x) { return x !== id; });
          writeJSON(KEYS.history, historyIds);
        } else {
          writeJSON(KEYS.wishlist, getWishlist().filter(function (x) { return x !== id; }));
        }
        updateBadges();
        if (page === 'wishlist') renderWishlistPage();
        if (page === 'profile') renderProfile();
        toast('Removed from list');
        return;
      }
      var wishLater = event.target.closest('[data-wish-later]');
      if (wishLater) {
        var laterId = wishLater.getAttribute('data-wish-later');
        writeJSON(KEYS.wishlist, getWishlist().filter(function (x) { return x !== laterId; }));
        if (savedLater.indexOf(laterId) === -1) savedLater.push(laterId);
        saveSavedLater();
        updateBadges();
        renderWishlistPage();
        renderSidebar();
        toast('Moved to saved for later');
        return;
      }
      var wishMove = event.target.closest('[data-wish-move]');
      if (wishMove) {
        var moveId = wishMove.getAttribute('data-wish-move');
        savedLater = savedLater.filter(function (x) { return x !== moveId; });
        saveSavedLater();
        var wl = getWishlist();
        if (wl.indexOf(moveId) === -1) wl.push(moveId);
        writeJSON(KEYS.wishlist, wl);
        updateBadges();
        renderWishlistPage();
        renderSidebar();
        toast('Moved to wishlist');
        return;
      }
      var historyRemove = event.target.closest('[data-history-remove]');
      if (historyRemove) {
        historyIds = historyIds.filter(function (x) { return x !== historyRemove.getAttribute('data-history-remove'); });
        writeJSON(KEYS.history, historyIds);
        if (page === 'wishlist') renderWishlistPage();
        toast('Removed from history');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeModal();
        closeSidebar();
      }
    });

    var menuBtn = document.getElementById('acMenuBtn');
    var backdrop = document.getElementById('acSidebarBackdrop');
    if (menuBtn) menuBtn.addEventListener('click', openSidebar);
    if (backdrop) backdrop.addEventListener('click', closeSidebar);

    document.querySelectorAll('[data-ac-theme]').forEach(function (btn) {
      btn.setAttribute('aria-label', 'Toggle light or dark theme');
    });
  }

  function openSidebar() {
    var sidebar = document.getElementById('acSidebar');
    var backdrop = document.getElementById('acSidebarBackdrop');
    if (sidebar) sidebar.classList.add('is-open');
    if (backdrop) backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    var sidebar = document.getElementById('acSidebar');
    var backdrop = document.getElementById('acSidebarBackdrop');
    if (sidebar) sidebar.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function boot() {
    user = requireAuth();
    if (!user) return;
    user = normalizeUser(user);
    ensureSeed();
    loadAll();
    applyTheme(getStoredTheme());
    renderSidebar();
    renderMobileNav();
    fillIdentity();
    updateBadges();
    bindGlobal();
    if (INITERS[page]) INITERS[page]();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
