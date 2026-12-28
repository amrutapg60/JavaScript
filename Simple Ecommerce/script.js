
let count = 0;

function addToCart() {
    count++;

    document.getElementById("cart").innerText = count;

    alert("Product added to cart!");
}
