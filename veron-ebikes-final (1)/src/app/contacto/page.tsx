import React from 'react';
import Translate from '@/components/Translate';

export const metadata = {
  title: 'Contacto | VERON Bicicletas Eléctricas',
  description: 'Contacta con nuestro equipo para cualquier duda sobre nuestras bicicletas eléctricas.',
};

export default function ContactoPage() {
  return (
    <div className="container" style={{ padding: '4rem 2rem 8rem' }}>
      <header className="page-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem' }}><Translate tKey="contact.title" /></h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '1rem auto' }}>
          <Translate tKey="contact.subtitle" />
        </p>
      </header>
      
      <div className="contact-container">
        {/* Contact Info */}
        <div style={{ backgroundColor: 'var(--card-bg)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--glass-border)' }}>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '2rem', color: 'var(--foreground)' }}><Translate tKey="contact.info.title" /></h2>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}><Translate tKey="contact.info.store" /></h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>Calle de la Innovación, 123<br/>28000 Madrid, España</p>
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}><Translate tKey="contact.info.phone" /></h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>+34 900 123 456<br/><Translate tKey="contact.info.phone.hours" /></p>
          </div>
          
          <div>
            <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}><Translate tKey="contact.info.email" /></h3>
            <p style={{ color: 'var(--text-muted)' }}>info@veronbikes.com</p>
          </div>
        </div>
        
        {/* Contact Form */}
        <div style={{ background: 'var(--glass-bg)', padding: '3rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--glass-border)' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: 'var(--foreground)' }}><Translate tKey="contact.form.title" /></h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="name" style={{ color: 'var(--text-muted)', fontWeight: '500' }}><Translate tKey="contact.form.name" /></label>
              <input type="text" id="name" placeholder="Ej. Juan Pérez" style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--glass-border)', backgroundColor: 'var(--background)', color: 'var(--foreground)', fontSize: '1rem' }} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="email" style={{ color: 'var(--text-muted)', fontWeight: '500' }}><Translate tKey="contact.form.email" /></label>
              <input type="email" id="email" placeholder="juan@correo.com" style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--glass-border)', backgroundColor: 'var(--background)', color: 'var(--foreground)', fontSize: '1rem' }} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="subject" style={{ color: 'var(--text-muted)', fontWeight: '500' }}><Translate tKey="contact.form.subject" /></label>
              <select id="subject" style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--glass-border)', backgroundColor: 'var(--background)', color: 'var(--foreground)', fontSize: '1rem' }}>
                <option value="1"><Translate tKey="contact.form.subject.option1" /></option>
                <option value="2"><Translate tKey="contact.form.subject.option2" /></option>
                <option value="3"><Translate tKey="contact.form.subject.option3" /></option>
                <option value="4"><Translate tKey="contact.form.subject.option4" /></option>
              </select>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="message" style={{ color: 'var(--text-muted)', fontWeight: '500' }}><Translate tKey="contact.form.message" /></label>
              <textarea id="message" rows={5} placeholder="..." style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--glass-border)', backgroundColor: 'var(--background)', color: 'var(--foreground)', fontSize: '1rem', resize: 'vertical' }}></textarea>
            </div>
            
            <button type="button" className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.125rem', marginTop: '0.5rem' }}>
              <Translate tKey="contact.form.submit" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
