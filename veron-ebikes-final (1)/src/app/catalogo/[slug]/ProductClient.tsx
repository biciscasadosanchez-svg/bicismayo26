'use client';
import React, { useState } from 'react';
import { Product } from '@/data/products';
import { productReviews } from '@/data/reviews';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import ProductGallery from '@/components/ProductGallery';

export default function ProductClient({ product }: { product: Product }) {
  const { t, language } = useLanguage();
  const { addToCart } = useCart();
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [color, setColor] = useState<'black' | 'dark-grey'>('black');

  const mountainGreyGallery = [
    '/images/veron-mountain-grey-1.jpg',
    '/images/veron-mountain-grey-2.jpg',
    '/images/veron-mountain-grey-3.jpg',
    '/images/veron-mountain-grey-4.jpg'
  ];

  const currentGallery = product.slug === 'veron-mountain' && color === 'dark-grey' 
    ? mountainGreyGallery 
    : (product.gallery || [product.image]);

  const description = product.description[language] || product.description.es;
  const features = product.features[language] || product.features.es;
  
  const reviews = productReviews.filter(r => r.productId === product.slug);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={i < Math.floor(rating) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#fbbf24', display: 'inline-block', marginRight: '2px' }}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ));
  };

  return (
    <div className="product-layout">
      <ProductGallery 
        key={color}
        image={currentGallery[0]} 
        gallery={currentGallery} 
        name={product.name} 
      />
      
      <div className="product-info-sticky">
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          {product.name}
        </h1>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex' }}>
            {renderStars(product.rating)}
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
            {product.rating}/5 ({product.reviewsCount} {t('ui.reviews')})
          </span>
        </div>

        {product.slug === 'veron-mountain' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Color</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={() => setColor('black')}
                style={{ 
                  width: '36px', height: '36px', borderRadius: '50%', 
                  backgroundColor: '#000000', 
                  border: color === 'black' ? '3px solid var(--primary)' : '1px solid var(--glass-border)',
                  cursor: 'pointer',
                  transition: 'border 0.2s ease'
                }}
                title="Negro"
              />
              <button 
                onClick={() => setColor('dark-grey')}
                style={{ 
                  width: '36px', height: '36px', borderRadius: '50%', 
                  backgroundColor: '#4b5563', 
                  border: color === 'dark-grey' ? '3px solid var(--primary)' : '1px solid var(--glass-border)',
                  cursor: 'pointer',
                  transition: 'border 0.2s ease'
                }}
                title="Gris Oscuro"
              />
            </div>
          </div>
        )}

        <div className="product-price" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
          {product.price} €
        </div>
        
        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '2rem', fontSize: '1.1rem', whiteSpace: 'pre-wrap' }}>
          {description}
        </p>
        
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>{t('product.featuresTitle')}</h3>
          <ul className="product-features" style={{ gap: '1rem' }}>
            {features.map((feature, idx) => (
              <li key={idx} style={{ fontSize: '1.1rem' }}>✓ {feature}</li>
            ))}
          </ul>
        </div>
        
        <button 
          className="btn btn-primary" 
          style={{ width: '100%', padding: '1.2rem', fontSize: '1.2rem', marginBottom: '3rem' }}
          onClick={() => addToCart(product)}
        >
          {t('ui.addToCart')}
        </button>

        <div className="product-reviews" style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Opiniones de Clientes</h3>
          <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '1.5rem' }}>
            {(showAllReviews ? reviews : reviews.slice(0, 10)).map(review => (
              <div key={review.id} style={{ backgroundColor: 'var(--card-bg)', padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 'bold' }}>{review.name}</span>
                  <div>{renderStars(review.rating)}</div>
                </div>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>"{review.comment}"</p>
              </div>
            ))}
          </div>
          {reviews.length > 10 && !showAllReviews && (
            <button 
              className="btn btn-secondary" 
              style={{ width: '100%', padding: '1rem', display: 'block', textAlign: 'center' }}
              onClick={() => setShowAllReviews(true)}
            >
              Ver más opiniones ({reviews.length - 10})
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
