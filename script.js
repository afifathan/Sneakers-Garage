// ==========================================
// 1. HAMBURGER MENU & NAVIGASI
// ==========================================
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}

// SMOOTH SCROLL & AUTO CLOSE NAV
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        
        // Memastikan target section ada di HTML
        if (targetId && targetId !== "#") {
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
        if (navMenu) navMenu.classList.remove("active");
    });
});


// ==========================================
// 2. MODAL DETAIL PRODUK
// ==========================================
const modal = document.querySelector(".modal");
const closeBtn = document.querySelector(".close");

const modalName = document.getElementById("modal-name");
const modalPrice = document.getElementById("modal-price");
const modalSize = document.getElementById("modal-size");
const modalColor = document.getElementById("modal-color");
const modalCategory = document.getElementById("modal-category");
const modalStock = document.getElementById("modal-stock");
const modalDescription = document.getElementById("modal-description");

const detailButtons = document.querySelectorAll(".detail-btn");

detailButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (modal) modal.style.display = "flex";

        if (modalName) modalName.textContent = button.dataset.name || "";
        if (modalPrice) modalPrice.textContent = "Price : " + (button.dataset.price || "");
        if (modalSize) modalSize.textContent = "Size : " + (button.dataset.size || "");
        if (modalColor) modalColor.textContent = "Color : " + (button.dataset.color || "");
        if (modalCategory) modalCategory.textContent = "Category : " + (button.dataset.category || "");
        if (modalStock) modalStock.textContent = "Stock : " + (button.dataset.stock || "");
        if (modalDescription) modalDescription.textContent = button.dataset.description || "";
    });
});

if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        if (modal) modal.style.display = "none";
    });
}


// ==========================================
// 3. ORDER MODAL (PEMESANAN)
// ==========================================
const orderModal = document.getElementById("orderModal");
const closeOrder = document.getElementById("closeOrder");
const confirmOrder = document.getElementById("confirmOrder");
const buyBtn = document.getElementById("buyBtn"); // FIX: Tambah Deklarasi buyBtn di sini

if (buyBtn) {
    buyBtn.addEventListener("click", () => {
        if (modal) modal.style.display = "none";
        if (orderModal) orderModal.style.display = "flex";
    });
}

if (closeOrder) {
    closeOrder.addEventListener("click", () => {
        if (orderModal) orderModal.style.display = "none";
    });
}

if (confirmOrder) {
    confirmOrder.addEventListener("click", () => {
        const buyerName = document.getElementById("buyerName");
        const buyerPhone = document.getElementById("buyerPhone");
        const buyerEmail = document.getElementById("buyerEmail");

        const name = buyerName ? buyerName.value.trim() : "";
        const phone = buyerPhone ? buyerPhone.value.trim() : "";
        const email = buyerEmail ? buyerEmail.value.trim() : "";

        if (name === "" || phone === "" || email === "") {
            alert("Silakan lengkapi semua data.");
            return;
        }

        alert("Terima kasih! Pesanan Anda berhasil diterima. Kami akan menghubungi Anda via Whatsapp dan Email!");
        
        // Reset input form pemesanan
        if (buyerName) buyerName.value = "";
        if (buyerPhone) buyerPhone.value = "";
        if (buyerEmail) buyerEmail.value = "";

        if (orderModal) orderModal.style.display = "none";
    });
}


// Close modal jika klik di luar area konten modal
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
    if (e.target === orderModal) {
        orderModal.style.display = "none";
    }
});


// ==========================================
// 4. FORM VALIDATION (CONTACT)
// ==========================================
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const nameInput = document.getElementById("nama");
        const emailInput = document.getElementById("email");
        const messageInput = document.getElementById("pesan");

        const name = nameInput ? nameInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const message = messageInput ? messageInput.value.trim() : "";

        if (name === "") {
            alert("Please enter your name.");
            return;
        }

        if (email === "") {
            alert("Please enter your email.");
            return;
        }

        if (message === "") {
            alert("Please enter your message.");
            return;
        }

        alert("Thank you! Your message has been sent.");
        form.reset();
    });
}


// ==========================================
// 5. BACK TO TOP BUTTON
// ==========================================
const topBtn = document.getElementById("topBtn");

if (topBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    });

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// ==========================================
// 6. PRODUCT SLIDER
// ==========================================
const productContainer = document.querySelector(".product-container");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

if (productContainer && prevBtn && nextBtn) {
    function updateSliderButtons() {
        const maxScroll = productContainer.scrollWidth - productContainer.clientWidth;
        prevBtn.disabled = productContainer.scrollLeft <= 0;
        nextBtn.disabled = productContainer.scrollLeft >= maxScroll - 1;
    }

    productContainer.addEventListener("scroll", updateSliderButtons);
    window.addEventListener("resize", updateSliderButtons);
    
    // Jalankan pengecekan tombol slider pertama kali
    updateSliderButtons();

    nextBtn.addEventListener("click", () => {
        productContainer.scrollBy({
            left: 300,
            behavior: "smooth"
        });
    });

    prevBtn.addEventListener("click", () => {
        productContainer.scrollBy({
            left: -300,
            behavior: "smooth"
        });
    });
}