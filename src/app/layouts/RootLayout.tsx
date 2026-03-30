import { CartProvider } from '../../contexts/CartContext';
import { Toaster } from 'sonner';
import { Layout } from '../components/Layout';

export function RootLayout() {
  return (
    <CartProvider>
      <Layout />
      <Toaster position="top-right" richColors />
    </CartProvider>
  );
}
