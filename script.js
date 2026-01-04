let total = 0;
const cart = document.getElementById("cart");
const totalDisplay = document.getElementById("total");

function addToCart(name, price) {
  const li = document.createElement("li");
  li.textContent = `${name} - ${price} €`;
  cart.appendChild(li);

  total += price;
  totalDisplay.textContent = total;
}

function order() {
  alert("Commande envoyée ! (démo)");
}
