import { Routes, Route, Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import AboutUs from './components/AboutUs.jsx';
import ProductList from './pages/ProductList.jsx';
import CartItem from './pages/CartItem.jsx';

function WelcomePage() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow"><Leaf size={15}/> UN RESPIRO NATURAL EN CASA</span>
          <h1>Welcome to<br/><em>Paradise Nursery</em></h1>
          <AboutUs />
          <Link className="primary-btn" to="/plants">Get Started <ArrowRight size={18}/></Link>
          <p className="hero-note">Cultiva calma, una hoja a la vez.</p>
        </div>
        <div className="hero-image" role="img" aria-label="Colección de plantas de interior en un hogar luminoso" />
      </section>
    </main>
  );
}

export default function App() {
  return <><Navbar/><Routes><Route path="/" element={<WelcomePage/>}/><Route path="/plants" element={<ProductList/>}/><Route path="/cart" element={<CartItem/>}/><Route path="*" element={<WelcomePage/>}/></Routes><footer className="site-footer">PARADISE NURSERY <span>·</span> Cultiva calma, una hoja a la vez.</footer></>;
}
