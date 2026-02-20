document.addEventListener("DOMContentLoaded", function () {

  function getWishlist() {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
  }

  function saveWishlist(items) {
    localStorage.setItem("wishlist", JSON.stringify(items));
  }

  function updateWishlistBadge() {
    const items = getWishlist();
    const badge = document.querySelector(".fa-heart-o").closest("a").querySelector(".qty");
    if (badge) badge.textContent = items.length;
  }

  // click add to wishlist
  document.addEventListener("click", function (e) {
    const btn = e.target.closest(".add-to-wishlist");
    if (!btn) return;

    const product = btn.closest(".product");
    if (!product) return;

    const item = {
      id: product.getAttribute("data-name"),  // simple id
      name: product.getAttribute("data-name"),
      price: product.getAttribute("data-price"),
      img: product.getAttribute("data-img")
    };

    let wishlist = getWishlist();

    // prevent duplicates
    const already = wishlist.some(x => x.id === item.id);
    if (!already) {
      wishlist.push(item);
      saveWishlist(wishlist);
      alert(item.name + " added to wishlist!");
    } else {
      alert("This item is already in your wishlist.");
    }

    updateWishlistBadge();
  });

  updateWishlistBadge();
});