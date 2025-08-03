import useCartStore from './store'

function Header () {
    const cartCount = useCartStore ((state) => state.cartCount)
    return (
        <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem'}}>
            <h1>Ma Boutique</h1>
            <div>
                Panier : <strong>{cartCount}</strong>
                </div>
                </header>
    )
}
    
export default Header