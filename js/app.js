
"use strict";

// =========================================
// THREAD & CO. BOUTIQUE
// Storefront and checkout functionality
// =========================================

const API_BASE_URL = "http://localhost:5123/api";
const TAX_RATE = 0.0825;

// Storefront data
let products = [];
let shoppingBag = [];
let activeFilter = "all";
let isCheckingOut = false;

// =========================================
// HTML ELEMENT REFERENCES
// =========================================

const productGrid = document.getElementById("productGrid");

const bagCount = document.getElementById("bagCount");
const openBagButton = document.getElementById("openBag");
const closeBagButton = document.getElementById("closeBag");
const drawerOverlay = document.getElementById("drawerOverlay");
const shoppingDrawer = document.getElementById("shoppingDrawer");

const cartItemsContainer = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTax = document.getElementById("cartTax");
const cartTotal = document.getElementById("cartTotal");

const customerNameInput = document.getElementById("customerName");
const customerEmailInput = document.getElementById("customerEmail");
const checkoutButton = document.getElementById("checkoutButton");

const receiptModal = document.getElementById("receiptModal");
const receiptContent = document.getElementById("receiptContent");
const closeReceiptButton = document.getElementById("closeReceipt");
const printReceiptButton = document.getElementById("printReceipt");
const finishReceiptButton = document.getElementById("finishReceipt");

// =========================================
// HELPER FUNCTIONS
// =========================================

// Format numbers as US currency
function formatMoney(amount) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(Number(amount) || 0);
}

// Safely display text inside generated HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return replacements[character];
    });
}

// =========================================
// PRODUCT DISPLAY
// =========================================

function renderProducts(filter = "all") {
    if (!productGrid) return;

    const filteredProducts = products.filter(product => {
        return filter === "all" || product.category === filter;
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML =
            "<p>No products are currently available in this category.</p>";
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => `
        <article class="product-card">
            <div class="product-image-wrap">
                <img
                    class="product-image"
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                >
                <span class="product-tag">
                    ${escapeHTML(product.tag || "")}
                </span>
            </div>

            <div class="product-info">
                <p class="product-category">
                    ${escapeHTML(product.category)}
                </p>

                <h3 class="product-name">
                    ${escapeHTML(product.name)}
                </h3>

                <p class="product-price">
                    ${formatMoney(product.price)}
                </p>

                <label
                    class="product-size-label"
                    for="size-${product.id}"
                >
                    Select Size
                </label>

                <select
                    class="product-size"
                    id="size-${product.id}"
                    aria-label="Select size for ${escapeHTML(product.name)}"
                >
                    <option value="">Choose a size</option>

                    ${product.sizes.map(size => `
                        <option value="${escapeHTML(size)}">
                            ${escapeHTML(size)}
                        </option>
                    `).join("")}
                </select>

                <button
                    class="add-to-bag"
                    type="button"
                    data-product-id="${product.id}"
                >
                    Add to Bag
                </button>
            </div>
        </article>
    `).join("");
}

// =========================================
// PRODUCT CATEGORY FILTERS
// =========================================

function setupFilters() {
    const filterButtons = document.querySelectorAll("[data-filter]");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");
            renderProducts(activeFilter);
        });
    });
}

// =========================================
// SHOPPING BAG
// =========================================

function addToBag(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const sizeSelect = document.getElementById(`size-${productId}`);
    const selectedSize = sizeSelect ? sizeSelect.value : "";

    if (!selectedSize) {
        alert("Please select a size before adding this item to your bag.");
        return;
    }

    const existingItem = shoppingBag.find(item =>
        item.id === productId && item.size === selectedSize
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        shoppingBag.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: selectedSize,
            quantity: 1
        });
    }

    updateShoppingBag();
    openShoppingBag();
}

// Add-to-bag event delegation
if (productGrid) {
    productGrid.addEventListener("click", event => {
        const button = event.target.closest(".add-to-bag");

        if (!button) return;

        addToBag(Number(button.dataset.productId));
    });
}

// Calculate subtotal, tax, and total
function calculateTotals() {
    const subtotal = shoppingBag.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    return { subtotal, tax, total };
}

// Update shopping bag display
function updateShoppingBag() {
    const itemCount = shoppingBag.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    const totals = calculateTotals();

    if (bagCount) {
        bagCount.textContent = itemCount;
    }

    if (cartItemsContainer) {
        if (shoppingBag.length === 0) {
            cartItemsContainer.innerHTML = `
                <p class="empty-cart">
                    Your shopping bag is currently empty.
                </p>
            `;
        } else {
            cartItemsContainer.innerHTML = shoppingBag.map(item => `
                <div class="cart-item">
                    <img
                        src="${escapeHTML(item.image)}"
                        alt="${escapeHTML(item.name)}"
                    >

                    <div>
                        <h3>${escapeHTML(item.name)}</h3>
                        <p>Size: ${escapeHTML(item.size)}</p>
                        <p>${formatMoney(item.price)}</p>

                        <div class="quantity-controls">
                            <button
                                type="button"
                                data-action="decrease"
                                data-id="${item.id}"
                                data-size="${escapeHTML(item.size)}"
                                aria-label="Decrease quantity"
                            >−</button>

                            <span>${item.quantity}</span>

                            <button
                                type="button"
                                data-action="increase"
                                data-id="${item.id}"
                                data-size="${escapeHTML(item.size)}"
                                aria-label="Increase quantity"
                            >+</button>
                        </div>
                    </div>

                    <button
                        class="remove-item"
                        type="button"
                        data-action="remove"
                        data-id="${item.id}"
                        data-size="${escapeHTML(item.size)}"
                    >
                        Remove
                    </button>
                </div>
            `).join("");
        }
    }

    if (cartSubtotal) {
        cartSubtotal.textContent = formatMoney(totals.subtotal);
    }

    if (cartTax) {
        cartTax.textContent = formatMoney(totals.tax);
    }

    if (cartTotal) {
        cartTotal.textContent = formatMoney(totals.total);
    }

    if (checkoutButton) {
        checkoutButton.disabled =
            shoppingBag.length === 0 || isCheckingOut;
    }
}

// Quantity and removal controls
if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const productId = Number(button.dataset.id);
        const size = button.dataset.size;
        const action = button.dataset.action;

        const item = shoppingBag.find(entry =>
            entry.id === productId && entry.size === size
        );

        if (!item) return;

        if (action === "increase") {
            item.quantity += 1;
        }

        if (action === "decrease") {
            item.quantity -= 1;

            if (item.quantity <= 0) {
                shoppingBag = shoppingBag.filter(entry =>
                    !(entry.id === productId && entry.size === size)
                );
            }
        }

        if (action === "remove") {
            shoppingBag = shoppingBag.filter(entry =>
                !(entry.id === productId && entry.size === size)
            );
        }

        updateShoppingBag();
    });
}

// =========================================
// SHOPPING DRAWER
// =========================================

function openShoppingBag() {
    if (!shoppingDrawer || !drawerOverlay) return;

    shoppingDrawer.classList.add("open");
    drawerOverlay.classList.add("active");
    document.body.classList.add("no-scroll");
}

function closeShoppingBag() {
    if (!shoppingDrawer || !drawerOverlay) return;

    shoppingDrawer.classList.remove("open");
    drawerOverlay.classList.remove("active");
    document.body.classList.remove("no-scroll");
}

if (openBagButton) {
    openBagButton.addEventListener("click", openShoppingBag);
}

if (closeBagButton) {
    closeBagButton.addEventListener("click", closeShoppingBag);
}

if (drawerOverlay) {
    drawerOverlay.addEventListener("click", closeShoppingBag);
}

// =========================================
// CHECKOUT AND ORDER SUBMISSION
// =========================================

async function checkout() {
    if (shoppingBag.length === 0 || isCheckingOut) return;

    const customerName = customerNameInput
        ? customerNameInput.value.trim()
        : "";

    const customerEmail = customerEmailInput
        ? customerEmailInput.value.trim()
        : "";

    if (!customerName) {
        alert("Please enter your full name.");

        if (customerNameInput) {
            customerNameInput.focus();
        }

        return;
    }

    // Prepare the order for the C# API
    const orderItems = shoppingBag.map(item => ({
        productID: item.id,
        size: item.size,
        quantity: item.quantity
    }));

    isCheckingOut = true;
    updateShoppingBag();

    const originalButtonText = checkoutButton.textContent;
    checkoutButton.textContent = "PROCESSING...";

    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                customerName: customerName,
                customerEmail: customerEmail || null,
                items: orderItems
            })
        });

        const order = await response.json();

        if (!response.ok) {
            throw new Error(
                order.message ||
                order.title ||
                "The order could not be completed."
            );
        }

        // The API response contains the authoritative order totals.
        displayReceipt(order, customerName);

        // Clear the bag only after the API confirms success.
        shoppingBag = [];

        if (customerNameInput) {
            customerNameInput.value = "";
        }

        if (customerEmailInput) {
            customerEmailInput.value = "";
        }

        updateShoppingBag();
        closeShoppingBag();

        if (receiptModal) {
            receiptModal.classList.add("active");
            document.body.classList.add("no-scroll");
        }

        console.log("Order successfully saved:", order);

    } catch (error) {
        console.error("Checkout error:", error);

        alert(
            error.message ||
            "Something went wrong. Please check your connection and try again."
        );

    } finally {
        isCheckingOut = false;

        if (checkoutButton) {
            checkoutButton.textContent = originalButtonText;
        }

        updateShoppingBag();
    }
}

// =========================================
// RECEIPT DISPLAY
// =========================================

function displayReceipt(order, customerName) {
    if (!receiptContent) return;

    const receiptItems = shoppingBag.map(item => `
        <div class="receipt-line">
            <span>
                ${escapeHTML(item.name)}<br>
                Size: ${escapeHTML(item.size)}
                | Qty: ${item.quantity}
            </span>

            <strong>
                ${formatMoney(item.price * item.quantity)}
            </strong>
        </div>
    `).join("");

    receiptContent.innerHTML = `
        <div class="receipt-heading">
            <h2>THREAD & CO.</h2>
            <p>Thank you for shopping with us!</p>
            <p>Customer: ${escapeHTML(customerName)}</p>
            <p>Order: #${escapeHTML(order.orderID)}</p>
            <p>${new Date().toLocaleString()}</p>
            <p>Status: ${escapeHTML(order.orderStatus)}</p>
        </div>

        <div>${receiptItems}</div>

        <div class="receipt-line">
            <span>Subtotal</span>
            <span>${formatMoney(order.subtotal)}</span>
        </div>

        <div class="receipt-line">
            <span>Tax</span>
            <span>${formatMoney(order.tax)}</span>
        </div>

        <div class="receipt-line">
            <strong>Total</strong>
            <strong>${formatMoney(order.total)}</strong>
        </div>

        <p style="text-align:center; margin-top:20px;">
            DEMONSTRATION RECEIPT<br>
            No payment was collected.
        </p>
    `;
}

if (checkoutButton) {
    checkoutButton.addEventListener("click", checkout);
}

// =========================================
// RECEIPT CONTROLS
// =========================================

function closeReceipt() {
    if (receiptModal) {
        receiptModal.classList.remove("active");
    }

    document.body.classList.remove("no-scroll");
}

function finishReceipt() {
    closeReceipt();
}

if (closeReceiptButton) {
    closeReceiptButton.addEventListener("click", closeReceipt);
}

if (finishReceiptButton) {
    finishReceiptButton.addEventListener("click", finishReceipt);
}

if (printReceiptButton) {
    printReceiptButton.addEventListener("click", () => {
        window.print();
    });
}

// =========================================
// KEYBOARD CONTROLS
// =========================================

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeShoppingBag();
        closeReceipt();
    }
});

// =========================================
// LOAD PRODUCTS FROM THE C# API
// =========================================

async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);

        if (!response.ok) {
            throw new Error("Unable to load products from the API.");
        }

        const apiProducts = await response.json();

        // Map API property names to storefront property names.
        products = apiProducts.map(product => ({
    id: Number(product.id ?? product.productID ?? product.ProductID),
    name: product.name ?? product.productName ?? product.ProductName,
    category: (
        product.category ?? product.Category ?? ""
    ).toLowerCase(),
    price: Number(product.price ?? product.Price),
    image: product.image ?? product.imageURL ?? product.ImageURL ?? "",
    tag: product.tag ?? product.productTag ?? product.ProductTag ?? "",
    sizes: product.sizes ?? product.Sizes ?? []
}));

        renderProducts(activeFilter);
        setupFilters();
        updateShoppingBag();

        console.log(
            `Successfully loaded ${products.length} products from the C# API.`
        );

    } catch (error) {
        console.error("Product loading error:", error);

        if (productGrid) {
            productGrid.innerHTML = `
                <p>
                    Sorry, our products could not be loaded.
                    Please make sure the boutique API is running.
                </p>
            `;
        }
    }
}

// =========================================
// INITIALIZE STOREFRONT
// =========================================

updateShoppingBag();
loadProducts();
