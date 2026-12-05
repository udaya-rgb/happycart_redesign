(function () {
  const main = document.querySelector('.pd-main');
  if (!main) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id') || '';
  let product = ALL_CATALOG.find((item) => item.id === requestedId);

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[character]));
  }

  function starsFor(rating) {
    const filled = Math.round(rating);
    return '★'.repeat(filled) + '☆'.repeat(Math.max(0, 5 - filled));
  }

  function reviewNumber(item) {
    return Number(String(item.reviews).replace(/[^0-9]/g, '')) || 0;
  }

  function hashString(value) {
    let hash = 0;
    const text = String(value);
    for (let i = 0; i < text.length; i += 1) {
      hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
    }
    return hash;
  }

  function pick(list, seed, offset) {
    if (!list.length) return '';
    return list[(seed + offset) % list.length];
  }

  const CATEGORY_BRANDS = {
    'Audio & Wearables': 'HappyCart Audio',
    'Computing': 'HappyCart Computing',
    'Cameras': 'HappyCart Imaging',
    'Gaming': 'HappyCart Gaming',
    'Power & Tech': 'HappyCart Power',
    'Smart Home': 'HappyCart Home',
    'Home & Kitchen': 'HappyCart Kitchen',
    'Home Improvement': 'HappyCart Home',
    'Beauty': 'HappyCart Beauty'
  };

  const CATEGORY_SPECS = {
    'Audio & Wearables': () => ({
      'Connectivity': 'Bluetooth 5.3, multipoint',
      'Battery & Charging': 'Fast USB-C charging',
      'Water Resistance': 'IPX5 splash resistant',
      'Compatibility': 'iOS, Android, Windows, macOS',
      'Form Factor': 'Everyday wearable audio',
      'In the Box': 'Device, USB-C cable, documentation'
    }),
    'Computing': () => ({
      'Performance': 'Everyday flagship performance',
      'Memory & Storage': 'Fast LPDDR5 memory + NVMe SSD',
      'Display': 'High-resolution anti-glare panel',
      'Operating System': 'Latest generation OS',
      'Battery': 'All-day battery with fast charging',
      'Connectivity': 'Wi-Fi 6 and Bluetooth 5.3',
      'In the Box': 'Device, adapter, documentation'
    }),
    'Cameras': () => ({
      'Sensor': 'High-resolution CMOS sensor',
      'Video': '4K recording with 10-bit colour',
      'Autofocus': 'Real-time subject and eye AF',
      'Stabilisation': '5-axis image stabilisation',
      'Display': 'Vari-angle touch display',
      'Connectivity': 'Wi-Fi and Bluetooth',
      'In the Box': 'Camera, battery, strap, USB-C cable'
    }),
    'Gaming': () => ({
      'Audio': 'Immersive spatial surround sound',
      'Microphone': 'Noise-isolating boom mic',
      'Lighting': 'Customisable RGB accents',
      'Connectivity': 'USB and 3.5mm',
      'Compatibility': 'PC, console and mobile',
      'In the Box': 'Device, cable, quick start guide'
    }),
    'Power & Tech': () => ({
      'Output': 'Fast-charging high-efficiency output',
      'Ports': 'Multi-port USB-C PD',
      'Protection': 'Over-current and thermal protection',
      'Compatibility': 'Phones, tablets and laptops',
      'In the Box': 'Device, cable, documentation'
    }),
    'Smart Home': () => ({
      'Resolution': 'High-definition recording',
      'Field of View': 'Wide pan and tilt coverage',
      'Night Vision': 'Infrared night vision',
      'Connectivity': 'Wi-Fi with app control',
      'Storage': 'microSD and cloud ready',
      'In the Box': 'Device, adapter, mounting kit'
    }),
    'Home & Kitchen': (item) => {
      if (item.price < 1000) {
        return {
          'Product Type': item.subtitle || 'Everyday home essential',
          'Highlights': (item.highlights || []).join(' · '),
          'Care': 'Easy to clean and maintain',
          'In the Box': 'Product and care guide'
        };
      }
      return {
        'Capacity': 'Family-sized capacity',
        'Power': 'High-efficiency heating element',
        'Material': 'Food-grade, easy-clean materials',
        'Controls': 'One-touch digital controls',
        'Safety': 'Auto shut-off and overload protection',
        'Dimensions': 'Compact countertop footprint',
        'In the Box': 'Appliance, accessories, manual'
      };
    },
    'Home Improvement': () => ({
      'Pack Size': 'Value multi-pack',
      'Material': 'Durable, everyday-use materials',
      'Features': 'Ready to use, no tools required',
      'Suitable For': 'Home, office and on the go',
      'In the Box': 'Complete pack and instructions'
    }),
    'Beauty': () => ({
      'Volume': 'Full-size value pack',
      'Key Ingredients': 'Dermatologist-tested actives',
      'Skin Type': 'Suitable for all skin types',
      'Usage': 'Daily use, morning and night',
      'Free From': 'Parabens and harsh sulphates',
      'In the Box': 'Product and usage guide'
    })
  };

  const DEFAULT_VARIANTS = ['Midnight Black', 'Cloud White', 'Cobalt Blue'];

  function buildDetail(item) {
    const override = (typeof PRODUCT_DETAILS !== 'undefined' && PRODUCT_DETAILS[item.id]) || {};
    const categorySpecs = CATEGORY_SPECS[item.category] ? CATEGORY_SPECS[item.category](item) : {};
    const highlights = (item.highlights || []).slice(0, 3);

    let description = override.description;
    if (!description) {
      description = `The ${item.title} is a ${(item.subtitle || '').toLowerCase()} favourite from the HappyCart ${item.category} collection. `
        + `${highlights[0] || 'Thoughtful engineering'} and ${(highlights[1] || 'everyday durability').toLowerCase()} come together in a product built to be used, loved and relied on. `
        + 'Every HappyCart order includes fast delivery, secure payments and easy 7-day returns.';
    }

    return {
      brand: override.brand || CATEGORY_BRANDS[item.category] || 'HappyCart',
      model: override.model || item.title,
      badge: override.badge || (item.discount >= 45 ? 'Limited Deal' : 'HappyCart Picks'),
      description: description,
      specs: Object.assign({}, categorySpecs, override.specs || {}),
      variants: override.variants || DEFAULT_VARIANTS,
      warranty: override.warranty || (item.price < 1000 ? 'HappyCart Quality Guarantee' : '1 Year Manufacturer Warranty'),
      boxContents: override.boxContents || (item.price < 1000 ? ['Product', 'Protective packaging'] : ['Product', 'Quick Start Guide', 'Warranty Card']),
      seller: override.seller || { name: 'HappyCart Retail', rating: 4.6, orders: '10k+' }
    };
  }

  if (!product) {
    product = PRODUCTS[0];
    try {
      window.history.replaceState(null, '', `product.html?id=${encodeURIComponent(product.id)}`);
    } catch (error) {}
    window.setTimeout(() => {
      if (typeof showToast === 'function') {
        showToast('That product could not be found — showing one of our favourites instead.');
      }
    }, 400);
  }

  const detail = buildDetail(product);
  const seed = hashString(product.id);
  const quantityLimit = 10;
  let quantity = 1;
  let selectedSwatch = 0;

  document.title = `${product.title} — ${formatINR(product.price)} | HappyCart`;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', `Buy ${product.title} (${product.subtitle}) at ${formatINR(product.price)} on HappyCart. ${detail.description.slice(0, 120)}`);
  }

  state.history = [product.id, ...state.history.filter((id) => id !== product.id)].slice(0, 12);
  saveState();

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function setHTML(id, value) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = value;
  }

  function getSwatchColors() {
    return PRODUCT_SWATCHES[product.id] || CATEGORY_SWATCHES[product.category] || ['#cbd5e1', '#94a3b8', '#64748b'];
  }

  function getVariantNames() {
    if (detail.variants.length >= 3) return detail.variants;
    return DEFAULT_VARIANTS;
  }

  function estimatedDelivery() {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  }

  function renderBreadcrumb() {
    setText('pdBreadcrumbCategory', product.category);
    setText('pdBreadcrumbTitle', product.title);
  }

  function renderGallery() {
    const stage = document.getElementById('pdGalleryStage');
    const mainImage = document.getElementById('pdMainImage');
    const isIllustration = product.image.endsWith('.svg');

    if (mainImage) {
      mainImage.src = product.image;
      mainImage.alt = product.title;
    }
    if (stage) {
      stage.classList.toggle('is-illustration', isIllustration);
    }

    setHTML('pdGalleryBadges', `
      <span class="pd-gallery-badge is-sale">-${product.discount}%</span>
      <span class="pd-gallery-badge is-assured">HappyCart Assured</span>
      <span class="pd-gallery-badge">${escapeHtml(detail.badge)}</span>
    `);

    const views = ['Front', 'Zoom', 'Angle', 'Detail', 'Lifestyle'];
    setHTML('pdThumbs', views.map((label, index) => `
      <button type="button" class="pd-thumb v${index + 1} ${index === 0 ? 'active' : ''}" data-view="${index}" aria-label="View ${label}" aria-pressed="${index === 0}">
        <img src="${product.image}" alt="" loading="lazy" />
        <span class="pd-thumb-label">${label}</span>
      </button>
    `).join(''));

    const thumbs = document.getElementById('pdThumbs');
    if (thumbs) {
      thumbs.addEventListener('click', (event) => {
        const button = event.target.closest('[data-view]');
        if (!button) return;
        thumbs.querySelectorAll('.pd-thumb').forEach((thumb) => {
          const active = thumb === button;
          thumb.classList.toggle('active', active);
          thumb.setAttribute('aria-pressed', String(active));
        });
        const view = Number(button.dataset.view) + 1;
        if (stage) stage.classList.remove('is-zoomed');
        if (mainImage) {
          mainImage.style.transform = '';
          mainImage.style.transition = 'none';
          mainImage.style.filter = view === 2 ? 'brightness(1.04)'
            : view === 3 ? 'saturate(1.08)'
              : view === 5 ? 'brightness(1.06) contrast(0.98)' : '';
          window.requestAnimationFrame(() => {
            mainImage.style.transition = '';
          });
        }
      });
    }

    if (stage) {
      stage.addEventListener('click', () => {
        stage.classList.toggle('is-zoomed');
      });
    }

    updateWishlistUI();
    updateCompareUI();
  }

  function updateWishlistUI() {
    const wished = state.wishlist.includes(product.id);
    const label = wished ? 'Saved to Wishlist' : 'Wishlist';
    const icon = wished ? '♥' : '♡';

    const galleryBtn = document.getElementById('pdGalleryWishBtn');
    if (galleryBtn) {
      galleryBtn.classList.toggle('is-active', wished);
      galleryBtn.setAttribute('aria-pressed', String(wished));
      galleryBtn.innerHTML = `<span aria-hidden="true">${icon}</span> ${label}`;
    }

    const secondaryBtn = document.getElementById('pdWishlistBtn');
    if (secondaryBtn) {
      secondaryBtn.classList.toggle('is-active', wished);
      secondaryBtn.setAttribute('aria-pressed', String(wished));
      secondaryBtn.innerHTML = `<span aria-hidden="true">${icon}</span> ${label}`;
    }
  }

  function updateCompareUI() {
    const compared = state.compare.includes(product.id);
    const button = document.getElementById('pdCompareBtn');
    if (!button) return;
    button.classList.toggle('is-active', compared);
    button.setAttribute('aria-pressed', String(compared));
    button.innerHTML = `<span aria-hidden="true">⚖</span> ${compared ? 'Added to Compare' : 'Compare'}`;
  }

  function renderBuyBox() {
    setText('pdBreadcrumbCategory', product.category);
    setText('pdBrandLink', detail.brand);
    setText('pdTag', detail.badge);
    setText('pdTitle', product.title);
    setText('pdSubtitle', product.subtitle);
    setText('pdRatingValue', product.rating);
    setText('pdReviewsCount', `${product.reviews} ratings`);
    setText('pdSold', `${formatINR(Math.max(120, Math.round(reviewNumber(product) * 1.7)))} bought in the last month`);
    setText('pdPrice', formatINR(product.price));
    setText('pdMrp', formatINR(product.mrp));
    setText('pdDiscount', `${product.discount}% off`);
    setText('pdSaveLine', `You save ${formatINR(product.mrp - product.price)} on this order`);

    setHTML('pdSwatches', getVariantNames().slice(0, 3).map((name, index) => `
      <button type="button" class="pd-swatch ${index === 0 ? 'active' : ''}" style="--swatch-color:${(getSwatchColors()[index] || '#cbd5e1')};" data-swatch="${index}" aria-label="${escapeHtml(name)}" aria-pressed="${index === 0}" title="${escapeHtml(name)}"></button>
    `).join(''));
    setText('pdVariantName', getVariantNames()[0]);

    const swatches = document.getElementById('pdSwatches');
    if (swatches) {
      swatches.addEventListener('click', (event) => {
        const button = event.target.closest('[data-swatch]');
        if (!button) return;
        selectedSwatch = Number(button.dataset.swatch);
        swatches.querySelectorAll('.pd-swatch').forEach((swatch) => {
          const active = swatch === button;
          swatch.classList.toggle('active', active);
          swatch.setAttribute('aria-pressed', String(active));
        });
        setText('pdVariantName', getVariantNames()[selectedSwatch]);
      });
    }

    const lowStock = product.discount >= 48 && product.price < 4000;
    const stock = document.getElementById('pdStock');
    if (stock) {
      stock.textContent = lowStock ? 'Only a few left in stock' : 'In stock — ready to ship';
      stock.classList.toggle('is-low', lowStock);
    }
    setText('pdDeliveryLine', `Get it by ${estimatedDelivery()} if you order today`);
    updatePincodeUI();

    renderOffers();
    renderSeller();
    renderQuantity();
    updateWishlistUI();
    updateCompareUI();
  }

  function renderOffers() {
    const monthly = Math.max(1, Math.ceil(product.price / 12));
    const offers = [
      { icon: '✦', text: `<strong>No Cost EMI</strong> from ${formatINR(monthly)}/month on eligible cards.` },
      { icon: '₹', text: `<strong>Flat ₹500 off</strong> on orders above ₹2,999 with code <span class="pd-offer-code">HAPPY500</span>`, code: 'HAPPY500' },
      { icon: '%', text: `<strong>10% instant discount</strong> with HDFC & ICICI credit cards using <span class="pd-offer-code">BANK10</span>`, code: 'BANK10' },
      { icon: '★', text: `<strong>Extra ₹100 off</strong> for new customers with <span class="pd-offer-code">FIRST100</span>`, code: 'FIRST100' }
    ];

    setHTML('pdOffers', offers.map((offer) => `
      <div class="pd-offer">
        <span class="pd-offer-icon" aria-hidden="true">${offer.icon}</span>
        <span class="pd-offer-body">${offer.text}</span>
        ${offer.code ? `<button type="button" class="pd-offer-apply" data-offer="${offer.code}">Apply</button>` : ''}
      </div>
    `).join(''));

    const root = document.getElementById('pdOffers');
    if (root) {
      root.addEventListener('click', (event) => {
        const button = event.target.closest('[data-offer]');
        if (!button) return;
        const code = button.dataset.offer;
        const found = (typeof COUPONS_DATA !== 'undefined' ? COUPONS_DATA : []).find((coupon) => coupon.code === code);
        const discount = found ? found.discount : code === 'WELCOME100' ? 100 : 100;
        state.appliedCoupon = { code: code, discount: discount };
        saveState();
        if (typeof renderCartDrawer === 'function') renderCartDrawer();
        if (typeof showToast === 'function') showToast(`Coupon "${code}" applied — ${formatINR(discount)} off at checkout!`);
      });
    }
  }

  function renderSeller() {
    const initials = detail.seller.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
    setHTML('pdSeller', `
      <span class="pd-seller-avatar" aria-hidden="true">${escapeHtml(initials)}</span>
      <div class="pd-seller-body">
        <strong>Sold by ${escapeHtml(detail.seller.name)}</strong>
        <div class="pd-seller-meta">
          <span class="pd-seller-star">★ ${detail.seller.rating}</span>
          <span>${escapeHtml(detail.seller.orders)} orders</span>
          <span class="pd-seller-badge">Verified Seller</span>
        </div>
      </div>
      <button type="button" class="pd-gallery-action" style="flex: 0 0 auto;" onclick="showToast('${escapeHtml(detail.seller.name)} — 98% positive ratings in the last 12 months')">View</button>
    `);
  }

  function renderQuantity() {
    const value = document.getElementById('pdQtyValue');
    const minus = document.getElementById('pdQtyMinus');
    const plus = document.getElementById('pdQtyPlus');
    if (value) value.textContent = quantity;
    if (minus) minus.disabled = quantity <= 1;
    if (plus) plus.disabled = quantity >= quantityLimit;

    if (minus && !minus.dataset.bound) {
      minus.dataset.bound = 'true';
      minus.addEventListener('click', () => {
        quantity = Math.max(1, quantity - 1);
        renderQuantity();
      });
    }
    if (plus && !plus.dataset.bound) {
      plus.dataset.bound = 'true';
      plus.addEventListener('click', () => {
        quantity = Math.min(quantityLimit, quantity + 1);
        renderQuantity();
      });
    }
  }

  function updatePincodeUI() {
    setText('pdPincodeText', state.pincode);
    setText('pdDeliveryLine', `Get it by ${estimatedDelivery()} if you order today`);
  }

  function addProductToCart(item, qty) {
    if (!item) return;
    const existing = state.cart.find((entry) => entry.id === item.id);
    if (existing) {
      existing.qty = Math.min(quantityLimit, (existing.qty || 1) + qty);
    } else {
      state.cart.push(Object.assign({}, item, { qty: Math.min(quantityLimit, Math.max(1, qty)) }));
    }
    saveState();
    if (typeof syncBadges === 'function') syncBadges();
    if (typeof renderCartDrawer === 'function') renderCartDrawer();
    document.dispatchEvent(new CustomEvent('happycart:catalogchange'));
    if (typeof showToast === 'function') {
      showToast(`Added ${qty} × "${item.title}" to your cart`);
    }
  }

  function renderOverview() {
    setHTML('pdHighlights', (product.highlights || []).map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join(''));
    const paragraphs = detail.description.split(/\n+/).filter(Boolean);
    setHTML('pdDescription', paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join(''));
  }

  function relatedForBundle() {
    const budget = Math.max(4999, product.price * 1.7);
    const compatible = ALL_CATALOG.filter((item) => (
      item.id !== product.id
      && item.category !== product.category
      && item.price <= budget
    ));
    const preferred = compatible.filter((item) => ['Power & Tech', 'Audio & Wearables', 'Computing'].includes(item.category));
    const pool = preferred.length >= 2 ? preferred : (compatible.length >= 2 ? compatible : ALL_CATALOG.filter((item) => item.id !== product.id));
    const firstIndex = seed % pool.length;
    const offset = 1 + (seed % Math.max(1, pool.length - 1));
    const secondIndex = (firstIndex + offset) % pool.length;
    return [pool[firstIndex], pool[secondIndex]].filter((item, index, list) => item && list.indexOf(item) === index);
  }

  function renderBundle() {
    const extras = relatedForBundle();
    const allItems = [product, ...extras];
    const total = allItems.reduce((sum, item) => sum + item.price, 0);

    setHTML('pdBundleContent', `
      <div class="pd-bundle">
        <div class="pd-bundle-items">
          ${allItems.map((item, index) => `
            ${index > 0 ? '<span class="pd-bundle-plus" aria-hidden="true">+</span>' : ''}
            <div class="pd-bundle-item ${index === 0 ? 'is-current' : ''}">
              <div class="pd-bundle-thumb"><img src="${item.image}" alt="${escapeHtml(item.title)}" loading="lazy" /></div>
              <label>
                <input type="checkbox" ${index === 0 ? 'checked disabled' : `checked data-bundle-id="${item.id}"`} />
                <span>${index === 0 ? 'This item' : 'Add on'}</span>
              </label>
              <div class="pd-bundle-name">${escapeHtml(item.title)}</div>
              <div class="pd-bundle-price">${formatINR(item.price)}</div>
            </div>
          `).join('')}
        </div>
        <div class="pd-bundle-summary">
          <div class="pd-bundle-total"><span>Bundle total</span><strong id="pdBundleTotal">${formatINR(total)}</strong></div>
          <p class="pd-bundle-note" id="pdBundleNote">Add all ${allItems.length} items to your cart together.</p>
          <button type="button" class="pd-btn pd-btn-primary pd-bundle-add" id="pdBundleAdd">Add bundle to cart</button>
        </div>
      </div>
    `);

    function selectedItems() {
      const checked = Array.from(document.querySelectorAll('[data-bundle-id]'))
        .filter((input) => input.checked)
        .map((input) => ALL_CATALOG.find((item) => item.id === input.dataset.bundleId))
        .filter(Boolean);
      return [product, ...checked];
    }

    function refreshTotal() {
      const selected = selectedItems();
      const nextTotal = selected.reduce((sum, item) => sum + item.price, 0);
      setText('pdBundleTotal', formatINR(nextTotal));
      setText('pdBundleNote', selected.length > 1 ? `Add all ${selected.length} items to your cart together.` : 'Select an add-on to build your bundle.');
    }

    document.querySelectorAll('[data-bundle-id]').forEach((input) => {
      input.addEventListener('change', refreshTotal);
    });

    const addButton = document.getElementById('pdBundleAdd');
    if (addButton) {
      addButton.addEventListener('click', () => {
        const selected = selectedItems();
        selected.forEach((item) => {
          const existing = state.cart.find((entry) => entry.id === item.id);
          if (existing) {
            existing.qty = Math.min(quantityLimit, (existing.qty || 1) + 1);
          } else {
            state.cart.push(Object.assign({}, item, { qty: 1 }));
          }
        });
        saveState();
        if (typeof syncBadges === 'function') syncBadges();
        if (typeof renderCartDrawer === 'function') renderCartDrawer();
        document.dispatchEvent(new CustomEvent('happycart:catalogchange'));
        if (typeof showToast === 'function') {
          showToast(`Added ${selected.length} bundled items to your cart`);
        }
      });
    }
  }

  function renderSpecs() {
    const entries = Object.entries(detail.specs);
    const split = Math.ceil(entries.length / 2);
    const groups = [entries.slice(0, split), entries.slice(split)];

    setHTML('pdSpecsGrid', groups.map((group, index) => group.length ? `
      <div class="pd-spec-group">
        <h3>${index === 0 ? 'Key specifications' : 'Additional details'}</h3>
        ${group.map(([key, value]) => `
          <div class="pd-spec-row">
            <span class="pd-spec-key">${escapeHtml(key)}</span>
            <span class="pd-spec-val">${escapeHtml(value)}</span>
          </div>
        `).join('')}
      </div>
    ` : '').join(''));

    setHTML('pdBoxContents', `
      <h3>What's in the box</h3>
      <div class="pd-box-chips">
        ${detail.boxContents.map((item) => `<span class="pd-box-chip">${escapeHtml(item)}</span>`).join('')}
        <span class="pd-box-chip">${escapeHtml(detail.warranty)}</span>
      </div>
    `);
  }

  function distributionFor(rating) {
    const t = Math.max(0, Math.min(1, (rating - 3.5) / 1.5));
    let five = Math.round(55 + t * 30);
    const four = Math.round(25 - t * 14);
    const three = Math.round(11 - t * 6);
    const two = Math.max(1, Math.round(5 - t * 3));
    let one = 100 - (five + four + three + two);
    if (one < 1) {
      five -= (1 - one);
      one = 1;
    }
    return [
      { label: '5', value: five },
      { label: '4', value: four },
      { label: '3', value: three },
      { label: '2', value: two },
      { label: '1', value: one }
    ];
  }

  const REVIEW_NAMES = ['Aarav Sharma', 'Priya Nair', 'Rohan Patel', 'Ananya Iyer', 'Vikram Rao', 'Sneha Kulkarni', 'Kabir Mehta', 'Ishita Ghosh', 'Diya Menon', 'Arjun Bhat'];
  const REVIEW_DATES = ['12 Mar 2026', '28 Feb 2026', '9 Jan 2026', '21 Dec 2025', '3 Nov 2025', '17 Oct 2025'];
  const REVIEW_TITLES = ['Exactly what I hoped for', 'Great value for the price', 'HappyCart delivered fast', 'Solid everyday pick', 'Worth every rupee', 'Better than expected'];

  function buildReviews() {
    const base = product.highlights || [];
    const templates = [
      `Using the ${product.title} for a couple of weeks now and it has been excellent. ${base[0] || 'Build quality is great'} and setup took barely a minute.`,
      `Bought this after comparing a few options. ${base[1] || 'Performance is reliable'} and the finish feels premium. Delivery from HappyCart was quick.`,
      `Really impressed with the ${product.title}. ${base[2] || 'It works exactly as described'} and the packaging arrived in perfect condition.`,
      `Good value for what you pay. ${base[0] || 'Does the job well'} — would recommend it to anyone looking in this range.`,
      `Second order from HappyCart and no complaints. The ${product.title} feels well made and works exactly as advertised.`,
      `Perfect for daily use. ${base[1] || 'Reliable performance'} and it looks even better in person.`
    ];

    return [0, 1, 2].map((offset) => {
      const name = pick(REVIEW_NAMES, seed, offset * 2 + 1);
      const title = pick(REVIEW_TITLES, seed, offset + 3);
      const body = pick(templates, seed, offset);
      const rating = offset === 2 ? 4 : 5;
      return {
        name,
        initials: name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
        date: pick(REVIEW_DATES, seed, offset * 2),
        title,
        body,
        rating,
        helpful: 8 + ((seed + offset * 13) % 44)
      };
    });
  }

  let reviews = buildReviews();

  function renderReviewSummary() {
    const total = reviewNumber(product);
    const distribution = distributionFor(product.rating);
    setHTML('pdReviewSummary', `
      <div class="pd-review-score">
        <strong>${product.rating}</strong>
        <div class="pd-review-stars">
          <span class="stars">${starsFor(product.rating)}</span>
          <span>${product.reviews} global ratings</span>
        </div>
      </div>
      <div class="pd-review-bars">
        ${distribution.map((row) => `
          <div class="pd-review-bar">
            <span>${row.label}★</span>
            <span class="pd-bar-track"><span class="pd-bar-fill" style="width:${row.value}%;"></span></span>
            <span>${row.value}%</span>
          </div>
        `).join('')}
      </div>
      <p class="pd-section-sub" style="margin-top:4px;">${Math.max(1, Math.round(total * 0.62)).toLocaleString('en-IN')} verified buyers recommend this product.</p>
    `);
  }

  function reviewCardHTML(review) {
    return `
      <article class="pd-review-card">
        <div class="pd-review-top">
          <div class="pd-review-author">
            <span class="pd-review-avatar" aria-hidden="true">${escapeHtml(review.initials)}</span>
            <div>
              <strong>${escapeHtml(review.name)}</strong>
              <span>${escapeHtml(review.date)}</span>
            </div>
          </div>
          <span class="pd-verified">✓ Verified Purchase</span>
        </div>
        <div class="stars" aria-hidden="true">${starsFor(review.rating)}</div>
        <h4 class="pd-review-title">${escapeHtml(review.title)}</h4>
        <p class="pd-review-body">${escapeHtml(review.body)}</p>
        <div class="pd-review-foot">
          <button type="button" class="pd-review-helpful" data-helpful>👍 Helpful (${review.helpful})</button>
          <span>${review.rating} of 5 stars</span>
        </div>
      </article>
    `;
  }

  function renderReviews() {
    renderReviewSummary();
    setHTML('pdReviewList', reviews.map(reviewCardHTML).join(''));
  }

  function renderQa() {
    const qa = [
      {
        q: 'Is this product covered by a warranty?',
        a: `Yes. The ${escapeHtml(product.title)} ships with ${escapeHtml(detail.warranty)} and HappyCart support for any after-sales help.`
      },
      {
        q: 'Is this an original, HappyCart Assured product?',
        a: 'Every HappyCart Assured item is sourced from verified sellers, checked for quality and covered by our 7-day easy return policy.'
      },
      {
        q: 'How fast will my order arrive?',
        a: `Orders placed today usually arrive by ${estimatedDelivery()}. Delivery is free on orders above ₹499, and you can track your order from Account & Orders.`
      },
      {
        q: 'Can I return or exchange it?',
        a: 'Yes. You can request a return or replacement within 7 days of delivery from your orders page, provided the product and packaging are in original condition.'
      }
    ];

    setHTML('pdQaList', qa.map((item, index) => `
      <div class="pd-qa-item ${index === 0 ? 'open' : ''}">
        <button type="button" class="pd-qa-question" aria-expanded="${index === 0}">
          <span>${escapeHtml(item.q)}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
        <div class="pd-qa-answer">${escapeHtml(item.a)}</div>
      </div>
    `).join(''));
  }

  function renderRelated() {
    const sameCategory = ALL_CATALOG.filter((item) => item.id !== product.id && item.category === product.category);
    const ranked = [...ALL_CATALOG]
      .filter((item) => item.id !== product.id)
      .sort((a, b) => b.rating - a.rating || reviewNumber(b) - reviewNumber(a));
    const similar = [];
    const seen = new Set([product.id]);
    sameCategory.forEach((item) => {
      if (similar.length < 8 && !seen.has(item.id)) {
        seen.add(item.id);
        similar.push(item);
      }
    });
    ranked.forEach((item) => {
      if (similar.length < 8 && !seen.has(item.id)) {
        seen.add(item.id);
        similar.push(item);
      }
    });

    setHTML('pdSimilarGrid', similar.slice(0, 8).map(relCardHTML).join(''));

    const recent = state.history
      .filter((id) => id !== product.id)
      .map((id) => ALL_CATALOG.find((item) => item.id === id))
      .filter(Boolean)
      .slice(0, 4);

    if (recent.length) {
      setHTML('pdRecentGrid', recent.map(relCardHTML).join(''));
    } else {
      setHTML('pdRecentGrid', '<div class="pd-recent-empty">Browse a few more products and they will appear here.</div>');
    }
  }

  function relCardHTML(item) {
    const isIllustration = item.image.endsWith('.svg');
    return `
      <article class="pd-rel-card">
        <span class="pd-rel-discount">-${item.discount}%</span>
        <a class="pd-rel-link" href="product.html?id=${encodeURIComponent(item.id)}" aria-label="View ${escapeHtml(item.title)}"></a>
        <div class="pd-rel-visual ${isIllustration ? 'is-illustration' : ''}">
          <img src="${item.image}" alt="${escapeHtml(item.title)}" loading="lazy" />
        </div>
        <div class="pd-rel-rating"><span class="stars" aria-hidden="true">${starsFor(item.rating)}</span> ${item.rating} <span>(${item.reviews})</span></div>
        <h3 class="pd-rel-title">${escapeHtml(item.title)}</h3>
        <p class="pd-rel-sub">${escapeHtml(item.subtitle)}</p>
        <div class="pd-rel-bottom">
          <div class="pd-rel-price">
            <strong>${formatINR(item.price)}</strong>
            <em>${formatINR(item.mrp)}</em>
          </div>
          <button type="button" class="pd-rel-add" data-add-id="${item.id}" aria-label="Add ${escapeHtml(item.title)} to cart">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </button>
        </div>
      </article>
    `;
  }

  function bindRelatedGrids() {
    ['pdSimilarGrid', 'pdRecentGrid'].forEach((gridId) => {
      const grid = document.getElementById(gridId);
      if (!grid) return;
      grid.addEventListener('click', (event) => {
        const addBtn = event.target.closest('[data-add-id]');
        if (!addBtn) return;
        event.preventDefault();
        const item = ALL_CATALOG.find((entry) => entry.id === addBtn.dataset.addId);
        if (item) addProductToCart(item, 1);
      });
    });
  }

  function setupTabs() {
    const tabs = Array.from(document.querySelectorAll('.pd-tab'));
    const sectionIds = tabs.map((tab) => tab.dataset.pdTarget).filter(Boolean);
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((item) => item.classList.toggle('active', item === tab));
        const target = document.getElementById(tab.dataset.pdTarget);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    function updateActive() {
      const probe = window.scrollY + 190;
      let current = sectionIds[0];
      sections.forEach((section) => {
        if (section.offsetTop <= probe) current = section.id;
      });
      tabs.forEach((tab) => {
        tab.classList.toggle('active', tab.dataset.pdTarget === current);
      });
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  function setupPincode() {
    const form = document.getElementById('pdPincodeForm');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = document.getElementById('pdPincodeInput');
      const value = input ? input.value.trim() : '';
      if (!/^\d{6}$/.test(value)) {
        if (typeof showToast === 'function') showToast('Please enter a valid 6-digit pincode.');
        return;
      }
      if (typeof applyPincode === 'function') {
        applyPincode(`India ${value}`);
      } else {
        state.pincode = `India ${value}`;
        saveState();
        updatePincodeUI();
      }
      if (input) input.value = '';
    });
  }

  function setupActions() {
    const addBtn = document.getElementById('pdAddBtn');
    if (addBtn) addBtn.addEventListener('click', () => addProductToCart(product, quantity));

    const buyBtn = document.getElementById('pdBuyBtn');
    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        addProductToCart(product, quantity);
        window.location.href = 'cart.html';
      });
    }

    const wishlistBtn = document.getElementById('pdWishlistBtn');
    const galleryWish = document.getElementById('pdGalleryWishBtn');
    [wishlistBtn, galleryWish].forEach((button) => {
      if (!button) return;
      button.addEventListener('click', () => {
        if (typeof toggleWishlist === 'function') toggleWishlist(product.id);
      });
    });

    const compareBtn = document.getElementById('pdCompareBtn');
    if (compareBtn) {
      compareBtn.addEventListener('click', () => {
        if (typeof toggleCompare === 'function') toggleCompare(product.id);
      });
    }

    const shareBtn = document.getElementById('pdShareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        const shareData = {
          title: `${product.title} — HappyCart`,
          text: `Check out ${product.title} on HappyCart for ${formatINR(product.price)}.`,
          url: window.location.href
        };
        try {
          if (navigator.share) {
            await navigator.share(shareData);
            return;
          }
          await navigator.clipboard.writeText(window.location.href);
          if (typeof showToast === 'function') showToast('Product link copied to clipboard');
        } catch (error) {
          if (typeof showToast === 'function') showToast('Copy this page URL to share this product.');
        }
      });
    }

    const stickyAdd = document.getElementById('pdStickyAdd');
    if (stickyAdd) stickyAdd.addEventListener('click', () => addProductToCart(product, 1));

    const stickyBuy = document.getElementById('pdStickyBuyBtn');
    if (stickyBuy) {
      stickyBuy.addEventListener('click', () => {
        addProductToCart(product, 1);
        window.location.href = 'cart.html';
      });
    }

    document.addEventListener('happycart:catalogchange', () => {
      updateWishlistUI();
      updateCompareUI();
    });

    document.addEventListener('happycart:pincodechange', updatePincodeUI);
  }

  function setupStickyBuy() {
    const bar = document.getElementById('pdStickyBuy');
    if (!bar) return;
    setText('pdStickyPrice', formatINR(product.price));
    setText('pdStickyName', product.title);

    function update() {
      bar.classList.toggle('is-visible', window.scrollY > 620);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function setupReviews() {
    renderReviews();

    const form = document.getElementById('pdReviewForm');
    const writeBtn = document.getElementById('pdWriteReviewBtn');
    if (writeBtn && form) {
      writeBtn.addEventListener('click', () => {
        form.classList.toggle('is-open');
        if (form.classList.contains('is-open')) {
          const nameInput = document.getElementById('pdReviewName');
          if (nameInput) nameInput.focus();
        }
      });
    }

    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = (document.getElementById('pdReviewName').value || '').trim() || 'HappyCart Shopper';
        const rating = Number(document.getElementById('pdReviewRating').value) || 5;
        const body = (document.getElementById('pdReviewText').value || '').trim();
        if (!body) {
          if (typeof showToast === 'function') showToast('Please write a short review before submitting.');
          return;
        }
        reviews.unshift({
          name,
          initials: name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
          date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
          title: rating === 5 ? 'Loved it!' : 'My thoughts',
          body,
          rating,
          helpful: 0
        });
        form.reset();
        form.classList.remove('is-open');
        renderReviews();
        if (typeof showToast === 'function') showToast('Thanks! Your review has been posted.');
      });
    }

    const list = document.getElementById('pdReviewList');
    if (list) {
      list.addEventListener('click', (event) => {
        const helpful = event.target.closest('[data-helpful]');
        if (!helpful) return;
        const match = helpful.textContent.match(/\((\d+)\)/);
        const next = match ? Number(match[1]) + 1 : 1;
        helpful.textContent = `👍 Helpful (${next})`;
      });
    }
  }

  function setupQa() {
    const list = document.getElementById('pdQaList');
    if (!list) return;
    list.addEventListener('click', (event) => {
      const button = event.target.closest('.pd-qa-question');
      if (!button) return;
      const item = button.closest('.pd-qa-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
  }

  window.scrollToSection = function (id) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (id) window.location.href = `index.html#${id}`;
  };

  window.filterByWishlist = function () {
    if (!state.wishlist.length) {
      if (typeof showToast === 'function') showToast('Your wishlist is empty. Tap the heart on any product to save it!');
      return;
    }
    try {
      sessionStorage.setItem('happycart_show_wishlist', '1');
    } catch (error) {}
    window.location.href = 'products.html';
  };

  renderBreadcrumb();
  renderGallery();
  renderBuyBox();
  renderOverview();
  renderBundle();
  renderSpecs();
  setupReviews();
  renderQa();
  renderRelated();
  bindRelatedGrids();
  setupTabs();
  setupPincode();
  setupActions();
  setupStickyBuy();
  setupQa();
})();
