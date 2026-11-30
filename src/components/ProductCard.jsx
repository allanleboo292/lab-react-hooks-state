
import React from 'react';

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>

      <p>Price: {product.price}</p>

      <p>Category: {product.category}</p>

      <p>
        Status: {product.inStock ? 'In Stock' : 'Out of Stock'}
      </p>

      <button
        data-testid={`product-${product.id}`}
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
