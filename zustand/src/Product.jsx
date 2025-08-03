import useCartStore from './store'

function Product() {
    const addToCart = useCartStore((state) => state.addToCart)

    return (
        <div style={{ padding: '1rem'}}>
            <h2>Produit A</h2>
               <p>Prix: 20€</p>
                <button onClick= {addToCart}>Ajouter au panier</button>
               </div> 
    )
}
export default Product;