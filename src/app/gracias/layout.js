export const metadata = {
  alternates: {
    canonical: 'https://www.croko.co/gracias',
  },
  title: 'Gracias por tu Compra - Kit Pinta Barriguitas en Casa',
  description: 'Tu pedido del Kit Pinta Barriguitas en Casa ha sido confirmado exitosamente. Gracias por tu compra.',
  robots: 'noindex, nofollow', // Prevent indexing of thank you pages
};

export default function GraciasLayout({ children }) {
  return children;
}
