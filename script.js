
let isLoggedIn = false;
let cart = [];
let pendingFood = null;

const loginModal = document.getElementById("loginModal");
const cartModal = document.getElementById("cartModal");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");

function openPopup(popup) {
    popup.classList.add("show");
}

function closePopup(popup) {
    popup.classList.remove("show");
}

let messageTimer;
function showMessage(message) {
    document.getElementById("toastMessage").textContent = message;
    toast.classList.add("show");
    clearTimeout(messageTimer);
    messageTimer = setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);
}


document.getElementById("openLogin").addEventListener("click", function() {
    if (isLoggedIn) {
        showMessage("You are already logged in.");
    } else {
        openPopup(loginModal);
    }
});


document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    if (email !== "" && password.length >= 4) {
        isLoggedIn = true;
        closePopup(loginModal);
        showMessage("Login successful!");
        if (pendingFood !== null) {
            addToCart(pendingFood);
            pendingFood = null;
        }
        this.reset();
    }
});


function addToCart(food, button = null) {
    let existingItem = cart.find(function(item) {
        return item.name === food.name;
    });
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: food.name,
            price: food.price,
            image: food.image,
            quantity: 1
        });
    }
    updateCartCount();
    if (button) {
        button.innerHTML = '<i class="fa-solid fa-check"></i> Added';
        button.classList.add("added");
    }
}

const addButtons = document.querySelectorAll(".add-btn");
addButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".food-card");
        const food = {
            name: card.dataset.name,
            price: Number(card.dataset.price),
            image: card.querySelector("img").src
        };
        addToCart(food, button);
    });
});


function updateCartCount() {
    let totalItems = 0;
    cart.forEach(function(item) {
        totalItems += item.quantity;
    });
    cartCount.textContent = totalItems;
}


document.getElementById("openCart").addEventListener("click", function() {
    displayCart();
    openPopup(cartModal);
});

function displayCart() {
    const cartItems = document.getElementById("cartItems");
    let total = 0;
    cartItems.innerHTML = "";
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-basket-shopping"></i>
                <p>Your cart is empty!</p>
            </div>
        `;
    }
    cart.forEach(function(item, index) {
        total += item.price * item.quantity;
        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <strong>${item.name}</strong>
                    <p>₹${item.price}</p>
                    <div class="quantity-controls">
                        <button onclick="changeQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                </div>
                <strong>₹${item.price * item.quantity}</strong>
            </div>
        `;
    });
    document.getElementById("cartTotal").textContent = "₹" + total;

}

function changeQuantity(index, value) {
    cart[index].quantity += value;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCartCount();
    displayCart();
}

document.querySelectorAll(".close-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        const popup = document.getElementById(button.dataset.close);
        closePopup(popup);
    });
});




document.querySelectorAll(".modal-overlay").forEach(function(popup) {
    popup.addEventListener("click", function(event) {
        if (event.target === popup) {
            closePopup(popup);
        }
    });
});



const heartButtons = document.querySelectorAll(".heart-btn");
heartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.classList.toggle("liked");
        const icon = button.querySelector("i");
        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");
    });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        const category = button.dataset.filter;
        let visibleCount = 0;
        foodCards.forEach(function(card) {
            if (category === "All" || card.dataset.category === category) {
                card.hidden = false;
                visibleCount++;
            } else {
                card.hidden = true;
            }
        });
        document.getElementById("noResults").hidden = visibleCount !== 0;
    });
});

document.querySelectorAll(".category-card").forEach(function(card) {
    card.addEventListener("click", function() {
        const category = card.dataset.category;
        filterButtons.forEach(function(button) {
            button.classList.remove("active");
            if (button.dataset.filter === category) {
                button.classList.add("active");
            }
        });
        let visibleCount = 0;
        foodCards.forEach(function(food) {
            if (food.dataset.category === category) {
                food.hidden = false;
                visibleCount++;
            } else {
                food.hidden = true;
            }
        });
        document.getElementById("noResults").hidden = visibleCount !== 0;
    });
});




document.getElementById("searchBtn").addEventListener("click", function() {
    const searchValue = document.getElementById("searchInput").value.toLowerCase();
    let visibleCount = 0;
    foodCards.forEach(function(card) {
        const foodName = card.dataset.name.toLowerCase();
        if (foodName.includes(searchValue)) {
            card.hidden = false;
            visibleCount++;
        } else {
            card.hidden = true;
        }
    });
    document.getElementById("noResults").hidden = visibleCount !== 0;
    document.getElementById("popular").scrollIntoView({
        behavior: "smooth"
    });
});


const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("open");
    if (navLinks.classList.contains("open")) {
        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});


document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("open");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

document.getElementById("checkoutButton").addEventListener("click", function() {
    if (cart.length === 0) {
        showMessage("Your cart is empty!");
    } else {
        showMessage("Your order is ready for checkout!");
        closePopup(cartModal);
    }
});

const carouselTrack = document.getElementById("carouselTrack");
const prevReview = document.getElementById("prevReview");
const nextReview = document.getElementById("nextReview");
const carouselDots = document.querySelectorAll("#carouselDots button");
let currentReview = 0;

function getVisibleCards() {
    if (window.innerWidth <= 700) {
        return 1;
    }
    return 3;
}

function moveCarousel() {
    const cards = carouselTrack.querySelectorAll(".testimonial-card");
    const visibleCards = getVisibleCards();
    const maxIndex = cards.length - visibleCards;
    if (currentReview > maxIndex) {
        currentReview = 0;
    }
    if (currentReview < 0) {
        currentReview = maxIndex;
    }
    const cardWidth = cards[0].offsetWidth + 22;
    carouselTrack.style.transform =
        `translateX(-${currentReview * cardWidth}px)`;
    carouselDots.forEach(function(dot, index) {
        dot.classList.toggle(
            "active",
            index === Math.min(currentReview, carouselDots.length - 1)
        );
    });
}


nextReview.addEventListener("click", function() {
    const cards = carouselTrack.querySelectorAll(".testimonial-card");
    const maxIndex = cards.length - getVisibleCards();
    currentReview++;
    if (currentReview > maxIndex) {
        currentReview = 0;
    }
    moveCarousel();
});


prevReview.addEventListener("click", function() {
    const cards = carouselTrack.querySelectorAll(".testimonial-card");
    const maxIndex = cards.length - getVisibleCards();
    currentReview--;
    if (currentReview < 0) {
        currentReview = maxIndex;
    }
    moveCarousel();
});

carouselDots.forEach(function(dot, index) {
    dot.addEventListener("click", function() {
        currentReview = Math.min(
            index,
            carouselTrack.querySelectorAll(".testimonial-card").length - getVisibleCards()
        );
        moveCarousel();
    });
});


window.addEventListener("resize", function() {
    moveCarousel();
});
moveCarousel();

