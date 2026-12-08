'use client';

import React from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  FileText, 
  Image as ImageIcon, 
  Package, 
  CreditCard, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  ExternalLink,
  Box,
  X
} from 'lucide-react';
import { AdminTab } from '../types';

interface WPSidebarProps {
  currentTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  locale: string;
  pagesCount: number;
  mediaCount: number;
  productsCount: number;
  pendingOrdersCount: number;
}

export function WPSidebar({
  currentTab,
  onSelectTab,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
  locale,
  pagesCount,
  mediaCount,
  productsCount,
  pendingOrdersCount
}: WPSidebarProps) {
  const navItems = [
    {
      id: 'dashboard' as AdminTab,
      label: 'Kokpit',
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'pages' as AdminTab,
      label: 'Strony',
      icon: FileText,
      badge: pagesCount > 0 ? pagesCount : null
    },
    {
      id: 'media' as AdminTab,
      label: 'Media',
      icon: ImageIcon,
      badge: mediaCount > 0 ? mediaCount : null
    },
    {
      id: 'products' as AdminTab,
      label: 'Produkty i Konfigurator',
      icon: Package,
      badge: productsCount > 0 ? productsCount : null
    },
    {
      id: 'payments' as AdminTab,
      label: 'Płatności',
      icon: CreditCard,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : null,
      badgeColor: 'bg-amber-100 text-amber-800'
    },
    {
      id: 'settings' as AdminTab,
      label: 'Ustawienia',
      icon: Settings,
      badge: null
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-xs"
          onClick={onCloseMobile}
        />
      )}

      {/* Main Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-16 left-0 z-50 lg:z-30 h-screen lg:h-[calc(100vh-64px)] bg-white border-r border-[#E2E8F0] shadow-sm flex flex-col justify-between select-none transition-all duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'lg:w-20' : 'w-64'}`}
      >
        {/* Top: Mobile Header or Section */}
        <div className="py-4 px-3 flex-1 overflow-y-auto space-y-6">
          {/* Mobile close button */}
          <div className="flex items-center justify-between px-3 lg:hidden pb-3 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-2">
              <Box className="text-indigo-600" size={22} />
              <span className="font-bold text-base text-[#0F172A]">GMS Admin</span>
            </div>
            <button
              onClick={onCloseMobile}
              className="p-1 text-[#64748B] hover:text-[#0F172A] rounded-lg"
            >
              <X size={20} />
            </button>
          </div>

          <div>
            {!isCollapsed && (
              <p className="px-3 text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">
                Zarządzanie
              </p>
            )}
            <ul className="space-y-1">
              {navItems.map((item) => {
                const isActive = currentTab === item.id;
                const Icon = item.icon;

                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        onSelectTab(item.id);
                        if (onCloseMobile) onCloseMobile();
                      }}
                      title={isCollapsed ? item.label : undefined}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left cursor-pointer ${
                        isActive
                          ? 'bg-indigo-50 text-indigo-700 font-semibold'
                          : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                      } ${isCollapsed ? 'justify-center px-0' : ''}`}
                    >
                      <Icon
                        size={19}
                        className={`shrink-0 ${
                          isActive ? 'text-indigo-600' : 'text-[#64748B]'
                        }`}
                      />
                      {!isCollapsed && (
                        <span className="truncate flex-1">{item.label}</span>
                      )}
                      {!isCollapsed && item.badge !== null && (
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                            item.badgeColor || 'bg-indigo-100 text-indigo-700'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Quick External Links */}
          {!isCollapsed && (
            <div className="pt-4 border-t border-[#E2E8F0] space-y-2">
              <p className="px-3 text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">
                Szybkie skróty
              </p>
              <Link
                href={`/${locale}/admin/products/new`}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-colors"
              >
                <Sparkles size={15} className="text-amber-500" />
                <span>Zaawansowane Studio 3D</span>
              </Link>
              <Link
                href={`/${locale}/sklep`}
                target="_blank"
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-colors"
              >
                <ExternalLink size={15} className="text-[#64748B]" />
                <span>Sklep klienta online</span>
              </Link>
            </div>
          )}
        </div>

        {/* Bottom Collapse Toggle */}
        <div className="p-3 border-t border-[#E2E8F0] hidden lg:block">
          <button
            onClick={onToggleCollapse}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs font-medium text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-xl transition-colors cursor-pointer"
            title={isCollapsed ? 'Rozwiń menu' : 'Zwiń menu'}
          >
            {isCollapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
            {!isCollapsed && <span>Zwiń menu boczne</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
