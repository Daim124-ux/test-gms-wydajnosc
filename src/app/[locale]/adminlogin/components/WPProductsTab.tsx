'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit, 
  ExternalLink, 
  Box, 
  Package, 
  Sparkles, 
  Sliders, 
  Palette, 
  Check, 
  X, 
  ArrowUpRight,
  Eye,
  GitBranch
} from 'lucide-react';
import { AdminProduct, ConfiguratorGroup } from '../types';
import { INITIAL_CONFIGURATOR_GROUPS } from '../initialData';
import { ConfiguratorLogicBuilder } from './ConfiguratorLogicBuilder';
import { ConfiguratorLiveTester } from './ConfiguratorLiveTester';

interface WPProductsTabProps {
  locale: string;
  products: AdminProduct[];
  onAddProduct: (prod: Omit<AdminProduct, 'id' | 'date'>) => void;
  onUpdateProduct: (id: string, updated: Partial<AdminProduct>) => void;
  onDeleteProduct: (id: string) => void;
}

export function WPProductsTab({
  locale,
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct
}: WPProductsTabProps) {
  const [subTab, setSubTab] = useState<'catalog' | 'logic_builder' | 'live_tester' | 'global_config'>('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);

  // Configurator Groups with Conditional Logic (state & localStorage)
  const [configGroups, setConfigGroups] = useState<ConfiguratorGroup[]>(INITIAL_CONFIGURATOR_GROUPS);
  const [selectedProductForLogic, setSelectedProductForLogic] = useState<string>('prod-4');

  useEffect(() => {
    try {
      const savedGroups = localStorage.getItem('gms_configurator_groups');
      if (savedGroups) {
        setConfigGroups(JSON.parse(savedGroups));
      }
    } catch (e) {
      console.warn('Could not load configurator groups:', e);
    }
  }, []);

  const handleGroupsChange = (newGroups: ConfiguratorGroup[]) => {
    setConfigGroups(newGroups);
    localStorage.setItem('gms_configurator_groups', JSON.stringify(newGroups));
  };

  // Global Configurator Options state
  const [ralColors, setRalColors] = useState([
    { name: 'RAL 7016 Antracyt szary', hex: '#373E43', surcharge: 0, default: true },
    { name: 'RAL 9005 Głęboka czerń', hex: '#1C1D1F', surcharge: 0, default: false },
    { name: 'RAL 8017 Czekoladowy brąz', hex: '#44322D', surcharge: 0, default: false },
    { name: 'Złoty Dąb (Drewnopodobny)', hex: '#A36827', surcharge: 850, default: false },
    { name: 'Orzech Ciemny (Drewnopodobny)', hex: '#58361B', surcharge: 850, default: false },
    { name: 'RAL 9006 Srebrny aluminiowy', hex: '#A5A8A6', surcharge: 200, default: false }
  ]);

  const [accessories, setAccessories] = useState([
    { name: 'Filc antykondensacyjny pod dach (blokuje skraplanie)', price: 450, active: true },
    { name: 'Automatyka bramy Somfy z 2 pilotami', price: 1850, active: true },
    { name: 'Komplet rynien PVC ze spustami', price: 620, active: true },
    { name: 'Okno uchylne PCV 80x50cm (grafit)', price: 580, active: true },
    { name: 'Kotwienie do podłoża betonowego (ekipa montażowa GMS)', price: 400, active: true }
  ]);

  const [form, setForm] = useState({
    name: '',
    sku: '',
    category: 'Garaże modułowe',
    price: 9500,
    stock: 5,
    status: 'published' as 'published' | 'draft',
    has3D: true,
    modelName: 'superstrong-2025.glb',
    template: 'blank'
  });

  const categories = Array.from(new Set(products.map(p => p.category)));

  const filteredProducts = products.filter(p => {
    const matchesCat = filterCategory === 'all' || p.category === filterCategory;
    const matchesSearch = 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.modelName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setForm({
      name: '',
      sku: `GMS-${Math.floor(100 + Math.random() * 900)}`,
      category: 'Garaże modułowe',
      price: 12000,
      stock: 5,
      status: 'published',
      has3D: true,
      modelName: 'model.glb',
      template: 'blank'
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: AdminProduct) => {
    setEditingProduct(p);
    setForm({
      name: p.name,
      sku: p.sku,
      category: p.category,
      price: p.price,
      stock: p.stock,
      status: p.status,
      has3D: p.has3D,
      modelName: p.modelName,
      template: p.template
    });
    setIsModalOpen(true);
  };

  const handleSubmitModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    if (editingProduct) {
      onUpdateProduct(editingProduct.id, form);
    } else {
      onAddProduct(form);
    }
    setIsModalOpen(false);
  };

  const activeProductForLogic = products.find(p => p.id === selectedProductForLogic) || products[0];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] flex items-center gap-2.5">
            Produkty i Konfigurator
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
              {products.length} pozycji
            </span>
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Zarządzaj cennikami, polami konfiguratora, regułami ukrywania pól (Conditional Logic) i modelami 3D.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setSubTab('logic_builder')}
            className="flex items-center gap-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 px-3.5 py-2 text-xs font-semibold shadow-2xs transition cursor-pointer"
          >
            <GitBranch size={15} />
            <span>Warunki logiki pól</span>
          </button>
          <Link
            href={`/${locale}/admin/products/new`}
            className="flex items-center gap-2 rounded-xl bg-[#0F172A] hover:bg-black px-4 py-2 text-xs font-semibold text-white shadow-xs transition cursor-pointer"
          >
            <Sparkles size={15} className="text-amber-400" />
            <span>Studio Produktu 3D</span>
          </Link>
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition cursor-pointer"
          >
            <Plus size={16} />
            <span>Dodaj produkt</span>
          </button>
        </div>
      </div>

      {/* Subtabs Switcher */}
      <div className="flex flex-wrap gap-2 border-b border-[#E2E8F0]">
        <button
          onClick={() => setSubTab('catalog')}
          className={`pb-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
            subTab === 'catalog'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
          }`}
        >
          <Package size={15} />
          <span>Katalog produktów ({products.length})</span>
        </button>

        <button
          onClick={() => setSubTab('logic_builder')}
          className={`pb-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
            subTab === 'logic_builder'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
          }`}
        >
          <Sliders size={15} />
          <span>Warunki Logiki &amp; Ukrywanie Pól</span>
          <span className="bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-bold px-1.5 py-0.2 rounded-full">
            NOWE
          </span>
        </button>

        <button
          onClick={() => setSubTab('live_tester')}
          className={`pb-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
            subTab === 'live_tester'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
          }`}
        >
          <Eye size={15} />
          <span>Tester logiki na żywo (Live Simulator)</span>
        </button>

        <button
          onClick={() => setSubTab('global_config')}
          className={`pb-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
            subTab === 'global_config'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
          }`}
        >
          <Palette size={15} />
          <span>Paleta RAL &amp; Akcesoria</span>
        </button>
      </div>

      {/* 1. CATALOG TAB */}
      {subTab === 'catalog' && (
        <>
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
            <div className="flex items-center gap-2 w-full sm:w-auto text-xs font-medium">
              <span className="text-[#64748B]">Kategoria:</span>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="text-xs px-3 py-1.5 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="all">Wszystkie kategorie</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={16} />
              <input
                type="text"
                placeholder="Szukaj po nazwie, SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-9 pr-4 text-xs transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          {/* Products Table */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] font-semibold">
                  <tr>
                    <th className="py-3.5 px-5">Produkt</th>
                    <th className="py-3.5 px-4">SKU</th>
                    <th className="py-3.5 px-4">Kategoria</th>
                    <th className="py-3.5 px-4">Cena bazowa</th>
                    <th className="py-3.5 px-4">Model 3D</th>
                    <th className="py-3.5 px-4">Dostępność</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-5 text-right">Akcje</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {filteredProducts.map((p) => {
                    const studioLink = `/${locale}/admin/products/new?template=${p.template}&product=${p.id}`;

                    return (
                      <tr key={p.id} className="hover:bg-[#F8FAFC] transition-colors group">
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                              <Box size={20} />
                            </div>
                            <div>
                              <button
                                onClick={() => handleOpenEdit(p)}
                                className="font-bold text-[#0F172A] hover:text-indigo-600 text-left transition-colors cursor-pointer"
                              >
                                {p.name}
                              </button>
                              <div className="flex items-center gap-2 mt-0.5 text-[11px] text-[#64748B]">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedProductForLogic(p.id);
                                    setSubTab('logic_builder');
                                  }}
                                  className="text-amber-700 font-semibold hover:underline flex items-center gap-0.5 cursor-pointer"
                                >
                                  Logika warunków
                                  <ArrowUpRight size={11} />
                                </button>
                                <span>•</span>
                                <Link href={studioLink} className="text-indigo-600 font-semibold hover:underline flex items-center gap-0.5">
                                  Studio 3D
                                </Link>
                                <span>•</span>
                                <button onClick={() => handleOpenEdit(p)} className="text-indigo-600 hover:underline cursor-pointer">
                                  Edytuj
                                </button>
                                <span>•</span>
                                <button onClick={() => onDeleteProduct(p.id)} className="text-red-600 hover:underline cursor-pointer">
                                  Usuń
                                </button>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-[11px] text-[#64748B]">{p.sku}</td>
                        <td className="py-3.5 px-4 text-[#475569]">{p.category}</td>
                        <td className="py-3.5 px-4 font-bold text-[#0F172A]">
                          {p.price.toLocaleString('pl-PL')} PLN
                        </td>
                        <td className="py-3.5 px-4">
                          {p.has3D ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                              <Box size={11} />
                              {p.modelName}
                            </span>
                          ) : (
                            <span className="text-[#94A3B8] text-[11px]">Brak modelu 3D</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`font-semibold ${p.stock > 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                            {p.stock > 0 ? `${p.stock} szt. na magazynie` : 'Na zamówienie'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                              p.status === 'published'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-amber-50 text-amber-700 border-amber-200'
                            }`}
                          >
                            {p.status === 'published' ? 'Opublikowano' : 'Szkic'}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedProductForLogic(p.id);
                              setSubTab('logic_builder');
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                            title="Konfiguruj warunki ukrywania pól"
                          >
                            <Sliders size={12} className="text-amber-600" />
                            <span>Warunki</span>
                          </button>
                          <Link
                            href={studioLink}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-semibold transition-colors shadow-2xs"
                          >
                            <Sparkles size={12} />
                            <span>Studio 3D</span>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* 2. LOGIC BUILDER TAB (CONDITIONAL LOGIC) */}
      {subTab === 'logic_builder' && (
        <div className="space-y-6">
          {/* Selected Product Selector */}
          <div className="p-4 bg-white rounded-2xl border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-[#475569]">Konfigurator dla produktu:</span>
              <select
                value={selectedProductForLogic}
                onChange={(e) => setSelectedProductForLogic(e.target.value)}
                className="text-xs font-bold px-3 py-1.5 border border-indigo-200 rounded-xl bg-indigo-50/50 text-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.sku})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSubTab('live_tester')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl font-semibold cursor-pointer transition-colors"
              >
                <Eye size={13} />
                <span>Testuj reguły w symulatorze</span>
              </button>
            </div>
          </div>

          {/* Logic Builder Component */}
          <ConfiguratorLogicBuilder
            groups={configGroups}
            onChangeGroups={handleGroupsChange}
            onOpenLiveTester={() => setSubTab('live_tester')}
          />
        </div>
      )}

      {/* 3. LIVE TESTER TAB */}
      {subTab === 'live_tester' && (
        <div className="space-y-6">
          <ConfiguratorLiveTester
            groups={configGroups}
            basePrice={activeProductForLogic?.price || 12500}
          />
        </div>
      )}

      {/* 4. GLOBAL CONFIG TAB (RAL & ACCESSORIES) */}
      {subTab === 'global_config' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* RAL Colors */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Palette size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">Paleta kolorów RAL w konfiguratorze</h3>
                  <p className="text-xs text-[#64748B]">Kolory blach, bram i obróbek widoczne w 3D</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                {ralColors.length} opcji
              </span>
            </div>

            <div className="space-y-2.5">
              {ralColors.map((color, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl border border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors text-xs">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-7 h-7 rounded-lg shadow-sm border border-black/10 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div>
                      <p className="font-semibold text-[#0F172A]">{color.name}</p>
                      <p className="text-[10px] text-[#94A3B8] font-mono">{color.hex}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-[#475569]">
                      {color.surcharge === 0 ? 'Standard (0 PLN)' : `+${color.surcharge} PLN`}
                    </span>
                    {color.default && (
                      <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold border border-emerald-200">
                        Domyślny
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Accessories & Surcharges */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Sliders size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">Akcesoria i dopłaty automatyczne</h3>
                  <p className="text-xs text-[#64748B]">Doliczane dynamicznie w podsumowaniu wyceny</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                {accessories.length} reguł
              </span>
            </div>

            <div className="space-y-2.5">
              {accessories.map((acc, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl border border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors text-xs">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acc.active}
                      onChange={() => {
                        const updated = [...accessories];
                        updated[idx].active = !updated[idx].active;
                        setAccessories(updated);
                      }}
                      className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="font-medium text-[#0F172A]">{acc.name}</span>
                  </label>
                  <span className="font-bold text-[#0F172A] shrink-0">
                    +{acc.price} PLN
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden text-xs">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
              <h2 className="text-base font-bold text-[#0F172A]">
                {editingProduct ? `Edytuj produkt: ${editingProduct.name}` : 'Nowy produkt w konfiguratorze'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-[#64748B] hover:text-[#0F172A] p-1.5 rounded-lg hover:bg-[#E2E8F0] cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmitModal} className="p-6 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-[11px] font-semibold text-[#475569] mb-1">Nazwa produktu</label>
                <input
                  type="text"
                  required
                  placeholder="np. Garaż SuperStrong 6x6m"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#475569] mb-1">SKU</label>
                  <input
                    type="text"
                    required
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#475569] mb-1">Cena bazowa (PLN)</label>
                  <input
                    type="number"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] font-bold text-[#0F172A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#475569] mb-1">Kategoria</label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#475569] mb-1">Stan magazynowy (szt.)</label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
                    className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              <div className="p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[#0F172A]">Powiązanie z modelem 3D</span>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.has3D}
                      onChange={(e) => setForm({ ...form, has3D: e.target.checked })}
                      className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-[11px] font-medium text-[#475569]">Aktywny model Three.js</span>
                  </label>
                </div>
                {form.has3D && (
                  <div>
                    <label className="block text-[10px] text-[#64748B] mb-1">Nazwa pliku modelu 3D (.glb w /public/assets/):</label>
                    <input
                      type="text"
                      value={form.modelName}
                      onChange={(e) => setForm({ ...form, modelName: e.target.value })}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3.5 py-1.5 border border-[#CBD5E1] text-[#334155] rounded-xl text-xs font-semibold hover:bg-[#F8FAFC] cursor-pointer"
                >
                  Anuluj
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs shadow-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Check size={14} />
                  <span>Zapisz produkt</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
