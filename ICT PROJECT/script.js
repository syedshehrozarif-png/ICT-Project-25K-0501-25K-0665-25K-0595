// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Select all Add to Cart buttons
const addButtons = document.querySelectorAll('.add-btn');

addButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const itemDiv = btn.parentElement;

        // Get item name
        const itemName = itemDiv.querySelector('h3').innerText;

        // Get item price
        const itemPrice = itemDiv.querySelector('.price').innerText;

        // Get image source
        const itemImg = itemDiv.parentElement.querySelector('img').src;

        // Add to cart
        cart.push({ item: itemName, price: itemPrice, img: itemImg });

        // Save cart to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));

        // Feedback to user
        alert(itemName + " added to cart!");
        console.log(cart); // optional, for debugging
    });
});