import React from 'react';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import Translate from '@/components/Translate';

export const metadata = {
  title: 'Catálogo | VERON Bicicletas Eléctricas',
  description: 'Explora nuestra colección de bicicletas eléctricas VERON. Modelos plegables y de montaña con la mejor tecnología.',
};

export default function CatalogoPage() {
  return (
    <div className="container" style={{ padding: '4rem 2rem 8rem' }}>
      <header className="page-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem' }}><Translate tKey="catalog.title" /></h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '1rem auto' }}>
          <Translate tKey="catalog.subtitle" />
        </p>
      </header>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
