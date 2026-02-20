// CART STORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ADD PRODUCT
function addToCart(name, price, image) {
  cart.push({ name, price, image, qty: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
  updateCartCount();
}

// UPDATE CART ICON NUMBER
function updateCartCount() {
  let total = cart.length;
  let el = document.getElementById("cartQty");
  if (el) el.innerText = total;
}

// LOAD COUNT ON PAGE LOAD
updateCartCount();

function loadCart() {
  let items = JSON.parse(localStorage.getItem("cart")) || [];
  let area = document.getElementById("cartItems");

  if (!area) return;

  area.innerHTML = "";

  items.forEach((item, index) => {
    area.innerHTML += `
      <tr>
        <td>
          <img src="${item.image}" width="60">
          ${item.name}
        </td>
        <td>$${item.price}</td>
        <td>${item.qty}</td>
        <td>
          <button onclick="removeItem(${index})" class="btn btn-danger btn-sm">
            Remove
          </button>
        </td>
      </tr>
    `;
  });
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

loadCart();