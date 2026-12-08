'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  FileText, 
  Image as ImageIcon, 
  Package, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Sparkles, 
  Eye, 
  ShieldCheck, 
  TrendingUp,
  Send,
  ArrowRight,
  Boxes
} from 'lucide-react';
import { AdminPage, AdminMedia, AdminProduct, AdminOrder, AdminTab } from '../types';

interface WPDashboardTabProps {
  locale: string;
  pages: AdminPage[];
  media: AdminMedia[];
  products: AdminProduct[];
  orders: AdminOrder[];
  onSelectTab: (tab: AdminTab) => void;
  onQuickDraft: (title: string, content: string) => void;
}

export function WPDashboardTab({
  locale,
  pages,
  media,
  products,
  orders,
  onSelectTab,
  onQuickDraft
}: WPDashboardTabProps) {
  const [draftTitle, setDraftTitle] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [draftSaved, setDraftSaved] = useState(false);

  const totalRevenue = orders
    .filter(o => o.status === 'paid')
    .reduce((sum, o) => sum + o.amount, 0);

  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'review');

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    onQuickDraft(draftTitle, draftContent);
    setDraftTitle('');
    setDraftContent('');
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            GMS Command Center • Headless CMS & 3D
          </span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Kokpit zarządzania stronami i zamówieniami
          </h1>
          <p className="mt-1 text-sm text-[#64748B] max-w-2xl leading-relaxed">
            Zarządzaj strukturą stron WordPressa, biblioteką mediów w chmurze CDN, powiązaniami modeli 3D konfiguratora oraz spływającymi płatnościami online.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            href={`/${locale}/admin/products/new`}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#0F172A] px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-black"
          >
            <Sparkles size={14} className="text-amber-400" />
            <span>Studio Produktu 3D</span>
          </Link>
          <Link
            href={`/${locale}/konfigurator-demo`}
            target="_blank"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 text-xs font-semibold text-[#334155] shadow-xs transition hover:bg-[#F8FAFC]"
          >
            <Eye size={14} />
            <span>Podgląd klienta</span>
          </Link>
        </div>
      </div>

      {/* 4 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <TrendingUp size={20} />
            </div>
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-100">
              +18% m/m
            </span>
          </div>
          <h3 className="text-xs font-medium text-[#64748B]">Zrealizowany obrót</h3>
          <p className="mt-1 text-2xl font-bold text-[#0F172A] tracking-tight">
            {totalRevenue.toLocaleString('pl-PL')} PLN
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">Zaksięgowane płatności i zaliczki</p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Clock size={20} />
            </div>
            <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700 border border-amber-100">
              {pendingOrders.length} do weryfikacji
            </span>
          </div>
          <h3 className="text-xs font-medium text-[#64748B]">Oczekujące zamówienia</h3>
          <p className="mt-1 text-2xl font-bold text-[#0F172A] tracking-tight">
            {pendingOrders.length}
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">Faktury proforma i zadatki</p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Package size={20} />
            </div>
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-100">
              {products.filter(p => p.has3D).length} aktywne 3D
            </span>
          </div>
          <h3 className="text-xs font-medium text-[#64748B]">Katalog i Konfiguratory</h3>
          <p className="mt-1 text-2xl font-bold text-[#0F172A] tracking-tight">
            {products.length} pozycji
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">Garaże, wiaty, altany i akcesoria</p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileText size={20} />
            </div>
            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 border border-blue-100">
              13 języków
            </span>
          </div>
          <h3 className="text-xs font-medium text-[#64748B]">Strony w CMS</h3>
          <p className="mt-1 text-2xl font-bold text-[#0F172A] tracking-tight">
            {pages.length} podstron
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">Strona główna, oferta, kontakt i sklep</p>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => onSelectTab('pages')}
          className="flex items-center gap-3 p-3.5 rounded-2xl border border-[#E2E8F0] bg-white hover:border-indigo-400 hover:shadow-sm text-left transition-all group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <FileText size={18} />
          </div>
          <div>
            <p className="text-xs font-bold text-[#0F172A]">Zarządzaj Stronami</p>
            <p className="text-[11px] text-[#64748B]">{pages.length} stron w CMS</p>
          </div>
        </button>

        <button
          onClick={() => onSelectTab('media')}
          className="flex items-center gap-3 p-3.5 rounded-2xl border border-[#E2E8F0] bg-white hover:border-indigo-400 hover:shadow-sm text-left transition-all group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <ImageIcon size={18} />
          </div>
          <div>
            <p className="text-xs font-bold text-[#0F172A]">Biblioteka Mediów</p>
            <p className="text-[11px] text-[#64748B]">{media.length} plików w chmurze</p>
          </div>
        </button>

        <button
          onClick={() => onSelectTab('products')}
          className="flex items-center gap-3 p-3.5 rounded-2xl border border-[#E2E8F0] bg-white hover:border-indigo-400 hover:shadow-sm text-left transition-all group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <Package size={18} />
          </div>
          <div>
            <p className="text-xs font-bold text-[#0F172A]">Produkty & 3D</p>
            <p className="text-[11px] text-[#64748B]">{products.length} konfiguratorów</p>
          </div>
        </button>

        <button
          onClick={() => onSelectTab('payments')}
          className="flex items-center gap-3 p-3.5 rounded-2xl border border-[#E2E8F0] bg-white hover:border-indigo-400 hover:shadow-sm text-left transition-all group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <CreditCard size={18} />
          </div>
          <div>
            <p className="text-xs font-bold text-[#0F172A]">Płatności & Bramki</p>
            <p className="text-[11px] text-[#64748B]">{orders.length} zamówień</p>
          </div>
        </button>
      </div>

      {/* Main Grid: Orders & Quick Draft */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Orders */}
        <div className="lg:col-span-2 rounded-2xl border border-[#E2E8F0] bg-white shadow-xs overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">Ostatnie zamówienia z konfiguratora</h2>
              <p className="text-xs text-[#64748B]">Zgłoszenia wycen i zaliczek od klientów</p>
            </div>
            <button
              onClick={() => onSelectTab('payments')}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <span>Zobacz wszystkie ({orders.length})</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {orders.slice(0, 4).map((order) => {
              const statusBadge = 
                order.status === 'paid' ? { label: 'Opłacono', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' } :
                order.status === 'pending' ? { label: 'Oczekuje na wpłatę', bg: 'bg-amber-50 text-amber-700 border-amber-200' } :
                order.status === 'review' ? { label: 'Weryfikacja', bg: 'bg-blue-50 text-blue-700 border-blue-200' } :
                { label: 'Anulowano', bg: 'bg-red-50 text-red-700 border-red-200' };

              return (
                <div key={order.id} className="p-4 sm:p-5 hover:bg-[#F8FAFC] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-indigo-600">{order.id}</span>
                      <span className="text-[#94A3B8]">•</span>
                      <span className="font-semibold text-[#0F172A]">{order.customerName}</span>
                      <span className="text-[#64748B]">({order.city})</span>
                    </div>
                    <p className="text-[#475569] line-clamp-1">{order.items}</p>
                    <p className="text-[11px] text-[#94A3B8]">Metoda: {order.paymentMethod} • {order.date}</p>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1.5 shrink-0">
                    <span className="text-sm font-bold text-[#0F172A]">
                      {order.amount.toLocaleString('pl-PL')} PLN
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${statusBadge.bg}`}>
                      {statusBadge.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Quick Draft & Integrations */}
        <div className="space-y-6">
          {/* Quick Draft */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-[#0F172A]">Szybki szkic podstrony</h2>
            <p className="text-xs text-[#64748B] mt-0.5 mb-3">
              Zapisz natychmiast pomysł na nową podstronę jako szkic w CMS:
            </p>

            {draftSaved && (
              <div className="mb-3 p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
                <CheckCircle2 size={15} />
                <span>Zapisano szkic do listy Stron!</span>
              </div>
            )}

            <form onSubmit={handleSaveDraft} className="space-y-3">
              <input
                type="text"
                placeholder="Tytuł podstrony..."
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                required
                className="w-full text-xs px-3 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              <textarea
                rows={3}
                placeholder="Krótki opis lub założenia treści..."
                value={draftContent}
                onChange={(e) => setDraftContent(e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
              />
              <button
                type="submit"
                className="w-full bg-[#0F172A] hover:bg-black text-white text-xs font-semibold py-2 px-3 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Send size={13} />
                <span>Zapisz szkic</span>
              </button>
            </form>
          </div>

          {/* System status */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-[#0F172A] mb-3">Stan infrastruktury Headless</h2>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[#F1F5F9]">
                <span className="text-[#64748B]">Bramka Przelewy24</span>
                <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Połączono
                </span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-[#F1F5F9]">
                <span className="text-[#64748B]">AWS CloudFront CDN</span>
                <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  eu-north-1
                </span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-[#F1F5F9]">
                <span className="text-[#64748B]">Baza Supabase</span>
                <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Zsynchronizowana
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">Poczta SMTP (seohost)</span>
                <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  SSL:465 OK
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
