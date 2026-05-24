'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { Product } from '@/data/products';

interface Props {
  product: Product;
}

export default function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();

  return (
    <button 
      className="btn btn-primary" 
      style={{ width: '100%', padding: '1rem', fontSize: '1.125rem' }}
      onClick={() => addToCart(product)}
    >
      Añadir al carrito - {product.price} €
    </button>
  );
}
