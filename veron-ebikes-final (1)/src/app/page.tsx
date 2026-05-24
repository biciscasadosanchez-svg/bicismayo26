import React from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import Translate from '@/components/Translate';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex' }}>
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64" alt="Cliente" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid white', zIndex: 4, objectFit: 'cover' }} />
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64" alt="Cliente" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid white', marginLeft: '-12px', zIndex: 3, objectFit: 'cover' }} />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64" alt="Cliente" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid white', marginLeft: '-12px', zIndex: 2, objectFit: 'cover' }} />
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', border: '2px solid white', marginLeft: '-12px', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>+</div>
            </div>
            <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'white', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
              ⭐⭐⭐⭐⭐ <Translate tKey="home.socialProof" />
            </span>
          </div>
          
          <h1 className="hero-title">
            <Translate tKey="home.hero.title" />
          </h1>
          <p className="hero-subtitle">
            <Translate tKey="home.hero.subtitle" />
          </p>
          <div className="hero-buttons">
            <Link href="/catalogo" className="btn btn-primary">
              <Translate tKey="home.hero.catalogBtn" />
            </Link>
            <Link href="/contacto" className="btn btn-secondary">
              <Translate tKey="home.hero.contactBtn" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container section">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="text-gradient"><Translate tKey="home.models.title" /></h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '1rem auto' }}>
            <Translate tKey="home.models.subtitle" />
          </p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="container section" style={{ marginTop: '6rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h2 className="text-gradient"><Translate tKey="home.blog.title" /></h2>
            <p style={{ color: 'var(--text-muted)' }}><Translate tKey="home.blog.subtitle" /></p>
          </div>
          <Link href="/blog" className="btn btn-secondary" style={{ display: 'inline-block' }}>
            <Translate tKey="home.blog.viewAll" />
          </Link>
        </div>
        
        <div className="blog-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {/* Sample Blog Card 1 */}
          <div className="blog-card">
            <Link href="/blog/1" style={{ display: 'block' }}>
              <img src="/images/blog-1.jpg" alt="Rutas en bici" className="blog-img" />
            </Link>
            <div className="blog-content">
              <span className="blog-date">24 Mayo 2026</span>
              <Link href="/blog/1">
                <h3 className="blog-title">Las 5 mejores rutas urbanas para probar tu e-bike</h3>
              </Link>
              <p className="blog-excerpt">Descubre los recorridos más espectaculares por la ciudad, diseñados especialmente para sacar el máximo partido a tu bicicleta eléctrica VERON...</p>
              <Link href="/blog/1" style={{ color: 'var(--primary)', fontWeight: '600' }}><Translate tKey="ui.readMore" /> →</Link>
            </div>
          </div>
          
          {/* Sample Blog Card 2 */}
          <div className="blog-card">
            <Link href="/blog/2" style={{ display: 'block' }}>
              <img src="/images/blog-2.jpg" alt="Mantenimiento" className="blog-img" />
            </Link>
            <div className="blog-content">
              <span className="blog-date">15 Mayo 2026</span>
              <Link href="/blog/2">
                <h3 className="blog-title">Guía de mantenimiento para baterías de litio</h3>
              </Link>
              <p className="blog-excerpt">Prolonga la vida útil de la batería de tu e-bike con estos sencillos consejos de mantenimiento que puedes aplicar desde hoy mismo...</p>
              <Link href="/blog/2" style={{ color: 'var(--primary)', fontWeight: '600' }}><Translate tKey="ui.readMore" /> →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
