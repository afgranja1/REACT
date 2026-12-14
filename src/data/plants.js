export const categories = [
  { id: 'easy', name: 'Fáciles de cuidar', description: 'Verde sin complicaciones.' },
  { id: 'tropical', name: 'Tropicales', description: 'Texturas que llenan de vida.' },
  { id: 'decorative', name: 'Decorativas', description: 'Pequeños detalles, grandes cambios.' }
];

export const plants = [
  { id: 1, name: 'Sansevieria', category: 'easy', price: 45000, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae2b75?auto=format&fit=crop&w=900&q=85', description: 'Resistente y perfecta para principiantes.' },
  { id: 2, name: 'Zamioculca', category: 'easy', price: 52000, image: 'https://images.unsplash.com/photo-1632207691143-643e2b6f3b1f?auto=format&fit=crop&w=900&q=85', description: 'Hojas brillantes y mantenimiento sencillo.' },
  { id: 3, name: 'Pothos dorado', category: 'easy', price: 38000, image: 'https://images.unsplash.com/photo-1600411832986-5a4476c3c5a8?auto=format&fit=crop&w=900&q=85', description: 'Una planta colgante de crecimiento generoso.' },
  { id: 4, name: 'Monstera deliciosa', category: 'tropical', price: 89000, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=900&q=85', description: 'Hojas grandes con cortes naturales.' },
  { id: 5, name: 'Calathea orbifolia', category: 'tropical', price: 76000, image: 'https://images.unsplash.com/photo-1597055181300-c6c7b9f9b8e8?auto=format&fit=crop&w=900&q=85', description: 'Follaje ornamental de tonos suaves.' },
  { id: 6, name: 'Palma areca', category: 'tropical', price: 68000, image: 'https://images.unsplash.com/photo-1597055181449-4f3f2e9f3d91?auto=format&fit=crop&w=900&q=85', description: 'Aporta altura y frescura al ambiente.' },
  { id: 7, name: 'Ficus elastica', category: 'decorative', price: 72000, image: 'https://images.unsplash.com/photo-1616627451515-cbc80e5ece35?auto=format&fit=crop&w=900&q=85', description: 'Hojas robustas y elegantes.' },
  { id: 8, name: 'Peperomia', category: 'decorative', price: 34000, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=900&q=85', description: 'Compacta, ideal para escritorios.' },
  { id: 9, name: 'Drácena marginata', category: 'decorative', price: 61000, image: 'https://images.unsplash.com/photo-1597055181300-c6c7b9f9b8e8?auto=format&fit=crop&w=900&q=85', description: 'Una silueta vertical y contemporánea.' }
];

export const formatPrice = value => new Intl.NumberFormat('es-CO', {
  style: 'currency', currency: 'COP', maximumFractionDigits: 0
}).format(value);
