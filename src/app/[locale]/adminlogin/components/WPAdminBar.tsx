'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Box, 
  Globe, 
  Plus, 
  FileText, 
  Package, 
  Image as ImageIcon, 
  LogOut, 
  ChevronDown, 
  ExternalLink,
  ShieldCheck,
  Menu,
  Eye,
  Sparkles
} from 'lucide-react';
import { AdminTab } from '../types';

interface WPAdminBarProps {
  locale: string;
  onSelectTab: (tab: AdminTab) => void;
  onLogout: () => void;
  onAddNewPage?: () => void;
  onAddNewProduct?: () => void;
  onUploadMedia?: () => void;
  onToggleMobileSidebar?: () => void;
}

export function WPAdminBar({
  locale,
  onSelectTab,
  onLogout,
  onAddNewPage,
  onAddNewProduct,
  onUploadMedia,
  onToggleMobileSidebar
}: WPAdminBarProps) {
  const [showNewMenu, setShowNewMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-50 shadow-xs font-sans">
      {/* Left side items */}
      <div className="flex items-center gap-3 sm:gap-6">
        {/* Mobile menu trigger */}
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-1.5 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-lg transition-colors"
          title="Otwórz menu"
        >
          <Menu size={22} />
        </button>

        {/* Brand */}
        <div 
          onClick={() => onSelectTab('dashboard')}
          className="flex items-center gap-2.5 cursor-pointer group"
          title="Przejdź do Kokpitu"
        >
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-xs group-hover:scale-105 transition-transform">
            <Box size={20} />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-[#0F172A] flex items-center gap-1.5">
              GMS <span className="text-indigo-600 font-semibold">Admin</span>
            </span>
          </div>
        </div>

        {/* Vertical divider */}
        <div className="hidden md:block h-6 w-px bg-[#E2E8F0]" />

        {/* Live Site & Configurator Links */}
        <div className="hidden md:flex items-center gap-2 text-xs">
          <Link
            href={`/${locale}`}
            target="_blank"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors font-medium"
          >
            <Globe size={14} className="text-[#94A3B8]" />
            <span>Strona główna</span>
            <ExternalLink size={11} className="opacity-60" />
          </Link>

          <Link
            href={`/${locale}/konfigurator-demo`}
            target="_blank"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors font-semibold"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Konfigurator 3D Live</span>
          </Link>
        </div>

        {/* + Nowy Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNewMenu(!showNewMenu)}
            onBlur={() => setTimeout(() => setShowNewMenu(false), 200)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0F172A] hover:bg-black text-white text-xs font-semibold rounded-lg shadow-xs transition-colors cursor-pointer"
          >
            <Plus size={14} />
            <span>Nowy</span>
            <ChevronDown size={12} className="opacity-70" />
          </button>

          {showNewMenu && (
            <div className="absolute left-0 top-full mt-1.5 w-52 bg-white border border-[#E2E8F0] rounded-xl shadow-xl py-1.5 z-50 text-xs animate-in fade-in slide-in-from-top-1">
              <button
                onClick={() => {
                  onSelectTab('pages');
                  if (onAddNewPage) onAddNewPage();
                  setShowNewMenu(false);
                }}
                className="w-full text-left px-3.5 py-2 hover:bg-[#F8FAFC] text-[#0F172A] flex items-center gap-2.5 transition-colors cursor-pointer font-medium"
              >
                <FileText size={15} className="text-indigo-600" />
                <span>Nowa strona (Pages)</span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('products');
                  if (onAddNewProduct) onAddNewProduct();
                  setShowNewMenu(false);
                }}
                className="w-full text-left px-3.5 py-2 hover:bg-[#F8FAFC] text-[#0F172A] flex items-center gap-2.5 transition-colors cursor-pointer font-medium"
              >
                <Package size={15} className="text-indigo-600" />
                <span>Nowy produkt i model 3D</span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('media');
                  if (onUploadMedia) onUploadMedia();
                  setShowNewMenu(false);
                }}
                className="w-full text-left px-3.5 py-2 hover:bg-[#F8FAFC] text-[#0F172A] flex items-center gap-2.5 transition-colors cursor-pointer font-medium"
              >
                <ImageIcon size={15} className="text-indigo-600" />
                <span>Prześlij plik do Mediów</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right side items */}
      <div className="flex items-center gap-3">
        {/* User profile dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            onBlur={() => setTimeout(() => setShowUserMenu(false), 200)}
            className="flex items-center gap-2.5 p-1.5 sm:px-3 sm:py-1.5 hover:bg-[#F8FAFC] rounded-xl border border-transparent hover:border-[#E2E8F0] transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-blue-500 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              A
            </div>
            <div className="hidden sm:block text-left text-xs">
              <p className="font-semibold text-[#0F172A] leading-tight">Administrator</p>
              <p className="text-[11px] text-[#64748B]">GMS Headless</p>
            </div>
            <ChevronDown size={13} className="text-[#94A3B8] hidden sm:block" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 top-full mt-1.5 w-56 bg-white border border-[#E2E8F0] rounded-xl shadow-xl py-1.5 z-50 text-xs animate-in fade-in slide-in-from-top-1">
              <div className="px-3.5 py-2.5 border-b border-[#E2E8F0] bg-[#F8FAFC]/50">
                <p className="font-semibold text-[#0F172A]">Administrator GMS</p>
                <p className="text-[11px] text-[#64748B]">admin@gms-system.com</p>
                <div className="mt-1 flex items-center gap-1 text-[10px] text-emerald-600 font-semibold">
                  <ShieldCheck size={12} />
                  <span>Uprawnienia: SuperAdmin</span>
                </div>
              </div>
              <button
                onClick={() => {
                  onSelectTab('settings');
                  setShowUserMenu(false);
                }}
                className="w-full text-left px-3.5 py-2 text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors cursor-pointer font-medium"
              >
                Ustawienia konta
              </button>
              <button
                onClick={onLogout}
                className="w-full text-left px-3.5 py-2 text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors cursor-pointer font-medium"
              >
                <LogOut size={14} />
                <span>Wyloguj się</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
