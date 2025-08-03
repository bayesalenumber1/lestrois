import React, { useState, createContext } from 'react';

export const PanierContext = createContext();

export const PanierProvider = ({ children }) => {
  const [quantite, setQuantite] = useState(0);

  const ajouterAuPanier = () => {
    setQuantite(prevQuantite => prevQuantite + 1);
  };

  return (
    <PanierContext.Provider value={{ quantite, ajouterAuPanier }}>
      {children}
    </PanierContext.Provider>
  );
};