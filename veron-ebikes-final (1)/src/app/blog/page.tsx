import React from 'react';
import Link from 'next/link';
import { blogPosts } from '@/data/blog';
import Translate from '@/components/Translate';

export const metadata = {
  title: 'Blog | VERON Bicicletas Eléctricas',
  description: 'Noticias, rutas y consejos sobre movilidad urbana y bicicletas eléctricas de montaña.',
};

interface Props {
  searchParams: { page?: string };
}

export default async function BlogPage({ searchParams }: Props) {
  const resolvedParams = await searchParams;
  const currentPage = parseInt(resolvedParams.page || '1');
  const maxPerPage = 6;
  const totalPages = Math.ceil(blogPosts.length / maxPerPage);
  
  const startIndex = (currentPage - 1) * maxPerPage;
  const paginatedPosts = blogPosts.slice(startIndex, startIndex + maxPerPage);

  return (
    <div className="container" style={{ paddingBottom: '8rem' }}>
      <header className="page-header">
        <h1 className="text-gradient"><Translate tKey="blog.title" /></h1>
        <p><Translate tKey="blog.subtitle" /></p>
      </header>
      
      <div className="blog-grid">
        {paginatedPosts.map((post) => (
          <article key={post.id} className="blog-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <Link href={`/blog/${post.id}`} style={{ position: 'relative', display: 'block' }}>
              <img src={post.image} alt={post.title} className="blog-img" />
              <span style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--primary)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 'bold' }}>
                {post.category}
              </span>
            </Link>
            <div className="blog-content" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
              <span className="blog-date">{post.date}</span>
              <Link href={`/blog/${post.id}`}>
                <h2 className="blog-title" style={{ fontSize: '1.25rem' }}>{post.title}</h2>
              </Link>
              <p className="blog-excerpt" style={{ flexGrow: 1 }}>{post.excerpt}</p>
              <Link href={`/blog/${post.id}`} className="btn btn-secondary" style={{ width: '100%', textAlign: 'center' }}>
                <Translate tKey="ui.readArticle" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '4rem' }}>
          {currentPage > 1 ? (
            <Link href={`/blog?page=${currentPage - 1}`} className="btn btn-secondary">
              ← Anterior
            </Link>
          ) : (
            <div style={{ width: '100px' }}></div>
          )}
          
          <span style={{ color: 'var(--text-muted)' }}>
            Página {currentPage} de {totalPages}
          </span>
          
          {currentPage < totalPages ? (
            <Link href={`/blog?page=${currentPage + 1}`} className="btn btn-secondary">
              Siguiente →
            </Link>
          ) : (
            <div style={{ width: '100px' }}></div>
          )}
        </div>
      )}
    </div>
  );
}
