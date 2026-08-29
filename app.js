const productCatalog = [
  {
    id: 1,
    name: 'Professional Cricket Bat',
    brand: 'SG',
    category: 'Cricket',
    type: 'cricket',
    originalPrice: 6499,
    discount: 23,
    rating: 4.8,
    reviews: 1246,
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Engineered for balance, power and precise shot-making. Ideal for club and professional cricket players.',
    specs: ['Material: Kashmir willow', 'Weight: 1200g', 'Dimensions: 34 x 4 x 1.5 in', 'Warranty: 12 months'],
    sizes: ['SH', 'M', 'L'],
    colors: ['Natural Wood', 'Black', 'Classic Brown'],
    stock: 18,
    stockStatus: 'In stock',
    material: 'Kashmir Willow',
    weight: '1200g',
    dimensions: '34 x 4 x 1.5 in',
    warranty: '12 months',
    country: 'India'
  },
  {
    id: 2,
    name: 'Champion Football',
    brand: 'Nike',
    category: 'Football',
    type: 'football',
    originalPrice: 3299,
    discount: 18,
    rating: 4.7,
    reviews: 912,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Responsive ball with a textured outer shell for excellent control and consistent flight.',
    specs: ['Material: PU leather', 'Size: 5', 'Weight: 430g', 'Warranty: 6 months'],
    sizes: ['Size 5', 'Size 4'],
    colors: ['Orange', 'Black', 'White'],
    stock: 32,
    stockStatus: 'In stock',
    material: 'PU Leather',
    weight: '430g',
    dimensions: '22 cm diameter',
    warranty: '6 months',
    country: 'Vietnam'
  },
  {
    id: 3,
    name: 'Velocity Basketball',
    brand: 'Spalding',
    category: 'Basketball',
    type: 'basketball',
    originalPrice: 2899,
    discount: 21,
    rating: 4.9,
    reviews: 743,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Built for superior grip, durable rubber shell and explosive play on indoor or outdoor courts.',
    specs: ['Material: Rubber composite', 'Size: 7', 'Weight: 567g', 'Warranty: 9 months'],
    sizes: ['Size 7', 'Size 6'],
    colors: ['Orange', 'Black', 'Red'],
    stock: 14,
    stockStatus: 'Low stock',
    material: 'Rubber Composite',
    weight: '567g',
    dimensions: '29.5 in circumference',
    warranty: '9 months',
    country: 'USA'
  },
  {
    id: 4,
    name: 'Power Tennis Racket',
    brand: 'Yonex',
    category: 'Tennis',
    type: 'tennis',
    originalPrice: 7999,
    discount: 25,
    rating: 4.8,
    reviews: 688,
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Lightweight graphite racket designed to maximize spin and control on every stroke.',
    specs: ['Material: Graphite', 'Head size: 98 sq in', 'Weight: 300g', 'Warranty: 12 months'],
    sizes: ['4U', '3U'],
    colors: ['Black', 'Neon Blue'],
    stock: 21,
    stockStatus: 'In stock',
    material: 'Graphite',
    weight: '300g',
    dimensions: '27 in length',
    warranty: '12 months',
    country: 'Japan'
  },
  {
    id: 5,
    name: 'Aero Badminton Racket',
    brand: 'Li-Ning',
    category: 'Badminton',
    type: 'badminton',
    originalPrice: 4599,
    discount: 20,
    rating: 4.6,
    reviews: 822,
    image: 'https://images.unsplash.com/photo-1626224583764-6f9d1b2f14a3?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1626224583764-6f9d1b2f14a3?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Ultra-light frame with excellent repulsion and balance for quick rallies and precision net play.',
    specs: ['Material: Carbon fiber', 'Weight: 84g', 'Grip: 3U', 'Warranty: 6 months'],
    sizes: ['3U', '4U'],
    colors: ['Sky Blue', 'Black'],
    stock: 29,
    stockStatus: 'In stock',
    material: 'Carbon Fiber',
    weight: '84g',
    dimensions: '26.5 in length',
    warranty: '6 months',
    country: 'China'
  },
  {
    id: 6,
    name: 'Table Tennis Pro Set',
    brand: 'Butterfly',
    category: 'Table Tennis',
    type: 'table-tennis',
    originalPrice: 6199,
    discount: 15,
    rating: 4.8,
    reviews: 542,
    image: 'https://images.unsplash.com/photo-1560090995-01632a28895b?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1560090995-01632a28895b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Professional-grade table tennis racket and ball set for intense practice and competitive play.',
    specs: ['Material: Rubber', 'Kit includes: bat, balls, net', 'Weight: 250g', 'Warranty: 12 months'],
    sizes: ['Standard'],
    colors: ['Red', 'Black'],
    stock: 11,
    stockStatus: 'Low stock',
    material: 'Rubber',
    weight: '250g',
    dimensions: 'Standard set',
    warranty: '12 months',
    country: 'Japan'
  },
  {
    id: 7,
    name: 'Elite Volleyball',
    brand: 'Molten',
    category: 'Volleyball',
    type: 'volleyball',
    originalPrice: 2499,
    discount: 19,
    rating: 4.7,
    reviews: 436,
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'High-performance volleyball with excellent touch, bounce and long-lasting durability.',
    specs: ['Material: Composite leather', 'Size: 5', 'Weight: 260g', 'Warranty: 6 months'],
    sizes: ['Size 5', 'Size 4'],
    colors: ['Blue', 'Gold'],
    stock: 26,
    stockStatus: 'In stock',
    material: 'Composite Leather',
    weight: '260g',
    dimensions: 'Standard volleyball',
    warranty: '6 months',
    country: 'Thailand'
  },
  {
    id: 8,
    name: 'Pulse Running Shoes',
    brand: 'Adidas',
    category: 'Running & Fitness',
    type: 'running',
    originalPrice: 6999,
    discount: 30,
    rating: 4.9,
    reviews: 1632,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Responsive cushioning and energy return that keeps every run stable, quick and comfortable.',
    specs: ['Material: Knit upper', 'Weight: 290g', 'Sizes: 6-10', 'Warranty: 12 months'],
    sizes: ['6', '7', '8', '9', '10'],
    colors: ['Black', 'Red', 'Blue'],
    stock: 39,
    stockStatus: 'In stock',
    material: 'Knit Upper',
    weight: '290g',
    dimensions: 'Men/Unisex',
    warranty: '12 months',
    country: 'Vietnam'
  },
  {
    id: 9,
    name: 'Hydra Pro Bottle',
    brand: 'Speedo',
    category: 'Swimming',
    type: 'swimming',
    originalPrice: 1499,
    discount: 12,
    rating: 4.5,
    reviews: 311,
    image: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Leak-proof and insulated water bottle built for training sessions, marathons and long travel days.',
    specs: ['Material: Stainless steel', 'Capacity: 1L', 'Weight: 180g', 'Warranty: 6 months'],
    sizes: ['1 L'],
    colors: ['Blue', 'Black'],
    stock: 42,
    stockStatus: 'In stock',
    material: 'Stainless Steel',
    weight: '180g',
    dimensions: '1 L capacity',
    warranty: '6 months',
    country: 'India'
  },
  {
    id: 10,
    name: 'Pro Tennis Balls',
    brand: 'Wilson',
    category: 'Tennis',
    type: 'tennis',
    originalPrice: 1199,
    discount: 10,
    rating: 4.6,
    reviews: 409,
    image: 'https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Durable high-visibility tennis balls for all-weather training and tournament-level sessions.',
    specs: ['Material: Felt + rubber', 'Pack size: 3 balls', 'Weight: 57g', 'Warranty: 1 month'],
    sizes: ['3 balls'],
    colors: ['Yellow'],
    stock: 58,
    stockStatus: 'In stock',
    material: 'Felt + Rubber',
    weight: '57g',
    dimensions: '3 ball pack',
    warranty: '1 month',
    country: 'USA'
  },
  {
    id: 11,
    name: 'Core Gym Dumbbell Set',
    brand: 'Reebok',
    category: 'Running & Fitness',
    type: 'fitness',
    originalPrice: 5499,
    discount: 26,
    rating: 4.7,
    reviews: 824,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Multi-purpose home fitness set to build strength, stability and endurance with minimal space.',
    specs: ['Material: Cast iron', 'Weight: 20kg set', 'Warranty: 12 months', 'Includes: 2 dumbbells'],
    sizes: ['20kg'],
    colors: ['Black', 'Silver'],
    stock: 9,
    stockStatus: 'Low stock',
    material: 'Cast Iron',
    weight: '20kg',
    dimensions: '2 dumbbell set',
    warranty: '12 months',
    country: 'India'
  },
  {
    id: 12,
    name: 'Goalkeeper Gloves',
    brand: 'Puma',
    category: 'Football',
    type: 'football',
    originalPrice: 2999,
    discount: 28,
    rating: 4.7,
    reviews: 521,
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Shock-absorbing, grip-optimized gloves for clean catches and confident handling under pressure.',
    specs: ['Material: Latex', 'Sizes: S-XL', 'Weight: 220g', 'Warranty: 6 months'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Green', 'Black'],
    stock: 22,
    stockStatus: 'In stock',
    material: 'Latex',
    weight: '220g',
    dimensions: 'S-XL',
    warranty: '6 months',
    country: 'China'
  }
];

const categoryMeta = {
  Cricket: { icon: '🏏', items: ['Cricket bats', 'Cricket balls', 'Cricket gloves', 'Cricket helmets', 'Cricket pads', 'Cricket kits', 'Cricket shoes', 'Cricket bags'] },
  Football: { icon: '⚽', items: ['Footballs', 'Football shoes', 'Jerseys', 'Shin guards', 'Goalkeeper gloves', 'Football accessories'] },
  Basketball: { icon: '🏀', items: ['Basketballs', 'Basketball shoes', 'Jerseys', 'Basketball accessories'] },
  Tennis: { icon: '🎾', items: ['Tennis rackets', 'Tennis balls', 'Tennis shoes', 'Tennis bags', 'Grips'] },
  Badminton: { icon: '🏸', items: ['Badminton rackets', 'Shuttlecocks', 'Badminton shoes', 'Badminton bags', 'Grips'] },
  'Table Tennis': { icon: '🏓', items: ['Table tennis bats', 'Balls', 'Tables', 'Nets', 'Accessories'] },
  Volleyball: { icon: '🏐', items: ['Volleyballs', 'Shoes', 'Jerseys', 'Nets', 'Accessories'] },
  'Running & Fitness': { icon: '🏃', items: ['Running shoes', 'Sports clothing', 'Gym accessories', 'Water bottles', 'Fitness equipment', 'Sports bags'] },
  Swimming: { icon: '🏊', items: ['Goggles', 'Swim caps', 'Swimwear', 'Swimming accessories'] }
};

const state = {
  user: {
    name: 'Aarav Singh',
    email: 'customer@sportshub.com',
    mobile: '+91 98765 43210',
    role: 'customer'
  },
  isLoggedIn: false,
  currentPage: 'home',
  searchQuery: '',
  wishlist: [1, 8],
  cart: [
    { productId: 1, qty: 1, size: 'M', color: 'Natural Wood' },
    { productId: 8, qty: 1, size: '8', color: 'Black' }
  ],
  recentSearches: ['Cricket bat', 'Running shoes', 'Basketball'],
  popularSearches: ['Cricket bat', 'Football', 'Running shoes', 'Tennis racket'],
  sortBy: 'recommended',
  filters: {
    category: 'all',
    brand: 'all',
    price: 'all',
    rating: 'all',
    discount: 'all',
    size: 'all',
    color: 'all',
    availability: 'all'
  },
  modalProductId: null,
  addresses: [
    {
      id: 1,
      name: 'Aarav Singh',
      mobile: '+91 98765 43210',
      house: 'A-12, Skyline Villas',
      street: 'Near MG Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pin: '560001',
      country: 'India',
      default: true
    },
    {
      id: 2,
      name: 'Aarav Singh',
      mobile: '+91 98765 43210',
      house: 'H-90, Royal Residency',
      street: 'Sector 18',
      city: 'Pune',
      state: 'Maharashtra',
      pin: '411001',
      country: 'India',
      default: false
    }
  ],
  checkoutStep: 1,
  order: null,
  adminOrders: [
    { id: '#SH1021', customer: 'Riya Shah', product: 'Professional Cricket Bat', amount: '₹4,999', status: 'Packed' },
    { id: '#SH1022', customer: 'Anirban Das', product: 'Pulse Running Shoes', amount: '₹6,999', status: 'Shipped' },
    { id: '#SH1023', customer: 'Arjun K', product: 'Champion Football', amount: '₹3,299', status: 'Order Placed' }
  ]
};

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

function getFinalPrice(product) {
  return Math.round(product.originalPrice * (1 - product.discount / 100));
}

function getPriceLabel(price) {
  return currency.format(price);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => toast.classList.add('hidden'), 2200);
}

function renderApp() {
  const appShell = document.getElementById('mainApp');
  if (state.isLoggedIn) {
    document.getElementById('authScreen').classList.add('hidden');
    appShell.classList.remove('hidden');
    renderHeader();
    renderPage();
    updateCartBadge();
  } else {
    document.getElementById('authScreen').classList.remove('hidden');
    appShell.classList.add('hidden');
  }
}

function renderHeader() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    const isActive = link.dataset.page === state.currentPage;
    link.classList.toggle('active', isActive);
  });

  const headerSearch = document.getElementById('headerSearch');
  headerSearch.value = state.searchQuery;
}

function renderPage() {
  const pageContent = document.getElementById('pageContent');
  const pages = {
    home: renderHomePage,
    shop: renderShopPage,
    categories: renderCategoriesPage,
    offers: renderOffersPage,
    'new-arrivals': renderNewArrivalsPage,
    about: renderAboutPage,
    contact: renderContactPage,
    wishlist: renderWishlistPage,
    cart: renderCartPage,
    checkout: renderCheckoutPage,
    profile: renderProfilePage,
    tracking: renderOrderTrackingPage,
    admin: renderAdminPage
  };

  const pageRenderer = pages[state.currentPage] || renderHomePage;
  pageContent.innerHTML = pageRenderer();

  bindPageHandlers();
}

function renderHomePage() {
  const featured = productCatalog.slice(0, 4);
  const categories = Object.entries(categoryMeta).slice(0, 6);

  return `
    <div class="container hero-section">
      <section class="hero-card">
        <div class="hero-content">
          <span class="hero-kicker">New Season Essentials</span>
          <h1>LEVEL UP YOUR GAME</h1>
          <p>Premium sports equipment and accessories for every athlete.</p>
          <div class="hero-actions">
            <button class="primary-btn" data-action="navigate" data-page="shop">Shop Now</button>
            <button class="secondary-btn" data-action="navigate" data-page="categories">Explore Categories</button>
          </div>
          <div class="hero-badge-group">
            <div class="hero-badge"><span>⚡</span><b>Fast Delivery</b></div>
            <div class="hero-badge"><span>🏆</span><b>Top Brands</b></div>
            <div class="hero-badge"><span>🔒</span><b>Secure Checkout</b></div>
          </div>
        </div>
        <div class="hero-visual">
          <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80" alt="sports equipment" />
        </div>
      </section>
    </div>

    <div class="container section-group">
      <div class="section-header">
        <div>
          <h2>Shop by Category</h2>
        </div>
        <button class="text-button" data-action="navigate" data-page="categories">View all</button>
      </div>
      <div class="categories-grid">
        ${categories.map(([name, info]) => `
          <article class="category-card" data-action="navigate" data-page="shop" data-category="${name}">
            <div class="category-icon">${info.icon}</div>
            <h3>${name}</h3>
            <ul>
              ${info.items.slice(0, 3).map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </article>
        `).join('')}
      </div>
    </div>

    <div class="container section-group">
      <div class="section-header">
        <div>
          <h2>Trending Picks</h2>
        </div>
        <button class="text-button" data-action="navigate" data-page="shop">See more</button>
      </div>
      <div class="product-grid">
        ${featured.map((product) => renderProductCard(product)).join('')}
      </div>
    </div>

    <div class="container section-group">
      <div class="section-header">
        <div>
          <h2>Why athletes choose SportsHub</h2>
        </div>
      </div>
      <div class="feature-grid">
        <div class="feature-card">
          <div class="category-icon">🏅</div>
          <h3>Curated Performance Gear</h3>
          <p>Top-tier gear chosen for performance, comfort and durability.</p>
        </div>
        <div class="feature-card">
          <div class="category-icon">🚚</div>
          <h3>Fast Nationwide Delivery</h3>
          <p>Timely dispatch and tracking for every order from our warehouse.</p>
        </div>
        <div class="feature-card">
          <div class="category-icon">💬</div>
          <h3>Expert Support</h3>
          <p>Get help from specialists on choosing the right sports essentials.</p>
        </div>
      </div>
    </div>
  `;
}

function renderShopPage() {
  const filteredProducts = getFilteredProducts();
  const brands = [...new Set(productCatalog.map((product) => product.brand))];
  const categories = ['all', ...Object.keys(categoryMeta)];
  const ratingOptions = ['all', 4, 4.5];
  const discounts = ['all', 10, 20, 30];

  return `
    <div class="container page-shell">
      <div class="hero-compact">
        <div class="banner-card">
          <div>
            <span class="hero-kicker">Sports essentials</span>
            <h2>Shop premium performance gear</h2>
          </div>
          <button class="secondary-btn" data-action="navigate" data-page="categories">Browse categories</button>
        </div>
      </div>

      <div class="section-group shop-layout">
        <aside class="filter-panel">
          <h3>Filters</h3>
          <div class="filters">
            <div class="filter-group">
              <label>Category</label>
              <select data-filter="category">
                ${categories.map((category) => `<option value="${category}" ${state.filters.category === category ? 'selected' : ''}>${category === 'all' ? 'All categories' : category}</option>`).join('')}
              </select>
            </div>
            <div class="filter-group">
              <label>Brand</label>
              <select data-filter="brand">
                <option value="all" ${state.filters.brand === 'all' ? 'selected' : ''}>All brands</option>
                ${brands.map((brand) => `<option value="${brand}" ${state.filters.brand === brand ? 'selected' : ''}>${brand}</option>`).join('')}
              </select>
            </div>
            <div class="filter-group">
              <label>Price range</label>
              <select data-filter="price">
                <option value="all" ${state.filters.price === 'all' ? 'selected' : ''}>All prices</option>
                <option value="under-2000" ${state.filters.price === 'under-2000' ? 'selected' : ''}>Under ₹2,000</option>
                <option value="2000-5000" ${state.filters.price === '2000-5000' ? 'selected' : ''}>₹2,000 – ₹5,000</option>
                <option value="5000-10000" ${state.filters.price === '5000-10000' ? 'selected' : ''}>₹5,000 – ₹10,000</option>
              </select>
            </div>
            <div class="filter-group">
              <label>Rating</label>
              <select data-filter="rating">
                <option value="all" ${state.filters.rating === 'all' ? 'selected' : ''}>All ratings</option>
                ${ratingOptions.filter((x) => x !== 'all').map((value) => `<option value="${value}" ${state.filters.rating === String(value) ? 'selected' : ''}>${value}+</option>`).join('')}
              </select>
            </div>
            <div class="filter-group">
              <label>Discount</label>
              <select data-filter="discount">
                <option value="all" ${state.filters.discount === 'all' ? 'selected' : ''}>All discounts</option>
                ${discounts.filter((x) => x !== 'all').map((value) => `<option value="${value}" ${state.filters.discount === String(value) ? 'selected' : ''}>${value}% +</option>`).join('')}
              </select>
            </div>
            <div class="filter-group">
              <label>Size</label>
              <select data-filter="size">
                <option value="all" ${state.filters.size === 'all' ? 'selected' : ''}>All sizes</option>
                <option value="M" ${state.filters.size === 'M' ? 'selected' : ''}>M</option>
                <option value="L" ${state.filters.size === 'L' ? 'selected' : ''}>L</option>
                <option value="8" ${state.filters.size === '8' ? 'selected' : ''}>8</option>
                <option value="9" ${state.filters.size === '9' ? 'selected' : ''}>9</option>
              </select>
            </div>
            <div class="filter-group">
              <label>Color</label>
              <select data-filter="color">
                <option value="all" ${state.filters.color === 'all' ? 'selected' : ''}>All colors</option>
                <option value="Black" ${state.filters.color === 'Black' ? 'selected' : ''}>Black</option>
                <option value="Blue" ${state.filters.color === 'Blue' ? 'selected' : ''}>Blue</option>
                <option value="Red" ${state.filters.color === 'Red' ? 'selected' : ''}>Red</option>
                <option value="Orange" ${state.filters.color === 'Orange' ? 'selected' : ''}>Orange</option>
              </select>
            </div>
            <div class="filter-group">
              <label>Availability</label>
              <select data-filter="availability">
                <option value="all" ${state.filters.availability === 'all' ? 'selected' : ''}>All</option>
                <option value="in-stock" ${state.filters.availability === 'in-stock' ? 'selected' : ''}>In stock</option>
                <option value="low-stock" ${state.filters.availability === 'low-stock' ? 'selected' : ''}>Low stock</option>
              </select>
            </div>
          </div>
        </aside>

        <div class="shop-content">
          <div class="shop-toolbar">
            <div class="shop-toolbar-left">
              <div class="keyword-box">
                <span>⌕</span>
                <input id="shopSearchInput" type="text" value="${escapeHtml(state.searchQuery)}" placeholder="Search products" />
              </div>
              <button class="primary-btn" data-action="search-products">Search</button>
            </div>
            <select id="sortSelect">
              <option value="recommended" ${state.sortBy === 'recommended' ? 'selected' : ''}>Recommended</option>
              <option value="low-high" ${state.sortBy === 'low-high' ? 'selected' : ''}>Price: Low to High</option>
              <option value="high-low" ${state.sortBy === 'high-low' ? 'selected' : ''}>Price: High to Low</option>
              <option value="best-rated" ${state.sortBy === 'best-rated' ? 'selected' : ''}>Best Rated</option>
              <option value="newest" ${state.sortBy === 'newest' ? 'selected' : ''}>Newest</option>
              <option value="biggest-discount" ${state.sortBy === 'biggest-discount' ? 'selected' : ''}>Biggest Discount</option>
            </select>
          </div>

          <div class="search-suggestions">
            ${state.popularSearches.map((q) => `<button class="suggestion-chip" data-action="search-suggestion" data-query="${q}">${q}</button>`).join('')}
          </div>

          <div class="product-grid">
            ${filteredProducts.length ? filteredProducts.map((product) => renderProductCard(product)).join('') : '<div class="info-card" style="grid-column:1/-1;">No products match your current filters.</div>'}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCategoriesPage() {
  return `
    <div class="container page-shell section-group">
      <div class="section-header">
        <div>
          <h2>Sports Categories</h2>
          <p>Explore equipment, accessories and performance essentials.</p>
        </div>
      </div>
      <div class="category-grid categories-grid">
        ${Object.entries(categoryMeta).map(([name, info]) => `
          <article class="category-card" data-action="navigate" data-page="shop" data-category="${name}">
            <div class="category-icon">${info.icon}</div>
            <h3>${name}</h3>
            <ul>
              ${info.items.map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

function renderOffersPage() {
  const offerProducts = productCatalog.slice(0, 6);

  return `
    <div class="container page-shell section-group">
      <div class="section-header">
        <div>
          <h2>Hot Deals & Offers</h2>
        </div>
      </div>
      <div class="deals-grid">
        ${offerProducts.map((product, index) => `
          <article class="offer-card">
            <div class="offer-status">
              <span class="pill warning">🔥 Flash Deal</span>
              <span class="countdown">${index + 1}h ${10 + index * 9}m left</span>
            </div>
            <img src="${product.image}" alt="${product.name}" />
            <h3>${product.name}</h3>
            <div class="price-stack">
              <span class="price-main">${getPriceLabel(getFinalPrice(product))}</span>
              <span class="price-old">${getPriceLabel(product.originalPrice)}</span>
            </div>
            <div class="badge-row">
              <span class="pill warning">${product.discount}% OFF</span>
              <span class="pill primary">${product.brand}</span>
            </div>
            <button class="primary-btn wide" data-action="add-to-cart" data-product-id="${product.id}">Grab Offer</button>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

function renderNewArrivalsPage() {
  const newest = productCatalog.slice(3, 8);
  return `
    <div class="container page-shell section-group">
      <div class="section-header">
        <div>
          <h2>New Arrivals</h2>
          <p>Fresh drops from the latest sports collections.</p>
        </div>
      </div>
      <div class="product-grid">
        ${newest.map((product) => renderProductCard(product)).join('')}
      </div>
    </div>
  `;
}

function renderAboutPage() {
  return `
    <div class="container page-shell section-group">
      <div class="section-header">
        <div>
          <h2>About SportsHub</h2>
          <p>Built to support athletes across every sport and level.</p>
        </div>
      </div>
      <div class="feature-grid">
        <div class="info-card">
          <h3>Our Mission</h3>
          <p>To make elite sports gear affordable, accessible and easy to discover.</p>
        </div>
        <div class="info-card">
          <h3>Our Promise</h3>
          <p>Top-quality products, transparent pricing and a frictionless purchase experience.</p>
        </div>
        <div class="info-card">
          <h3>Trusted by Athletes</h3>
          <p>Serving amateur players, clubs and professionals across cricket, football, tennis and fitness.</p>
        </div>
      </div>
    </div>
  `;
}

function renderContactPage() {
  return `
    <div class="container page-shell section-group">
      <div class="section-header">
        <div>
          <h2>Contact Us</h2>
          <p>Need help choosing equipment or tracking your order?</p>
        </div>
      </div>
      <div class="account-grid">
        <div class="info-card">
          <h3>Customer Support</h3>
          <ul>
            <li>Email: support@sportshub.com</li>
            <li>Phone: +91 8000 123 456</li>
            <li>Hours: 9:00 AM - 9:00 PM</li>
            <li>Address: SportsHub HQ, Bengaluru, India</li>
          </ul>
        </div>
        <div class="info-card">
          <h3>Send a Request</h3>
          <div class="form-stack">
            <label>Name <input type="text" placeholder="Your name" /></label>
            <label>Email <input type="email" placeholder="Your email" /></label>
            <label>Message <input type="text" placeholder="Tell us how we can help" /></label>
            <button class="primary-btn" data-action="contact-submit">Send Message</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderWishlistPage() {
  const items = productCatalog.filter((product) => state.wishlist.includes(product.id));

  return `
    <div class="container page-shell section-group">
      <div class="section-header">
        <div>
          <h2>Wishlist</h2>
          <p>Saved products and favorites you want to revisit.</p>
        </div>
      </div>
      <div class="product-grid">
        ${items.length ? items.map((product) => renderProductCard(product, true)).join('') : '<div class="info-card" style="grid-column:1/-1;">Your wishlist is empty.</div>'}
      </div>
    </div>
  `;
}

function renderCartPage() {
  const cartItems = state.cart.map((entry) => {
    const product = productCatalog.find((item) => item.id === entry.productId);
    return { ...entry, product };
  }).filter((entry) => entry.product);

  const subtotal = cartItems.reduce((sum, item) => sum + getFinalPrice(item.product) * item.qty, 0);
  const discount = cartItems.reduce((sum, item) => sum + item.product.originalPrice * (item.product.discount / 100) * item.qty, 0);
  const delivery = subtotal > 0 ? 199 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal - discount + delivery + tax;

  return `
    <div class="container page-shell section-group">
      <div class="section-header">
        <div>
          <h2>Shopping Cart</h2>
          <p>${cartItems.length} item(s) in your cart</p>
        </div>
      </div>

      <div class="shop-layout">
        <div>
          <div class="cart-list">
            ${cartItems.length ? cartItems.map((item) => `
              <div class="cart-item">
                <img src="${item.product.image}" alt="${item.product.name}" />
                <div class="cart-item-details">
                  <h3>${item.product.name}</h3>
                  <div class="cart-item-meta">
                    <span>Brand: ${item.product.brand}</span>
                    <span>Size: ${item.size}</span>
                    <span>Color: ${item.color}</span>
                  </div>
                  <div class="product-price">
                    <span class="price-main">${getPriceLabel(getFinalPrice(item.product))}</span>
                    <span class="price-old">${getPriceLabel(item.product.originalPrice)}</span>
                  </div>
                </div>
                <div class="cart-controls">
                  <div class="qty-adjust">
                    <button data-action="decrease-qty" data-product-id="${item.product.id}">−</button>
                    <span>${item.qty}</span>
                    <button data-action="increase-qty" data-product-id="${item.product.id}">+</button>
                  </div>
                  <div>
                    <button class="text-button" data-action="remove-from-cart" data-product-id="${item.product.id}">Remove</button>
                    <button class="text-button" data-action="wishlist-toggle" data-product-id="${item.product.id}">Wishlist</button>
                  </div>
                </div>
              </div>
            `).join('') : '<div class="info-card">Your cart is empty. Start shopping to add products.</div>'}
          </div>
        </div>

        <aside class="cart-summary">
          <h3>Order Summary</h3>
          <div class="summary-row"><span>Subtotal</span><span>${getPriceLabel(subtotal)}</span></div>
          <div class="summary-row"><span>Discount</span><span>-${getPriceLabel(discount)}</span></div>
          <div class="summary-row"><span>Delivery charge</span><span>${getPriceLabel(delivery)}</span></div>
          <div class="summary-row"><span>Tax</span><span>${getPriceLabel(tax)}</span></div>
          <div class="summary-row total"><span>Total amount</span><span>${getPriceLabel(total)}</span></div>

          <div class="coupon-box">
            <input id="couponInput" type="text" placeholder="Enter coupon" />
            <button class="primary-btn" data-action="apply-coupon">Apply</button>
          </div>

          <div class="card-actions" style="margin-top: 18px;">
            <button class="outline-btn" data-action="navigate" data-page="shop">Continue Shopping</button>
            <button class="primary-btn" data-action="navigate" data-page="checkout">Proceed to Checkout</button>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function renderCheckoutPage() {
  const selectedAddress = state.addresses.find((address) => address.default) || state.addresses[0];

  if (state.order && state.checkoutStep === 4) {
    return `
      <div class="container page-shell section-group">
        <div class="banner-card">
          <div>
            <span class="hero-kicker">Order status</span>
            <h2>Order Placed Successfully!</h2>
          </div>
        </div>
        <div class="section-group account-grid">
          <div class="info-card">
            <h3>Order Details</h3>
            <ul>
              <li>Order ID: ${state.order.id}</li>
              <li>Products: ${state.order.items}</li>
              <li>Total amount: ${getPriceLabel(state.order.total)}</li>
              <li>Delivery address: ${state.order.address}</li>
              <li>Estimated delivery date: ${state.order.deliveryDate}</li>
            </ul>
          </div>
          <div class="info-card">
            <h3>Next steps</h3>
            <div class="card-actions">
              <button class="primary-btn" data-action="navigate" data-page="tracking">Track Order</button>
              <button class="outline-btn" data-action="navigate" data-page="shop">Continue Shopping</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  const stepNames = ['Delivery Address', 'Delivery Method', 'Payment', 'Confirmation'];

  return `
    <div class="container page-shell section-group">
      <div class="section-header">
        <div>
          <h2>Checkout</h2>
          <p>Complete your secure purchase.</p>
        </div>
      </div>

      <div class="checkout-flow">
        <div class="stepper">
          ${stepNames.map((step, index) => `<span class="step ${state.checkoutStep === index + 1 ? 'active' : ''}">${index + 1}. ${step}</span>`).join('')}
        </div>

        ${state.checkoutStep === 1 ? `
          <div class="info-card form-stack">
            <h3>Step 1 - Delivery Address</h3>
            <div class="form-grid">
              <label>Full Name<input value="${state.user.name}" /></label>
              <label>Mobile Number<input value="${state.user.mobile}" /></label>
              <label>House/Building<input value="${selectedAddress.house}" /></label>
              <label>Street<input value="${selectedAddress.street}" /></label>
              <label>City<input value="${selectedAddress.city}" /></label>
              <label>State<input value="${selectedAddress.state}" /></label>
              <label>PIN Code<input value="${selectedAddress.pin}" /></label>
              <label>Country<input value="${selectedAddress.country}" /></label>
            </div>
            <div class="card-actions">
              <button class="outline-btn" data-action="save-address">Save Address</button>
              <button class="primary-btn" data-action="checkout-next">Next</button>
            </div>
          </div>
        ` : ''}

        ${state.checkoutStep === 2 ? `
          <div class="info-card form-stack">
            <h3>Step 2 - Delivery Method</h3>
            <label><input type="radio" name="delivery" checked /> Standard Delivery - 4-6 days</label>
            <label><input type="radio" name="delivery" /> Express Delivery - 2-3 days</label>
            <div class="card-actions">
              <button class="outline-btn" data-action="checkout-back">Back</button>
              <button class="primary-btn" data-action="checkout-next">Next</button>
            </div>
          </div>
        ` : ''}

        ${state.checkoutStep === 3 ? `
          <div class="info-card form-stack">
            <h3>Step 3 - Payment</h3>
            <label><input type="radio" name="payment" checked /> UPI</label>
            <label><input type="radio" name="payment" /> Credit Card</label>
            <label><input type="radio" name="payment" /> Debit Card</label>
            <label><input type="radio" name="payment" /> Net Banking</label>
            <label><input type="radio" name="payment" /> Cash on Delivery</label>
            <div class="card-actions">
              <button class="outline-btn" data-action="checkout-back">Back</button>
              <button class="primary-btn" data-action="place-order">Place Order</button>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderProfilePage() {
  const orders = [
    { id: '#SH1061', date: '12 Aug 2026', product: 'Aero Badminton Racket', amount: '₹4,599', status: 'Shipped' },
    { id: '#SH1062', date: '17 Aug 2026', product: 'Champion Football', amount: '₹3,299', status: 'Order Placed' }
  ];

  return `
    <div class="container page-shell section-group">
      <div class="section-header">
        <div>
          <h2>User Dashboard</h2>
        </div>
      </div>
      <div class="account-grid">
        <div class="info-card">
          <h3>My Profile</h3>
          <ul>
            <li>Name: ${state.user.name}</li>
            <li>Email: ${state.user.email}</li>
            <li>Mobile: ${state.user.mobile}</li>
          </ul>
          <button class="outline-btn wide" data-action="edit-profile">Edit profile</button>
        </div>
        <div class="info-card">
          <h3>Account Settings</h3>
          <ul>
            <li>Change password</li>
            <li>Notification preferences</li>
            <li>Logout</li>
          </ul>
          <button class="outline-btn wide" data-action="logout">Logout</button>
        </div>
      </div>

      <div class="section-group">
        <h3>My Orders</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Products</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${orders.map((order) => `
                <tr>
                  <td>${order.id}</td>
                  <td>${order.date}</td>
                  <td>${order.product}</td>
                  <td>${order.amount}</td>
                  <td><span class="status-chip ${order.status === 'Order Placed' ? 'pending' : ''}">${order.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-group">
        <h3>Saved Addresses</h3>
        <div class="account-grid">
          ${state.addresses.map((address) => `
            <div class="address-card">
              <h4>${address.name}</h4>
              <p>${address.house}, ${address.street}</p>
              <p>${address.city}, ${address.state} - ${address.pin}</p>
              <p>${address.country}</p>
              <div class="badge-row">
                ${address.default ? '<span class="pill primary">Default</span>' : ''}
              </div>
              <div class="card-actions">
                <button class="outline-btn" data-action="edit-address" data-address-id="${address.id}">Edit</button>
                <button class="outline-btn" data-action="delete-address" data-address-id="${address.id}">Delete</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderOrderTrackingPage() {
  const order = {
    id: '#SH1061',
    address: 'A-12, Skyline Villas, Bengaluru, Karnataka - 560001',
    product: 'Aero Badminton Racket',
    deliveryDate: '25 Aug 2026',
    status: 'Shipped'
  };

  const statuses = ['Order Placed', 'Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
  const currentIndex = statuses.indexOf(order.status);

  return `
    <div class="container page-shell section-group">
      <div class="section-header">
        <div>
          <h2>Track Order</h2>
          <p>Monitor your shipment in real time.</p>
        </div>
      </div>
      <div class="track-card">
        <h3>Order ID: ${order.id}</h3>
        <div class="product-meta-row">
          <span>Delivery address: ${order.address}</span>
          <span>Expected delivery: ${order.deliveryDate}</span>
        </div>
        <ul class="timeline">
          ${statuses.map((status, index) => `
            <li class="${index <= currentIndex ? 'completed' : ''}">${status}</li>
          `).join('')}
        </ul>
      </div>
    </div>
  `;
}

function renderAdminPage() {
  return `
    <div class="container page-shell section-group">
      <div class="section-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p>Manage inventory, orders and customer performance.</p>
        </div>
      </div>

      <div class="admin-grid">
        <div class="metric-card"><h3>Total Sales</h3><p>₹31,42,450</p></div>
        <div class="metric-card"><h3>Total Orders</h3><p>1,286</p></div>
        <div class="metric-card"><h3>Total Customers</h3><p>4,720</p></div>
        <div class="metric-card"><h3>Products</h3><p>248</p></div>
        <div class="metric-card"><h3>Low Stock</h3><p>18</p></div>
        <div class="metric-card"><h3>Revenue</h3><p>₹9.8L</p></div>
      </div>

      <div class="section-group">
        <h3>Recent Orders</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${state.adminOrders.map((order) => `
                <tr>
                  <td>${order.id}</td>
                  <td>${order.customer}</td>
                  <td>${order.product}</td>
                  <td>${order.amount}</td>
                  <td><span class="status-chip pending">${order.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderProductCard(product, isWishlistPage = false) {
  const finalPrice = getFinalPrice(product);
  const isWishlisted = state.wishlist.includes(product.id);

  return `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" />
        <button class="wishlist-btn" data-action="wishlist-toggle" data-product-id="${product.id}" aria-label="wishlist">${isWishlisted ? '♥' : '♡'}</button>
      </div>
      <div class="product-body">
        <div class="brand-line">
          <span class="pill primary">${product.brand}</span>
          <span class="badge-discount">${product.discount}% OFF</span>
        </div>
        <h3>${product.name}</h3>
        <div class="rating-row">
          <span class="star">★★★★★</span>
          <span>${product.rating}</span>
          <span>(${product.reviews} reviews)</span>
        </div>
        <div class="product-price">
          <span class="price-main">${getPriceLabel(finalPrice)}</span>
          <span class="price-old">${getPriceLabel(product.originalPrice)}</span>
        </div>
        <div class="card-actions">
          <button class="primary-btn" data-action="add-to-cart" data-product-id="${product.id}">Add to Cart</button>
          <button class="outline-btn" data-action="quick-view" data-product-id="${product.id}">Quick View</button>
        </div>
      </div>
    </article>
  `;
}

function bindPageHandlers() {
  document.querySelectorAll('[data-action="navigate"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.currentPage = button.dataset.page || 'home';
      renderPage();
      renderHeader();
    });
  });

  document.querySelectorAll('[data-action="add-to-cart"]').forEach((button) => {
    button.addEventListener('click', () => addToCart(Number(button.dataset.productId)));
  });

  document.querySelectorAll('[data-action="quick-view"]').forEach((button) => {
    button.addEventListener('click', () => openProductModal(Number(button.dataset.productId)));
  });

  document.querySelectorAll('[data-action="wishlist-toggle"]').forEach((button) => {
    button.addEventListener('click', () => toggleWishlist(Number(button.dataset.productId)));
  });

  document.querySelectorAll('[data-action="search-suggestion"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.searchQuery = button.dataset.query;
      state.currentPage = 'shop';
      renderPage();
      renderHeader();
    });
  });

  document.querySelectorAll('[data-action="search-products"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.searchQuery = document.getElementById('shopSearchInput')?.value || '';
      state.currentPage = 'shop';
      renderPage();
      renderHeader();
    });
  });

  document.querySelectorAll('[data-action="decrease-qty"]').forEach((button) => {
    button.addEventListener('click', () => updateCartQuantity(Number(button.dataset.productId), -1));
  });

  document.querySelectorAll('[data-action="increase-qty"]').forEach((button) => {
    button.addEventListener('click', () => updateCartQuantity(Number(button.dataset.productId), 1));
  });

  document.querySelectorAll('[data-action="remove-from-cart"]').forEach((button) => {
    button.addEventListener('click', () => removeFromCart(Number(button.dataset.productId)));
  });

  document.querySelectorAll('[data-action="apply-coupon"]').forEach((button) => {
    button.addEventListener('click', applyCoupon);
  });

  document.querySelectorAll('[data-action="logout"]').forEach((button) => {
    button.addEventListener('click', logout);
  });

  document.querySelectorAll('[data-action="checkout-next"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.checkoutStep = Math.min(4, state.checkoutStep + 1);
      renderPage();
    });
  });

  document.querySelectorAll('[data-action="checkout-back"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.checkoutStep = Math.max(1, state.checkoutStep - 1);
      renderPage();
    });
  });

  document.querySelectorAll('[data-action="place-order"]').forEach((button) => {
    button.addEventListener('click', placeOrder);
  });

  document.querySelectorAll('[data-action="save-address"]').forEach((button) => {
    button.addEventListener('click', saveAddress);
  });

  document.querySelectorAll('[data-action="edit-profile"]').forEach((button) => {
    button.addEventListener('click', () => showToast('Profile editor opened.'));
  });

  document.querySelectorAll('[data-action="contact-submit"]').forEach((button) => {
    button.addEventListener('click', () => showToast('Your message has been sent.'));
  });

  document.querySelectorAll('[data-action="delete-address"]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.addressId);
      state.addresses = state.addresses.filter((address) => address.id !== id);
      renderPage();
    });
  });

  document.querySelectorAll('[data-filter]').forEach((select) => {
    select.addEventListener('change', (event) => {
      const key = event.target.dataset.filter;
      state.filters[key] = event.target.value;
      renderPage();
    });
  });

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (event) => {
      state.sortBy = event.target.value;
      renderPage();
    });
  }

  const headerSearch = document.getElementById('headerSearch');
  if (headerSearch) {
    headerSearch.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        state.searchQuery = headerSearch.value.trim();
        if (state.searchQuery) {
          state.recentSearches.unshift(state.searchQuery);
          state.currentPage = 'shop';
          renderPage();
        }
      }
    });
  }

  const mobileMenu = document.querySelector('.mobile-menu');
  if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
      document.querySelector('.main-nav').classList.toggle('mobile-visible');
    });
  }
}

function getFilteredProducts() {
  let products = [...productCatalog];

  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    products = products.filter((product) =>
      product.name.toLowerCase().includes(q) ||
      product.brand.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q)
    );
  }

  const { category, brand, price, rating, discount, size, color, availability } = state.filters;

  if (category !== 'all') products = products.filter((product) => product.category === category);
  if (brand !== 'all') products = products.filter((product) => product.brand === brand);
  if (price !== 'all') {
    products = products.filter((product) => {
      const finalPrice = getFinalPrice(product);
      if (price === 'under-2000') return finalPrice < 2000;
      if (price === '2000-5000') return finalPrice >= 2000 && finalPrice <= 5000;
      if (price === '5000-10000') return finalPrice > 5000 && finalPrice <= 10000;
      return true;
    });
  }
  if (rating !== 'all') {
    products = products.filter((product) => product.rating >= Number(rating));
  }
  if (discount !== 'all') {
    products = products.filter((product) => product.discount >= Number(discount));
  }
  if (size !== 'all') {
    products = products.filter((product) => product.sizes.includes(size));
  }
  if (color !== 'all') {
    products = products.filter((product) => product.colors.includes(color));
  }
  if (availability !== 'all') {
    products = products.filter((product) => availability === 'in-stock' ? product.stock > 10 : product.stock <= 10);
  }

  switch (state.sortBy) {
    case 'low-high':
      products.sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
      break;
    case 'high-low':
      products.sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
      break;
    case 'best-rated':
      products.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      products.sort((a, b) => b.id - a.id);
      break;
    case 'biggest-discount':
      products.sort((a, b) => b.discount - a.discount);
      break;
    default:
      products.sort((a, b) => b.rating * 10 + b.reviews - (a.rating * 10 + a.reviews));
      break;
  }

  return products;
}

function addToCart(productId) {
  const product = productCatalog.find((item) => item.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.productId === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ productId, qty: 1, size: product.sizes[0], color: product.colors[0] });
  }

  updateCartBadge();
  showToast(`${product.name} added to cart.`);
}

function updateCartBadge() {
  const cartBadge = document.getElementById('cartBadge');
  if (cartBadge) {
    cartBadge.textContent = String(state.cart.reduce((sum, item) => sum + item.qty, 0));
  }
}

function toggleWishlist(productId) {
  if (state.wishlist.includes(productId)) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
    showToast('Removed from wishlist.');
  } else {
    state.wishlist.push(productId);
    showToast('Added to wishlist.');
  }
  renderPage();
}

function updateCartQuantity(productId, delta) {
  const item = state.cart.find((entry) => entry.productId === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((entry) => entry.productId !== productId);
  }

  renderPage();
  updateCartBadge();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((entry) => entry.productId !== productId);
  renderPage();
  updateCartBadge();
}

function applyCoupon() {
  const couponInput = document.getElementById('couponInput');
  const code = couponInput?.value.trim().toUpperCase();
  const validCoupons = {
    SPORT10: 0.1,
    WELCOME20: 0.2
  };

  if (!code || !validCoupons[code]) {
    showToast('Invalid or expired coupon code.');
    return;
  }

  const cartItems = state.cart.map((item) => {
    const product = productCatalog.find((entry) => entry.id === item.productId);
    return product ? getFinalPrice(product) * item.qty : 0;
  }).reduce((sum, value) => sum + value, 0);

  const discountValue = cartItems * validCoupons[code];
  showToast(`Coupon applied successfully. Discount: ${getPriceLabel(discountValue)}`);
}

function openProductModal(productId) {
  const product = productCatalog.find((item) => item.id === productId);
  if (!product) return;

  const modal = document.getElementById('productModal');
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');

  modal.innerHTML = `
    <div class="modal-panel">
      <button class="close-modal" data-action="close-modal" aria-label="Close">×</button>
      <div class="product-detail-layout">
        <div class="gallery-grid">
          ${product.gallery.map((src) => `<img src="${src}" alt="${product.name}" />`).join('')}
        </div>
        <div class="product-detail-info">
          <div>
            <span class="pill primary">${product.brand}</span>
            <h2>${product.name}</h2>
            <div class="product-meta-row">
              <div class="rating-inline"><span class="star">★★★★★</span> ${product.rating}</div>
              <span>${product.reviews} Reviews</span>
              <span>${product.stockStatus}</span>
            </div>
          </div>

          <div class="product-detail-price">
            <span class="price-main">${getPriceLabel(getFinalPrice(product))}</span>
            <span class="price-old">${getPriceLabel(product.originalPrice)}</span>
            <span class="badge-discount">${product.discount}% OFF</span>
          </div>

          <p>${product.description}</p>

          <div class="product-info-grid">
            <div><strong>Material</strong><br>${product.material}</div>
            <div><strong>Weight</strong><br>${product.weight}</div>
            <div><strong>Dimensions</strong><br>${product.dimensions}</div>
            <div><strong>Warranty</strong><br>${product.warranty}</div>
          </div>

          <div>
            <strong>Available sizes</strong>
            <div class="variant-row" style="margin-top: 10px;">
              ${product.sizes.map((size) => `<button class="variant-chip">${size}</button>`).join('')}
            </div>
          </div>

          <div>
            <strong>Available colors</strong>
            <div class="variant-row" style="margin-top: 10px;">
              ${product.colors.map((color) => `<button class="variant-chip">${color}</button>`).join('')}
            </div>
          </div>

          <div class="qty-row">
            <strong>Quantity</strong>
            <div class="qty-box">
              <button data-action="minus-qty-modal">−</button>
              <span id="modalQty">1</span>
              <button data-action="plus-qty-modal">+</button>
            </div>
          </div>

          <div class="modal-actions">
            <button class="primary-btn" data-action="add-to-cart" data-product-id="${product.id}">Add to Cart</button>
            <button class="outline-btn" data-action="buy-now" data-product-id="${product.id}">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.querySelector('[data-action="close-modal"]').addEventListener('click', closeModal);
  document.querySelector('[data-action="buy-now"]').addEventListener('click', () => {
    addToCart(product.id);
    state.currentPage = 'checkout';
    renderPage();
    closeModal();
  });

  document.querySelector('[data-action="plus-qty-modal"]').addEventListener('click', () => {
    const qty = Number(document.getElementById('modalQty').textContent || 1);
    document.getElementById('modalQty').textContent = String(Math.min(qty + 1, 99));
  });

  document.querySelector('[data-action="minus-qty-modal"]').addEventListener('click', () => {
    const qty = Number(document.getElementById('modalQty').textContent || 1);
    document.getElementById('modalQty').textContent = String(Math.max(qty - 1, 1));
  });

  document.querySelectorAll('[data-action="add-to-cart"]').forEach((button) => {
    button.addEventListener('click', () => addToCart(Number(button.dataset.productId)));
  });
}

function closeModal() {
  const modal = document.getElementById('productModal');
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

function saveAddress() {
  showToast('Address saved successfully.');
}

function placeOrder() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = productCatalog.find((entry) => entry.id === item.productId);
    return sum + (product ? getFinalPrice(product) * item.qty : 0);
  }, 0);

  state.order = {
    id: '#SH' + Math.floor(1000 + Math.random() * 9000),
    items: state.cart.map((item) => productCatalog.find((product) => product.id === item.productId)?.name || 'Product').join(', '),
    total: subtotal,
    address: `${state.addresses[0]?.house || 'Address'}, ${state.addresses[0]?.city || 'City'}`,
    deliveryDate: '25 Aug 2026'
  };

  state.checkoutStep = 4;
  state.cart = [];
  renderPage();
  updateCartBadge();
  showToast('Order placed successfully!');
}

function logout() {
  state.isLoggedIn = false;
  state.currentPage = 'home';
  renderApp();
  showToast('You have been logged out.');
}

function setupAuthForms() {
  document.getElementById('loginForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('loginIdentifier').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!email || !password) {
      showToast('Please enter your email/mobile and password.');
      return;
    }

    const isAdmin = email.toLowerCase() === 'admin@sportshub.com' && password === 'admin123';
    state.user = isAdmin
      ? { name: 'Admin User', email, mobile: '+91 99999 00001', role: 'admin' }
      : { name: 'Aarav Singh', email: email, mobile: '+91 98765 43210', role: 'customer' };
    state.isLoggedIn = true;
    state.currentPage = isAdmin ? 'admin' : 'home';
    renderApp();
    showToast(isAdmin ? 'Admin login successful.' : 'Login successful.');
  });

  document.getElementById('signupForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value.trim();
    const confirm = document.getElementById('signupConfirmPassword').value.trim();

    if (!name || !email || !password || !confirm) {
      showToast('Please complete all signup fields.');
      return;
    }

    if (password !== confirm) {
      showToast('Passwords do not match.');
      return;
    }

    state.user = { name, email, mobile: document.getElementById('signupMobile').value.trim(), role: 'customer' };
    state.isLoggedIn = true;
    state.currentPage = 'home';
    renderApp();
    showToast('Account created and logged in.');
  });

  document.getElementById('showSignupBtn').addEventListener('click', () => {
    document.getElementById('loginView').classList.remove('active');
    document.getElementById('signupView').classList.add('active');
  });

  document.getElementById('showLoginBtn').addEventListener('click', () => {
    document.getElementById('signupView').classList.remove('active');
    document.getElementById('loginView').classList.add('active');
  });

  document.getElementById('forgotPasswordBtn').addEventListener('click', () => {
    showToast('Password reset link sent to your email.');
  });

  document.getElementById('googleAuthBtn').addEventListener('click', () => {
    state.isLoggedIn = true;
    state.user = { name: 'Google User', email: 'googleuser@gmail.com', mobile: '+91 90000 11111', role: 'customer' };
    state.currentPage = 'home';
    renderApp();
    showToast('Google sign-in started successfully.');
  });

  document.querySelectorAll('.toggle-password').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.target);
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      button.textContent = isPassword ? 'Hide' : 'Show';
    });
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

window.addEventListener('DOMContentLoaded', () => {
  setupAuthForms();
  renderApp();
  updateCartBadge();
});
