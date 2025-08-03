import { PanierProvider } from './PanierContext';
import Header from './Header';
import Produit from './Produit';
import './App.css';

function App() {
  return (
    <PanierProvider>
      <div>
        <Header />
        <h2>Le panier</h2>
        <Produit />
      </div>
    </PanierProvider>
  );
}

export default App;