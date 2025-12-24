// menu_filter.js

document.addEventListener('DOMContentLoaded', function() {
    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('selected'));
            this.classList.add('selected');
            const category = this.getAttribute('data-category');
            filterMenuItems(category);
        });
    });

    function filterMenuItems(category) {
        const menuCards = document.querySelectorAll('.menu-card');
        menuCards.forEach(card => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    document.querySelector('.filter-btn[data-category="all"]').classList.add('selected');
});

// Product data
const products = [
    { id: 1, name: "Espresso", category: "coffee", description: "A strong and concentrated coffee shot.", price: "Rs. 250", image: "espresso.jpeg" },
    { id: 2, name: "Cappuccino", category: "coffee", description: "Espresso with steamed milk and foamed milk topping.", price: "Rs. 240", image: "cappuccino.jpg" },
    { id: 3, name: "Latte", category: "coffee", description: "Creamy milk and espresso, often flavored.", price: "Rs. 280", image: "latte.jpg" },
    { id: 4, name: "Mocha", category: "coffee", description: "Chocolate-flavored latte.", price: "Rs. 220", image: "mocha-latte.jpg" },
    { id: 5, name: "Americano", category: "coffee", description: "Espresso diluted with hot water.", price: "Rs. 240", image: "americano.webp" },
    { id: 6, name: "Chocolate Cake", category: "dessert", description: "Classic and rich dessert.", price: "Rs. 230", image: "chocolate.jpg" },
    { id: 7, name: "Cheesecake", category: "dessert", description: "Creamy cake.", price: "Rs. 230", image: "cheesecake.jpg" },
    { id: 8, name: "Donuts", category: "dessert", description: "Fried dough with various glazes.", price: "Rs. 210", image: "donut.webp" },
    { id: 9, name: "Cupcakes", category: "dessert", description: "Mini cakes topped with frosting.", price: "Rs. 200", image: "cupcakee.jpg" },
    { id: 10, name: "Tiramisu", category: "dessert", description: "Coffee-soaked sponge with mascarpone.", price: "Rs. 250", image: "tiramisu.avif" },
    { id: 11, name: "Sandwiches", category: "snack", description: "Egg, chicken, grilled cheese.", price: "Rs. 150", image: "sandwich.jpg" },
    { id: 12, name: "Popcorn", category: "snack", description: "Buttered or cheese-flavored.", price: "Rs. 120", image: "pop.webp" },
    { id: 13, name: "Garlic Bread", category: "snack", description: "Toasted bread with garlic.", price: "Rs. 110", image: "bread.jpg" },
    { id: 14, name: "Quesadillas", category: "snack", description: "Tortilla filled with cheese.", price: "Rs. 280", image: "quesadilla.jpg" },
    { id: 15, name: "Chicken Wraps", category: "snack", description: "Tortillas filled with veggies.", price: "Rs. 250", image: "Crispy-Chicken-WrapsKey.jpg" },
    { id: 16, name: "Fruit Smoothies", category: "beverage", description: "Blended fruit with yogurt.", price: "Rs. 250", image: "Fruit Smoothies.jpg" },
    { id: 17, name: "Lemonade", category: "beverage", description: "Refreshing citrus drink.", price: "Rs. 180", image: "Lemonade.jpg" },
    { id: 18, name: "Bubble Tea", category: "beverage", description: "Milk or fruit tea with pearls.", price: "Rs. 270", image: "Bubble Tea.webp" },
    { id: 19, name: "Iced Tea", category: "beverage", description: "Lemon, peach, or mint-flavored.", price: "Rs. 290", image: "Iced Tea.jpg" },
    { id: 20, name: "Matcha Latte", category: "beverage", description: "Green tea with milk.", price: "Rs. 270", image: "iced-matcha-latte.jpg" }
];

// Cart
let cart = [];

// Modal
const modal = document.createElement('div');
modal.className = 'modal';
modal.innerHTML = `
<div class="modal-content">
    <span class="close-button">&times;</span>
    <div class="product-details">
        <img class="product-image" src="" alt="">
        <h2 class="product-title"></h2>
        <p class="product-description"></p>
        <div class="product-price"></div>
        <button class="order-button">Order Now</button>
    </div>
    <div class="related-products">
        <h3>You might also like</h3>
        <div class="related-products-grid"></div>
    </div>
</div>
`;
document.body.appendChild(modal);

// Show Product Details
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modal.querySelector('.product-image').src = product.image;
    modal.querySelector('.product-title').textContent = product.name;
    modal.querySelector('.product-description').textContent = product.description;
    modal.querySelector('.product-price').textContent = product.price;

    const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
    const relatedProductsGrid = modal.querySelector('.related-products-grid');
    relatedProductsGrid.innerHTML = relatedProducts.map(p => `
        <div class="related-product-card" data-id="${p.id}">
            <img src="${p.image}" alt="${p.name}">
            <h4>${p.name}</h4>
            <p>${p.price}</p>
        </div>
    `).join('');

    relatedProductsGrid.querySelectorAll('.related-product-card').forEach(card => {
        card.addEventListener('click', () => {
            showProductDetails(parseInt(card.dataset.id));
        });
    });

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
modal.querySelector('.close-button').addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Open modal from menu
document.querySelectorAll('.menu-card, .menu-card img').forEach(element => {
    element.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = element.closest('.menu-card');
        const productId = parseInt(card.dataset.id);
        showProductDetails(productId);
    });
});

// "Order Now" button adds to cart
modal.querySelector('.order-button').addEventListener('click', () => {
    const productName = modal.querySelector('.product-title').textContent;
    const productPrice = parseFloat(modal.querySelector('.product-price').textContent.replace('Rs. ', ''));
    const productImage = modal.querySelector('.product-image').src;

    let existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name: productName, price: productPrice, image: productImage, quantity: 1 });
    }

    reloadCart();

    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Reload cart
function reloadCart() {
    const listCard = document.querySelector('.listCard');
    const quantity = document.querySelector('.quantity');
    const total = document.querySelector('.total');

    listCard.innerHTML = '';
    let count = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        let li = document.createElement('li');
        li.innerHTML = `
            <div ><img src="${item.image}" alt="${item.name}"></div>
            <div>${item.name}</div>
            <div>Rs. ${item.price}</div>
            <div>
                <button onclick="changeQuantity('${item.name}', ${item.quantity - 1})">-</button>
                <span class="count">${item.quantity}</span>
                <button onclick="changeQuantity('${item.name}', ${item.quantity + 1})">+</button>
            </div>
        `;
        listCard.appendChild(li);

        count += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    quantity.innerText = count;
    total.innerText = `Rs. ${totalPrice}`;
}

// Change quantity
function changeQuantity(name, newQuantity) {
    let item = cart.find(item => item.name === name);
    if (newQuantity <= 0) {
        cart = cart.filter(item => item.name !== name);
    } else {
        item.quantity = newQuantity;
    }
    reloadCart();
}

// Cart open and close
document.querySelector('.shopping').addEventListener('click', () => {
    document.body.classList.add('active');
});

document.querySelector('.closeShopping').addEventListener('click', () => {
    document.body.classList.remove('active');
});
