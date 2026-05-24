import React from 'react';
import { products } from '@/data/products';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProductClient from './ProductClient';
import Translate from '@/components/Translate';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const resolvedParams = await params;
  const product = products.find((p) => p.slug === resolvedParams.slug);
  if (!product) return { title: 'Producto no encontrado' };
  
  return {
    title: `${product.name} | VERON`,
    description: product.description.es,
  };
}

export default async function ProductPage({ params }: Props) {
  const resolvedParams = await params;
  const product = products.find((p) => p.slug === resolvedParams.slug);
  
  if (!product) {
    notFound();
  }

  return (
    <div className="container" style={{ padding: '4rem 2rem 8rem' }}>
      <Link href="/catalogo" style={{ display: 'inline-block', marginBottom: '2rem', color: 'var(--text-muted)' }}>
        <Translate tKey="ui.backToCatalog" />
      </Link>
      
      <ProductClient product={product} />
    </div>
  );
}
