import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { filterProducts } = useProducts();

  const [category, setCategory] = useState(searchParams.get('cat') || 'all');
  const [sort, setSort] = useState(searchParams.get('sort') || 'default');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const cat = searchParams.get('cat');
    if (cat) setCategory(cat);
  }, [searchParams]);

  const products = filterProducts({ category, search, sort });

  const handleCategory = (cat) => {
    setCategory(cat);
    if (cat === 'all') {
      searchParams.delete('cat');
    } else {
      searchParams.set('cat', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="container">
      <div className="shop-header">
        <div>
          <h1>Nuestra Tienda</h1>
          <p>{products.length} producto{products.length !== 1 ? 's' : ''}</p>
        </div>
        <div style={{ display: 'flex', gap: 15, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="filters">
            {[
              { key: 'all', label: 'Todos' },
              { key: 'cafes', label: 'Cafés' },
              { key: 'accesorios', label: 'Accesorios' },
              { key: 'snacks', label: 'Snacks' }
            ].map(f => (
              <button
                key={f.key}
                className={`filter-btn ${category === f.key ? 'active' : ''}`}
                onClick={() => handleCategory(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="default">Ordenar por</option>
            <option value="price-asc">Menor precio</option>
            <option value="price-desc">Mayor precio</option>
            <option value="name">Nombre A-Z</option>
          </select>
        </div>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="products-grid">
        {products.length > 0 ? (
          products.map(p => <ProductCard key={p.id} product={p} />)
        ) : (
          <p style={{ gridColumn: '1/-1', textAlign: 'center', padding: 40, color: '#666' }}>
            No se encontraron productos
          </p>
        )}
      </div>
    </div>
  );
}
