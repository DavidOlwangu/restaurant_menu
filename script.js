//We use objects
//Each object stores information about meal
const menuItems = [
    //BREAKFAST
    {
        id: 1,
        name: "Classic Pancakes",
        category: "Breakfast",
        price: 850,
        description: "Fluffy pancakes served with honey and fresh fruits.",
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700",
        tag: "Popular"
    },

    {
        id: 2,
        name: "English Breakfast",
        category: "Breakfast",
        price: 1200,
        description: "Eggs, sausages, toast and fresh vegetables.",
        image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=700",
        tag: "Chef's Choice"
    },

    {
        id: 3,
        name: "Healthy Oatmeal",
        category: "Breakfast",
        price: 650,
        description: "Warm oatmeal topped with bananas and berries.",
        image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=700",
        tag: "Healthy"
    },

    {
        id: 4,name: "Vegetable Frittata",
        category: "Breakfast",
        price: 950,
        description: "A delicious egg dish prepared with fresh vegetable.",
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700",
        tag: "Fresh"
    },

    //MAIN COURSE
    {
        id:5,
        name: "Grilled Steak",
        category: "Main Course",
        price: 2200,
        description: "Tender grilled steak served with seasonal vegetables.",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700",
        tag: "Popular"
    },

    {
        id: 6,
        name: "Creamy Pasta",
        category: "Main Course",
        price: 1450,
        description: "Rich and creamy pasta prepared with special herbs.",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",
        tag: "Chef's Choice"
    },

    {
        id: 7,
        name: "Classic Beef Burger",
        category: "Main Course",
        price: 1100,
        description: "Juicy beef burger served with crispy fries.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
        tag: "Popular"
    },

    {
        id: 8,
        name: "Grilled Salmon",
        category: "Main Course",
        price: 2500,
        description: "Fresh salmon served with vegetables and lemon.",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=700",
        tag: "Premium"
    },

    //DESSERT
    {
        id:9,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 600,
        description: "Rich chocolate cake with a smooth chocolate topping.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
        tag: "Popular"
    },

    {
        id: 10,
        name: "Vanilla Ice Cream",
        category: "Dessert",
        price: 450,
        description: "Creamy vanilla ice cream served chilled.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700",
        tag: "Sweet"
    },

    {
       id: 11,
       name: "Caramel Padding",
       category: "Dessert",
       price: 550,
       description: "Smooth pudding finished with delicious caramel.",
       image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700",
       tag: "Fresh" 
    },

    {
        id: 12,
        name: "Fresh Fruit Salad",
        category: 'Dessert',
        price: 500,
        description: "A refreshing mixture of seasonal fresh fruits.",
        image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=700",
        tag: "Healthy"
    }
];

/*APPLICATION STATE*/
//These variables control the current application state
 let activeCategory = "All";
 let searchTerm = "";

 let cart = JSON.parse(localStorage.getItem("savannaCart")) || [];

 let toastTimeout;

 /*SELECT HTML ELEMENTS */
 //We select HTML elements once and reuse them

 const menuContainer = document.getElementById("menuContainer");
 const categoryFilters = document.getElementById("categoryFilters");
 const searchInput = document.getElementById("searchInput");

 const totalItems = document.getElementById("totalItems");
 const totalcategories = document.getElementById("totalCategories");

 const cartCount = document.getElementById("cartCount");
 const cartItems = document.getElementById("cartItems");
 const cartTotal = document.getElementById("cartTotal");
 const cartSubtitle = document.getElementById("cartSubtitle");

 const cartDrawer = document.getElementById("cartDrawer");
 const cartOverlay = document.getElementById("cartOverlay");

 const toast = document.getElementById("toast");

 /*CURRENCY FORMATTER */
 const currencyFormatter = new IntersectionObserver.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0
 });

 function formatPrice(amount){
    return currencyFormatter.format(amount);
 }

 /*DISPLAY MENU STATISTICS */
 function displayStatistics(){
    //Number of all available meals
    totalItems.textContent = menuItems.length;

    //Extract unique menu categories
    const categories = [
        ...new Set(menuItems.map(item => item.category))
    ];

    totalcategories.textContent = categories.length;
 }

 /*GENERATE CATEGORY FILTERS */
 function renderCategories() {
    const categories = [
        "All",
        ...new Set(menuItems.map(item.category))
    ];

    categoryFilters.innerHTML = categories.map(category=> {
        const isActive = category === activeCategory;

        return `
            <button
                class="filter-btn ${isActive ? "active" : ""}"
                data-category="${category}"
            >
            ${category}       
            </button>
        `;
    }).join("");
}

//Event delegation for category buttons
categoryFilters.addEventListener("Click", (event)=>{
    const button = event.target.closest(".filter-btn");

    if (!button) return;

    activeCategory = button.dataset.category;

    renderCategories();
    renderMenu();
});

/*RENDER MENU ITEMS*/
function renderMenu(){
    //First, filter meals by category
    let filteredItems = menuItems.filter(item=>{
        return activeCategory === "All" ||
            item.category === activeCategory;
    });

    //Secondly, filter meals using the search term
    filteredItems = filteredItems.filter(item =>{
        const searchText = searchTerm.toLowerCase();

        return (
            item.name.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText)
        );
    });

    //Dsiplay a message if no meals match
    if (filteredItems.length === 0) {
        menuContainer.innerHTML = "";

        document.getElementById("emptyMessage").hidden = false;

        return;
    }

    document.getElementById("emptyMessage").hidden = true;

    // Generate menu card dynamically
    menuContainer.innerHTML = filteredItems.map(item=>{
        return `
            <article class="menu-card">
                <div class="menu-image">
                    <img
                        src="${item.image}"
                        alt="${item.name}"
                        loading="lazy"
                    >

                    <span class="food-tag">
                        ${item.tag}
                    </span>
                </div>

                <div class="menu-card-content">

                    <h3>${item.name}</h3>

                    <p>${item.description}</p>

                    <div class="menu-card-bottom">
                        <span class="price">
                            ${formatPrice(item.price)}
                        </span>

                        <button 
                            class="add-btn"
                            data-action="add"
                            data-id="${item.id}"
                        >
                            + Add to Cart
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("")
}

/*SEARCH FUNCTIONALITY */
searchInput.addEventListener("input", (event)=>{

    searchTerm = event.target.value.trim();

    renderMenu();
});

/*SAVE CART TO LOCAL STORAGE*/
function saveCart(){

    localStorage.setItem(
        "savannaCart",
        JSON.stringify(cart)
        );
}

/*ADD ITEM TO CART*/
function addToCart(id){
    //Find the selected meal
    const selectedItem = menuItems.find(item => item.id === id);

    if (!selectedItem) return;

    //Check whether the item already exists in cart
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
            
        existingItem.quantity++;
        } else {
        cart.push({
            ...selectedItem,
                quantity: 1
            });
        }

        saveCart();
        updateCart();
        showToast(`${selectedItem.name} added to your cart!`);
}

//Event delegation for Add to cart buttons
menuContainer.addEventListener("click", (event)=>{

    const button = event.target.closest(`[data-action="add"]`);

    if (!button) return;

        const id = Number(button.dataset.id);

        addToCart(id);
});

/*UPDATE CART DISPLAY*/
function updateCart(){

    //Calculate total number of items
    const itemCount = cart.reduce((total, item)=>{

        return total + item.quantity;
    },0);

    //Calculate total shopping amount
    const totalAmount = cart.reduce((total, item)=>{

        return total + (item.price * item.quantity);
    }, 0);

    cartCount.textContent = itemCount;

    cartSubtitle.textContent = 
        `${itemCount} ${itemCount === 1 ? "item" : "items"} selected`;

    cartTotal.textContent = formatPrice(totalAmount);

    //Display an empty cart mesage
    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="cart-empty">
                <h3>Your cart empty!</h3>
                <p>Add delicious meals to get started.</p>
            </div>
        `;

         saveCart();

        return;
    }

    //Generate cart items
    cartItems.innerHTML = cart.map(item => {

        return `
            <div class="cart-item">
                <div>

                    <h4>${item.name}</h4>

                    <p>${formatPrice(item.price * item.quantity)}</p>

                    <div class="quantity-controls">

                        <button
                            data-action = "decrease"
                            data-id="${item.id}"
                            aria-label = "Decrease ${item.name} quantity"
                        >
                         -
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            data-action = "increase"
                            data-id = "${item.id}"
                            aria-label = "Increase ${item.name} quantity"
                            >
                             +
                        </button>

                    </div>

                </div>

                <button
                    class="remove-btn"
                    data-action="remove"
                    data-id="${item.id}"
                    aria-label="Remove ${item.name}"
                >
                   x
                </button>

            </div>
        `;
    }).join("");
}

/*INCREASE, DECREASE AND REMOVE ITEMS */
//Event delegation for cart controls

cartItems.addEventListener("click", (event)=> {

    const button = event.target.closest("button");

    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);

    const selectedItem = cart.find(item.id === id);

    if (!selectedItem) return;

    if (action === "increase") {

        selectedItem.quantity++;
    }

    else if (action === "decrease"){
        selectedItem.quantity--;

        //Remove item if quanitity becomes zero
        if (selectedItem.quantity <= 0) {
             cart = cart.filter(item => item.id !==id);
        }
    }

    else if (action === "remove") {

        cart = cart.filter(item => item.id !==id);

        showToast("Item removed from cart.");
    }

    saveCart();

    updateCart();
});

/*OPEN AND CLOSE SHOPPING CART */
function operator() {

    cartDrawer.classList.add("open");

    cartOverlay.classList.add("show");

    cartDrawer.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    document.getElementById("closeCart").focus();
}

function closeCart() {

    cartDrawer.classList.remove("open");


    cartOverlay.classList.remove("show");

    cartDrawer.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}

document.getElementById("openCart").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

document.getElementById("continueShopping").addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

//Close cart using escape key
documen.addEventListener("keydown", (event)=>{

    if (event.key === "Escape") {

        closeCart();
    }
});

/*CHECKOUT FUNCTIONALITY*/
document.getElementById("checkoutBtn").addEventListener("click", ()=>{

    if (cart.length === 0) {

        showToast("Your cart is empty");

        return;
    }

    const total = cart.reduce((sum, item)=>{
        
        return sum + (item.price * item.quantity);

    }, 0);

    //This is a demonstration checkout
    //No actual payment is processed

    showToast(
        `order total: ${formatPrice(total)}. Checkout is not yet connected.`
    );
});

/*NOTIFICATION*/
function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(()=> {

        toast.classList.remove("show");

    }, 2800);
}

/* MOBILE NAVIGATION */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", ()=> {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "open navigation"
    );

    menuToggle.textContent = isOPen ? "X" : "☰";
});

//Close mobile navigation after selecting a link
navLinks.addEventListener("click", (event)=>{

    if (event.target.closest("a")){

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";
    }
});

/*DARK AND LIGHT THEME*/
const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("savannaTheme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-theme");

}

function updateThemeButton() {

    const isDark = document.body.classList.contains("dark-theme");

    themeToggle.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );
}

updateThemeButton();

themeToggle.addEventListener("click", ()=> {

    document.body.classList.toggle("dark-theme");

    const currenTheme = document.body.classList.contains("dark-theme")
        ? "dark"
        : "light";
    localStorage.setItem("savannaTheme", currentTheme);

    updateThemeButton();
});

/*DYNAMIC COPYRIGHT YEAR*/
document.getElementById("currentYear").textContent =

    new Date().getFullYear();

/*INITIALIZE APPLICATION */
function initializeApp(){

    displayStatistics();

    renderCategories();

    renderMenu();

    updateCart();

    console.log("Savanna Bites application initialized successfully.");
}

//Run the application
initializedApp();
