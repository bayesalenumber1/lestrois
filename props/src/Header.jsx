import React from 'react';

function Header({ cartCount }) {
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#eee' }}>
      <h1>Ma Boutique</h1>
      <div style={{ position: 'relative' }}>
        🛒
        <span style={{
          position: 'absolute',
          top: -10,
          right: -10,
          background: 'red',
          color: 'white',
          borderRadius: '50%',
          padding: '4px 8px',
          fontSize: '12px'
        }}>
          {cartCount}
        </span>
      </div>
    </header>
  );
}

export default Header;