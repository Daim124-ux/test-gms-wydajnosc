'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter, useParams } from 'next/navigation';
import { WPAdminBar } from './components/WPAdminBar';
import { WPSidebar } from './components/WPSidebar';
import { WPDashboardTab } from './components/WPDashboardTab';
import { WPPagesTab } from './components/WPPagesTab';
import { WPMediaTab } from './components/WPMediaTab';
import { WPProductsTab } from './components/WPProductsTab';
import { WPPaymentsTab } from './components/WPPaymentsTab';
import { WPSettingsTab } from './components/WPSettingsTab';
import { WPLoginView } from './components/WPLoginView';
import { 
  AdminTab, 
  AdminPage, 
  AdminMedia, 
  AdminProduct, 
  AdminOrder, 
  GatewayConfig 
} from './types';
import { 
  INITIAL_PAGES, 
  INITIAL_MEDIA, 
  INITIAL_PRODUCTS, 
  INITIAL_ORDERS, 
  INITIAL_GATEWAY_CONFIG 
} from './initialData';

export default function AdminLoginSuite() {
  const params = useParams<{ locale: string }>();
  const locale = params?.locale || 'pl';
  const searchParams = useSearchParams();
  const router = useRouter();

  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [isClientLoaded, setIsClientLoaded] = useState<boolean>(false);

  // Tab, Sidebar & Mobile State
  const initialTab = (searchParams.get('tab') as AdminTab) || 'dashboard';
  const [currentTab, setCurrentTab] = useState<AdminTab>(initialTab);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Persistent Collections
  const [pages, setPages] = useState<AdminPage[]>(INITIAL_PAGES);
  const [media, setMedia] = useState<AdminMedia[]>(INITIAL_MEDIA);
  const [products, setProducts] = useState<AdminProduct[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<AdminOrder[]>(INITIAL_ORDERS);
  const [gatewayConfig, setGatewayConfig] = useState<GatewayConfig>(INITIAL_GATEWAY_CONFIG);

  // Load from localStorage on mount
  useEffect(() => {
    setIsClientLoaded(true);

    try {
      const storedAuth = localStorage.getItem('gms_admin_logged_in');
      if (storedAuth !== null) {
        setIsLoggedIn(storedAuth === 'true');
      }

      const storedPages = localStorage.getItem('gms_admin_pages');
      if (storedPages) setPages(JSON.parse(storedPages));

      const storedMedia = localStorage.getItem('gms_admin_media');
      if (storedMedia) setMedia(JSON.parse(storedMedia));

      const storedProducts = localStorage.getItem('gms_admin_products');
      if (storedProducts) setProducts(JSON.parse(storedProducts));

      const storedOrders = localStorage.getItem('gms_admin_orders');
      if (storedOrders) setOrders(JSON.parse(storedOrders));

      const storedGateways = localStorage.getItem('gms_admin_gateways');
      if (storedGateways) setGatewayConfig(JSON.parse(storedGateways));

      const storedSidebar = localStorage.getItem('gms_admin_sidebar_collapsed');
      if (storedSidebar !== null) setIsSidebarCollapsed(storedSidebar === 'true');
    } catch (e) {
      console.warn('localStorage not accessible:', e);
    }
  }, []);

  // Sync tab with URL search parameter
  useEffect(() => {
    const tabParam = searchParams.get('tab') as AdminTab;
    if (tabParam && ['dashboard', 'pages', 'media', 'products', 'payments', 'settings'].includes(tabParam)) {
      setCurrentTab(tabParam);
    }
  }, [searchParams]);

  // Tab Selection Handler
  const handleSelectTab = (tab: AdminTab) => {
    setCurrentTab(tab);
    const url = new URL(window.location.href);
    url.searchParams.set('tab', tab);
    window.history.pushState({}, '', url.toString());
  };

  // Login & Logout Handlers
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    localStorage.setItem('gms_admin_logged_in', 'true');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.setItem('gms_admin_logged_in', 'false');
  };

  // Toggle Sidebar
  const handleToggleCollapse = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
    localStorage.setItem('gms_admin_sidebar_collapsed', String(!isSidebarCollapsed));
  };

  // CRUD Operations for Pages
  const handleAddPage = (newPage: Omit<AdminPage, 'id' | 'date'>) => {
    const created: AdminPage = {
      ...newPage,
      id: `page-${Date.now()}`,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    const updated = [created, ...pages];
    setPages(updated);
    localStorage.setItem('gms_admin_pages', JSON.stringify(updated));
  };

  const handleUpdatePage = (id: string, updatedFields: Partial<AdminPage>) => {
    const updated = pages.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
    setPages(updated);
    localStorage.setItem('gms_admin_pages', JSON.stringify(updated));
  };

  const handleDeletePage = (id: string) => {
    if (confirm('Czy na pewno chcesz przenieść tę stronę do kosza?')) {
      const updated = pages.filter((p) => p.id !== id);
      setPages(updated);
      localStorage.setItem('gms_admin_pages', JSON.stringify(updated));
    }
  };

  // Quick Draft from Dashboard
  const handleQuickDraft = (title: string, content: string) => {
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    handleAddPage({
      title,
      slug,
      uri: `/${slug}/`,
      template: 'Standardowa strona',
      status: 'draft',
      author: 'Administrator',
      locale,
      seoTitle: `${title} | GMS System`,
      seoDesc: content.slice(0, 150),
      content
    });
  };

  // CRUD Operations for Media
  const handleAddMedia = (newMedia: Omit<AdminMedia, 'id' | 'date'>) => {
    const created: AdminMedia = {
      ...newMedia,
      id: `med-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10)
    };
    const updated = [created, ...media];
    setMedia(updated);
    localStorage.setItem('gms_admin_media', JSON.stringify(updated));
  };

  const handleDeleteMedia = (id: string) => {
    if (confirm('Czy na pewno chcesz usunąć ten element z biblioteki mediów?')) {
      const updated = media.filter((m) => m.id !== id);
      setMedia(updated);
      localStorage.setItem('gms_admin_media', JSON.stringify(updated));
    }
  };

  // CRUD Operations for Products
  const handleAddProduct = (prod: Omit<AdminProduct, 'id' | 'date'>) => {
    const created: AdminProduct = {
      ...prod,
      id: `prod-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10)
    };
    const updated = [created, ...products];
    setProducts(updated);
    localStorage.setItem('gms_admin_products', JSON.stringify(updated));
  };

  const handleUpdateProduct = (id: string, updatedFields: Partial<AdminProduct>) => {
    const updated = products.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
    setProducts(updated);
    localStorage.setItem('gms_admin_products', JSON.stringify(updated));
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Czy na pewno chcesz usunąć ten produkt z katalogu i konfiguratora?')) {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      localStorage.setItem('gms_admin_products', JSON.stringify(updated));
    }
  };

  // Payment & Order Management
  const handleUpdateOrderStatus = (orderId: string, newStatus: AdminOrder['status']) => {
    const updated = orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o));
    setOrders(updated);
    localStorage.setItem('gms_admin_orders', JSON.stringify(updated));
  };

  const handleUpdateGatewayConfig = (newConfig: GatewayConfig) => {
    setGatewayConfig(newConfig);
    localStorage.setItem('gms_admin_gateways', JSON.stringify(newConfig));
  };

  // Prevent hydration mismatch
  if (!isClientLoaded) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  // If user is logged out, render modern GMS login screen
  if (!isLoggedIn) {
    return <WPLoginView locale={locale} onLoginSuccess={handleLoginSuccess} />;
  }

  const pendingOrdersCount = orders.filter((o) => o.status === 'pending' || o.status === 'review').length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#0F172A] antialiased">
      {/* 1. Modern Top Header */}
      <WPAdminBar
        locale={locale}
        onSelectTab={handleSelectTab}
        onLogout={handleLogout}
        onAddNewPage={() => handleSelectTab('pages')}
        onAddNewProduct={() => handleSelectTab('products')}
        onUploadMedia={() => handleSelectTab('media')}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(true)}
      />

      {/* 2. Main Wrapper: Sidebar + Content */}
      <div className="flex-1 flex min-w-0">
        {/* Left Sidebar */}
        <WPSidebar
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={handleToggleCollapse}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          locale={locale}
          pagesCount={pages.length}
          mediaCount={media.length}
          productsCount={products.length}
          pendingOrdersCount={pendingOrdersCount}
        />

        {/* Center / Right Content Panel */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full min-w-0">
          {currentTab === 'dashboard' && (
            <WPDashboardTab
              locale={locale}
              pages={pages}
              media={media}
              products={products}
              orders={orders}
              onSelectTab={handleSelectTab}
              onQuickDraft={handleQuickDraft}
            />
          )}

          {currentTab === 'pages' && (
            <WPPagesTab
              locale={locale}
              pages={pages}
              onAddPage={handleAddPage}
              onUpdatePage={handleUpdatePage}
              onDeletePage={handleDeletePage}
            />
          )}

          {currentTab === 'media' && (
            <WPMediaTab
              media={media}
              onAddMedia={handleAddMedia}
              onDeleteMedia={handleDeleteMedia}
            />
          )}

          {currentTab === 'products' && (
            <WPProductsTab
              locale={locale}
              products={products}
              onAddProduct={handleAddProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
            />
          )}

          {currentTab === 'payments' && (
            <WPPaymentsTab
              orders={orders}
              gatewayConfig={gatewayConfig}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onUpdateGatewayConfig={handleUpdateGatewayConfig}
            />
          )}

          {currentTab === 'settings' && <WPSettingsTab />}
        </main>
      </div>
    </div>
  );
}
