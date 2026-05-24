'use client';

import React, { useState } from 'react';

interface Props {
  image: string;
  gallery?: string[];
  name: string;
}

export default function ProductGallery({ image, gallery, name }: Props) {
  const images = gallery && gallery.length > 0 ? gallery : [image];
  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div>
      <div style={{ background: '#18181b', borderRadius: 'var(--radius-lg)', overflow: 'hidden', padding: '2rem', marginBottom: '1rem' }}>
        <img 
          src={mainImage} 
          alt={name} 
          style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 'var(--radius-md)' }} 
        />
      </div>
      
      {images.length > 1 && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${images.length}, 1fr)`, gap: '1rem' }}>
          {images.map((img, idx) => (
            <div 
              key={idx} 
              onClick={() => setMainImage(img)}
              style={{ 
                background: '#18181b', 
                borderRadius: 'var(--radius-md)', 
                overflow: 'hidden', 
                padding: '0.5rem',
                cursor: 'pointer',
                border: mainImage === img ? '2px solid var(--primary)' : '2px solid transparent',
                transition: 'border-color 0.3s ease'
              }}
            >
              <img 
                src={img} 
                alt={`${name} - vista ${idx + 1}`} 
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 'var(--radius-sm)' }} 
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
