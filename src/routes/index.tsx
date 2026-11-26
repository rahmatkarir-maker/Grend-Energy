import React from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { HomePage } from '@/pages/public/HomePage'
import { AboutPage } from '@/pages/public/AboutPage'
import { ProductsPage } from '@/pages/public/ProductsPage'
import { PackagesPage } from '@/pages/public/PackagesPage'
import { SolarCalculatorPage } from '@/pages/public/SolarCalculatorPage'
import { ConsultationPage } from '@/pages/public/ConsultationPage'
import { ArticlesPage } from '@/pages/public/ArticlesPage'
import { ContactPage } from '@/pages/public/ContactPage'
import { LoginPage, RegisterPage } from '@/pages/public/AuthPages'

import { ProtectedRoute } from './ProtectedRoute'
import { CustomerLayout } from '@/components/layout/CustomerLayout'
import { CustomerDashboardPage } from '@/pages/customer/CustomerDashboardPage'
import { CustomerQuotationsPage, CustomerProjectsPage } from '@/pages/customer/CustomerQuotationsProjects'
import { CustomerPaymentsPage } from '@/pages/customer/CustomerPaymentsPage'

import { AdminLayout } from '@/components/layout/AdminLayout'
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage'
import { AdminProductsPage } from '@/pages/admin/AdminProductsPage'
import { AdminLeadsPage } from '@/pages/admin/AdminLeadsPage'
import { AdminQuotationsPage } from '@/pages/admin/AdminQuotationsPage'
import { AdminPaymentsPage } from '@/pages/admin/AdminPaymentsPage'
import { AdminReportsPage } from '@/pages/admin/AdminReportsPage'

export const router = createBrowserRouter([
  // Public Routes
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'tentang-kami', element: <AboutPage /> },
      { path: 'produk', element: <ProductsPage /> },
      { path: 'produk/:slug', element: <ProductsPage /> },
      { path: 'paket-plts', element: <PackagesPage /> },
      { path: 'paket-plts/:slug', element: <PackagesPage /> },
      { path: 'kalkulator', element: <SolarCalculatorPage /> },
      { path: 'konsultasi', element: <ConsultationPage /> },
      { path: 'artikel', element: <ArticlesPage /> },
      { path: 'artikel/:slug', element: <ArticlesPage /> },
      { path: 'kontak', element: <ContactPage /> },
    ],
  },
  // Auth Routes
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/forgot-password', element: <LoginPage /> },

  // Customer Portal (Protected)
  {
    path: '/customer',
    element: (
      <ProtectedRoute requireAuth={true}>
        <CustomerLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/customer/dashboard" replace /> },
      { path: 'dashboard', element: <CustomerDashboardPage /> },
      { path: 'quotations', element: <CustomerQuotationsPage /> },
      { path: 'orders', element: <CustomerQuotationsPage /> },
      { path: 'invoices', element: <CustomerPaymentsPage /> },
      { path: 'payments', element: <CustomerPaymentsPage /> },
      { path: 'projects', element: <CustomerProjectsPage /> },
      { path: 'profile', element: <CustomerDashboardPage /> },
      { path: 'notifications', element: <CustomerDashboardPage /> },
    ],
  },

  // Admin Console (Protected - Staff / Admin)
  {
    path: '/admin',
    element: (
      <ProtectedRoute requireAuth={true} allowedRoles={['super_admin', 'admin', 'sales', 'finance', 'project_manager', 'technician']}>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: 'dashboard', element: <AdminDashboardPage /> },
      { path: 'categories', element: <AdminProductsPage /> },
      { path: 'products', element: <AdminProductsPage /> },
      { path: 'packages', element: <AdminProductsPage /> },
      { path: 'customers', element: <AdminLeadsPage /> },
      { path: 'leads', element: <AdminLeadsPage /> },
      { path: 'consultations', element: <AdminLeadsPage /> },
      { path: 'surveys', element: <AdminLeadsPage /> },
      { path: 'quotations', element: <AdminQuotationsPage /> },
      { path: 'orders', element: <AdminQuotationsPage /> },
      { path: 'invoices', element: <AdminPaymentsPage /> },
      { path: 'payments', element: <AdminPaymentsPage /> },
      { path: 'projects', element: <AdminQuotationsPage /> },
      { path: 'technicians', element: <AdminLeadsPage /> },
      { path: 'articles', element: <AdminProductsPage /> },
      { path: 'testimonials', element: <AdminProductsPage /> },
      { path: 'banners', element: <AdminProductsPage /> },
      { path: 'users', element: <AdminLeadsPage /> },
      { path: 'roles', element: <AdminLeadsPage /> },
      { path: 'reports', element: <AdminReportsPage /> },
      { path: 'settings', element: <AdminDashboardPage /> },
    ],
  },

  // 404 Fallback
  {
    path: '*',
    element: (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4 text-center">
        <h1 className="text-6xl font-black text-slate-800">404</h1>
        <p className="text-sm font-semibold text-slate-600 mt-2">Halaman tidak ditemukan.</p>
        <a href="/" className="mt-4 px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-lg">
          Kembali ke Beranda
        </a>
      </div>
    ),
  },
])
