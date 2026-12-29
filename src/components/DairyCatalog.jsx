import React, { useState } from 'react';
import { DAIRY_PRODUCTS } from '../data/dairyProducts';
import ProductCard from './ProductCard';

const PRE_LAUNCH_LABEL = 'Pre-Launch • Inquire on WhatsApp';

function DairyCatalog({
  user = null,
  products = DAIRY_PRODUCTS,
  hidePrices = true,
}) {
  const [cart, setCart] = useState({});

  // Add product to cart
  const handleAdd = (productId) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
  };

  // Remove product from cart
  const handleRemove = (productId) => {
    setCart((prev) => {
      const updatedCart = { ...prev };

      if (!updatedCart[productId] || updatedCart[productId] <= 1) {
        delete updatedCart[productId];
      } else {
        updatedCart[productId] -= 1;
      }

      return updatedCart;
    });
  };

  // Calculate cart totals and render products
  let totalAmount = 0;
  let selectedCount = 0;
  let totalQuantity = 0;

  const cards = [];

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const qty = cart[product.id] || 0;

    if (qty > 0) {
      totalAmount += product.price * qty;
      selectedCount++;
      totalQuantity += qty;
    }

    cards.push(
      <ProductCard
        key={product.id}
        product={product}
        quantity={qty}
        onAdd={handleAdd}
        onRemove={handleRemove}
        hidePrice={hidePrices}
        priceLabel={PRE_LAUNCH_LABEL}
      />
    );
  }

  // Send order details to WhatsApp
  const handleOrderNow = () => {
    if (selectedCount === 0) return;

    const orderItems = products
      .filter((product) => (cart[product.id] || 0) > 0)
      .map((product) => {
        const qty = cart[product.id];

        return hidePrices
          ? `${product.name} (${product.unit}) x ${qty}`
          : `${product.name} x ${qty} = ₹${product.price * qty}`;
      });

    const pricingSummary = hidePrices
      ? 'Please share pre-launch pricing and availability.'
      : `Total Amount: ₹${totalAmount}`;

    const message = `
Hello Ayansh Dairy Farm!

I would like to place an order:

${orderItems.join('\n')}

Total Quantity: ${totalQuantity}
${pricingSummary}

Please confirm my order.

Thank you!
    `.trim();

    // Replace with your verified business WhatsApp number
    const whatsappNumber = '917061879129';

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="dairy-catalog">

      {/* Catalog heading */}
      <div className="catalog-header">
        <h2>{hidePrices ? 'Upcoming Dairy Range' : 'Ayansh Dairy Farm'}</h2>

        <p>
          {hidePrices
            ? 'Select products below to inquire ahead of launch'
            : 'Freshness Straight From Our Farm'}
        </p>

        <div className="catalog-divider"></div>
      </div>

      {/* Logged-in user */}
      {user && (
        <div className="catalog-user">
          Welcome, {user.fullName || user.email}
        </div>
      )}

      {/* Product cards */}
      <div className="catalog-products">
        {cards}
      </div>

      {/* Cart summary */}
      <div className="cart-summary">

        <div className="cart-heading">
          <span>Your Shopping Cart</span>

          <span className="cart-count">
            {totalQuantity} Items
          </span>
        </div>

        <div className="cart-total">
          <span>{hidePrices ? 'Pricing' : 'Total Bill'}</span>
          <strong>{hidePrices ? PRE_LAUNCH_LABEL : `₹${totalAmount}`}</strong>
        </div>

        <div className="cart-details">
          {selectedCount} different products selected
        </div>

        {/* WhatsApp order button */}
        <button
          type="button"
          disabled={selectedCount === 0}
          onClick={handleOrderNow}
          className="checkout-button"
        >
          Click to Order Now
        </button>

      </div>
    </div>
  );
}

export default DairyCatalog;