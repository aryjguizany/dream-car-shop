// Wait until the page is fully loaded
window.addEventListener("DOMContentLoaded", function () {
  // Dropdown toggle on click
  document.querySelectorAll(".dropdown > a").forEach((link) => {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const menu = link.nextElementSibling; // ul.dropdown-menu
      menu.style.display = menu.style.display === "block" ? "none" : "block";
    });
  });

  // Handle "Add to Cart" button clicks
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const productName = btn.closest(".card").querySelector("h3").textContent;
      alert(`${productName} has been added to your cart! 🛒`);
    });
  });
});
