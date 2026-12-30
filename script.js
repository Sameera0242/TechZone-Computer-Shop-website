// Shopping cart counter
let cartCount = 0;

const countText = document.getElementById("cart-count");
const message = document.getElementById("cart-message");

document.querySelectorAll(".product button").forEach(function (button) {
    button.addEventListener("click", function () {
        const name = button.closest(".product").querySelector("h3").textContent;

        cartCount++;
        countText.textContent = cartCount;
        message.textContent = name + " added to cart.";
    });
});
