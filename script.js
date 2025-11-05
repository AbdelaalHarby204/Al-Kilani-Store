// --- صور Placeholder لكل قسم ---
const carImages = [];
for (let i = 0; i < 50; i++) {
    carImages.push(`https://picsum.photos/seed/car${i}/200/150`);
}

const machineImages = [];
for (let i = 0; i < 50; i++) {
    machineImages.push(`https://picsum.photos/seed/machine${i}/200/150`);
}

const clothesImages = [];
for (let i = 0; i < 100; i++) {
    clothesImages.push(`https://picsum.photos/seed/clothes${i}/200/150`);
}

const electronicsImages = [];
for (let i = 0; i < 100; i++) {
    electronicsImages.push(`https://picsum.photos/seed/electronics${i}/200/150`);
}

// --- Cart & Lightbox ---
let cart = [];
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox .close');

lightboxClose.addEventListener('click', () => lightbox.style.display = 'none');
document.addEventListener('click', e => {
    if (e.target.classList.contains('product-img')) {
        lightbox.style.display = 'flex';
        lightboxImg.src = e.target.src;
    }
});

// --- دالة لإضافة المنتجات ---
function addProducts(sectionId, count, type, images) {
    const container = document.getElementById(sectionId);
    const products = [];
    for (let i = 1; i <= count; i++) {
        const price = Math.floor(Math.random() * 5000) + 1000;
        products.push({ name: `${type} ${i}`, price, img: images[i % images.length] });
    }

    function displayProducts(arr) {
        container.innerHTML = '';
        arr.forEach(prod => {
            const div = document.createElement('div');
            div.className = 'product';
            div.innerHTML = `
                <img class="product-img" src="${prod.img}" alt="${prod.name}">
                <p>${prod.name}</p>
                <p>السعر: ${prod.price} ج.م</p>
                <button class="buy-btn">شراء الآن</button>
            `;
            container.appendChild(div);

            // زر الشراء يضيف المنتج للعربة
            div.querySelector('.buy-btn').addEventListener('click', () => addToCart(prod));
        });
    }

    displayProducts(products);

    // --- فرز حسب السعر ---
    const sortSelect = document.getElementById(`${sectionId}-sort`);
    sortSelect.addEventListener('change', function () {
        let sorted = [...products];
        if (this.value === 'low') sorted.sort((a, b) => a.price - b.price);
        else if (this.value === 'high') sorted.sort((a, b) => b.price - a.price);
        displayProducts(sorted);
    });
}

// --- Cart Functions ---
function addToCart(product) {
    cart.push(product);
    updateCart();
}
function updateCart() {
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - ${item.price} ج.م`;
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'إزالة';
        removeBtn.style.marginLeft = '10px';
        removeBtn.onclick = () => { cart.splice(index, 1); updateCart(); };
        li.appendChild(removeBtn);
        cartItems.appendChild(li);
        total += item.price;
    });
    cartTotal.textContent = total;
}

// --- إضافة كل المنتجات لكل قسم ---
addProducts('car-products', 50, 'سيارة', carImages);
addProducts('machine-products', 50, 'كشيك/لودر', machineImages);
addProducts('clothes-products', 100, 'ملابس', clothesImages);
addProducts('electronics-products', 100, 'إلكترونيات', electronicsImages);
