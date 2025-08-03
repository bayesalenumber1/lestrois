
import React, { useContext } from 'react';
import { PanierContext } from './PanierContext';

function Produit() {
  const { ajouterAuPanier } = useContext(PanierContext);

  return (
    <div style={{ padding: '20px' }}>
      <h3>Produit B</h3>
      <button onClick={ajouterAuPanier}>Ajouter au panier</button>
    </div>
  );
}

export default Produit;