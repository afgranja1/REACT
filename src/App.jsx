import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import ProductList from './pages/ProductList.jsx';
import CartItem from './pages/CartItem.jsx';

export default function App() {
  return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/plants" element={<ProductList/>}/><Route path="/cart" element={<CartItem/>}/><Route path="*" element={<Home/>}/></Routes><footer className="site-footer">PARADISE NURSERY <span>·</span> Cultiva un espacio feliz.</footer></>;
}
