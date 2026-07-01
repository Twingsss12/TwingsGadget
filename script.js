// Data Produk Premium
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        category: "iphone",
        price: 22499000,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        category: "android",
        price: 19999000,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 3,
        name: "MacBook Pro M3",
        category: "laptop",
        price: 25299000,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 4,
        name: "iPhone 14 Pro",
        category: "iphone",
        price: 15999000,
        image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 5,
        name: "Asus ROG Strix G16",
        category: "laptop",
        price: 21499000,
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 6,
        name: "Google Pixel 8 Pro",
        category: "android",
        price: 14750000,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=400&q=80"
    }
];

let cart = [];

function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(number);
}

// Display dengan Efek Animasi Muncul Berurutan (Staggered Animation)
function displayProducts(filterCategory = "all") {
    const container = document.getElementById("products-container");
    container.innerHTML = "";

    const filtered = filterCategory === "all" ? products : products.filter(p => p.category === filterCategory);

    filtered.forEach((product, index) => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        
        // Memberikan delay animasi CSS yang berbeda tiap kartu agar muncul bergantian lembut
        card.style.animationDelay = `${index * 0.08}s`;

        card.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${formatRupiah(product.price)}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Tambah ke Keranjang</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Filter Kategori Kontrol
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        filterButtons.forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        displayProducts(e.target.dataset.category);
    });
});

// Tambah ke Keranjang Belanja + Animasi Micro-interaction Ikon
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const exist = cart.find(item => item.id === id);

    if (exist) {
        exist.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();

    // Trigger Animasi Guncang/Getar pada Keranjang di Navbar
    const cartIcon = document.getElementById("cart-toggle");
    cartIcon.classList.add("bump");
    setTimeout(() => {
        cartIcon.classList.remove("bump");
    }, 400);
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").innerText = totalItems;

    const cartItemsContainer = document.getElementById("cart-items");
    cartItemsContainer.innerHTML = "";

    let totalPrice = 0;

    cart.forEach(item => {
        totalPrice += item.price * item.quantity;
        const itemRow = document.createElement("div");
        itemRow.classList.add("cart-item");
        itemRow.innerHTML = `
            <div>
                <h4 style="font-size:15px;">${item.name}</h4>
                <small style="color:var(--text-muted);">${formatRupiah(item.price)} x ${item.quantity}</small>
            </div>
            <button onclick="removeFromCart(${item.id})" style="background:none; border:none; color:#f43f5e; font-weight:600; cursor:pointer;">Hapus</button>
        `;
        cartItemsContainer.appendChild(itemRow);
    });

    document.getElementById("cart-total-price").innerText = formatRupiah(totalPrice);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Toggle Modal Keranjang Belanja
const modal = document.getElementById("cart-modal");
document.getElementById("cart-toggle").addEventListener("click", () => modal.style.display = "flex");
document.getElementById("close-cart").addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", (e) => { if(e.target === modal) modal.style.display = "none"; });

// Integrasi API WhatsApp Otomatis
function checkout() {
    if (cart.length === 0) {
        alert("Keranjang belanja kamu masih kosong!");
        return;
    }

    let nomorWA = "6281234567890"; // GANTI DENGAN NOMOR TOKOMU (wajib diawali 62)
    let pesan = "Halo Admin Twings Gadget, saya ingin memesan barang berikut:\n\n";
    
    cart.forEach((item, index) => {
        pesan += `${index + 1}. ${item.name} (${item.quantity}x) - ${formatRupiah(item.price * item.quantity)}\n`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    pesan += `\n*Total Tagihan:* ${formatRupiah(total)}\n\nMohon petunjuk metode pengiriman dan nomor rekening pembayarannya. Terima kasih!`;

    const urlWA = `https://api.whatsapp.com/send?phone=${nomorWA}&text=${encodeURIComponent(pesan)}`;
    window.open(urlWA, "_blank");
}

// Load pertama kali
displayProducts();