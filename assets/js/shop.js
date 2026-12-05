(function () {
  const rowsRoot = document.getElementById('shopRows');
  if (!rowsRoot) return;

  const deptRoot = document.getElementById('shopDeptList');
  const mobileDeptRoot = document.getElementById('shopMobileDept');
  const priceRoot = document.getElementById('shopPriceList');
  const brandRoot = document.getElementById('shopBrandList');
  const emptyState = document.getElementById('shopEmpty');
  const resultsLabel = document.getElementById('shopResultsLabel');
  const resultsCount = document.getElementById('shopResultsCount');
  const itemCount = document.getElementById('shopItemCount');
  const tabs = Array.from(document.querySelectorAll('[data-shop-tab]'));
  const sortButtons = Array.from(document.querySelectorAll('[data-shop-sort]'));
  const mobileMedia = window.matchMedia('(max-width: 768px)');
  const MOBILE_SORT_OPTIONS = [
    { value: 'bestselling', label: 'Bestselling' },
    { value: 'rating', label: 'Top Rated' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'discount', label: 'Biggest Savings' }
  ];

  const shopState = {
    tab: 'bestsellers',
    department: 'all',
    price: 'all',
    rating: 0,
    discount: 0,
    sort: 'bestselling',
    query: '',
    wishlistOnly: false
  };

  const iconPath = (icon) => `assets/images/categories/${icon || 'package'}.png`;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[character]));
  }

  function getProduct(id) {
    return ALL_CATALOG.find((product) => product.id === id);
  }

  function getPriceFilter() {
    return SHOP_PRICE_FILTERS.find((filter) => filter.id === shopState.price);
  }

  function isNewArrival(product) {
    return BESTSELLER_NEW_IDS.includes(product.id);
  }

  function reviewNumber(product) {
    return Number(String(product.reviews).replace(/[^0-9]/g, '')) || 0;
  }

  function matchesFilters(product) {
    const query = shopState.query.toLowerCase();
    const price = getPriceFilter();

    if (shopState.wishlistOnly && !state.wishlist.includes(product.id)) return false;
    if (shopState.department !== 'all' && product.category !== shopState.department) return false;
    if (price && (product.price < price.min || product.price >= price.max)) return false;
    if (shopState.rating && product.rating < shopState.rating) return false;
    if (shopState.discount && product.discount < shopState.discount) return false;
    if (query) {
      const haystack = `${product.title} ${product.subtitle} ${product.category}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  }

  function sortProducts(products) {
    const list = [...products];
    if (shopState.sort === 'rating') {
      return list.sort((a, b) => b.rating - a.rating || reviewNumber(b) - reviewNumber(a));
    }
    if (shopState.sort === 'price-low') {
      return list.sort((a, b) => a.price - b.price);
    }
    if (shopState.sort === 'price-high') {
      return list.sort((a, b) => b.price - a.price);
    }
    if (shopState.sort === 'discount') {
      return list.sort((a, b) => b.discount - a.discount);
    }
    if (shopState.tab === 'new') {
      return list.sort((a, b) => {
        const aNew = isNewArrival(a) ? 1 : 0;
        const bNew = isNewArrival(b) ? 1 : 0;
        return bNew - aNew;
      });
    }
    return list;
  }

  function getFilteredCatalog() {
    return sortProducts(ALL_CATALOG.filter(matchesFilters));
  }

  function getBestsellerProducts() {
    const seen = new Set();
    const products = [];
    BESTSELLER_COLLECTIONS.forEach((collection) => {
      collection.items.forEach((id) => {
        if (seen.has(id)) return;
        const product = getProduct(id);
        if (!product) return;
        seen.add(id);
        products.push(product);
      });
    });
    return sortProducts(products);
  }

  function badgeFor(product, index) {
    if (shopState.tab === 'new' && isNewArrival(product)) {
      return '<span class="bs-rank bs-rank-new">NEW</span>';
    }
    const rank = index + 1;
    const tone = rank === 1 ? 'is-gold' : rank === 2 ? 'is-silver' : rank === 3 ? 'is-bronze' : '';
    return `<span class="bs-rank ${tone}">#${rank}</span>`;
  }

  function dealLabel(product) {
    if (product.discount >= 50) return 'Deal selling fast';
    if (product.discount >= 40) return 'Limited time deal';
    return 'Special offer';
  }

  function getSwatches(product) {
    return PRODUCT_SWATCHES[product.id] || CATEGORY_SWATCHES[product.category] || ['#cbd5e1', '#94a3b8', '#64748b'];
  }

  function swatchesHTML(product) {
    const colors = getSwatches(product);
    const shown = colors.slice(0, 3);
    const extra = colors.length - shown.length;
    return shown.map((color) => `<span class="bs-swatch" style="--swatch-color:${color};"></span>`).join('')
      + (extra > 0 ? `<span class="bs-swatch-more">+${extra}</span>` : '');
  }

  function buildCard(product, index) {
    const wished = state.wishlist.includes(product.id);
    const compared = state.compare.includes(product.id);
    const cartItem = state.cart.find((item) => item.id === product.id);
    const isIllustration = product.image.endsWith('.svg');
    const ratingStars = Math.round(product.rating);

    return `
      <article class="bs-card" data-product-id="${product.id}">
        ${badgeFor(product, index)}
        <div class="bs-card-actions">
          <button class="compare-btn ${compared ? 'active' : ''}" type="button" onclick="toggleCompare('${product.id}')" aria-label="Compare ${escapeHtml(product.title)}" title="${compared ? 'Remove from Compare' : 'Add to Compare'}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line></svg>
          </button>
          <button class="wishlist-btn ${wished ? 'active' : ''}" type="button" onclick="toggleWishlist('${product.id}')" aria-label="Toggle Wishlist for ${escapeHtml(product.title)}" title="${wished ? 'Remove from Wishlist' : 'Save to Wishlist'}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
          </button>
        </div>

        <button class="bs-mobile-add" type="button" onclick="addToCart('${product.id}')" aria-label="Add ${escapeHtml(product.title)} to Cart">+</button>

        <div class="bs-visual ${isIllustration ? 'is-illustration' : ''}" role="button" tabindex="0" onclick="goToProduct('${product.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();goToProduct('${product.id}');}" aria-label="View ${escapeHtml(product.title)}">
          <img src="${product.image}" alt="${escapeHtml(product.title)}" loading="lazy" />
          <button type="button" class="quick-view-pill" onclick="event.stopPropagation(); openQuickView('${product.id}')">Quick View</button>
        </div>

        <div class="bs-deal-row">
          <span class="bs-deal-tag">-${product.discount}%</span>
          <span class="bs-deal-label">${dealLabel(product)}</span>
        </div>

        <div class="bs-info">
          <div class="bs-rating">
            <span class="bs-stars" aria-hidden="true">${'★'.repeat(ratingStars)}${'☆'.repeat(5 - ratingStars)}</span>
            <strong>${product.rating}</strong>
            <span>(${product.reviews})</span>
          </div>
          <h3 class="bs-title" onclick="goToProduct('${product.id}')">${escapeHtml(product.title)}</h3>
          <p class="bs-subtitle">${escapeHtml(product.subtitle)}</p>
        </div>

        <div class="bs-price-row">
          <div class="price-block">
            <span class="price-current">${formatINR(product.price)}</span>
            <span class="price-mrp">${formatINR(product.mrp)}</span>
          </div>
          ${cartItem ? `
            <div class="qty-stepper bs-qty">
              <button type="button" onclick="updateCartQty('${product.id}', -1)" aria-label="Decrease quantity">−</button>
              <span>${cartItem.qty}</span>
              <button type="button" onclick="updateCartQty('${product.id}', 1)" aria-label="Increase quantity">+</button>
            </div>
          ` : `
            <button class="add-cart-btn bs-add" type="button" onclick="addToCart('${product.id}')" aria-label="Add ${escapeHtml(product.title)} to Cart" title="Add to Cart">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            </button>
          `}
        </div>

        <div class="bs-swatches" aria-label="Available colours">${swatchesHTML(product)}</div>
        <button class="bs-shop-link" type="button" data-shop-category="${escapeHtml(product.category)}">Shop ${escapeHtml(CATEGORY_SHORT_LABELS[product.category] || product.category)} deals</button>
      </article>
    `;
  }

  function buildRow(collection) {
    const products = sortProducts(collection.items.map(getProduct).filter(Boolean));
    if (!products.length) return '';
    const rowId = `row-${collection.id}`;

    return `
      <section class="bs-row" id="${rowId}" data-row="${collection.id}" aria-labelledby="${rowId}-title">
        <div class="bs-row-head">
          <div class="bs-row-heading">
            <span class="bs-row-icon"><img src="${iconPath(collection.icon)}" alt="" loading="lazy" /></span>
            <div>
              <span class="bs-row-kicker">Bestsellers in</span>
              <h2 class="bs-row-title" id="${rowId}-title">${escapeHtml(collection.title)}</h2>
              <p class="bs-row-desc">${escapeHtml(collection.description)}</p>
            </div>
          </div>
          <div class="bs-row-tools">
            <button class="bs-seeall" type="button" data-seeall="${escapeHtml(collection.filter)}">See More <span aria-hidden="true">→</span></button>
            <div class="bs-pager">
              <button class="bs-page-btn" type="button" data-scroll="-1" aria-label="Previous products in ${escapeHtml(collection.title)}">‹</button>
              <span class="bs-page-label">Page 1 of 1</span>
              <button class="bs-page-btn" type="button" data-scroll="1" aria-label="Next products in ${escapeHtml(collection.title)}">›</button>
            </div>
          </div>
        </div>
        <div class="bs-track-wrap">
          <button class="bs-arrow bs-arrow-prev" type="button" data-scroll="-1" aria-label="Scroll ${escapeHtml(collection.title)} left">‹</button>
          <div class="bs-track" data-track tabindex="0" aria-label="${escapeHtml(collection.title)} bestsellers">
            ${products.map((product, index) => buildCard(product, index)).join('')}
          </div>
          <button class="bs-arrow bs-arrow-next" type="button" data-scroll="1" aria-label="Scroll ${escapeHtml(collection.title)} right">›</button>
        </div>
      </section>
    `;
  }

  function buildFilteredRow(products, title, description) {
    return `
      <section class="bs-row bs-row-filtered" data-row="filtered" aria-labelledby="shopFilteredTitle">
        <div class="bs-row-head">
          <div class="bs-row-heading">
            <span class="bs-row-icon"><img src="${iconPath('package')}" alt="" loading="lazy" /></span>
            <div>
              <span class="bs-row-kicker">Ranked results</span>
              <h2 class="bs-row-title" id="shopFilteredTitle">${escapeHtml(title)}</h2>
              <p class="bs-row-desc">${escapeHtml(description)}</p>
            </div>
          </div>
          <div class="bs-row-tools">
            <div class="bs-pager">
              <button class="bs-page-btn" type="button" data-scroll="-1" aria-label="Previous products">‹</button>
              <span class="bs-page-label">Page 1 of 1</span>
              <button class="bs-page-btn" type="button" data-scroll="1" aria-label="Next products">›</button>
            </div>
          </div>
        </div>
        <div class="bs-track-wrap">
          <button class="bs-arrow bs-arrow-prev" type="button" data-scroll="-1" aria-label="Scroll left">‹</button>
          <div class="bs-track" data-track tabindex="0" aria-label="${escapeHtml(title)}">
            ${products.map((product, index) => buildCard(product, index)).join('')}
          </div>
          <button class="bs-arrow bs-arrow-next" type="button" data-scroll="1" aria-label="Scroll right">›</button>
        </div>
      </section>
    `;
  }

  function getActiveLabel() {
    if (shopState.wishlistOnly) return 'Your Wishlist';
    if (shopState.query) return `Search results for “${shopState.query}”`;
    if (shopState.department !== 'all') return shopState.department;
    if (getPriceFilter()) return getPriceFilter().label;
    if (shopState.rating) return `${shopState.rating}★ & up`;
    if (shopState.discount) return `${shopState.discount}%+ off`;
    return shopState.tab === 'new' ? 'Hot New Releases' : 'Any Department';
  }

  function getActiveDescription() {
    if (shopState.wishlistOnly) return 'Products you saved for later, ranked by shopper love.';
    if (shopState.query) return 'Every bestseller that matches your search.';
    if (shopState.department !== 'all') return `The top-selling ${shopState.department} products right now.`;
    if (getPriceFilter()) return `Best sellers within the ${getPriceFilter().label.toLowerCase()} range.`;
    if (shopState.rating || shopState.discount) return 'Bestsellers matching your selected filters.';
    return 'Our most popular products based on sales. Updated frequently.';
  }

  function renderRows() {
    const isFiltered = shopState.wishlistOnly || shopState.query || shopState.department !== 'all' || shopState.price !== 'all' || shopState.rating || shopState.discount;
    let html = '';
    let total = 0;

    if (mobileMedia.matches) {
      const products = isFiltered ? getFilteredCatalog() : getBestsellerProducts();
      total = products.length;
      html = products.length
        ? `<div class="bs-mobile-grid">${products.map((product, index) => buildCard(product, index)).join('')}</div>`
        : '';
    } else if (isFiltered) {
      const products = getFilteredCatalog();
      total = products.length;
      html = products.length
        ? buildFilteredRow(products, getActiveLabel(), getActiveDescription())
        : '';
    } else {
      const collections = BESTSELLER_COLLECTIONS.map((collection) => {
        const products = collection.items.map(getProduct).filter(Boolean);
        total += products.length;
        return collection;
      });
      html = collections.map(buildRow).join('');
    }

    rowsRoot.innerHTML = html;
    emptyState.hidden = total > 0;
    if (resultsCount) resultsCount.textContent = total;
    if (resultsLabel) resultsLabel.textContent = getActiveLabel();
    if (itemCount) itemCount.textContent = String(ALL_CATALOG.length);
    syncMobileControls();
    initCarousels();
  }

  function initCarousels() {
    rowsRoot.querySelectorAll('.bs-row').forEach((row) => {
      const track = row.querySelector('[data-track]');
      if (!track) return;
      const label = row.querySelector('.bs-page-label');
      const prevButtons = Array.from(row.querySelectorAll('[data-scroll="-1"]'));
      const nextButtons = Array.from(row.querySelectorAll('[data-scroll="1"]'));

      const getMetrics = () => {
        const cards = Array.from(track.children);
        const gap = parseFloat(getComputedStyle(track).columnGap) || 14;
        const cardWidth = cards[0] ? cards[0].getBoundingClientRect().width : 1;
        const step = Math.max(1, cardWidth + gap);
        const visible = Math.max(1, Math.floor((track.clientWidth + gap) / step));
        return { cards, visible, step, pageCount: Math.max(1, Math.ceil(cards.length / visible)) };
      };

      const update = () => {
        const metrics = getMetrics();
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        const pageStep = metrics.step * metrics.visible;
        const page = maxScroll <= 8 ? 1 : Math.min(metrics.pageCount, Math.round(track.scrollLeft / pageStep) + 1);
        if (label) label.textContent = `Page ${page} of ${metrics.pageCount}`;
        prevButtons.forEach((button) => { button.disabled = track.scrollLeft <= 2; });
        nextButtons.forEach((button) => { button.disabled = track.scrollLeft >= maxScroll - 2; });
      };

      row.querySelectorAll('[data-scroll]').forEach((button) => {
        button.addEventListener('click', () => {
          const metrics = getMetrics();
          const direction = Number(button.dataset.scroll);
          track.scrollBy({ left: direction * metrics.step * metrics.visible, behavior: 'smooth' });
        });
      });

      track.addEventListener('scroll', () => window.requestAnimationFrame(update), { passive: true });
      window.requestAnimationFrame(update);
    });
  }

  function renderDepartments() {
    if (!deptRoot) return;
    deptRoot.innerHTML = SHOP_DEPARTMENTS.map((department) => {
      const count = department.filter === 'all'
        ? ALL_CATALOG.length
        : ALL_CATALOG.filter((product) => product.category === department.filter).length;
      const active = !shopState.wishlistOnly && !shopState.query && shopState.department === department.filter;
      return `
        <button class="shop-dept ${active ? 'active' : ''}" type="button" data-department="${escapeHtml(department.filter)}" aria-pressed="${active}">
          <span class="shop-dept-icon"><img src="${iconPath(department.icon)}" alt="" loading="lazy" /></span>
          <span class="shop-dept-label">${escapeHtml(department.label)}</span>
          <span class="shop-dept-count">${count}</span>
        </button>
      `;
    }).join('');

    if (mobileDeptRoot) {
      mobileDeptRoot.innerHTML = SHOP_DEPARTMENTS.map((department) => {
        const active = !shopState.wishlistOnly && !shopState.query && shopState.department === department.filter;
        return `<button class="shop-mobile-dept ${active ? 'active' : ''}" type="button" data-department="${escapeHtml(department.filter)}">${escapeHtml(department.label)}</button>`;
      }).join('');
    }
  }

  function renderPrices() {
    if (!priceRoot) return;
    priceRoot.innerHTML = SHOP_PRICE_FILTERS.map((filter) => `
      <button class="shop-price ${shopState.price === filter.id ? 'active' : ''}" type="button" data-price="${filter.id}" aria-pressed="${shopState.price === filter.id}">
        ${escapeHtml(filter.label)}
      </button>
    `).join('');
  }

  function renderBrands() {
    if (!brandRoot) return;
    brandRoot.innerHTML = FEATURED_BRANDS.slice(0, 6).map((brand) => `
      <button class="shop-brand" type="button" onclick="showToast('Opening ${escapeHtml(brand.name)} official store')">
        <img src="${brand.logo}" alt="" loading="lazy" />
        <span>${escapeHtml(brand.name)}</span>
      </button>
    `).join('');
  }

  function renderRail() {
    const dealCard = document.getElementById('shopDealCard');
    const topWeek = document.getElementById('shopTopWeek');
    const deal = getProduct('air-fryer-45l') || getProduct('electric-kettle-18l');
    const topProducts = [...ALL_CATALOG]
      .sort((a, b) => b.rating - a.rating || reviewNumber(b) - reviewNumber(a))
      .slice(0, 5);

    if (dealCard && deal) {
      dealCard.innerHTML = `
        <span class="shop-rail-eyebrow">Deal of the day</span>
        <div class="shop-deal-visual"><img src="${deal.image}" alt="${escapeHtml(deal.title)}" /></div>
        <span class="shop-deal-discount">-${deal.discount}% today</span>
        <h3>${escapeHtml(deal.title)}</h3>
        <p>${escapeHtml(deal.subtitle)}</p>
        <div class="shop-deal-price"><strong>${formatINR(deal.price)}</strong><span>${formatINR(deal.mrp)}</span></div>
        <button class="shop-rail-cta" type="button" onclick="addToCart('${deal.id}')">Add to Cart</button>
      `;
    }

    if (topWeek) {
      topWeek.innerHTML = `
        <div class="shop-rail-head"><span>Top 5 this week</span><strong>All departments</strong></div>
        ${topProducts.map((product, index) => `
          <button class="shop-top-item" type="button" onclick="goToProduct('${product.id}')">
            <span class="shop-top-rank">${index + 1}</span>
            <span class="shop-top-thumb"><img src="${product.image}" alt="" loading="lazy" /></span>
            <span class="shop-top-copy"><strong>${escapeHtml(product.title)}</strong><small>★ ${product.rating} · ${formatINR(product.price)}</small></span>
          </button>
        `).join('')}
      `;
    }

    const deliveryText = document.getElementById('shopDeliveryCity');
    if (deliveryText) deliveryText.textContent = state.pincode;
  }

  function createMobileControls() {
    if (document.getElementById('mobileShopControls')) return;
    const tabsRoot = document.querySelector('.shop-tabs');
    if (!tabsRoot) return;

    const departmentOptions = '<option value="all">Department</option>' + SHOP_DEPARTMENTS
      .filter((department) => department.filter !== 'all')
      .map((department) => `<option value="${escapeHtml(department.filter)}">${escapeHtml(department.label)}</option>`).join('');
    const priceOptions = '<option value="all">Price</option>' + SHOP_PRICE_FILTERS
      .map((filter) => `<option value="${filter.id}">${escapeHtml(filter.label)}</option>`).join('');
    const ratingOptions = '<option value="0">Rating</option>' + SHOP_RATING_FILTERS
      .map((filter) => `<option value="${filter.value}">${escapeHtml(filter.label)}</option>`).join('');
    const discountOptions = '<option value="0">Discount</option>' + SHOP_DISCOUNT_FILTERS
      .map((filter) => `<option value="${filter.value}">${escapeHtml(filter.label)}</option>`).join('');

    const wrap = document.createElement('div');
    wrap.id = 'mobileShopControls';
    wrap.className = 'm-shop-controls';
    wrap.innerHTML = `
      <div class="m-shop-meta">
        <span><strong id="mMobileResultCount">0</strong> products</span>
        <button class="m-clear-btn" id="mMobileClear" type="button">Clear filters</button>
      </div>
      <div class="m-control-row">
        <button class="m-sort-btn" id="mMobileSortBtn" type="button" aria-expanded="false" aria-controls="mMobileSortMenu" aria-label="Sort bestsellers">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"></line><line x1="7" y1="12" x2="17" y2="12"></line><line x1="10" y1="17" x2="14" y2="17"></line></svg>
        </button>
        <div class="m-chip-scroll">
          <label class="m-chip"><select id="mMobileDepartment" aria-label="Filter by department">${departmentOptions}</select></label>
          <label class="m-chip"><select id="mMobilePrice" aria-label="Filter by price">${priceOptions}</select></label>
          <label class="m-chip"><select id="mMobileRating" aria-label="Filter by rating">${ratingOptions}</select></label>
          <label class="m-chip"><select id="mMobileDiscount" aria-label="Filter by discount">${discountOptions}</select></label>
        </div>
      </div>
      <div class="m-sort-menu" id="mMobileSortMenu" role="menu">
        ${MOBILE_SORT_OPTIONS.map((option) => `<button type="button" data-mobile-sort="${option.value}" role="menuitem">${option.label}</button>`).join('')}
      </div>
    `;
    tabsRoot.insertAdjacentElement('afterend', wrap);

    wrap.querySelector('#mMobileDepartment').addEventListener('change', (event) => {
      selectDepartment(event.target.value);
    });
    wrap.querySelector('#mMobilePrice').addEventListener('change', (event) => {
      shopState.price = event.target.value;
      shopState.wishlistOnly = false;
      renderShop();
    });
    wrap.querySelector('#mMobileRating').addEventListener('change', (event) => {
      shopState.rating = Number(event.target.value);
      shopState.wishlistOnly = false;
      renderShop();
    });
    wrap.querySelector('#mMobileDiscount').addEventListener('change', (event) => {
      shopState.discount = Number(event.target.value);
      shopState.wishlistOnly = false;
      renderShop();
    });

    const sortButton = wrap.querySelector('#mMobileSortBtn');
    const sortMenu = wrap.querySelector('#mMobileSortMenu');
    const closeSortMenu = () => {
      sortMenu.classList.remove('open');
      sortButton.setAttribute('aria-expanded', 'false');
    };

    sortButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = sortMenu.classList.toggle('open');
      sortButton.setAttribute('aria-expanded', String(isOpen));
    });
    sortMenu.addEventListener('click', (event) => {
      const button = event.target.closest('[data-mobile-sort]');
      if (!button) return;
      shopState.sort = button.dataset.mobileSort;
      closeSortMenu();
      renderShop();
    });
    wrap.querySelector('#mMobileClear').addEventListener('click', resetShopFilters);

    document.addEventListener('click', (event) => {
      if (!event.target.closest('#mobileShopControls')) closeSortMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeSortMenu();
    });
  }

  function syncMobileControls() {
    const isFiltered = shopState.wishlistOnly || shopState.query || shopState.department !== 'all' || shopState.price !== 'all' || shopState.rating || shopState.discount;
    const count = isFiltered ? getFilteredCatalog().length : getBestsellerProducts().length;
    const countEl = document.getElementById('mMobileResultCount');
    if (countEl) countEl.textContent = count;

    const department = document.getElementById('mMobileDepartment');
    if (department) {
      department.value = shopState.department;
      department.closest('.m-chip').classList.toggle('is-active', shopState.department !== 'all');
    }
    const price = document.getElementById('mMobilePrice');
    if (price) {
      price.value = shopState.price;
      price.closest('.m-chip').classList.toggle('is-active', shopState.price !== 'all');
    }
    const rating = document.getElementById('mMobileRating');
    if (rating) {
      rating.value = String(shopState.rating || 0);
      rating.closest('.m-chip').classList.toggle('is-active', Boolean(shopState.rating));
    }
    const discount = document.getElementById('mMobileDiscount');
    if (discount) {
      discount.value = String(shopState.discount || 0);
      discount.closest('.m-chip').classList.toggle('is-active', Boolean(shopState.discount));
    }

    const sortMenu = document.getElementById('mMobileSortMenu');
    if (sortMenu) {
      sortMenu.querySelectorAll('[data-mobile-sort]').forEach((button) => {
        button.classList.toggle('active', button.dataset.mobileSort === shopState.sort);
      });
    }
  }

  function renderShop() {
    renderRows();
    renderDepartments();
    renderPrices();
    renderBrands();
    renderRail();
    tabs.forEach((tab) => {
      const active = tab.dataset.shopTab === shopState.tab;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    sortButtons.forEach((button) => {
      const active = button.dataset.shopSort === shopState.sort;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function selectDepartment(filter) {
    shopState.department = filter;
    shopState.wishlistOnly = false;
    shopState.query = '';
    const input = document.getElementById('searchInput');
    if (input && input.value) {
      input.value = '';
      state.searchQuery = '';
      const clear = document.getElementById('searchClearBtn');
      if (clear) clear.classList.remove('visible');
    }
    renderShop();
    document.getElementById('shopContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function selectPrice(id) {
    shopState.price = shopState.price === id ? 'all' : id;
    shopState.wishlistOnly = false;
    renderShop();
  }

  function showWishlist() {
    if (state.wishlist.length === 0) {
      showToast('Your wishlist is empty. Save a bestseller with the heart icon!');
      return;
    }
    shopState.wishlistOnly = true;
    shopState.department = 'all';
    shopState.price = 'all';
    shopState.rating = 0;
    shopState.discount = 0;
    shopState.query = '';
    const input = document.getElementById('searchInput');
    if (input) input.value = '';
    state.searchQuery = '';
    const clear = document.getElementById('searchClearBtn');
    if (clear) clear.classList.remove('visible');
    renderShop();
    document.getElementById('shopContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Showing ${state.wishlist.length} saved bestseller(s)`);
  }

  function handleQuickSearch(term) {
    const input = document.getElementById('searchInput');
    const clear = document.getElementById('searchClearBtn');
    if (input) input.value = term;
    if (clear) clear.classList.add('visible');
    state.searchQuery = term;
    shopState.query = term;
    shopState.wishlistOnly = false;
    shopState.department = 'all';
    shopState.price = 'all';
    shopState.rating = 0;
    shopState.discount = 0;
    renderShop();
    document.getElementById('shopContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Filtered bestsellers for "${term}"`);
  }

  function resetShopFilters() {
    shopState.tab = 'bestsellers';
    shopState.department = 'all';
    shopState.price = 'all';
    shopState.rating = 0;
    shopState.discount = 0;
    shopState.sort = 'bestselling';
    shopState.query = '';
    shopState.wishlistOnly = false;
    const input = document.getElementById('searchInput');
    if (input) input.value = '';
    state.searchQuery = '';
    const clear = document.getElementById('searchClearBtn');
    if (clear) clear.classList.remove('visible');
    renderShop();
    document.getElementById('shopContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  window.shopShowWishlist = showWishlist;
  window.shopResetFilters = resetShopFilters;

  window.quickSearch = handleQuickSearch;
  window.filterByWishlist = showWishlist;

  window.scrollToSection = function (id) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (id) window.location.href = `index.html#${id}`;
  };

  window.selectMegaCategory = function (filter) {
    sessionStorage.setItem('happycart_pending_filter', filter || 'all');
    window.location.href = 'index.html#deals';
  };

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;

    const categoryLink = target.closest('[data-footer-label]');
    if (categoryLink) {
      const group = categoryLink.closest('[data-footer-filter]');
      sessionStorage.setItem('happycart_pending_filter', group ? group.dataset.footerFilter : 'all');
    }

    const mobileCategory = target.closest('.mcat-sub');
    if (mobileCategory) {
      sessionStorage.setItem('happycart_pending_filter', mobileCategory.dataset.filter || 'all');
    }
  }, true);

  rowsRoot.addEventListener('click', (event) => {
    const shopLink = event.target.closest('.bs-shop-link');
    if (shopLink) {
      selectDepartment(shopLink.dataset.shopCategory);
      return;
    }
    const seeAll = event.target.closest('[data-seeall]');
    if (seeAll) {
      selectDepartment(seeAll.dataset.seeall);
    }
  });

  if (deptRoot) {
    deptRoot.addEventListener('click', (event) => {
      const button = event.target.closest('[data-department]');
      if (button) selectDepartment(button.dataset.department);
    });
  }

  if (mobileDeptRoot) {
    mobileDeptRoot.addEventListener('click', (event) => {
      const button = event.target.closest('[data-department]');
      if (button) selectDepartment(button.dataset.department);
    });
  }

  if (priceRoot) {
    priceRoot.addEventListener('click', (event) => {
      const button = event.target.closest('[data-price]');
      if (button) selectPrice(button.dataset.price);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      shopState.tab = tab.dataset.shopTab;
      shopState.wishlistOnly = false;
      shopState.department = 'all';
      shopState.price = 'all';
      shopState.rating = 0;
      shopState.discount = 0;
      shopState.query = '';
      state.searchQuery = '';
      const input = document.getElementById('searchInput');
      if (input) input.value = '';
      const clear = document.getElementById('searchClearBtn');
      if (clear) clear.classList.remove('visible');
      renderShop();
    });
  });

  sortButtons.forEach((button) => {
    button.addEventListener('click', () => {
      shopState.sort = button.dataset.shopSort;
      renderShop();
    });
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      shopState.query = searchInput.value.trim();
      shopState.wishlistOnly = false;
      renderShop();
    });
    searchInput.addEventListener('search', () => {
      shopState.query = searchInput.value.trim();
      renderShop();
    });
  }

  document.addEventListener('click', (event) => {
    const submit = event.target.closest('#searchSubmitBtn');
    if (!submit) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const input = document.getElementById('searchInput');
    shopState.query = input ? input.value.trim() : '';
    shopState.wishlistOnly = false;
    state.searchQuery = shopState.query;
    renderShop();
    document.getElementById('shopContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, true);

  if (searchInput) {
    searchInput.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      shopState.query = searchInput.value.trim();
      shopState.wishlistOnly = false;
      state.searchQuery = shopState.query;
      renderShop();
      document.getElementById('shopContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  document.addEventListener('happycart:catalogchange', renderShop);

  if (mobileMedia.addEventListener) {
    mobileMedia.addEventListener('change', renderShop);
  }

  const deliverySource = document.getElementById('deliveryCityText');
  if (deliverySource) {
    new MutationObserver(() => {
      const text = document.getElementById('shopDeliveryCity');
      if (text) text.textContent = deliverySource.textContent;
    }).observe(deliverySource, { childList: true, characterData: true, subtree: true });
  }

  createMobileControls();
  renderShop();
})();
