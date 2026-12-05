(function () {
  const grid = document.getElementById('allProductsGrid');
  if (!grid) return;

  const deptRoot = document.getElementById('productsDeptList');
  const mobileDeptRoot = document.getElementById('productsMobileDept');
  const priceRoot = document.getElementById('productsPriceList');
  const ratingRoot = document.getElementById('productsRatingList');
  const discountRoot = document.getElementById('productsDiscountList');
  const emptyState = document.getElementById('productsEmpty');
  const resultsLabel = document.getElementById('productsResultsLabel');
  const resultsCount = document.getElementById('productsResultsCount');
  const heroCount = document.getElementById('productsHeroCount');
  const activeFilterCount = document.getElementById('productsActiveFilterCount');
  const tabs = Array.from(document.querySelectorAll('[data-products-tab]'));
  const sortButtons = Array.from(document.querySelectorAll('[data-products-sort]'));
  const mobilePrice = document.getElementById('productsMobilePrice');
  const mobileRating = document.getElementById('productsMobileRating');
  const mobileDiscount = document.getElementById('productsMobileDiscount');
  const mobileMedia = window.matchMedia('(max-width: 768px)');

  const RATING_FILTERS = SHOP_RATING_FILTERS;
  const DISCOUNT_FILTERS = SHOP_DISCOUNT_FILTERS;
  const MOBILE_SORT_OPTIONS = [
    { value: 'featured', label: 'Featured' },
    { value: 'rating', label: 'Top Rated' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'discount', label: 'Biggest Savings' }
  ];

  const productsState = {
    tab: 'all',
    department: 'all',
    price: 'all',
    rating: 0,
    discount: 0,
    sort: 'featured',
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

  function isNewArrival(product) {
    return BESTSELLER_NEW_IDS.includes(product.id);
  }

  function reviewNumber(product) {
    return Number(String(product.reviews).replace(/[^0-9]/g, '')) || 0;
  }

  function getPriceFilter() {
    return SHOP_PRICE_FILTERS.find((filter) => filter.id === productsState.price);
  }

  function matchesFilters(product) {
    const query = productsState.query.toLowerCase();
    const price = getPriceFilter();

    if (productsState.wishlistOnly && !state.wishlist.includes(product.id)) return false;
    if (productsState.tab === 'new' && !isNewArrival(product)) return false;
    if (productsState.tab === 'sale' && product.discount < 40) return false;
    if (productsState.department !== 'all' && product.category !== productsState.department) return false;
    if (price && (product.price < price.min || product.price >= price.max)) return false;
    if (productsState.rating && product.rating < productsState.rating) return false;
    if (productsState.discount && product.discount < productsState.discount) return false;
    if (query) {
      const haystack = `${product.title} ${product.subtitle} ${product.category}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  }

  function sortProducts(products) {
    const list = [...products];
    if (productsState.sort === 'rating') {
      return list.sort((a, b) => b.rating - a.rating || reviewNumber(b) - reviewNumber(a));
    }
    if (productsState.sort === 'price-low') {
      return list.sort((a, b) => a.price - b.price);
    }
    if (productsState.sort === 'price-high') {
      return list.sort((a, b) => b.price - a.price);
    }
    if (productsState.sort === 'discount') {
      return list.sort((a, b) => b.discount - a.discount);
    }
    return list;
  }

  function getFilteredCatalog() {
    return sortProducts(ALL_CATALOG.filter(matchesFilters));
  }

  function badgeFor(product) {
    if (isNewArrival(product)) {
      return '<span class="bs-rank bs-rank-new">NEW</span>';
    }
    return `<span class="bs-rank products-discount">-${product.discount}%</span>`;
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

  function buildCard(product) {
    const wished = state.wishlist.includes(product.id);
    const compared = state.compare.includes(product.id);
    const cartItem = state.cart.find((item) => item.id === product.id);
    const isIllustration = product.image.endsWith('.svg');

    return `
      <article class="bs-card products-card" data-product-id="${product.id}">
        ${badgeFor(product)}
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
            <span class="bs-stars" aria-hidden="true">${'★'.repeat(Math.round(product.rating))}${'☆'.repeat(5 - Math.round(product.rating))}</span>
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

  function getActiveFilterTotal() {
    let total = 0;
    if (productsState.wishlistOnly) total += 1;
    if (productsState.department !== 'all') total += 1;
    if (productsState.price !== 'all') total += 1;
    if (productsState.rating) total += 1;
    if (productsState.discount) total += 1;
    if (productsState.query) total += 1;
    return total;
  }

  function getResultsLabel() {
    if (productsState.wishlistOnly) return 'Your Wishlist';
    if (productsState.query) return `Search results for “${productsState.query}”`;
    if (productsState.department !== 'all') return productsState.department;
    if (productsState.tab === 'new') return 'New Arrivals';
    if (productsState.tab === 'sale') return 'On Sale';
    return 'All products';
  }

  function renderGrid() {
    const products = getFilteredCatalog();
    grid.innerHTML = products.map(buildCard).join('');
    emptyState.hidden = products.length > 0;
    if (resultsCount) resultsCount.textContent = products.length;
    if (resultsLabel) resultsLabel.textContent = getResultsLabel();
    if (heroCount) heroCount.textContent = ALL_CATALOG.length;
    if (activeFilterCount) activeFilterCount.textContent = getActiveFilterTotal() ? `${getActiveFilterTotal()} active` : 'No filters';
  }

  function renderDepartments() {
    if (!deptRoot) return;
    deptRoot.innerHTML = SHOP_DEPARTMENTS.map((department) => {
      const count = department.filter === 'all'
        ? ALL_CATALOG.length
        : ALL_CATALOG.filter((product) => product.category === department.filter).length;
      const active = !productsState.wishlistOnly && productsState.department === department.filter;
      return `
        <button class="shop-dept ${active ? 'active' : ''}" type="button" data-products-department="${escapeHtml(department.filter)}" aria-pressed="${active}">
          <span class="shop-dept-icon"><img src="${iconPath(department.icon)}" alt="" loading="lazy" /></span>
          <span class="shop-dept-label">${escapeHtml(department.label)}</span>
          <span class="shop-dept-count">${count}</span>
        </button>
      `;
    }).join('');

    if (mobileDeptRoot) {
      mobileDeptRoot.innerHTML = SHOP_DEPARTMENTS.map((department) => {
        const active = !productsState.wishlistOnly && productsState.department === department.filter;
        return `<button class="shop-mobile-dept ${active ? 'active' : ''}" type="button" data-products-department="${escapeHtml(department.filter)}">${escapeHtml(department.label)}</button>`;
      }).join('');
    }
  }

  function renderPriceFilters() {
    if (!priceRoot) return;
    priceRoot.innerHTML = SHOP_PRICE_FILTERS.map((filter) => `
      <button class="shop-price ${productsState.price === filter.id ? 'active' : ''}" type="button" data-products-price="${filter.id}" aria-pressed="${productsState.price === filter.id}">
        ${escapeHtml(filter.label)}
      </button>
    `).join('');
  }

  function renderRatingFilters() {
    if (!ratingRoot) return;
    ratingRoot.innerHTML = RATING_FILTERS.map((filter) => `
      <button class="shop-price ${productsState.rating === filter.value ? 'active' : ''}" type="button" data-products-rating="${filter.value}" aria-pressed="${productsState.rating === filter.value}">
        ${escapeHtml(filter.label)}
      </button>
    `).join('');
  }

  function renderDiscountFilters() {
    if (!discountRoot) return;
    discountRoot.innerHTML = DISCOUNT_FILTERS.map((filter) => `
      <button class="shop-price ${productsState.discount === filter.value ? 'active' : ''}" type="button" data-products-discount-filter="${filter.value}" aria-pressed="${productsState.discount === filter.value}">
        ${escapeHtml(filter.label)}
      </button>
    `).join('');
  }

  function populateMobileSelects() {
    if (mobilePrice) {
      mobilePrice.innerHTML = '<option value="all">All prices</option>' + SHOP_PRICE_FILTERS.map((filter) => `<option value="${filter.id}">${escapeHtml(filter.label)}</option>`).join('');
      mobilePrice.value = productsState.price;
    }
    if (mobileRating) {
      mobileRating.innerHTML = '<option value="0">Any rating</option>' + RATING_FILTERS.map((filter) => `<option value="${filter.value}">${escapeHtml(filter.label)}</option>`).join('');
      mobileRating.value = String(productsState.rating || 0);
    }
    if (mobileDiscount) {
      mobileDiscount.innerHTML = '<option value="0">Any discount</option>' + DISCOUNT_FILTERS.map((filter) => `<option value="${filter.value}">${escapeHtml(filter.label)}</option>`).join('');
      mobileDiscount.value = String(productsState.discount || 0);
    }
  }

  function renderRail() {
    const dealCard = document.getElementById('productsDealCard');
    const topRated = document.getElementById('productsTopRated');
    const deal = [...ALL_CATALOG].sort((a, b) => b.discount - a.discount)[0];
    const topProducts = [...ALL_CATALOG].sort((a, b) => b.rating - a.rating || reviewNumber(b) - reviewNumber(a)).slice(0, 5);

    if (dealCard && deal) {
      dealCard.innerHTML = `
        <span class="shop-rail-eyebrow">Best savings today</span>
        <div class="shop-deal-visual"><img src="${deal.image}" alt="${escapeHtml(deal.title)}" /></div>
        <span class="shop-deal-discount">-${deal.discount}% today</span>
        <h3>${escapeHtml(deal.title)}</h3>
        <p>${escapeHtml(deal.subtitle)}</p>
        <div class="shop-deal-price"><strong>${formatINR(deal.price)}</strong><span>${formatINR(deal.mrp)}</span></div>
        <button class="shop-rail-cta" type="button" onclick="addToCart('${deal.id}')">Add to Cart</button>
      `;
    }

    if (topRated) {
      topRated.innerHTML = `
        <div class="shop-rail-head"><span>Top rated right now</span><strong>All products</strong></div>
        ${topProducts.map((product, index) => `
          <button class="shop-top-item" type="button" onclick="goToProduct('${product.id}')">
            <span class="shop-top-rank">${index + 1}</span>
            <span class="shop-top-thumb"><img src="${product.image}" alt="" loading="lazy" /></span>
            <span class="shop-top-copy"><strong>${escapeHtml(product.title)}</strong><small>★ ${product.rating} · ${formatINR(product.price)}</small></span>
          </button>
        `).join('')}
      `;
    }

    const deliveryText = document.getElementById('productsDeliveryCity');
    if (deliveryText) deliveryText.textContent = state.pincode;
  }

  function renderTabs() {
    tabs.forEach((tab) => {
      const active = tab.dataset.productsTab === productsState.tab;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    sortButtons.forEach((button) => {
      const active = button.dataset.productsSort === productsState.sort;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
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
    const ratingOptions = '<option value="0">Rating</option>' + RATING_FILTERS
      .map((filter) => `<option value="${filter.value}">${escapeHtml(filter.label)}</option>`).join('');
    const discountOptions = '<option value="0">Discount</option>' + DISCOUNT_FILTERS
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
        <button class="m-sort-btn" id="mMobileSortBtn" type="button" aria-expanded="false" aria-controls="mMobileSortMenu" aria-label="Sort products">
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
      applyDepartment(event.target.value, {});
    });
    wrap.querySelector('#mMobilePrice').addEventListener('change', (event) => {
      productsState.price = event.target.value;
      productsState.wishlistOnly = false;
      renderPage();
    });
    wrap.querySelector('#mMobileRating').addEventListener('change', (event) => {
      productsState.rating = Number(event.target.value);
      productsState.wishlistOnly = false;
      renderPage();
    });
    wrap.querySelector('#mMobileDiscount').addEventListener('change', (event) => {
      productsState.discount = Number(event.target.value);
      productsState.wishlistOnly = false;
      renderPage();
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
      productsState.sort = button.dataset.mobileSort;
      closeSortMenu();
      renderPage();
    });
    wrap.querySelector('#mMobileClear').addEventListener('click', () => resetFilters(false));

    document.addEventListener('click', (event) => {
      if (!event.target.closest('#mobileShopControls')) closeSortMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeSortMenu();
    });
  }

  function syncMobileControls() {
    const count = document.getElementById('mMobileResultCount');
    if (count) count.textContent = getFilteredCatalog().length;

    const department = document.getElementById('mMobileDepartment');
    if (department) {
      department.value = productsState.department;
      department.closest('.m-chip').classList.toggle('is-active', productsState.department !== 'all');
    }
    const price = document.getElementById('mMobilePrice');
    if (price) {
      price.value = productsState.price;
      price.closest('.m-chip').classList.toggle('is-active', productsState.price !== 'all');
    }
    const rating = document.getElementById('mMobileRating');
    if (rating) {
      rating.value = String(productsState.rating || 0);
      rating.closest('.m-chip').classList.toggle('is-active', Boolean(productsState.rating));
    }
    const discount = document.getElementById('mMobileDiscount');
    if (discount) {
      discount.value = String(productsState.discount || 0);
      discount.closest('.m-chip').classList.toggle('is-active', Boolean(productsState.discount));
    }

    const sortMenu = document.getElementById('mMobileSortMenu');
    if (sortMenu) {
      sortMenu.querySelectorAll('[data-mobile-sort]').forEach((button) => {
        button.classList.toggle('active', button.dataset.mobileSort === productsState.sort);
      });
    }
  }

  function renderPage() {
    renderGrid();
    renderDepartments();
    renderPriceFilters();
    renderRatingFilters();
    renderDiscountFilters();
    populateMobileSelects();
    renderTabs();
    syncMobileControls();
    renderRail();
  }

  function clearSearchInput() {
    const input = document.getElementById('searchInput');
    if (input) input.value = '';
    state.searchQuery = '';
    const clear = document.getElementById('searchClearBtn');
    if (clear) clear.classList.remove('visible');
  }

  function resetFilters(keepTab) {
    productsState.department = 'all';
    productsState.price = 'all';
    productsState.rating = 0;
    productsState.discount = 0;
    productsState.query = '';
    productsState.wishlistOnly = false;
    if (!keepTab) productsState.tab = 'all';
    clearSearchInput();
    renderPage();
  }

  function applyDepartment(filter, options) {
    const settings = options || {};
    if (settings.resetAll) {
      productsState.tab = 'all';
      productsState.price = 'all';
      productsState.rating = 0;
      productsState.discount = 0;
      productsState.query = '';
      clearSearchInput();
    }
    productsState.department = filter || 'all';
    productsState.wishlistOnly = false;
    renderPage();
    if (settings.scroll) {
      document.getElementById('productsContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function showWishlist() {
    if (state.wishlist.length === 0) {
      showToast('Your wishlist is empty. Save a product with the heart icon!');
      return;
    }
    productsState.wishlistOnly = true;
    productsState.department = 'all';
    productsState.price = 'all';
    productsState.rating = 0;
    productsState.discount = 0;
    productsState.query = '';
    clearSearchInput();
    renderPage();
    document.getElementById('productsContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Showing ${state.wishlist.length} saved product(s)`);
  }

  function handleQuickSearch(term) {
    const input = document.getElementById('searchInput');
    const clear = document.getElementById('searchClearBtn');
    if (input) input.value = term;
    if (clear) clear.classList.add('visible');
    state.searchQuery = term;
    productsState.query = term;
    productsState.wishlistOnly = false;
    productsState.department = 'all';
    renderPage();
    document.getElementById('productsContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Filtered products for "${term}"`);
  }

  window.productsResetFilters = () => resetFilters(false);
  window.filterByWishlist = showWishlist;
  window.quickSearch = handleQuickSearch;

  window.scrollToSection = function (id) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (id) window.location.href = `index.html#${id}`;
  };

  window.selectMegaCategory = function (filter) {
    applyDepartment(filter || 'all', { resetAll: true, scroll: true });
    if (typeof closePopovers === 'function') closePopovers();
  };

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;

    const navLink = target.closest('.nav-bar .nav-link');
    if (navLink) {
      const navMap = {
        'Mobiles': 'Computing',
        'Electronics': 'Audio & Wearables',
        'Home & Kitchen': 'Home & Kitchen',
        'Appliances': 'Home & Kitchen',
        'Beauty': 'Beauty',
        'Sports & Gaming': 'Gaming'
      };
      const filter = navMap[navLink.textContent.trim()];
      if (filter) {
        event.preventDefault();
        event.stopImmediatePropagation();
        applyDepartment(filter, { resetAll: true, scroll: true });
        return;
      }
    }

    const categoryLink = target.closest('[data-footer-label]');
    if (categoryLink) {
      const group = categoryLink.closest('[data-footer-filter]');
      event.preventDefault();
      event.stopImmediatePropagation();
      applyDepartment(group ? group.dataset.footerFilter : 'all', { resetAll: true, scroll: true });
      if (typeof closePopovers === 'function') closePopovers();
      return;
    }

    const mobileCategory = target.closest('.mcat-sub');
    if (mobileCategory) {
      event.preventDefault();
      event.stopImmediatePropagation();
      applyDepartment(mobileCategory.dataset.filter || 'all', { resetAll: true, scroll: true });
      if (typeof window.closeMobileCategories === 'function') {
        window.closeMobileCategories();
      } else if (typeof closeAllOverlays === 'function') {
        closeAllOverlays();
      }
    }
  }, true);

  if (deptRoot) {
    deptRoot.addEventListener('click', (event) => {
      const button = event.target.closest('[data-products-department]');
      if (!button) return;
      applyDepartment(button.dataset.productsDepartment, { scroll: true });
    });
  }

  if (mobileDeptRoot) {
    mobileDeptRoot.addEventListener('click', (event) => {
      const button = event.target.closest('[data-products-department]');
      if (!button) return;
      applyDepartment(button.dataset.productsDepartment, {});
    });
  }

  if (priceRoot) {
    priceRoot.addEventListener('click', (event) => {
      const button = event.target.closest('[data-products-price]');
      if (!button) return;
      productsState.price = productsState.price === button.dataset.productsPrice ? 'all' : button.dataset.productsPrice;
      productsState.wishlistOnly = false;
      renderPage();
    });
  }

  if (ratingRoot) {
    ratingRoot.addEventListener('click', (event) => {
      const button = event.target.closest('[data-products-rating]');
      if (!button) return;
      const value = Number(button.dataset.productsRating);
      productsState.rating = productsState.rating === value ? 0 : value;
      productsState.wishlistOnly = false;
      renderPage();
    });
  }

  if (discountRoot) {
    discountRoot.addEventListener('click', (event) => {
      const button = event.target.closest('[data-products-discount-filter]');
      if (!button) return;
      const value = Number(button.dataset.productsDiscountFilter);
      productsState.discount = productsState.discount === value ? 0 : value;
      productsState.wishlistOnly = false;
      renderPage();
    });
  }

  const clearButton = document.getElementById('productsClearBtn');
  if (clearButton) clearButton.addEventListener('click', () => resetFilters(false));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      productsState.tab = tab.dataset.productsTab;
      resetFilters(true);
      productsState.tab = tab.dataset.productsTab;
      renderPage();
    });
  });

  sortButtons.forEach((button) => {
    button.addEventListener('click', () => {
      productsState.sort = button.dataset.productsSort;
      renderPage();
    });
  });

  if (mobilePrice) {
    mobilePrice.addEventListener('change', () => {
      productsState.price = mobilePrice.value;
      productsState.wishlistOnly = false;
      renderPage();
    });
  }

  if (mobileRating) {
    mobileRating.addEventListener('change', () => {
      productsState.rating = Number(mobileRating.value);
      productsState.wishlistOnly = false;
      renderPage();
    });
  }

  if (mobileDiscount) {
    mobileDiscount.addEventListener('change', () => {
      productsState.discount = Number(mobileDiscount.value);
      productsState.wishlistOnly = false;
      renderPage();
    });
  }

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      productsState.query = searchInput.value.trim();
      productsState.wishlistOnly = false;
      renderPage();
    });
  }

  document.addEventListener('click', (event) => {
    const submit = event.target.closest('#searchSubmitBtn');
    if (!submit) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const input = document.getElementById('searchInput');
    productsState.query = input ? input.value.trim() : '';
    productsState.wishlistOnly = false;
    state.searchQuery = productsState.query;
    renderPage();
    document.getElementById('productsContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, true);

  if (searchInput) {
    searchInput.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      productsState.query = searchInput.value.trim();
      productsState.wishlistOnly = false;
      state.searchQuery = productsState.query;
      renderPage();
      document.getElementById('productsContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  document.addEventListener('happycart:catalogchange', renderPage);

  grid.addEventListener('click', (event) => {
    const link = event.target.closest('.bs-shop-link');
    if (!link) return;
    applyDepartment(link.dataset.shopCategory, { resetAll: true, scroll: true });
  });

  if (mobileMedia.addEventListener) {
    mobileMedia.addEventListener('change', renderPage);
  }

  const deliverySource = document.getElementById('deliveryCityText');
  if (deliverySource) {
    new MutationObserver(() => {
      const text = document.getElementById('productsDeliveryCity');
      if (text) text.textContent = deliverySource.textContent;
    }).observe(deliverySource, { childList: true, characterData: true, subtree: true });
  }

  try {
    const initialQuery = new URLSearchParams(window.location.search).get('q');
    if (initialQuery) {
      productsState.query = initialQuery.trim();
      if (searchInput) searchInput.value = initialQuery.trim();
    }
  } catch (error) {}

  createMobileControls();
  renderPage();

  try {
    if (sessionStorage.getItem('happycart_show_wishlist') === '1') {
      sessionStorage.removeItem('happycart_show_wishlist');
      showWishlist();
    }
  } catch (error) {}
})();

