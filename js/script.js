// =====================================
// Sticky Navbar Blur Effect
// =====================================

const header = document.querySelector(".header");

if (header) {

    window.addEventListener("scroll", () => {

        if(window.scrollY > 30){

            header.style.background = "rgba(248,245,240,.92)";
            header.style.backdropFilter = "blur(16px)";
            header.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";

        } else {

            header.style.background = "rgba(248,245,240,.85)";
            header.style.boxShadow = "none";

        }

    });

}
// ===============================
// Scroll To Top Button
// ===============================

const scrollBtn = document.getElementById("scrollTopBtn");

if (scrollBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            scrollBtn.style.display = "block";
        } else {
            scrollBtn.style.display = "none";
        }

    });

}

if (scrollBtn) {

    scrollBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ===============================
// Newsletter
// ===============================

const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

if(newsletterForm){

    newsletterForm.addEventListener("submit", function(e){

        e.preventDefault();

        newsletterMessage.textContent =
        "✅ Thank you for subscribing!";

        newsletterForm.reset();

    });

}

// ===============================
// Add To Cart Toast
// ===============================

// ===============================
// Toast Notification
// ===============================

let toastTimer;

function showToast(message){

    const toast = document.getElementById("toast");

    if (!toast) return;

    console.log("Toast shown");
    console.log(toast.className);

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        console.log("Toast hidden");

        toast.classList.remove("show");

    },2500);

}

// ===============================
// Add To Cart
// ===============================

// ===============================
// Add To Cart
// ===============================

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Check login first
        if (localStorage.getItem("loggedIn") !== "true") {

            showToast("🔒 Please sign in first.");

            return;

        }

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const name = button.dataset.name;
        const price = button.dataset.price;
        const image = button.dataset.image;

        const existing = cart.find(item => item.name === name);

        if (existing) {

            existing.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                image: image,
                quantity: 1
            });

        }

        localStorage.setItem("cart", JSON.stringify(cart));

        showToast("🛒 Product added to cart!");

    });

});
// ===============================
// Cart Access
// ===============================

const cartLink = document.getElementById("cartLink");

if (cartLink) {

    cartLink.addEventListener("click", function (e) {

        if (localStorage.getItem("loggedIn") !== "true") {

            e.preventDefault();

            showToast("🔒 Please sign in to access your cart.");

            setTimeout(() => {

                window.location.href = "signin.html";

            }, 1800);

        }

    });

}

// ===============================
// Navbar User
// ===============================

const signinBtn = document.getElementById("signinBtn");

if (signinBtn) {

    const userName = localStorage.getItem("userName");

    if (localStorage.getItem("loggedIn") === "true") {

        signinBtn.textContent = "Hi, " + userName;

        signinBtn.href = "#";

    }

}
if (signinBtn) {

    signinBtn.addEventListener("click", function(e){

        if(localStorage.getItem("loggedIn") === "true"){

            e.preventDefault();

            localStorage.removeItem("loggedIn");
            localStorage.removeItem("userName");

            showToast("👋 Signed out successfully.");

            setTimeout(() => {

                location.reload();

            },1500);

        }

    });

}
const wishlistLink = document.getElementById("wishlistLink");

if (wishlistLink) {

    wishlistLink.addEventListener("click", function(e){

        if(localStorage.getItem("loggedIn") !== "true"){

            e.preventDefault();

            showToast("❤️ Please sign in to view your wishlist.");

            setTimeout(() => {

                window.location.href = "signin.html";

            },1800);

        }

    });

}

const heroSearch = document.getElementById("heroSearch");
const searchBtn = document.getElementById("searchBtn");

if(heroSearch && searchBtn){

    function searchProducts(){

        const query = heroSearch.value.trim();

        if(query){

            window.location.href =
            "products.html?search=" +
            encodeURIComponent(query);

        }

    }

    searchBtn.addEventListener("click", searchProducts);

    heroSearch.addEventListener("keypress", function(e){

        if(e.key === "Enter"){

            searchProducts();

        }

    });

}

// ===============================
// Product Search
// ===============================

const productSearch = document.getElementById("productSearch");

if (productSearch) {

    const products = document.querySelectorAll(".product");

    // Read search query from homepage
    const params = new URLSearchParams(window.location.search);
    const query = params.get("search");

    if (query) {

        productSearch.value = query;
        filterProducts(query);

    }

    productSearch.addEventListener("input", function () {

        filterProducts(this.value);

    });

    function filterProducts(text) {

        const search = text.toLowerCase();

        products.forEach(product => {

            const name = product.querySelector("h3").textContent.toLowerCase();

            if (name.includes(search)) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    }

}