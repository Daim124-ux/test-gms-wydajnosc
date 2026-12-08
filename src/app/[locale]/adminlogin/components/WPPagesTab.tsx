'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit, 
  ExternalLink, 
  Globe, 
  Check, 
  X, 
  FileText, 
  Eye, 
  Filter
} from 'lucide-react';
import { AdminPage } from '../types';

interface WPPagesTabProps {
  locale: string;
  pages: AdminPage[];
  onAddPage: (page: Omit<AdminPage, 'id' | 'date'>) => void;
  onUpdatePage: (id: string, updated: Partial<AdminPage>) => void;
  onDeletePage: (id: string) => void;
}

export function WPPagesTab({
  locale,
  pages,
  onAddPage,
  onUpdatePage,
  onDeletePage
}: WPPagesTabProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'draft'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<AdminPage | null>(null);
  const [quickEditingId, setQuickEditingId] = useState<string | null>(null);
  const [quickForm, setQuickForm] = useState({ title: '', slug: '', status: 'published' as 'published' | 'draft', template: '' });

  // Form state for Create / Full Edit modal
  const [modalForm, setModalForm] = useState({
    title: '',
    slug: '',
    uri: '',
    template: 'Standardowa strona',
    status: 'published' as 'published' | 'draft',
    author: 'Administrator',
    locale: 'pl',
    seoTitle: '',
    seoDesc: '',
    content: ''
  });

  const templatesList = [
    'Główny szablon (Home V2 Hero + 3D)',
    'Konfigurator 3D + Prezentacja',
    'Produkt z modelem AR',
    'Katalog B2B & Osiedla',
    'Produkt & Warianty',
    'Sklep E-commerce',
    'Kontakt & Dystrybutorzy',
    'Standardowa strona'
  ];

  const filteredPages = pages.filter((p) => {
    const matchesFilter = filterStatus === 'all' || p.status === filterStatus;
    const matchesSearch = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.template.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleOpenCreate = () => {
    setModalForm({
      title: '',
      slug: '',
      uri: '',
      template: 'Standardowa strona',
      status: 'published',
      author: 'Administrator',
      locale: 'pl',
      seoTitle: '',
      seoDesc: '',
      content: ''
    });
    setEditingPage(null);
    setIsCreateOpen(true);
  };

  const handleOpenEdit = (page: AdminPage) => {
    setEditingPage(page);
    setModalForm({
      title: page.title,
      slug: page.slug,
      uri: page.uri,
      template: page.template,
      status: page.status,
      author: page.author,
      locale: page.locale,
      seoTitle: page.seoTitle,
      seoDesc: page.seoDesc,
      content: page.content
    });
    setIsCreateOpen(true);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalForm.title.trim()) return;

    const slug = modalForm.slug || modalForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const uri = modalForm.uri || `/${slug}/`;

    if (editingPage) {
      onUpdatePage(editingPage.id, {
        ...modalForm,
        slug,
        uri
      });
    } else {
      onAddPage({
        ...modalForm,
        slug,
        uri
      });
    }
    setIsCreateOpen(false);
  };

  const handleStartQuickEdit = (page: AdminPage) => {
    setQuickEditingId(page.id);
    setQuickForm({
      title: page.title,
      slug: page.slug,
      status: page.status,
      template: page.template
    });
  };

  const handleSaveQuickEdit = (id: string) => {
    onUpdatePage(id, {
      title: quickForm.title,
      slug: quickForm.slug,
      status: quickForm.status,
      template: quickForm.template,
      uri: `/${quickForm.slug}/`
    });
    setQuickEditingId(null);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] flex items-center gap-2.5">
            Strony
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
              {pages.length}
            </span>
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Zarządzaj treścią, routingiem Next.js oraz parametrami SEO stron serwisu.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-700 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Dodaj nową stronę</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
        {/* Status Filters */}
        <div className="flex w-full sm:w-auto gap-2 text-xs font-medium">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              filterStatus === 'all'
                ? 'bg-indigo-50 text-indigo-700 font-semibold'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
            }`}
          >
            Wszystkie ({pages.length})
          </button>
          <button
            onClick={() => setFilterStatus('published')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              filterStatus === 'published'
                ? 'bg-indigo-50 text-indigo-700 font-semibold'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
            }`}
          >
            Opublikowane ({pages.filter((p) => p.status === 'published').length})
          </button>
          <button
            onClick={() => setFilterStatus('draft')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              filterStatus === 'draft'
                ? 'bg-indigo-50 text-indigo-700 font-semibold'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
            }`}
          >
            Szkice ({pages.filter((p) => p.status === 'draft').length})
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={16} />
          <input
            type="text"
            placeholder="Szukaj po tytule, slugu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-9 pr-4 text-xs transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {/* Pages Table */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs whitespace-nowrap">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] font-semibold">
              <tr>
                <th className="py-3.5 px-5">Tytuł</th>
                <th className="py-3.5 px-4">Szablon Next.js</th>
                <th className="py-3.5 px-4">Adres URI</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Autor</th>
                <th className="py-3.5 px-4">Data</th>
                <th className="py-3.5 px-5 text-right">Akcje</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filteredPages.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-[#64748B]">
                    Brak stron spełniających kryteria.
                  </td>
                </tr>
              ) : (
                filteredPages.map((page) => {
                  const isQuick = quickEditingId === page.id;

                  if (isQuick) {
                    return (
                      <tr key={page.id} className="bg-indigo-50/40">
                        <td colSpan={7} className="p-4 sm:p-5">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between border-b border-indigo-100 pb-2">
                              <span className="font-bold text-sm text-[#0F172A]">
                                Szybka edycja strony: {page.title}
                              </span>
                              <button
                                onClick={() => setQuickEditingId(null)}
                                className="text-[#64748B] hover:text-[#0F172A] p-1 cursor-pointer"
                              >
                                <X size={16} />
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                              <div>
                                <label className="block text-[11px] font-semibold text-[#475569] mb-1">Tytuł strony</label>
                                <input
                                  type="text"
                                  value={quickForm.title}
                                  onChange={(e) => setQuickForm({ ...quickForm, title: e.target.value })}
                                  className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-semibold text-[#475569] mb-1">Slug (URL)</label>
                                <input
                                  type="text"
                                  value={quickForm.slug}
                                  onChange={(e) => setQuickForm({ ...quickForm, slug: e.target.value })}
                                  className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-semibold text-[#475569] mb-1">Szablon</label>
                                <select
                                  value={quickForm.template}
                                  onChange={(e) => setQuickForm({ ...quickForm, template: e.target.value })}
                                  className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                                >
                                  {templatesList.map((tpl) => (
                                    <option key={tpl} value={tpl}>{tpl}</option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-[11px] font-semibold text-[#475569] mb-1">Status</label>
                                <select
                                  value={quickForm.status}
                                  onChange={(e) => setQuickForm({ ...quickForm, status: e.target.value as 'published' | 'draft' })}
                                  className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                                >
                                  <option value="published">Opublikowano</option>
                                  <option value="draft">Szkic</option>
                                </select>
                              </div>
                            </div>
                            <div className="flex justify-end gap-2 pt-1">
                              <button
                                onClick={() => setQuickEditingId(null)}
                                className="px-3.5 py-1.5 bg-white border border-[#CBD5E1] text-[#334155] rounded-xl text-xs font-medium hover:bg-[#F8FAFC] cursor-pointer"
                              >
                                Anuluj
                              </button>
                              <button
                                onClick={() => handleSaveQuickEdit(page.id)}
                                className="px-4 py-1.5 bg-indigo-600 text-white font-semibold rounded-xl text-xs hover:bg-indigo-700 transition-colors cursor-pointer shadow-xs"
                              >
                                Zapisz zmiany
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  }

                  return (
                    <tr key={page.id} className="hover:bg-[#F8FAFC] transition-colors group">
                      <td className="py-3.5 px-5">
                        <button
                          onClick={() => handleOpenEdit(page)}
                          className="font-bold text-[#0F172A] hover:text-indigo-600 text-left transition-colors cursor-pointer"
                        >
                          {page.title}
                        </button>
                        <div className="flex items-center gap-2 mt-1 text-[11px] text-[#64748B]">
                          <button onClick={() => handleOpenEdit(page)} className="text-indigo-600 hover:underline cursor-pointer">
                            Edytuj
                          </button>
                          <span>•</span>
                          <button onClick={() => handleStartQuickEdit(page)} className="text-indigo-600 hover:underline cursor-pointer">
                            Szybka edycja
                          </button>
                          <span>•</span>
                          <button onClick={() => onDeletePage(page.id)} className="text-red-600 hover:underline cursor-pointer">
                            Kosz
                          </button>
                          <span>•</span>
                          <Link href={`/${page.locale}${page.uri}`} target="_blank" className="hover:text-indigo-600 flex items-center gap-0.5">
                            Podgląd
                            <ExternalLink size={10} />
                          </Link>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-[#475569] font-medium">{page.template}</td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-[#64748B]">
                        <span className="bg-[#F1F5F9] px-2 py-0.5 rounded-md">{page.uri}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                            page.status === 'published'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}
                        >
                          {page.status === 'published' ? 'Opublikowano' : 'Szkic'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#64748B]">{page.author}</td>
                      <td className="py-3.5 px-4 text-[#64748B] text-[11px]">{page.date}</td>
                      <td className="py-3.5 px-5 text-right">
                        <button
                          onClick={() => handleOpenEdit(page)}
                          className="p-1.5 text-[#64748B] hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                          title="Pełna edycja"
                        >
                          <Edit size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Full Page Edit / Create Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
              <div>
                <h2 className="text-base font-bold text-[#0F172A]">
                  {editingPage ? `Edycja strony: ${editingPage.title}` : 'Nowa strona w systemie'}
                </h2>
                <p className="text-xs text-[#64748B]">
                  Architektura Headless Next.js 16 • Wielojęzyczność i SEO
                </p>
              </div>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="text-[#64748B] hover:text-[#0F172A] p-1.5 rounded-lg hover:bg-[#E2E8F0] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSaveModal} className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left 2 Cols: Content & SEO */}
                <div className="md:col-span-2 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1.5">
                      Tytuł podstrony <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="np. Garaże modułowe ocieplane"
                      value={modalForm.title}
                      onChange={(e) => setModalForm({ ...modalForm, title: e.target.value })}
                      className="w-full text-sm font-semibold px-3.5 py-2.5 border border-[#E2E8F0] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1.5">
                      Treść strony (Opis sekcji lub treść artykułu)
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Wprowadź treść lub parametry podstrony..."
                      value={modalForm.content}
                      onChange={(e) => setModalForm({ ...modalForm, content: e.target.value })}
                      className="w-full text-xs p-3.5 border border-[#E2E8F0] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  {/* SEO Card */}
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Globe size={16} className="text-indigo-600" />
                      <h3 className="text-xs font-bold text-[#0F172A]">Metadane SEO (Google SERP)</h3>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">Meta Title</label>
                      <input
                        type="text"
                        placeholder="Tytuł strony w wynikach wyszukiwania..."
                        value={modalForm.seoTitle}
                        onChange={(e) => setModalForm({ ...modalForm, seoTitle: e.target.value })}
                        className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] mb-1">Meta Description</label>
                      <textarea
                        rows={2}
                        placeholder="Krótki opis widoczny pod tytułem w Google..."
                        value={modalForm.seoDesc}
                        onChange={(e) => setModalForm({ ...modalForm, seoDesc: e.target.value })}
                        className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Col: Settings & Routing */}
                <div className="space-y-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1.5">Status publikacji</label>
                    <select
                      value={modalForm.status}
                      onChange={(e) => setModalForm({ ...modalForm, status: e.target.value as 'published' | 'draft' })}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    >
                      <option value="published">Opublikowano</option>
                      <option value="draft">Szkic</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1.5">Szablon widoku Next.js</label>
                    <select
                      value={modalForm.template}
                      onChange={(e) => setModalForm({ ...modalForm, template: e.target.value })}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    >
                      {templatesList.map((tpl) => (
                        <option key={tpl} value={tpl}>{tpl}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1.5">Uproszczona nazwa (Slug)</label>
                    <input
                      type="text"
                      placeholder="np. garaze-modulowe"
                      value={modalForm.slug}
                      onChange={(e) => setModalForm({ ...modalForm, slug: e.target.value })}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1.5">Ścieżka URI</label>
                    <input
                      type="text"
                      placeholder="np. /system-dom/garaze/"
                      value={modalForm.uri}
                      onChange={(e) => setModalForm({ ...modalForm, uri: e.target.value })}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 border border-[#CBD5E1] text-[#334155] rounded-xl text-xs font-semibold hover:bg-[#F8FAFC] cursor-pointer"
                >
                  Anuluj
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Check size={15} />
                  <span>{editingPage ? 'Zaktualizuj stronę' : 'Opublikuj stronę'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
