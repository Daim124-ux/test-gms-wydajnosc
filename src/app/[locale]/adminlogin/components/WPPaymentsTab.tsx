'use client';

import React, { useState } from 'react';
import { 
  CreditCard, 
  Search, 
  CheckCircle2, 
  Clock, 
  Eye, 
  Settings2, 
  Save, 
  Check, 
  X,
  Building,
  TrendingUp,
  Percent,
  SlidersHorizontal
} from 'lucide-react';
import { AdminOrder, GatewayConfig } from '../types';

interface WPPaymentsTabProps {
  orders: AdminOrder[];
  gatewayConfig: GatewayConfig;
  onUpdateOrderStatus: (orderId: string, newStatus: AdminOrder['status']) => void;
  onUpdateGatewayConfig: (newConfig: GatewayConfig) => void;
}

export function WPPaymentsTab({
  orders,
  gatewayConfig,
  onUpdateOrderStatus,
  onUpdateGatewayConfig
}: WPPaymentsTabProps) {
  const [subTab, setSubTab] = useState<'orders' | 'gateways'>('orders');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [configForm, setConfigForm] = useState<GatewayConfig>(gatewayConfig);
  const [savedNotification, setSavedNotification] = useState(false);

  const totalRevenue = orders
    .filter(o => o.status === 'paid')
    .reduce((sum, o) => sum + o.amount, 0);

  const pendingAmount = orders
    .filter(o => o.status === 'pending' || o.status === 'review')
    .reduce((sum, o) => sum + o.amount, 0);

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.paymentMethod.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleSaveGateways = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGatewayConfig(configForm);
    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] flex items-center gap-2.5">
            Płatności i Zamówienia
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
              {orders.length} transakcji
            </span>
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Zarządzaj spływającymi zamówieniami z konfiguratora 3D, zaliczkami i bramkami płatności online.
          </p>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={20} />
            </div>
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-100">
              Zaksięgowane
            </span>
          </div>
          <h3 className="text-xs font-medium text-[#64748B]">Opłacone zamówienia</h3>
          <p className="mt-1 text-2xl font-bold text-[#0F172A] tracking-tight">
            {totalRevenue.toLocaleString('pl-PL')} PLN
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">Płatności online i przelewy</p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Clock size={20} />
            </div>
            <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700 border border-amber-100">
              Do wpłaty
            </span>
          </div>
          <h3 className="text-xs font-medium text-[#64748B]">Oczekujące zaliczki</h3>
          <p className="mt-1 text-2xl font-bold text-amber-700 tracking-tight">
            {pendingAmount.toLocaleString('pl-PL')} PLN
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">Faktury proforma i zaliczki B2B</p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Percent size={20} />
            </div>
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-100">
              Konfigurator 3D
            </span>
          </div>
          <h3 className="text-xs font-medium text-[#64748B]">Wymagany zadatek</h3>
          <p className="mt-1 text-2xl font-bold text-indigo-700 tracking-tight">
            {configForm.depositPercentage}%
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">Zaliczka przed startem produkcji</p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <CreditCard size={20} />
            </div>
            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 border border-blue-100">
              Polska i UE
            </span>
          </div>
          <h3 className="text-xs font-medium text-[#64748B]">Aktywne bramki</h3>
          <p className="mt-1 text-lg font-bold text-[#0F172A] truncate">
            Przelewy24 / PayU / Stripe
          </p>
          <p className="mt-1 text-[11px] text-[#64748B]">BLIK, Raty 0%, Karty, Apple Pay</p>
        </div>
      </div>

      {/* Subtabs Switcher */}
      <div className="flex gap-2 border-b border-[#E2E8F0]">
        <button
          onClick={() => setSubTab('orders')}
          className={`pb-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
            subTab === 'orders'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
          }`}
        >
          <CreditCard size={15} />
          <span>Zamówienia i Płatności ({orders.length})</span>
        </button>
        <button
          onClick={() => setSubTab('gateways')}
          className={`pb-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
            subTab === 'gateways'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
          }`}
        >
          <Settings2 size={15} />
          <span>Konfiguracja bramek i zadatków</span>
        </button>
      </div>

      {subTab === 'orders' ? (
        <>
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
            {/* Status Filter Buttons */}
            <div className="flex w-full sm:w-auto gap-2 text-xs font-medium">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  filterStatus === 'all'
                    ? 'bg-indigo-50 text-indigo-700 font-semibold'
                    : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
                }`}
              >
                Wszystkie ({orders.length})
              </button>
              <button
                onClick={() => setFilterStatus('paid')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  filterStatus === 'paid'
                    ? 'bg-indigo-50 text-indigo-700 font-semibold'
                    : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
                }`}
              >
                Opłacone ({orders.filter(o => o.status === 'paid').length})
              </button>
              <button
                onClick={() => setFilterStatus('pending')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  filterStatus === 'pending'
                    ? 'bg-indigo-50 text-indigo-700 font-semibold'
                    : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
                }`}
              >
                Oczekuje ({orders.filter(o => o.status === 'pending').length})
              </button>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={16} />
              <input
                type="text"
                placeholder="Szukaj po ID, kliencie, mieście..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-9 pr-4 text-xs transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          {/* Orders Table */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] font-semibold">
                  <tr>
                    <th className="py-3.5 px-5">Nr zamówienia</th>
                    <th className="py-3.5 px-4">Klient i Miasto</th>
                    <th className="py-3.5 px-4">Przedmiot wyceny</th>
                    <th className="py-3.5 px-4">Metoda płatności</th>
                    <th className="py-3.5 px-4">Wartość brutto</th>
                    <th className="py-3.5 px-4">Zadatek (30%)</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4">Data</th>
                    <th className="py-3.5 px-5 text-right">Szczegóły</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {filteredOrders.map((order) => {
                    const statusBadge = 
                      order.status === 'paid' ? { label: 'Opłacono', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' } :
                      order.status === 'pending' ? { label: 'Oczekuje na wpłatę', bg: 'bg-amber-50 text-amber-700 border-amber-200' } :
                      order.status === 'review' ? { label: 'Weryfikacja', bg: 'bg-blue-50 text-blue-700 border-blue-200' } :
                      { label: 'Anulowano', bg: 'bg-red-50 text-red-700 border-red-200' };

                    return (
                      <tr key={order.id} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="py-3.5 px-5 font-mono font-bold text-indigo-600">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="hover:underline cursor-pointer"
                          >
                            {order.id}
                          </button>
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-[#0F172A]">{order.customerName}</p>
                          <p className="text-[11px] text-[#64748B]">{order.city} • {order.customerPhone}</p>
                        </td>
                        <td className="py-3.5 px-4 max-w-xs truncate text-[#475569]">
                          {order.items}
                        </td>
                        <td className="py-3.5 px-4 text-[#475569] font-medium">
                          {order.paymentMethod}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-[#0F172A]">
                          {order.amount.toLocaleString('pl-PL')} {order.currency}
                        </td>
                        <td className="py-3.5 px-4 text-[#475569]">
                          {order.depositAmount ? `${order.depositAmount.toLocaleString('pl-PL')} PLN` : '-'}
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            value={order.status}
                            onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as any)}
                            className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${statusBadge.bg} bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-indigo-500`}
                          >
                            <option value="paid">Opłacono</option>
                            <option value="pending">Oczekuje na wpłatę</option>
                            <option value="review">Weryfikacja</option>
                            <option value="cancelled">Anulowano</option>
                          </select>
                        </td>
                        <td className="py-3.5 px-4 text-[#64748B] text-[11px]">{order.date}</td>
                        <td className="py-3.5 px-5 text-right">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="p-1.5 text-[#64748B] hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                            title="Zobacz specyfikację z konfiguratora"
                          >
                            <Eye size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Payment Gateways Config */
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs max-w-3xl space-y-6">
          <div className="border-b border-[#F1F5F9] pb-3">
            <h2 className="text-base font-bold text-[#0F172A]">Konfiguracja Bramek Płatności i Zadatków</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Dostosuj metody płatności online i wymagane zaliczki przed realizacją zamówień 3D.
            </p>
          </div>

          {savedNotification && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
              <CheckCircle2 size={16} />
              <span className="font-semibold">Ustawienia płatności zostały pomyślnie zaktualizowane!</span>
            </div>
          )}

          <form onSubmit={handleSaveGateways} className="space-y-6 text-xs">
            {/* Deposit Section */}
            <div className="p-4 bg-indigo-50/40 rounded-xl border border-indigo-100 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-[#0F172A]">Wymóg zaliczki przy zamówieniu</h3>
                  <p className="text-[11px] text-[#64748B]">
                    Klient opłaca zadatek w koszyku, a pozostałą kwotę po montażu.
                  </p>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={configForm.depositEnabled}
                    onChange={(e) => setConfigForm({ ...configForm, depositEnabled: e.target.checked })}
                    className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-semibold text-[#0F172A]">Aktywny zadatek</span>
                </label>
              </div>

              {configForm.depositEnabled && (
                <div className="pt-2 flex items-center gap-3">
                  <label className="font-semibold text-[#334155]">Wysokość zadatku (% wartości wyceny):</label>
                  <input
                    type="number"
                    min={10}
                    max={100}
                    value={configForm.depositPercentage}
                    onChange={(e) => setConfigForm({ ...configForm, depositPercentage: Number(e.target.value) })}
                    className="w-24 px-3 py-1.5 border border-[#CBD5E1] rounded-xl bg-white font-bold text-sm text-center text-[#0F172A]"
                  />
                  <span className="text-[#64748B] text-[11px]">(Zalecane 30% na materiały i produkcję)</span>
                </div>
              )}
            </div>

            {/* Przelewy24 */}
            <div className="p-4 border border-[#E2E8F0] rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 font-bold text-xs flex items-center justify-center">
                    P24
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F172A]">Przelewy24 (Szybkie przelewy, BLIK, karty)</h3>
                    <p className="text-[11px] text-[#64748B]">Wiodąca polska bramka płatności</p>
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={configForm.p24Enabled}
                    onChange={(e) => setConfigForm({ ...configForm, p24Enabled: e.target.checked })}
                    className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-semibold text-[#0F172A]">Włączona</span>
                </label>
              </div>

              {configForm.p24Enabled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">ID Sprzedawcy (Merchant ID)</label>
                    <input
                      type="text"
                      value={configForm.p24MerchantId}
                      onChange={(e) => setConfigForm({ ...configForm, p24MerchantId: e.target.value })}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">Tryb środowiska</label>
                    <select
                      value={configForm.p24Sandbox ? 'true' : 'false'}
                      onChange={(e) => setConfigForm({ ...configForm, p24Sandbox: e.target.value === 'true' })}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    >
                      <option value="false">Produkcja (Live)</option>
                      <option value="true">Testowe (Sandbox)</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* PayU */}
            <div className="p-4 border border-[#E2E8F0] rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center">
                    PayU
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F172A]">PayU (w tym Raty 0%)</h3>
                    <p className="text-[11px] text-[#64748B]">Finansowanie ratalne dla klientów indywidualnych</p>
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={configForm.payuEnabled}
                    onChange={(e) => setConfigForm({ ...configForm, payuEnabled: e.target.checked })}
                    className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-semibold text-[#0F172A]">Włączona</span>
                </label>
              </div>

              {configForm.payuEnabled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">POS ID</label>
                    <input
                      type="text"
                      value={configForm.payuPosId}
                      onChange={(e) => setConfigForm({ ...configForm, payuPosId: e.target.value })}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">Status rat</label>
                    <span className="block py-2 text-emerald-700 font-semibold text-xs">
                      Aktywne Raty 0% (Santander / Alior Bank)
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Stripe */}
            <div className="p-4 border border-[#E2E8F0] rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center">
                    Stripe
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F172A]">Stripe (Karty walutowe, Apple Pay, Google Pay)</h3>
                    <p className="text-[11px] text-[#64748B]">Dla zamówień zagranicznych (EUR, USD, GBP, DKK)</p>
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={configForm.stripeEnabled}
                    onChange={(e) => setConfigForm({ ...configForm, stripeEnabled: e.target.checked })}
                    className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-semibold text-[#0F172A]">Włączona</span>
                </label>
              </div>

              {configForm.stripeEnabled && (
                <div className="pt-2">
                  <label className="block text-[11px] font-semibold text-[#475569] mb-1">Publishable Key</label>
                  <input
                    type="text"
                    value={configForm.stripePublishableKey}
                    onChange={(e) => setConfigForm({ ...configForm, stripePublishableKey: e.target.value })}
                    className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              )}
            </div>

            {/* Bank Transfer */}
            <div className="p-4 border border-[#E2E8F0] rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Building size={18} className="text-indigo-600" />
                  <div>
                    <h3 className="font-bold text-[#0F172A]">Przelew tradycyjny / Faktura Proforma B2B</h3>
                    <p className="text-[11px] text-[#64748B]">Dla firm i instytucji publicznych</p>
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={configForm.bankTransferEnabled}
                    onChange={(e) => setConfigForm({ ...configForm, bankTransferEnabled: e.target.checked })}
                    className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-semibold text-[#0F172A]">Włączona</span>
                </label>
              </div>

              {configForm.bankTransferEnabled && (
                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">Rachunek bankowy (IBAN / Bank)</label>
                    <input
                      type="text"
                      value={configForm.bankAccount}
                      onChange={(e) => setConfigForm({ ...configForm, bankAccount: e.target.value })}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">Dane odbiorcy przelewu</label>
                    <input
                      type="text"
                      value={configForm.bankName}
                      onChange={(e) => setConfigForm({ ...configForm, bankName: e.target.value })}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-3 border-t border-[#E2E8F0]">
              <button
                type="submit"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs shadow-xs flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Save size={15} />
                <span>Zapisz ustawienia płatności</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden text-xs">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
              <div>
                <h2 className="text-base font-bold text-[#0F172A]">Zamówienie: {selectedOrder.id}</h2>
                <p className="text-xs text-[#64748B]">{selectedOrder.date}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-[#64748B] hover:text-[#0F172A] p-1.5 rounded-lg hover:bg-[#E2E8F0] cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-1.5">
                <p className="font-bold text-sm text-[#0F172A]">{selectedOrder.customerName}</p>
                <p className="text-[#64748B]">Email: <span className="text-[#0F172A] font-medium">{selectedOrder.customerEmail}</span></p>
                <p className="text-[#64748B]">Telefon: <span className="text-[#0F172A] font-medium">{selectedOrder.customerPhone}</span></p>
                <p className="text-[#64748B]">Adres / Miasto dostawy: <span className="text-[#0F172A] font-medium">{selectedOrder.city}</span></p>
              </div>

              <div>
                <h4 className="font-bold text-xs text-[#0F172A] mb-1.5">Specyfikacja z konfiguratora 3D:</h4>
                <div className="p-3.5 bg-white border border-[#E2E8F0] rounded-xl space-y-2">
                  <p className="font-semibold text-[#0F172A]">{selectedOrder.items}</p>
                  {selectedOrder.configSummary && (
                    <p className="text-xs text-indigo-700 bg-indigo-50/70 p-2.5 rounded-lg border border-indigo-100 font-mono">
                      {selectedOrder.configSummary}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <div>
                  <span className="text-[11px] text-[#64748B]">Metoda płatności:</span>
                  <p className="font-bold text-[#0F172A] mt-0.5">{selectedOrder.paymentMethod}</p>
                </div>
                <div>
                  <span className="text-[11px] text-[#64748B]">Łączna wartość brutto:</span>
                  <p className="text-base font-bold text-indigo-600 mt-0.5">
                    {selectedOrder.amount.toLocaleString('pl-PL')} {selectedOrder.currency}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#475569] mb-1.5">Zmień status płatności</label>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => {
                    onUpdateOrderStatus(selectedOrder.id, e.target.value as any);
                    setSelectedOrder({ ...selectedOrder, status: e.target.value as any });
                  }}
                  className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="paid">Opłacono (Zaksięgowano)</option>
                  <option value="pending">Oczekuje na wpłatę / zadatek</option>
                  <option value="review">Weryfikacja księgowa</option>
                  <option value="cancelled">Anulowano</option>
                </select>
              </div>
            </div>

            <div className="p-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex justify-end">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors shadow-xs"
              >
                Zamknij
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
