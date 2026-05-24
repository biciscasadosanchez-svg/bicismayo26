import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/context/CartContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';

export const metadata: Metadata = {
  title: 'VERON | Bicicletas Eléctricas Premium',
  description: 'Descubre la libertad con VERON. Bicicletas eléctricas plegables y de montaña de alta calidad, diseño innovador y rendimiento excepcional.',
  keywords: 'bicicletas eléctricas, e-bikes, VERON, bicicleta plegable, bicicleta de montaña, movilidad urbana, e-MTB',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <CartProvider>
              <Navbar />
              <CartDrawer />
              <main style={{ minHeight: '100vh' }}>
                {children}
              </main>
              <Footer />
            </CartProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
