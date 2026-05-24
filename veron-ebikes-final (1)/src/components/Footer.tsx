'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';

export default function Footer() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link href="/" style={{ display: 'inline-block', marginBottom: '1rem' }}>
              <img 
                src="/images/logo.png" 
                alt="VERON Logo" 
                style={{ 
                  height: '120px', 
                  width: 'auto', 
                  display: 'block',
                  filter: theme === 'dark' 
                    ? 'grayscale(1) contrast(10)' 
                    : 'grayscale(1) invert(1) contrast(10)',
                  mixBlendMode: theme === 'dark' ? 'screen' : 'multiply',
                  transition: 'filter 0.3s ease'
                }} 
              />
            </Link>
            <p>
              {t('footer.description')}
            </p>
          </div>
          
          <div className="footer-col">
            <h3>{t('footer.quickLinks')}</h3>
            <ul className="footer-links">
              <li><Link href="/">{t('nav.home')}</Link></li>
              <li><Link href="/catalogo">{t('nav.catalog')}</Link></li>
              <li><Link href="/blog">{t('nav.blog')}</Link></li>
              <li><Link href="/contacto">{t('nav.contact')}</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>{t('footer.ourModels')}</h3>
            <ul className="footer-links">
              <li><Link href="/catalogo/veron-fold">Veron Fold</Link></li>
              <li><Link href="/catalogo/veron-mountain">Veron Mountain</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>{t('footer.contact')}</h3>
            <ul className="footer-links">
              <li>Calle de la Innovación, 123. Madrid</li>
              <li>+34 900 123 456</li>
              <li>info@veronbikes.com</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} VERON Bikes. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
