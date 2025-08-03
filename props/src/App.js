import React, { useState } from 'react';
import Header from './Header';
import Product from './Product';

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div>
      <Header cartCount={cartCount} />
      <Product onAddToCart={handleAddToCart} />
    </div>
  );
}

export default App;