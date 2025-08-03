import React from 'react';

function Product({ onAddToCart }) {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Produit C</h2>
      <button onClick={onAddToCart}>Ajouter au panier</button>
    </div>
  );
}

export default Product;