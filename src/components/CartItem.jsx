import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeItem, updateQuantity } from '../features/cart/CartSlice.jsx'

export default function CartItem() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  const showCheckoutMessage = () => {
    window.alert('Thank you for shopping with Paradise Nursery! Checkout is coming soon.')
  }

  if (items.length === 0) {
    return (
      <main className="page-shell cart-page">
        <section className="empty-cart">
          <div className="empty-icon">🪴</div>
          <h1>Your cart is waiting to grow</h1>
          <p>You haven't added any plants yet. Explore the collection and find something green.</p>
          <Link className="button" to="/plants">Continue Shopping</Link>
        </section>
      </main>
    )
  }

  return (
    <main className="page-shell cart-page">
      <section className="page-intro cart-intro">
        <p className="eyebrow">Almost home</p>
        <h1>Your Shopping Cart</h1>
        <p>{totalItems} {totalItems === 1 ? 'plant' : 'plants'} selected for your space</p>
      </section>

      <div className="cart-layout">
        <section className="cart-list" aria-label="Cart items">
          {items.map((item) => (
            <article className="cart-row" key={item.id}>
              <img
                className="cart-thumb"
                src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=240&q=80`}
                alt={item.name}
              />
              <div className="cart-product-details">
                <h3>{item.name}</h3>
                <p>Unit price: ₹{item.price.toLocaleString('en-IN')}</p>
                <button className="text-button remove-button" onClick={() => dispatch(removeItem(item.id))} type="button">
                  Remove
                </button>
              </div>
              <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                <button
                  type="button"
                  aria-label={`Decrease ${item.name} quantity`}
                  onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                >−</button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  aria-label={`Increase ${item.name} quantity`}
                  onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                >+</button>
              </div>
              <strong className="line-total">₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
            </article>
          ))}
        </section>

        <aside className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-line"><span>Items ({totalItems})</span><span>₹{total.toLocaleString('en-IN')}</span></div>
          <div className="summary-line"><span>Delivery</span><span className="free-label">Free</span></div>
          <div className="summary-total"><span>Total</span><strong>₹{total.toLocaleString('en-IN')}</strong></div>
          <button className="button checkout-button" type="button" onClick={showCheckoutMessage}>Checkout</button>
          <Link className="continue-link" to="/plants">← Continue Shopping</Link>
        </aside>
      </div>
    </main>
  )
}
