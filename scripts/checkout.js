import {renderCheckoutHeader} from "./checkout/checkoutHeader.js";
import {renderOrderSummary} from "./checkout/orderSummary.js";
import {renderPaymentSummary} from "./checkout/paymentSummary.js";
import {loadProducts} from "../data/products.js";

await Promise.all([
  loadProducts()
  //loadCart()
  // use Promise.all to run loadProducts() and loadCart and all the multiple promises at the same time, don't await then otherwise they will run one at a time.
]); 

renderCheckoutHeader();
renderOrderSummary();
renderPaymentSummary();