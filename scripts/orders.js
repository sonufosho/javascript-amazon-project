import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import formatMoney from './utils/formatMoney.js';
import {orders} from '../data/orders.js';
import {loadProducts, getProduct} from '../data/products.js';
import {addToCart} from '../data/cart.js';
import {amazonHeader} from './amazonHeader.js';
import {calculateCartQuantity} from '../data/cart.js';

await loadProducts();

amazonHeader();

let ordersHTML = '';

orders.forEach((order) => {
  const orderTimeString = dayjs(order.orderTime).format('MMMM D');

  ordersHTML += `
    <div class="order-container">
          
      <div class="order-header">
        <div class="order-header-left-section">
          <div class="order-date">
            <div class="order-header-label">Order Placed:</div>
            <div>${orderTimeString}</div>
          </div>
          <div class="order-total">
            <div class="order-header-label">Total:</div>
            <div>$${formatMoney(order.totalCostCents)}</div>
          </div>
        </div>

        <div class="order-header-right-section">
          <div class="order-header-label">Order ID:</div>
          <div>${order.id}</div>
        </div>
      </div>

      <div class="order-details-grid js-order-details-grid">
        ${productsListHTML(order)}
      </div>
    </div>
  `;

  document.querySelector('.js-orders-grid')
    .innerHTML = ordersHTML;
});

function productsListHTML(order) {
  let productsListHTML = '';

  order.products.forEach((productDetails) => {
    const matchingProduct = getProduct(productDetails.productId);
    const estimatedDeliveryTimeString = dayjs(productDetails.estimatedDeliveryTime).format('MMMM D');

    productsListHTML += `
      <div class="product-image-container">
        <img src="${matchingProduct.image}">
      </div>

      <div class="product-details">
        <div class="product-name">
          ${matchingProduct.name}
        </div>
        <div class="product-delivery-date">
          Arriving on: ${estimatedDeliveryTimeString}
        </div>
        <div class="product-quantity">
          Quantity: ${productDetails.quantity}
        </div>
        <button class="buy-again-button button-primary js-buy-again-button"
          data-product-id="${productDetails.productId}">
          <img class="buy-again-icon" src="images/icons/buy-again.png">
          <span class="buy-again-message">Buy it again</span>
        </button>
      </div>

      <div class="product-actions">
        <button class="track-package-button button-secondary js-track-package-button"
          data-order-id="${order.id}"
          data-product-id="${productDetails.productId}">
          Track package
        </button>
      </div>
    `;
  });

  return productsListHTML;
}

document.querySelectorAll('.js-buy-again-button')
  .forEach((button) => {
    button.addEventListener('click', () => {
      const { productId } = button.dataset;

      addToCart(productId);

      button.innerHTML = 'Added';
      setTimeout(() => {
        button.innerHTML = `
          <img class="buy-again-icon" src="images/icons/buy-again.png">
          <span class="buy-again-message">Buy it again</span>
        `;
      }, 1000);

      updateCartQuantity();
    });
  });

document.querySelectorAll('.js-track-package-button')
  .forEach((button) => {
    button.addEventListener('click', () => {
      const { orderId, productId } = button.dataset;

      window.location.href = `tracking.html?orderId=${orderId}&productId=${productId}`;
    });
  });

function updateCartQuantity() {
  let cartQuantity = calculateCartQuantity();

  document.querySelector('.js-cart-quantity')
    .innerHTML = cartQuantity;
}