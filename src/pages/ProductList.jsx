import { useDispatch, useSelector } from 'react-redux';
import { Check, Plus } from 'lucide-react';
import { plants, categories, formatPrice } from '../data/plants.js';
import { addToCart } from '../store/CartSlice.jsx';

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const addedIds = new Set(cartItems.map(item => item.id));
  return <main className="page-shell">
    <section className="page-intro"><span className="eyebrow">COLECCIÓN BOTÁNICA</span><h1>Encuentra tu próxima planta.</h1><p>Una selección para llenar tus espacios de vida.</p></section>
    {categories.map(category => <section className="plant-category" key={category.id}>
      <div className="category-heading"><div><h2>{category.name}</h2><p>{category.description}</p></div><span>{plants.filter(p => p.category === category.id).length} variedades</span></div>
      <div className="plant-grid">{plants.filter(p => p.category === category.id).map(plant => {
        const added = addedIds.has(plant.id);
        return <article className="plant-card" key={plant.id}>
          <div className="plant-photo"><img className="plant-thumbnail" src={plant.image} alt={plant.name} loading="lazy"/></div>
          <div className="plant-info"><div><h3 className="plant-name">{plant.name}</h3><p>{plant.description}</p></div><strong className="plant-price">{formatPrice(plant.price)}</strong>
          <button className={added ? 'add-btn added' : 'add-btn'} disabled={added} onClick={() => dispatch(addToCart(plant))}>{added ? <><Check size={16}/> Agregada</> : <><Plus size={16}/> Agregar al carrito</>}</button></div>
        </article>;
      })}</div>
    </section>)}
  </main>;
}
