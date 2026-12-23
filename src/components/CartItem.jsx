import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navbar } from './ProductList';
import { removeItem, updateQuantity, selectCartItems, selectCartCount, selectCartTotal } from '../redux/CartSlice';
import { formatPrice } from '../format';
import './CartItem.css';

export default function CartItem({ navigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartCount = useSelector(selectCartCount);
  const totalAmount = useSelector(selectCartTotal);
  const [checkoutMessage, setCheckoutMessage] = useState('');

  function changeQuantity(id, quantity) {
    dispatch(updateQuantity({ id, quantity }));
  }

  return (
    <>
      <Navbar navigate={navigate} currentPage="cart" />
      <main className="page-shell cart-page">
        <div className="page-heading">
          <h1>Your shopping cart</h1>
          <p>{cartCount} {cartCount === 1 ? 'plant' : 'plants'} ready for a new home.</p>
        </div>
        <div className="cart-layout">
          <section className="cart-items" aria-label="Cart items">
            {cartItems.length === 0 && (
              <div className="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Discover a new plant to brighten your space.</p>
                <button className="primary-button" onClick={() => navigate('plants')}>Continue Shopping</button>
              </div>
            )}
            {cartItems.map(item => (
              <article className="cart-item" key={item.id}>
                <img className="cart-thumbnail" src={item.image} alt={item.name + ' in a pot'} />
                <div className="cart-item-details">
                  <h2>{item.name}</h2>
                  <p className="unit-price">Unit price: {formatPrice(item.price)}</p>
                  <div className="quantity-controls">
                    <button onClick={() => changeQuantity(item.id, item.quantity - 1)} aria-label={`Decrease quantity of ${item.name}`}>−</button>
                    <span aria-label="Quantity">{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.id, item.quantity + 1)} aria-label={`Increase quantity of ${item.name}`}>+</button>
                  </div>
                  <button className="delete-button" onClick={() => dispatch(removeItem(item.id))} aria-label={`Delete ${item.name}`}>Delete</button>
                </div>
                <div className="cart-item-total">
                  <span>Item total</span>
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                </div>
              </article>
            ))}
          </section>
          <aside className="order-summary">
            <h2>Order summary</h2>
            <div className="summary-row"><span>Total items</span><span>{cartCount}</span></div>
            <div className="summary-row summary-total"><span>Total cart amount</span><strong>{formatPrice(totalAmount)}</strong></div>
            <button className="primary-button checkout-button" disabled={cartItems.length === 0} onClick={() => setCheckoutMessage('Checkout Coming Soon!')}>Checkout</button>
            {checkoutMessage && cartItems.length > 0 && <p className="checkout-message" role="status">{checkoutMessage}</p>}
            <button className="secondary-button" onClick={() => navigate('plants')}>Continue Shopping</button>
          </aside>
        </div>
      </main>
    </>
  );
}
