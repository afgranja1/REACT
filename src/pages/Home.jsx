import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import AboutUs from '../components/AboutUs.jsx';

export default function Home() {
  return <main className="home-page">
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow"><Leaf size={15}/> NATURALEZA PARA TU ESPACIO</span>
        <h1>Haz que tu hogar<br/><em>florezca.</em></h1>
        <AboutUs />
        <Link className="primary-btn" to="/plants">Comenzar <ArrowRight size={18}/></Link>
        <p className="hero-note">Pequeñas plantas. Grandes momentos.</p>
      </div>
      <div className="hero-image" role="img" aria-label="Plantas de interior decorando un espacio luminoso" />
    </section>
  </main>;
}
