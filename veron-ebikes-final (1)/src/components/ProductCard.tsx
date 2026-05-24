'use client';

import React from 'react';
import Link from 'next/link';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { t, language } = useLanguage();

  const features = product.features[language] || product.features.es;

  return (
    <div className="product-card">
      <Link href={`/catalogo/${product.slug}`} className="product-img-wrapper">
        <img src={product.image} alt={product.name} className="product-img" />
      </Link>
      
      <div className="product-info">
        <Link href={`/catalogo/${product.slug}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <div style={{ color: '#fbbf24', fontSize: '0.875rem' }}>⭐⭐⭐⭐⭐</div>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            {product.rating}/5 ({product.reviewsCount} {t('ui.reviews')})
          </span>
        </div>
        <div className="product-price">{product.price} €</div>
        
        <ul className="product-features">
          {features.slice(0, 3).map((feature, idx) => (
            <li key={idx}>✓ {feature}</li>
          ))}
        </ul>
        
        <div className="product-actions">
          <button 
            className="btn btn-primary"
            onClick={() => addToCart(product)}
          >
            {t('ui.addToCart')}
          </button>
          <Link href={`/catalogo/${product.slug}`} className="btn btn-secondary">
            {t('ui.viewDetails')}
          </Link>
        </div>
      </div>
    </div>
  );
}
