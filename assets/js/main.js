/**
 * MAIN JAVASCRIPT UPDATED
 * - Toast Notification: Modern Dark Construction Theme
 * - Logic Cart & Checkout
 */

document.addEventListener('DOMContentLoaded', () => {
    injectNavbar();
    injectFooter();
    injectCartModal();
    initCart();
    highlightActiveMenu();
});

// 1. NAVBAR (TETAP SAMA)
function injectNavbar() {
    const navbarHTML = `
    <nav class="bg-white shadow-md fixed w-full z-50 transition-all duration-300 font-sans" id="navbar">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-20 items-center">
                <a href="index.html" class="flex-shrink-0 flex items-center cursor-pointer group">
                    <i class="fa-solid fa-layer-group text-yellow-500 text-3xl mr-2 group-hover:scale-110 transition"></i>
                    <div>
                        <h1 class="font-bold text-xl tracking-tight text-gray-800">SCAFFOLDING JUANDA</h1>
                        <p class="text-xs text-gray-500 tracking-wider">SAMARINDA</p>
                    </div>
                </a>
                <div class="hidden md:flex space-x-8 items-center">
                    <a href="index.html" class="nav-link text-gray-600 hover:text-yellow-500 font-medium transition">Home</a>
                    <a href="produk.html" class="nav-link text-gray-600 hover:text-yellow-500 font-medium transition">Produk</a>
                    <a href="proyek.html" class="nav-link text-gray-600 hover:text-yellow-500 font-medium transition">Proyek</a>
                    <a href="layanan.html" class="nav-link text-gray-600 hover:text-yellow-500 font-medium transition">Layanan</a>
                    <a href="tentang.html" class="nav-link text-gray-600 hover:text-yellow-500 font-medium transition">Tentang Kami</a>
                    
                    <button onclick="toggleCart()" class="relative bg-gray-800 text-white p-2 rounded-full hover:bg-yellow-500 hover:text-gray-900 transition group" id="cart-btn-desktop">
                        <i class="fa-solid fa-shopping-cart mx-1"></i>
                        <span id="cart-badge" class="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white transform scale-0 transition-transform duration-200">0</span>
                    </button>
                </div>
                <div class="md:hidden flex items-center">
                    <button onclick="toggleCart()" class="mr-4 relative text-gray-800" id="cart-btn-mobile">
                        <i class="fa-solid fa-shopping-cart text-xl"></i>
                        <span id="cart-badge-mobile" class="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-4 h-4 flex items-center justify-center rounded-full hidden">0</span>
                    </button>
                    <button onclick="document.getElementById('mobile-menu').classList.toggle('hidden')" class="text-gray-800 hover:text-yellow-500 focus:outline-none">
                        <i class="fa-solid fa-bars text-2xl"></i>
                    </button>
                </div>
            </div>
        </div>
        <div id="mobile-menu" class="hidden md:hidden bg-white border-t">
            <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                <a href="index.html" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-yellow-500 hover:bg-gray-50">Home</a>
                <a href="produk.html" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-yellow-500 hover:bg-gray-50">Produk</a>
                <a href="proyek.html" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-yellow-500 hover:bg-gray-50">Proyek</a>
                <a href="layanan.html" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-yellow-500 hover:bg-gray-50">Layanan</a>
                <a href="tentang.html" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-yellow-500 hover:bg-gray-50">Tentang Kami</a>
            </div>
        </div>
    </nav>
    <div class="h-20"></div>
    `;
    document.body.insertAdjacentHTML('afterbegin', navbarHTML);
}

// 2. FOOTER (TETAP SAMA)
function injectFooter() {
    const footerHTML = `
    <footer class="bg-gray-900 text-gray-400 py-10 border-t border-gray-800 font-sans mt-auto">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-3 gap-8 mb-8">
                <div>
                    <h3 class="text-white text-lg font-bold mb-4 flex items-center">
                        <i class="fa-solid fa-layer-group text-yellow-500 mr-2"></i> SCAFFOLDING JUANDA
                    </h3>
                    <p class="text-sm leading-relaxed mb-4">
                        Penyedia jasa sewa scaffolding profesional di Samarinda. Safety First & Kualitas Terbaik.
                    </p>
                </div>
                <div>
                    <h4 class="text-white font-bold mb-4">Navigasi Cepat</h4>
                    <ul class="space-y-2 text-sm">
                        <li><a href="produk.html" class="hover:text-yellow-500 transition">Katalog Produk</a></li>
                        <li><a href="layanan.html" class="hover:text-yellow-500 transition">Syarat Sewa</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-white font-bold mb-4">Kontak Kami</h4>
                    <ul class="space-y-3 text-sm">
                        <li class="flex items-start"><i class="fa-solid fa-location-dot text-yellow-500 mt-1 mr-2"></i> Jl. Juanda 1B No.43C, Samarinda</li>
                        <li class="flex items-center"><i class="fa-brands fa-whatsapp text-yellow-500 mr-2"></i> 0812-9829-6999</li>
                    </ul>
                </div>
            </div>
            <div class="border-t border-gray-800 pt-8 text-center text-sm">
                <p>&copy; 2025 Scaffolding Juanda Samarinda. All rights reserved.</p>
            </div>
        </div>
    </footer>
    `;
    document.body.insertAdjacentHTML('beforeend', footerHTML);
}

// 3. CART MODAL (TETAP SAMA)
function injectCartModal() {
    const modalHTML = `
    <div id="cart-modal" class="fixed inset-0 z-[60] hidden font-sans">
        <div class="absolute inset-0 bg-black bg-opacity-50 transition-opacity" onclick="toggleCart()"></div>
        <div class="absolute right-0 top-0 h-full w-full sm:w-[450px] bg-white shadow-2xl flex flex-col transform transition-transform duration-300 translate-x-full" id="cart-panel">
            <div class="px-6 py-4 bg-yellow-500 text-gray-900 flex justify-between items-center shadow-sm">
                <h2 class="text-xl font-bold flex items-center"><i class="fa-solid fa-clipboard-list mr-2"></i> Rincian Pesanan</h2>
                <button onclick="toggleCart()" class="text-gray-900 hover:text-white transition focus:outline-none"><i class="fa-solid fa-times text-2xl"></i></button>
            </div>
            <div class="flex-1 overflow-y-auto p-6" id="cart-items-container">
                <div id="empty-cart-msg" class="flex flex-col items-center justify-center h-full text-gray-400">
                    <i class="fa-solid fa-cart-arrow-down text-6xl mb-4 opacity-50"></i>
                    <p class="text-lg">Keranjang sewa kosong.</p>
                    <button onclick="window.location.href='produk.html'" class="mt-4 text-yellow-600 font-bold hover:underline">Sewa Sekarang</button>
                </div>
                <div id="cart-list" class="space-y-4"></div>
            </div>
            <div class="bg-gray-50 border-t p-6" id="cart-footer" style="display: none;">
                <div class="flex justify-between mb-4 text-lg font-bold text-gray-800">
                    <span>Estimasi Total:</span>
                    <span id="cart-total">Rp 0</span>
                </div>
                <button onclick="window.location.href='checkout.html'" class="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 px-4 rounded shadow transition flex items-center justify-center">
                    Lanjut ke Pembayaran <i class="fa-solid fa-arrow-right ml-2"></i>
                </button>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function highlightActiveMenu() {
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        if(link.getAttribute('href') === currentPath) {
            link.classList.add('text-yellow-500', 'font-bold');
            link.classList.remove('text-gray-600');
        }
    });
}

// 4. CORE CART LOGIC
let cart = [];

function initCart() {
    const saved = localStorage.getItem('scaffolding_cart');
    if(saved) {
        cart = JSON.parse(saved);
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('scaffolding_cart', JSON.stringify(cart));
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    const panel = document.getElementById('cart-panel');
    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        setTimeout(() => panel.classList.remove('translate-x-full'), 10);
    } else {
        panel.classList.add('translate-x-full');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

// 5. ADD TO CART & NEW TOAST
window.addToCart = function(id) {
    if(typeof productsDB === 'undefined') return console.error("DB not loaded");
    const product = productsDB.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    
    if (existing) existing.qty++;
    else cart.push({ ...product, qty: 1 });

    saveCart();
    updateCartUI();
    
    showToast(product.name);
};

// --- FUNGSI TOAST BARU (PROFESIONAL STYLE) ---
function showToast(productName) {
    const existingToast = document.querySelector('.cart-toast');
    if(existingToast) existingToast.remove();

    const toast = document.createElement('div');
    
    // Layout Card Dark Mode
    toast.className = "cart-toast fixed top-24 right-5 z-[100] transform transition-all duration-500 translate-x-full opacity-0";
    
    toast.innerHTML = `
        <div class="bg-gray-900 text-white px-5 py-4 rounded-lg shadow-2xl border-l-4 border-yellow-500 flex items-center gap-4 relative overflow-hidden min-w-[320px]">
            <!-- Efek Background Halus -->
            <div class="absolute top-0 right-0 p-4 opacity-10">
                <i class="fa-solid fa-cart-shopping text-6xl text-white"></i>
            </div>
            
            <!-- Icon Utama -->
            <div class="bg-yellow-500 text-gray-900 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg z-10">
                <i class="fa-solid fa-check text-lg"></i>
            </div>
            
            <!-- Teks -->
            <div class="z-10">
                <h4 class="font-bold text-yellow-500 text-xs uppercase tracking-widest mb-1">Berhasil Ditambahkan</h4>
                <p class="text-sm font-medium text-gray-100">${productName}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(toast);

    // Animasi Slide In
    requestAnimationFrame(() => {
        toast.classList.remove('translate-x-full', 'opacity-0');
    });

    // Hilang Otomatis setelah 3 detik
    setTimeout(() => {
        toast.classList.add('translate-x-full', 'opacity-0');
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

window.changeQty = function(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveCart();
    updateCartUI();
};

window.removeItem = function(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
};

function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-badge');
    const badgeMobile = document.getElementById('cart-badge-mobile');
    
    [badge, badgeMobile].forEach(el => {
        if(el) {
            el.innerText = totalQty;
            el.classList.toggle('scale-0', totalQty === 0);
            el.classList.toggle('hidden', totalQty === 0);
            if(totalQty > 0) {
                el.classList.add('scale-125');
                setTimeout(() => el.classList.remove('scale-125'), 200);
            }
        }
    });

    const listContainer = document.getElementById('cart-list');
    const emptyMsg = document.getElementById('empty-cart-msg');
    const footer = document.getElementById('cart-footer');
    const totalEl = document.getElementById('cart-total');

    if(!listContainer) return;

    if (cart.length === 0) {
        emptyMsg.style.display = 'flex';
        footer.style.display = 'none';
        listContainer.innerHTML = '';
    } else {
        emptyMsg.style.display = 'none';
        footer.style.display = 'block';
        listContainer.innerHTML = '';
        
        let grandTotal = 0;
        const formatRupiah = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);

        cart.forEach((item, index) => {
            const subtotal = item.price * item.qty;
            grandTotal += subtotal;
            listContainer.innerHTML += `
                <div class="flex items-center justify-between border-b pb-4">
                    <div class="flex items-center space-x-4">
                        <img src="${item.image}" class="w-12 h-12 object-cover rounded bg-gray-200">
                        <div>
                            <h4 class="font-bold text-sm text-gray-800 line-clamp-1">${item.name}</h4>
                            <p class="text-xs text-gray-500">${formatRupiah(item.price)} x ${item.qty}</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <button onclick="changeQty(${index}, -1)" class="w-6 h-6 bg-gray-100 rounded hover:bg-gray-200">-</button>
                        <span class="text-sm font-semibold">${item.qty}</span>
                        <button onclick="changeQty(${index}, 1)" class="w-6 h-6 bg-gray-100 rounded hover:bg-gray-200">+</button>
                        <button onclick="removeItem(${index})" class="text-red-500 ml-2"><i class="fa-solid fa-trash text-sm"></i></button>
                    </div>
                </div>
            `;
        });
        totalEl.innerText = formatRupiah(grandTotal);
    }
}