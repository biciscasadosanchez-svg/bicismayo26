import React from 'react';
import { blogPosts } from '@/data/blog';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Translate from '@/components/Translate';

interface Props {
  params: { id: string };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id,
  }));
}

export async function generateMetadata({ params }: Props) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.id === resolvedParams.id);
  if (!post) return { title: 'Artículo no encontrado' };
  
  return {
    title: `${post.title} | Blog VERON`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.id === resolvedParams.id);
  
  if (!post) {
    notFound();
  }

  // Convert markdown-like headers to actual HTML tags for simple rendering
  const formattedContent = post.content.split('\n\n').map((paragraph, idx) => {
    if (paragraph.startsWith('### ')) {
      return <h3 key={idx} style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--primary)' }}>{paragraph.replace('### ', '')}</h3>;
    }
    return <p key={idx} style={{ marginBottom: '1.5rem', lineHeight: '1.8', fontSize: '1.125rem', color: 'var(--text-muted)' }}>{paragraph}</p>;
  });

  return (
    <div className="container" style={{ padding: '4rem 2rem 8rem', maxWidth: '800px' }}>
      <Link href="/blog" style={{ display: 'inline-block', marginBottom: '2rem', color: 'var(--text-muted)' }}>
        <Translate tKey="ui.backToBlog" />
      </Link>
      
      <article>
        <span style={{ color: 'var(--primary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {post.category}
        </span>
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginTop: '1rem', marginBottom: '1rem', lineHeight: '1.2' }}>
          {post.title}
        </h1>
        <div style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
          <Translate tKey="blog.publishedOn" /> {post.date}
        </div>
        
        <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '4rem' }}>
          <img src={post.image} alt={post.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>
        
        <div className="blog-body">
          {formattedContent}
        </div>
      </article>
    </div>
  );
}
