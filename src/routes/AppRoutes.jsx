import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';

// Layouts
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { AdminLayout } from '../admin/AdminLayout';

// Store Pages
import { HomePage } from '../pages/HomePage';
import { CandlesPage } from '../pages/CandlesPage';
import { HandbagsPage } from '../pages/HandbagsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { OrderConfirmationPage } from '../pages/OrderConfirmationPage';
import { WishlistPage } from '../pages/WishlistPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { ProfilePage } from '../pages/ProfilePage';
import { OrderHistoryPage } from '../pages/OrderHistoryPage';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';
import { PoliciesPage } from '../pages/PoliciesPage';
import { NotFoundPage } from '../pages/NotFoundPage';

// Admin Pages
import { AdminDashboard } from '../admin/AdminDashboard';
import { AdminProducts } from '../admin/AdminProducts';
import { AdminOrders } from '../admin/AdminOrders';
import { AdminCustomers } from '../admin/AdminCustomers';
import { AdminReviews } from '../admin/AdminReviews';
import { AdminCoupons } from '../admin/AdminCoupons';
import { AdminLoginPage } from '../admin/AdminLoginPage';

// Guards
import { ProtectedRoute } from './ProtectedRoute';
import { AdminRoute } from './AdminRoute';

// Store Front Layout Wrapper
const StoreFrontLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Customer Storefront Routes */}
      <Route element={<StoreFrontLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/candles" element={<CandlesPage />} />
        <Route path="/handbags" element={<HandbagsPage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />

        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Customer Protected Routes */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrderHistoryPage />
            </ProtectedRoute>
          }
        />

        {/* Editorial & Information Pages */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/policies" element={<PoliciesPage />} />

        {/* Catch-all 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Dedicated Standalone Admin Authentication Routes */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin-login" element={<AdminLoginPage />} />

      {/* Admin Panel Routes */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="coupons" element={<AdminCoupons />} />
      </Route>
    </Routes>
  );
};

