document.addEventListener("DOMContentLoaded", function () {

  function getTbody() {
    return document.querySelector("#wishlistTable tbody");
  }

  function updateCounts() {
    const tbody = getTbody();
    if (!tbody) return;

    const rows = tbody.querySelectorAll("tr");
    const count = rows.length;

    const qty = document.getElementById("wishlistQty");
    const saved = document.getElementById("itemsSaved");

    if (qty) qty.textContent = count;
    if (saved) saved.textContent = count;

    // Show empty message
    if (count === 0) {
      tbody.innerHTML =
        "<tr><td colspan='5' style='text-align:center;'>Wishlist is empty</td></tr>";
    }
  }

  // Remove item
  document.addEventListener("click", function (e) {
    const btn = e.target.closest(".remove-btn");
    if (!btn) return;

    const row = btn.closest("tr");
    if (row) row.remove();

    updateCounts();
  });

  // Clear wishlist
  const clearBtn = document.getElementById("clearWishlist");
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      if (confirm("Are you sure you want to clear wishlist?")) {
        const tbody = getTbody();
        if (tbody) tbody.innerHTML = "";
        updateCounts();
      }
    });
  }

  // Initial count
  updateCounts();

});