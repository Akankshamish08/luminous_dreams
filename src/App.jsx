import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { LoadingProvider } from './context/LoadingContext';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <BrowserRouter>
      <LoadingProvider>
        <AuthProvider>
          <ProductProvider>
            <CartProvider>
              <WishlistProvider>
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 3500,
                    style: {
                      background: '#1A1108',
                      color: '#FDFBF7',
                      border: '1px solid #7B5731',
                      borderRadius: '16px',
                      fontFamily: '"Plus Jakarta Sans", sans-serif',
                      fontSize: '13px',
                      padding: '12px 18px',
                      boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.3)'
                    },
                    success: {
                      iconTheme: {
                        primary: '#B89260',
                        secondary: '#1A1108'
                      }
                    },
                    error: {
                      iconTheme: {
                        primary: '#e11d48',
                        secondary: '#1A1108'
                      }
                    }
                  }}
                />
                <AppRoutes />
              </WishlistProvider>
            </CartProvider>
          </ProductProvider>
        </AuthProvider>
      </LoadingProvider>
    </BrowserRouter>
  );
}

export default App;

