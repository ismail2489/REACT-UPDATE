import React from "react";
import "./Products.css";

const products = [
  { id: 1, name: "Sneaker A", price: 80, color: "Black", size: 42, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Sneaker B", price: 120, color: "White", size: 40, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Running Shoe", price: 90, color: "Blue", size: 41, image: "https://via.placeholder.com/150" },
  { id: 4, name: "Casual Shoe", price: 75, color: "Brown", size: 43, image: "https://via.placeholder.com/150" },
];

function Products({ addToCart }) {
  return (
    <section id="products" className="products">
      <h2>Our Products</h2>
      <div className="grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
            <p>Color: {product.color}</p>
            <p>Size: {product.size}</p>
            <button onClick={() => addToCart(product)}>Buy Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
