import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { decreaseQuantity, increaseQuantity, removeFromCart, selectCartCount, selectCartTotal } from '../store/CartSlice.jsx';
import { formatPrice } from '../data/plants.js';

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  return <main className="page-shell cart-page">
    <section className="page-intro"><span className="eyebrow">TU SELECCIÓN</span><h1>Tu carrito.</h1><p>Un poco de naturaleza está en camino.</p></section>
    {items.length === 0 ? <div className="empty-cart"><ShoppingBag size={42}/><h2>Tu carrito está esperando plantas.</h2><p>Explora la colección y encuentra tus favoritas.</p><Link className="primary-btn" to="/plants">Ver plantas <ArrowLeft size={17}/></Link></div> :
    <div className="cart-layout"><section className="cart-items"><div className="cart-subtitle">{count} {count === 1 ? 'artículo' : 'artículos'}</div>
      {items.map(item => <article className="cart-item" key={item.id}>
        <img className="cart-item-image" src={item.image} alt={item.name}/>
        <div className="cart-item-info"><h3 className="cart-item-name">{item.name}</h3><p className="cart-item-unit-price">{formatPrice(item.price)} <span>por unidad</span></p>
          <div className="quantity-control"><button aria-label="Disminuir cantidad" onClick={() => dispatch(decreaseQuantity(item.id))}><Minus size={15}/></button><span>{item.quantity}</span><button aria-label="Aumentar cantidad" onClick={() => dispatch(increaseQuantity(item.id))}><Plus size={15}/></button></div>
        </div>
        <div className="cart-item-end"><strong>{formatPrice(item.price * item.quantity)}</strong><button className="remove-btn" aria-label={'Eliminar '+item.name} onClick={() => dispatch(removeFromCart(item.id))}><Trash2 size={17}/> Eliminar</button></div>
      </article>)}
      <Link className="continue-link" to="/plants"><ArrowLeft size={16}/> Continuar comprando</Link>
    </section><aside className="order-summary"><h2>Resumen</h2><div><span>Plantas</span><strong>{count}</strong></div><div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div><button className="checkout-btn" onClick={() => window.alert('¡Gracias por tu interés! El pago estará disponible próximamente.')}>Pagar ahora</button><p>El pago estará disponible próximamente.</p></aside></div>}
  </main>;
}
