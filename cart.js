let items = [
  {
    id: 1,
    picture: "images/1.png",
    name: "Букет 1",
    price: 20,
  },
  {
    id: 2,
    picture: "images/2.png",
    name: "Букет 2",
    price: 22,
  },
  {
    id: 3,
    picture: "images/3.png",
    name: "Букет 3",
    price: 18,
  },
  {
    id: 4,
    picture: "images/4.png",
    name: "Букет 4",
    price: 25,
  },
  {
    id: 5,
    picture: "images/5.png",
    name: "Букет 5",
    price: 28,
  },
  {
    id: 6,
    picture: "images/6.png",
    name: "Букет 6",
    price: 15,
  },
];
let cart = JSON.parse(localStorage.getItem("cart") || "[]");
let buttonsCart = document.querySelectorAll(".cart-button");
buttonsCart.forEach((button, index) => {
  button.addEventListener("click", () => {
    let productId = items[index].id;
    cart.push(productId);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Товар добавлен в корзину");
  });
});
let cartContainer = document.querySelector(".cart-container");
let totalPrice = document.querySelector(".total");
cart.forEach(function (id) {
  let product = items.find((item) => item.id === id);
  cartContainer.innerHTML += `<div class="cart-item">
        <img src="${product.picture}">
        <p>${product.name}</p>
        <p>${product.price}</p>
    </div>`;
});

const total = cart.reduce((sum, id) => {
  const product = items.find((item) => item.id === id);
  return sum + (product ? product.price : 0);
}, 0);
totalPrice.innerHTML += ' '+total;
let cleaner = document.querySelector(".cleaner");
cleaner.addEventListener("click", () => {
  localStorage.removeItem("cart");
  cartContainer.innerHTML = "";
  cart = [];
  alert("Корзина очищена");
});
