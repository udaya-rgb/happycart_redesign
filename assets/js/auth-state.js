(function () {
  'use strict';

  var USER_KEY = 'happycart_user';
  var PAY_KEY = 'happycart_payments';

  function readJSON(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {}
  }

  function firstNameOf(name) {
    return String(name || 'Shopper').trim().split(/\s+/)[0] || 'Shopper';
  }

  function formatINR(value) {
    return '\u20B9' + Number(value || 0).toLocaleString('en-IN');
  }

  function applyFooterLinks() {
    var map = {
      'My Account': 'profile.html',
      'My Orders': 'orders.html',
      'My Cart': 'cart.html',
      'My Wishlist': 'wishlist.html',
      'Saved Items': 'wishlist.html',
      'My Addresses': 'addresses.html',
      'Payment Methods': 'payments.html',
      'Track Order': 'orders.html'
    };
    document.querySelectorAll('.site-footer .footer-col a').forEach(function (link) {
      var label = link.textContent.replace(/\s+/g, ' ').trim();
      if (map[label]) {
        link.setAttribute('href', map[label]);
        link.onclick = null;
        link.removeAttribute('onclick');
      }
    });
  }

  function applyUtilityLinks() {
    document.querySelectorAll('.utility-links .utility-link').forEach(function (link) {
      if (link.textContent.replace(/\s+/g, ' ').trim() === 'Track Order') {
        link.setAttribute('href', 'orders.html');
        link.onclick = null;
        link.removeAttribute('onclick');
      }
    });
    document.querySelectorAll('.header-action-btn').forEach(function (btn) {
      var text = btn.textContent;
      if (text.indexOf('Returns') > -1 && text.indexOf('Orders') > -1) {
        btn.onclick = function () {
          window.location.href = 'orders.html';
        };
      }
    });
  }

  function updateLoggedOut() {
    document.querySelectorAll('.account-wrapper .account-cta').forEach(function (cta) {
      cta.textContent = 'Sign In';
      cta.setAttribute('href', 'login.html');
    });
    document.querySelectorAll('.account-wrapper .action-text-top').forEach(function (el) {
      el.textContent = 'Hello, Sign in';
    });
  }

  function updateLoggedIn(user) {
    var name = user.name || 'Shopper';

    document.querySelectorAll('.account-wrapper .action-text-top').forEach(function (el) {
      el.textContent = 'Hello, ' + firstNameOf(name);
    });

    document.querySelectorAll('.account-wrapper .account-cta').forEach(function (cta) {
      cta.textContent = 'Go to Profile';
      cta.setAttribute('href', 'profile.html');
    });

    var linkMap = {
      'Your Profile': 'profile.html',
      'Your Orders': 'orders.html',
      'Saved Wishlist': 'wishlist.html',
      'HappyCart Pay Balance': 'payments.html'
    };

    document.querySelectorAll('.account-wrapper .popover-link').forEach(function (link) {
      var labelEl = link.querySelector('span');
      var label = labelEl ? labelEl.textContent.trim() : '';
      if (linkMap[label]) {
        link.setAttribute('href', linkMap[label]);
        link.onclick = null;
        link.removeAttribute('onclick');
      }
    });

    var payments = readJSON(PAY_KEY);
    if (payments && typeof payments.wallet === 'number') {
      document.querySelectorAll('.account-wrapper .popover-link').forEach(function (link) {
        var spans = link.querySelectorAll('span');
        if (spans.length > 1 && spans[0].textContent.trim() === 'HappyCart Pay Balance') {
          spans[1].textContent = formatINR(payments.wallet);
        }
      });
    }

    var popover = document.getElementById('accountPopover');
    if (popover && !popover.querySelector('[data-hc-signout]')) {
      var signout = document.createElement('a');
      signout.href = '#';
      signout.className = 'popover-link';
      signout.setAttribute('data-hc-signout', '');
      signout.innerHTML = '<span>Sign Out</span><span>\u2192</span>';
      popover.appendChild(signout);
    }
  }

  function init() {
    applyFooterLinks();
    applyUtilityLinks();
    var user = readJSON(USER_KEY);
    if (user && user.loggedIn) {
      updateLoggedIn(user);
    } else {
      updateLoggedOut();
    }
  }

  document.addEventListener('click', function (event) {
    var signout = event.target.closest('[data-hc-signout]');
    if (!signout) return;
    event.preventDefault();
    var user = readJSON(USER_KEY);
    if (user) {
      user.loggedIn = false;
      writeJSON(USER_KEY, user);
    }
    window.location.href = 'index.html';
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
