// Needs data.js (allProducts) to be loaded first

var categoryLabels = {
  beautyProducts: "Beauty Products",
  homeAppliance: "Home Appliances",
  accessories: "Accessories",
  gadgets: "Gadgets",
  clothing: "Clothing",
};

var productContainer = document.getElementById("productContainer");
var searchInput = document.getElementById("searchInput");
var productMenu = document.getElementById("productMenu");
var categoryMenu = document.getElementById("categoryMenu");
var sidebar = document.getElementById("sidebar");
var resultInfo = document.getElementById("resultInfo");
var currentBrand = ""; // brand chosen in the sidebar ("" = all brands)

function esc(text) {
  return String(text).replace(/[&<>"']/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c];
  });
}

// "skinCare" -> "Skin Care"
function niceName(text) {
  return text.replace(/([A-Z])/g, " $1").replace(/^./, function (c) {
    return c.toUpperCase();
  });
}

function money(n) {
  return "Rs. " + n.toLocaleString("en-PK");
}

// Give every product a number (used by the cart)
var productList = [];
var idOf = new Map();
for (let p in allProducts) {
  for (let c in allProducts[p]) {
    for (let b in allProducts[p][c]) {
      for (let i in allProducts[p][c][b]) {
        let item = allProducts[p][c][b][i];
        idOf.set(item, productList.length);
        productList.push(item);
      }
    }
  }
}

/* ---------- Cards ---------- */
function cardHTML(item, brand) {
  return `
    <div class="col">
      <div class="card h-100 border-0 shadow-sm product-card">
        <img src="${esc(item.src)}" class="card-img-top product-img" alt="${esc(item.name)}" loading="lazy">
        <div class="card-body">
          <span class="badge text-bg-success text-capitalize mb-2">${esc(brand)}</span>
          <h5 class="card-title h6 card-title-clamp">${esc(item.name)}</h5>
          <p class="card-text text-muted small card-text-clamp">${esc(item.description)}</p>
        </div>
        <div class="card-footer bg-white border-0 pb-3 d-flex justify-content-between align-items-center">
          <span class="price-tag fw-bold">${money(Number(item.price))}</span>
          <button type="button" class="btn btn-success btn-sm" data-add="${idOf.get(item)}">Add To Cart</button>
        </div>
      </div>
    </div>`;
}

/* ---------- Show products (product type + category + brand + search) ---------- */
function showProducts() {
  var searchText = searchInput.value.trim().toLowerCase();
  var html = "";
  var count = 0;

  for (let p in allProducts) {
    if (productMenu.value && p !== productMenu.value) continue;
    let cards = "";

    for (let c in allProducts[p]) {
      if (categoryMenu.value && c !== categoryMenu.value) continue;
      for (let b in allProducts[p][c]) {
        if (currentBrand && b !== currentBrand) continue;
        for (let i in allProducts[p][c][b]) {
          let item = allProducts[p][c][b][i];
          let text = (item.name + " " + b + " " + c).toLowerCase();
          if (text.indexOf(searchText) === -1) continue;
          cards += cardHTML(item, b);
          count++;
        }
      }
    }

    if (cards) {
      let title = categoryLabels[p] || p;
      if (categoryMenu.value) title += " / " + niceName(categoryMenu.value);
      html += `
        <section id="${p}" class="mb-5">
          <h2 class="h3 fw-bold mb-4 section-title">${title}</h2>
          <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xxl-4 g-4">${cards}</div>
        </section>`;
    }
  }

  productContainer.innerHTML =
    html ||
    '<div class="alert alert-warning text-center">No products found.</div>';
  resultInfo.textContent = count + (count === 1 ? " product" : " products");
}

/* ---------- Sidebar: brands of the chosen category ---------- */
function renderSidebar() {
  if (!categoryMenu.value) {
    sidebar.classList.add("d-none");
    return;
  }
  var html =
    '<div class="sidebar-box card border-0 shadow-sm p-3"><h6 class="fw-bold mb-3">Brands</h6><div class="d-grid gap-2">';
  var brands = [""].concat(
    Object.keys(allProducts[productMenu.value][categoryMenu.value]),
  );
  brands.forEach(function (b) {
    var style = b === currentBrand ? "btn-success" : "btn-outline-success";
    html += `<button type="button" class="btn ${style} text-capitalize" data-brand="${esc(b)}">${b ? esc(b) : "All Brands"}</button>`;
  });
  html += "</div></div>";
  sidebar.innerHTML = html;
  sidebar.classList.remove("d-none");
}

/* ---------- 1st dropdown: product types ---------- */
function fillProductMenu() {
  productMenu.innerHTML = '<option value="">All Products</option>';
  for (let p in allProducts) {
    productMenu.innerHTML += `<option value="${p}">${categoryLabels[p] || niceName(p)}</option>`;
  }
}

/* ---------- 2nd dropdown: categories of the chosen product type ---------- */
function productChange() {
  categoryMenu.innerHTML = '<option value="">All Categories</option>';
  for (let c in allProducts[productMenu.value]) {
    categoryMenu.innerHTML += `<option value="${c}">${niceName(c)}</option>`;
  }
  categoryMenu.value = "";
  currentBrand = "";
  renderSidebar();
  showProducts();
}

function filterProducts() {
  currentBrand = "";
  renderSidebar();
  showProducts();
}

function filterBrands(brand) {
  currentBrand = brand;
  renderSidebar();
  showProducts();
}

function resetFilters() {
  productMenu.value = "";
  searchInput.value = "";
  productChange();
}

/* ---------- Cart ---------- */
var cartItems = document.getElementById("cartItems");
var cartTotal = document.getElementById("cartTotal");
var cartCount = document.getElementById("cartCount");
var cart = {}; // { productNumber: quantity }
try {
  cart = JSON.parse(localStorage.getItem("bazarCart")) || {};
} catch (e) {
  cart = {};
}

function renderCart() {
  var html = "";
  var total = 0;
  var count = 0;

  for (let id in cart) {
    let item = productList[id];
    if (!item) continue;
    total += Number(item.price) * cart[id];
    count += cart[id];
    html += `
      <div class="d-flex justify-content-between align-items-center border-bottom py-2">
        <div class="me-2">
          <div class="fw-semibold small">${esc(item.name)}</div>
          <small class="text-muted">${money(Number(item.price))} x ${cart[id]}</small>
        </div>
        <div class="btn-group btn-group-sm" role="group" aria-label="Quantity">
          <button type="button" class="btn btn-outline-secondary" data-dec="${id}" aria-label="Remove one">-</button>
          <button type="button" class="btn btn-outline-secondary" data-inc="${id}" aria-label="Add one">+</button>
        </div>
      </div>`;
  }

  cartItems.innerHTML = html || '<p class="text-muted">Your cart is empty.</p>';
  cartTotal.textContent = money(total);
  cartCount.textContent = count;
}

function changeQty(id, change) {
  cart[id] = (cart[id] || 0) + change;
  if (cart[id] <= 0) delete cart[id];
  try {
    localStorage.setItem("bazarCart", JSON.stringify(cart));
  } catch (e) {}
  renderCart();
}

/* ---------- Events ---------- */
productMenu.addEventListener("change", productChange);
categoryMenu.addEventListener("change", filterProducts);
sidebar.addEventListener("click", function (e) {
  var btn = e.target.closest("[data-brand]");
  if (btn) filterBrands(btn.dataset.brand);
});
productContainer.addEventListener("click", function (e) {
  var btn = e.target.closest("[data-add]");
  if (btn) changeQty(btn.dataset.add, 1);
});
cartItems.addEventListener("click", function (e) {
  var inc = e.target.closest("[data-inc]");
  var dec = e.target.closest("[data-dec]");
  if (inc) changeQty(inc.dataset.inc, 1);
  if (dec) changeQty(dec.dataset.dec, -1);
});
document.getElementById("resetBtn").addEventListener("click", resetFilters);
searchInput.addEventListener("input", showProducts);
document.getElementById("searchForm").addEventListener("submit", function (e) {
  e.preventDefault();
  showProducts();
});

/* ---------- Start ---------- */
fillProductMenu();
showProducts();
renderCart();
