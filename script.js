
// FoodieHub: menu data, search, category filters and cart management.

const foods = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 249,
        rating: "4.8",
        desc: "Classic cheese, tomato and fresh basil.",
        image: "images/margherita1.jpg"
    },
    {
        id: 2,
        name: "paneer Pizza",
        category: "Pizza",
        price: 329,
        rating: "4.7",
        desc: "Loaded with capsicum, onion and olives.",
        image: "images/panner-pizz.jpg"
    },
    {
        id: 3,
        name: "Classic Veg Burger",
        category: "Burger",
        price: 159,
        rating: "4.6",
        desc: "Crispy veggie patty with fresh lettuce.",
        image: "images/Vegetable-Burger.jpg"
    },
    {
        id: 4,
        name: "Chicken Cheese Burger",
        category: "Burger",
        price: 199,
        rating: "4.8",
        desc: "Juicy burger with melted cheese.",
        image: "images/burger.jpg"
    },
    {
        id: 5,
        name: "Veg Dum Biryani",
        category: "Biryani",
        price: 229,
        rating: "4.9",
        desc: "Fragrant basmati rice with aromatic spices.",
        image: "images/biryani.jpg"
    },
    {
        id: 6,
        name: "Paneer Biryani",
        category: "Biryani",
        price: 269,
        rating: "4.7",
        desc: "Paneer with flavourful biryani rice.",
        image: "images/panner_biryani.jpg"
    },
    {
        id: 7,
        name: "Chocolate Brownie",
        category: "Dessert",
        price: 119,
        rating: "4.8",
        desc: "Rich chocolate brownie for a sweet finish.",
        image: "images/choco_brownie.jpg"
    },
    
    {
        id: 8,
        name: "Strawberry Cheesecake",
        category: "Dessert",
        price: 179,
        rating: "4.9",
        desc: "Creamy cheesecake with strawberry topping.",
        image: "images/strawberry-cake.jpg"
    },
    {
        id: 9,
        name: "Strawberry Mini-Cake",
        category: "Dessert",
        price: 550,
        rating: "4.5",
        desc: "creamy ,tasty with loaded strawberries.",
        image: "images/mini-strawb.jpg"
    },
    {
        id: 10,
        name: "Chocolate Brownie",
        category: "Dessert",
        price: 200,
        rating: "4.8",
        desc: "Rich chocolate brownie with white chocolate for a sweet finish.",
        image: "images/choco_brownie.jpg"
    },
     {
        id: 11,
        name: "Corn-Cheese Pizza",
        category: "Pizza",
        price: 359,
        rating: "4.5",
        desc: "Classic cheese,corn and fresh basil.",
        image: "images/corn.jpg"
    },
     {
        id: 12,
        name: "Paneer-Cheese Pizza",
        category: "Pizza",
        price: 459,
        rating: "4.5",
        desc: "Classic cheese,panner and fresh basil.",
        image: "images/panner-pizz.jpg"
    },
    
     {
        id: 13,
        name: "Choco-Shake",
        category: "Drinks",
        price: 259,
        rating: "4.5",
        desc: "chocolate shake,sweetest.",
        image: "images/choco-shake1.jpg"
    },
     {
        id: 14,
        name: "Choco-Shake",
        category: "Drinks",
        price: 299,
        rating: "4.5",
        desc: "chocolate shake,sweetest.",
        image: "images/choco-shake2.jpg"
    },
       {
        id: 15,
        name: "Choco-Shake",
        category: "Drinks",
        price: 299,
        rating: "4.5",
        desc: "chocolate shake,sweetest.",
        image: "images/choco-shake3.jpg"
    },
       {
        id: 15,
        name: "Cold-Coffee",
        category: "Drinks",
        price: 299,
        rating: "4.5",
        desc: "chocolate shake,sweetest.",
        image: "images/cold1.jpg"
    },
       {
        id: 16,
        name: "Cold-Coffee",
        category: "Drinks",
        price: 299,
        rating: "4.5",
        desc: "chocolate shake,sweetest.",
        image: "images/cold2.jpg"
    },
      {
        id: 16,
        name: "Cold-Coffee",
        category: "Drinks",
        price: 299,
        rating: "4.5",
        desc: "chocolate shake,sweetest.",
        image: "images/cold3.jpg"
    },
     
 {
        id: 20,
        name: "Strawberry-Shake",
        category: "Drinks",
        price: 299, 
        rating: "4.5",
        desc: "strawberry shake,sweetest.",
        image: "images/str-shake1.jpg"
    },
      {
        id: 21,
        name: "Chicken Cheese Burger",
        category: "Burger",
        price: 199,
        rating: "4.8",
        desc: "Juicy burger with melted cheese.",
        image: "images/chicken-bur.jpg"
    },
      {
        id: 22,
        name: "peri peri Burger",
        category: "Burger",
        price: 199,
        rating: "4.8",
        desc: "Juicy burger with melted cheese.",
        image: "images/peri-bug.jpg"
    },
    {
        id: 23,
        name: "Multi-veg Pizza",
        category: "Pizza",
        price: 329,
        rating: "4.7",
        desc: "Loaded with capsicum, onion,tomato and olives.",
        image: "images/muli-veg-p.jpg"
    },
    {
        id: 24,
        name: "Onion Pizza",
        category: "Pizza",
        price: 329,
        rating: "4.7",
        desc: "Loaded with capsicum, onion,tomato and olives.",
        image: "images/onion-piz.jpg"
    },
      {
        id: 25,
        name: "Aloo-Tikki Burger",
        category: "Burger",
        price: 199,
        rating: "4.8",
        desc: "Juicy burger with melted cheese.",
        image: "images/tikki-bur.jpg"
    },

];

const foodGrid = document.getElementById("foodGrid");
const searchInput = document.getElementById("searchInput");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");

let selectedCategory = "All";

let cart = JSON.parse(localStorage.getItem("foodieHubCart") || "[]");


function renderFoods() {
    const term = searchInput.value.trim().toLowerCase();

    const list = foods.filter(food =>
        (selectedCategory === "All" || food.category === selectedCategory) &&
        (
            food.name.toLowerCase().includes(term) ||
            food.category.toLowerCase().includes(term)
        )
    );

    foodGrid.innerHTML = list.length
        ? list.map(food => `
            <article class="food-card">
                <div class="food-image-wrap">
                    <img
                        class="food-image"
                        src="${food.image}"
                        alt="${food.name}"
                        loading="lazy"
                        onerror="this.src='https://placehold.co/600x400?text=FoodieHub'"
                    >
                    <span class="food-tag">${food.category}</span>
                </div>

                <div class="food-info">
                    <div class="food-title-row">
                        <h3>${food.name}</h3>
                        <span class="price">₹${food.price}</span>
                    </div>

                    <p class="food-desc">${food.desc}</p>

                    <div class="food-bottom">
                        <span class="rating">★ ${food.rating}</span>
                        <button class="add-button" onclick="addToCart(${food.id})">
                            + Add
                        </button>
                    </div>
                </div>
            </article>
        `).join("")
        : '<p class="no-results">No food items found. Try another search.</p>';
}


function saveCart() {
    localStorage.setItem("foodieHubCart", JSON.stringify(cart));
    renderCart();
}


function addToCart(id) {
    const item = cart.find(x => x.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            id,
            quantity: 1
        });
    }

    saveCart();
    showToast("Added to your cart!");
}


function changeQuantity(id, amount) {
    const item = cart.find(x => x.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(x => x.id !== id);
    }

    saveCart();
}


function removeFromCart(id) {
    cart = cart.filter(x => x.id !== id);
    saveCart();
}


function renderCart() {
    document.getElementById("cartCount").textContent =
        cart.reduce((s, x) => s + x.quantity, 0);

    cartItems.innerHTML = cart.length
        ? cart.map(item => {
            const f = foods.find(x => x.id === item.id);

            if (!f) return "";

            return `
                <div class="cart-item">
                    <img src="${f.image}" alt="${f.name}">

                    <div>
                        <h4>${f.name}</h4>
                        <small>₹${f.price}</small>

                        <div class="quantity">
                            <button onclick="changeQuantity(${f.id}, -1)">−</button>
                            <span>${item.quantity}</span>
                            <button onclick="changeQuantity(${f.id}, 1)">+</button>
                        </div>
                    </div>

                    <button class="remove-button" onclick="removeFromCart(${f.id})">
                        Remove
                    </button>
                </div>
            `;
        }).join("")
        : '<p class="empty-cart">Your cart is empty. Add something delicious! 🍽️</p>';

    const subtotal = cart.reduce((sum, item) => {
        const f = foods.find(x => x.id === item.id);

        return sum + (f ? f.price * item.quantity : 0);
    }, 0);

    const delivery = subtotal ? 30 : 0;

    document.getElementById("subtotal").textContent = `₹${subtotal}`;
    document.getElementById("delivery").textContent = `₹${delivery}`;
    document.getElementById("total").textContent = `₹${subtotal + delivery}`;
}


function openCart() {
    cartDrawer.classList.add("open");
    overlay.classList.add("show");
    cartDrawer.setAttribute("aria-hidden", "false");
}


function closeCart() {
    cartDrawer.classList.remove("open");
    overlay.classList.remove("show");
    cartDrawer.setAttribute("aria-hidden", "true");
}


function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => toast.classList.remove("show"), 2000);
}


// Category filter

document.getElementById("categoryFilters").addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");

    if (!button) return;

    selectedCategory = button.dataset.category;

    document.querySelectorAll(".filter").forEach(x =>
        x.classList.toggle("active", x === button)
    );

    renderFoods();
});


// Search food

searchInput.addEventListener("input", renderFoods);


// Cart buttons

document.getElementById("cartToggle").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);


// Checkout button

document.getElementById("checkoutButton").addEventListener("click", () => {
    if (!cart.length) {
        showToast("Your cart is empty!");
        return;
    }

    const orderId = "FH" + Date.now().toString().slice(-6);

    alert(`Thank you! Your demo order ${orderId} has been placed. This is only a frontend simulation.`);

    cart = [];

    saveCart();
    closeCart();
});


// Initial display

renderFoods();
renderCart();
