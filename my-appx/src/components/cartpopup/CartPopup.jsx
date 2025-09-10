import React from "react";
import "./CartPopup.css";

function CartPopup({ CartPopup, removeFromCartPopup }) {
  const total = CartPopup.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="cart">
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? <p>No items in cart</p> : (
        <ul>
          {cart.map((item, i) => (
            <li key={i}>
              {item.name} - {item.color} - Size {item.size} (x{item.quantity}) 
              <button onClick={() => removeFromCartPopup(item.id, item.color, item.size)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ${total}</h3>
    </section>
  );
}

export default CartPopup;
