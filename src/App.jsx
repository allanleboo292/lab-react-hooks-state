
import React, { useState } from 'react';

import ProductList, { sampleProducts } from './components/ProductList';
import DarkModeToggle from './components/DarkModeToggle';
import Cart from './components/Cart';

import './App.css';

const App = () => {

  const [darkmode, setDarkMode] = useState(false);

  const [cartItems, setCartItems] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState('all');

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode);
  };

  // Add product to cart
  const addToCart = (product) => {
    setCartItems(prevItems => [...prevItems, product]);
  };

  // Filter products
  const filteredProducts =
    selectedCategory === 'all'
      ? sampleProducts
      : sampleProducts.filter(
          product => product.category === selectedCategory
        );

  return (
    <div className={darkmode ? 'app dark-mode' : 'app light-mode'}>

      <h1>🛒 Shopping App</h1>

      <p>
        Welcome! Your task is to implement filtering, cart management, and dark mode.
      </p>

      <DarkModeToggle
        darkmode={darkmode}
        toggleDarkMode={toggleDarkMode}
      />

      <div className="filter">
        <label htmlFor="category">
          Filter by Category:
        </label>

        <select
          id="category"
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          <option value="all">All</option>
          <option value="Fruits">Fruits</option>
          <option value="Dairy">Dairy</option>
        </select>
      </div>

      <ProductList
        products={filteredProducts}
        addToCart={addToCart}
      />

      <Cart cartItems={cartItems} />

    </div>
  );
};

export default App;
