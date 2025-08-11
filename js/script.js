// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  // Select all needed elements
  const totalPriceElement = document.querySelector('.total');
  const productList = document.querySelector('.list-products');

  // Helper function to update total price
  function updateTotalPrice() {
    let total = 0;

    // Loop through all product cards currently in DOM
    const products = productList.querySelectorAll('.card-body > .card');
    products.forEach(product => {
      const quantityEl = product.querySelector('.quantity');
      const priceEl = product.querySelector('.unit-price');

      const quantity = parseInt(quantityEl.textContent);
      const priceText = priceEl.textContent.trim(); // e.g. "100 $"
      const price = parseFloat(priceText.replace('$', '').trim());

      total += quantity * price;
    });

    // Update the total price display with 2 decimals
    totalPriceElement.textContent = total.toFixed(2) + ' $';
  }

  // Handle click events on the product list container (event delegation)
  productList.addEventListener('click', event => {
    const target = event.target;

    // + button clicked
    if (target.classList.contains('fa-plus-circle')) {
      const quantityEl = target.parentElement.querySelector('.quantity');
      let quantity = parseInt(quantityEl.textContent);
      quantity++;
      quantityEl.textContent = quantity;
      updateTotalPrice();
    }

    // - button clicked
    else if (target.classList.contains('fa-minus-circle')) {
      const quantityEl = target.parentElement.querySelector('.quantity');
      let quantity = parseInt(quantityEl.textContent);
      if (quantity > 0) {
        quantity--;
        quantityEl.textContent = quantity;
        updateTotalPrice();
      }
    }

    // Trash icon clicked - delete product
    else if (target.classList.contains('fa-trash-alt')) {
      // Remove the card-body container holding this product
      // Traversing DOM up: fa-trash-alt > div > card-body > card-body wrapper
      // Our structure: fa-trash-alt inside <div>, inside <div class="card-body"> (outer)
      const cardBodyDiv = target.closest('.card-body');
      if (cardBodyDiv) {
        cardBodyDiv.remove();
        updateTotalPrice();
      }
    }

    // Heart icon clicked - toggle like
    else if (target.classList.contains('fa-heart')) {
      target.classList.toggle('liked');
    }
  });

  // Optional: Add some CSS for liked hearts (you can also add this to your CSS file)
  const style = document.createElement('style');
  style.textContent = `
    .fa-heart.liked {
      color: red;
    }
  `;
  document.head.appendChild(style);

  // Initialize total price on page load
  updateTotalPrice();
});