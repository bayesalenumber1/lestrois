import React, { useContext } from 'react';
import { PanierContext } from './PanierContext';

function Header() {
  const { quantite } = useContext(PanierContext);

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#eee' }}>
      <h1>Ma Boutique</h1>
      <div>
        🛒 <span>{quantite}</span>
      </div>
    </header>
  );
}

export default Header;