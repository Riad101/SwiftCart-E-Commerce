const API_BASE = "https://fakestoreapi.com/products";

let allProducts = [];
let allCategories = [];
let currentCategory = "all";
let cartCount = 0;

const pexelsImages = {
  "men's clothing": [
    "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=900"
  ],
  "women's clothing": [
    "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/1852382/pexels-photo-1852382.jpeg?auto=compress&cs=tinysrgb&w=900"
  ],
  jewelery: [
    "https://images.pexels.com/photos/10983783/pexels-photo-10983783.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/248077/pexels-photo-248077.jpeg?auto=compress&cs=tinysrgb&w=900"
  ],
  electronics: [
    "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=900"
  ],
  fallback: [
    "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/6214476/pexels-photo-6214476.jpeg?auto=compress&cs=tinysrgb&w=900"
  ]
};

function getById(id) {
  return document.getElementById(id);
}

function titleCase(text) {
  const words = text.split(" ");
  const finalWords = [];

  for (let i = 0; i < words.length; i++) {
    const oneWord = words[i];
    if (oneWord.length === 0) {
      finalWords.push(oneWord);
    } else {
      finalWords.push(oneWord[0].toUpperCase() + oneWord.slice(1));
    }
  }

  return finalWords.join(" ");
}

function formatPrice(price) {
  return "$" + Number(price).toFixed(2);
}

function getRating(product) {
  if (product.rating && product.rating.rate) {
    return product.rating.rate;
  }
  return 0;
}

function getRatingCount(product) {
  if (product.rating && product.rating.count) {
    return product.rating.count;
  }
  return 0;
}

function getProductImage(product, index) {
  const images = pexelsImages[product.category] || pexelsImages.fallback;
  const position = index % images.length;
  return images[position];
}

function renderStars(rate) {
  const rounded = Math.round(rate);
  let stars = "";

  for (let i = 0; i < rounded; i++) {
    stars += "★";
  }

  for (let i = rounded; i < 5; i++) {
    stars += "☆";
  }

  return stars;
}

function updateYear() {
  const yearText = getById("currentYear");
  if (yearText) {
    yearText.innerText = new Date().getFullYear();
  }
}

function updateCartCount() {
  const cart = getById("cartCount");
  if (cart) {
    cart.innerText = cartCount;
  }
}

function addToCart() {
  cartCount = cartCount + 1;
  updateCartCount();
}

function createProductCard(product, index) {
  const imageUrl = getProductImage(product, index);
  const rate = getRating(product);
  const rateCount = getRatingCount(product);

  return `
    <article class="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
      <div class="relative h-52 overflow-hidden bg-slate-100">
        <img src="${imageUrl}" alt="${product.title}" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
        <span class="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700">${titleCase(product.category)}</span>
      </div>
      <div class="flex grow flex-col p-4">
        <h3 class="line-clamp-2 min-h-[3rem] text-sm font-semibold text-slate-800">${product.title}</h3>
        <div class="mt-2 flex items-center justify-between text-xs">
          <span class="font-semibold text-amber-500">${renderStars(rate)}</span>
          <span class="text-slate-500">${rate.toFixed(1)} / 5</span>
        </div>
        <div class="mt-3 flex items-center justify-between">
          <p class="text-lg font-bold text-slate-900">${formatPrice(product.price)}</p>
          <p class="text-xs text-slate-500">${rateCount} reviews</p>
        </div>
        <div class="mt-4 grid grid-cols-2 gap-2">
          <button onclick="openProductDetails(${product.id})" type="button" class="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-200">
            <i class="fa-solid fa-eye"></i>
            Details
          </button>
          <button onclick="addToCart()" type="button" class="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[linear-gradient(90deg,#4f46e5_0%,#4338ca_100%)] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-110">
            <i class="fa-solid fa-cart-plus"></i>
            Add
          </button>
        </div>
      </div>
    </article>
  `;
}

function displayTopRated(products) {
  const container = getById("topRatedGrid");
  if (!container) {
    return;
  }

  const sorted = products.slice().sort(function (a, b) {
    return getRating(b) - getRating(a);
  });

  const topThree = sorted.slice(0, 3);
  let html = "";

  for (let i = 0; i < topThree.length; i++) {
    html += createProductCard(topThree[i], i);
  }

  container.innerHTML = html;
}

function displayProducts(products) {
  const productGrid = getById("productGrid");
  const meta = getById("productMeta");

  if (!productGrid) {
    return;
  }

  if (products.length === 0) {
    productGrid.innerHTML = `
      <div class="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <p class="text-sm font-medium text-slate-600">No products found in this category.</p>
      </div>
    `;

    if (meta) {
      meta.innerText = "0 products";
    }

    return;
  }

  let html = "";
  for (let i = 0; i < products.length; i++) {
    html += createProductCard(products[i], i);
  }

  productGrid.innerHTML = html;

  if (meta) {
    if (currentCategory === "all") {
      meta.innerText = products.length + " products in all categories";
    } else {
      meta.innerText = products.length + " products in " + currentCategory;
    }
  }
}

function displayCategoryButtons(categories) {
  const categoryBox = getById("categoryFilters");
  if (!categoryBox) {
    return;
  }

  const allData = ["all"].concat(categories);
  let html = "";

  for (let i = 0; i < allData.length; i++) {
    const category = allData[i];
    let btnClass = "rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-700";

    if (category === currentCategory) {
      btnClass = "rounded-full bg-brand-500 px-4 py-2 text-xs font-semibold text-white";
    }

    html += `<button type="button" data-category="${category}" class="${btnClass}">${titleCase(category)}</button>`;
  }

  categoryBox.innerHTML = html;
}

function showProductsLoading() {
  const productGrid = getById("productGrid");
  if (!productGrid) {
    return;
  }

  let html = "";
  for (let i = 0; i < 8; i++) {
    html += `
      <article class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
        <div class="h-44 animate-pulse bg-slate-200"></div>
        <div class="space-y-3 p-4">
          <div class="h-4 w-2/3 animate-pulse rounded bg-slate-200"></div>
          <div class="h-3 w-full animate-pulse rounded bg-slate-200"></div>
          <div class="h-3 w-5/6 animate-pulse rounded bg-slate-200"></div>
        </div>
      </article>
    `;
  }

  productGrid.innerHTML = html;
}

function loadProductsByCategory(category) {
  currentCategory = category;
  displayCategoryButtons(allCategories);
  showProductsLoading();

  if (category === "all") {
    displayProducts(allProducts);
    return;
  }

  fetch(API_BASE + "/category/" + encodeURIComponent(category))
    .then(function (res) {
      return res.json();
    })
    .then(function (products) {
      displayProducts(products);
    })
    .catch(function () {
      const meta = getById("productMeta");
      const productGrid = getById("productGrid");

      if (meta) {
        meta.innerText = "Failed to load products";
      }

      if (productGrid) {
        productGrid.innerHTML = `
          <div class="col-span-full rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-sm text-red-600">
            Could not fetch products for this category. Please try again.
          </div>
        `;
      }
    });
}

function openProductDetails(id) {
  const modal = getById("productModal");
  const content = getById("modalContent");

  if (!modal || !content) {
    return;
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  content.innerHTML = "Loading product details...";
  document.body.classList.add("overflow-hidden");

  fetch(API_BASE + "/" + id)
    .then(function (res) {
      return res.json();
    })
    .then(function (product) {
      const image = getProductImage(product, Number(id));
      const rate = getRating(product);

      content.innerHTML = `
        <div class="grid gap-6 md:grid-cols-2">
          <div class="overflow-hidden rounded-xl bg-slate-100">
            <img src="${image}" alt="${product.title}" class="h-full w-full object-cover" />
          </div>
          <div>
            <p class="mb-2 inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">${titleCase(product.category)}</p>
            <h4 class="text-xl font-bold text-slate-900">${product.title}</h4>
            <p class="mt-2 text-sm text-amber-500">${renderStars(rate)} <span class="text-slate-500">(${rate.toFixed(1)}/5)</span></p>
            <p class="mt-3 text-2xl font-bold text-slate-900">${formatPrice(product.price)}</p>
            <p class="mt-4 leading-relaxed text-slate-600">${product.description}</p>
            <button onclick="addToCart()" type="button" class="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[linear-gradient(90deg,#4f46e5_0%,#4338ca_100%)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110">
              <i class="fa-solid fa-cart-plus"></i>
              Add to Cart
            </button>
          </div>
        </div>
      `;
    })
    .catch(function () {
      content.innerHTML = '<p class="rounded-lg bg-red-50 p-4 text-red-600">Failed to load product details.</p>';
    });
}

function closeModal() {
  const modal = getById("productModal");
  if (!modal) {
    return;
  }

  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
}

function setupCategoryFilterClick() {
  const categoryBox = getById("categoryFilters");
  if (!categoryBox) {
    return;
  }

  categoryBox.addEventListener("click", function (event) {
    const button = event.target.closest("[data-category]");
    if (!button) {
      return;
    }

    const category = button.getAttribute("data-category");
    if (!category) {
      return;
    }

    loadProductsByCategory(category);
  });
}

function setupMobileMenu() {
  const menuBtn = getById("mobileMenuBtn");
  const menu = getById("mobileMenu");

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      menu.classList.toggle("hidden");
    });

    menu.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        menu.classList.add("hidden");
      }
    });
  }
}

function setupNewsletter() {
  const form = getById("newsletterForm");
  const message = getById("newsletterMessage");
  const emailInput = getById("email");

  if (!form) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!emailInput || emailInput.value.trim() === "") {
      if (message) {
        message.innerText = "Please enter a valid email address.";
        message.className = "text-sm text-red-600";
      }
      return;
    }

    if (message) {
      message.innerText = "Subscribed successfully: " + emailInput.value.trim();
      message.className = "text-sm text-emerald-600";
    }

    form.reset();
  });
}

function setupModalClose() {
  const modal = getById("productModal");
  const closeBtn = getById("closeModal");

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

function loadAllProducts() {
  fetch(API_BASE)
    .then(function (res) {
      return res.json();
    })
    .then(function (products) {
      allProducts = products;
      displayTopRated(products);

      const productGrid = getById("productGrid");
      if (productGrid) {
        displayProducts(products);
      }
    })
    .catch(function () {
      const topRatedGrid = getById("topRatedGrid");
      const productGrid = getById("productGrid");
      const meta = getById("productMeta");

      if (topRatedGrid) {
        topRatedGrid.innerHTML = `
          <div class="col-span-full rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-sm text-red-600">
            Failed to load top-rated products.
          </div>
        `;
      }

      if (meta) {
        meta.innerText = "Failed to load products";
      }

      if (productGrid) {
        productGrid.innerHTML = `
          <div class="col-span-full rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-sm text-red-600">
            Could not fetch product data from the API.
          </div>
        `;
      }
    });
}

function loadAllCategories() {
  const categoryBox = getById("categoryFilters");
  if (!categoryBox) {
    return;
  }

  fetch(API_BASE + "/categories")
    .then(function (res) {
      return res.json();
    })
    .then(function (categories) {
      allCategories = categories;
      displayCategoryButtons(categories);
    })
    .catch(function () {
      categoryBox.innerHTML = '<p class="text-sm text-red-600">Failed to load categories.</p>';
    });
}

function init() {
  updateYear();
  updateCartCount();

  setupMobileMenu();
  setupCategoryFilterClick();
  setupNewsletter();
  setupModalClose();

  showProductsLoading();
  loadAllProducts();
  loadAllCategories();
}

init();
