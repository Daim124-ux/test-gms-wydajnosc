'use client';

import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  Copy, 
  Check, 
  X, 
  Upload, 
  LayoutGrid, 
  List, 
  Box, 
  Film, 
  Image as ImageIcon, 
  Sparkles, 
  CloudUpload,
  ExternalLink
} from 'lucide-react';
import { AdminMedia } from '../types';

interface WPMediaTabProps {
  media: AdminMedia[];
  onAddMedia: (newMedia: Omit<AdminMedia, 'id' | 'date'>) => void;
  onDeleteMedia: (id: string) => void;
}

export function WPMediaTab({
  media,
  onAddMedia,
  onDeleteMedia
}: WPMediaTabProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<AdminMedia | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // New Media Form state
  const [newTitle, setNewTitle] = useState('');
  const [newFileName, setNewFileName] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newType, setNewType] = useState<'image' | 'model' | 'video' | 'vector' | 'doc'>('image');
  const [newAlt, setNewAlt] = useState('');

  const filteredMedia = media.filter((item) => {
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.alt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim()) return;

    onAddMedia({
      name: newFileName,
      title: newTitle || newFileName,
      type: newType,
      url: newUrl || `/assets/${newFileName}`,
      size: '1.2 MB',
      dimensions: newType === 'image' ? '1920 × 1080' : newType === 'model' ? '3D GLB' : '1080p',
      alt: newAlt || newFileName
    });

    setNewTitle('');
    setNewFileName('');
    setNewUrl('');
    setNewAlt('');
    setIsUploadOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] flex items-center gap-2.5">
            Biblioteka mediów
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
              {media.length} plików
            </span>
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Zarządzaj zdjęciami, materiałami wideo oraz modelami 3D (*.glb) dla konfiguratora i sceny AR.
          </p>
        </div>
        <button
          onClick={() => setIsUploadOpen(!isUploadOpen)}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-700 cursor-pointer self-start sm:self-auto"
        >
          {isUploadOpen ? <X size={16} /> : <Plus size={16} />}
          <span>{isUploadOpen ? 'Zamknij przesyłanie' : 'Prześlij plik'}</span>
        </button>
      </div>

      {/* Upload Drawer */}
      {isUploadOpen && (
        <div className="rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50/30 p-6 sm:p-8 animate-in slide-in-from-top-4 duration-200">
          <div className="max-w-xl mx-auto text-center space-y-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto text-indigo-600 shadow-sm border border-indigo-100">
              <CloudUpload size={24} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0F172A]">Prześlij plik do chmury CDN / Mediów</h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Obsługuje modele GLB/GLTF, tekstury, wideo MP4 oraz zdjęcia wysokiej rozdzielczości
              </p>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-3.5 text-left max-w-md mx-auto text-xs bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-sm">
              <div>
                <label className="block text-[11px] font-semibold text-[#475569] mb-1">Nazwa pliku z rozszerzeniem</label>
                <input
                  type="text"
                  required
                  placeholder="np. wiata-garaz-3d.glb"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#475569] mb-1">Tytuł załącznika</label>
                <input
                  type="text"
                  placeholder="np. Nowa makieta wiaty 3D (GLB)"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#475569] mb-1">Typ multimedium</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="image">Obraz (JPG, PNG, WEBP)</option>
                    <option value="model">Model 3D (GLB / GLTF)</option>
                    <option value="video">Wideo (MP4)</option>
                    <option value="vector">Wektor (SVG)</option>
                    <option value="doc">Dokument / HDR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#475569] mb-1">Tekst alternatywny (Alt)</label>
                  <input
                    type="text"
                    placeholder="Opis dla SEO"
                    value={newAlt}
                    onChange={(e) => setNewAlt(e.target.value)}
                    className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#475569] mb-1">Ścieżka lokalna lub URL CloudFront</label>
                <input
                  type="text"
                  placeholder="/assets/... lub https://d1moyf5ccth9x8.cloudfront.net/..."
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="px-3.5 py-1.5 border border-[#CBD5E1] text-[#334155] rounded-xl text-xs font-medium hover:bg-[#F8FAFC] cursor-pointer"
                >
                  Anuluj
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                >
                  <Upload size={14} />
                  <span>Zapisz w bibliotece</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Filter and View Mode Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
        {/* Type Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* View switcher */}
          <div className="flex items-center border border-[#E2E8F0] rounded-xl p-0.5 bg-[#F8FAFC]">
            <button
              onClick={() => setViewMode('grid')}
              title="Widok siatki"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'grid' ? 'bg-white shadow-xs text-indigo-600 font-bold' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              title="Widok listy"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'list' ? 'bg-white shadow-xs text-indigo-600 font-bold' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <List size={16} />
            </button>
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="text-xs px-3 py-1.5 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] text-[#0F172A] font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="all">Wszystkie typy mediów</option>
            <option value="image">Obrazy (JPG, PNG, WEBP)</option>
            <option value="model">Modele 3D (GLB / GLTF)</option>
            <option value="video">Filmy demonstracyjne (MP4)</option>
            <option value="vector">Wektory i ikony (SVG)</option>
            <option value="doc">Mapy HDR i dokumenty</option>
          </select>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={16} />
          <input
            type="text"
            placeholder="Szukaj plików po nazwie..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-9 pr-4 text-xs transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filteredMedia.map((item) => {
            const isModel = item.type === 'model';
            const isVideo = item.type === 'video';
            const isVector = item.type === 'vector';

            return (
              <div
                key={item.id}
                onClick={() => setSelectedMedia(item)}
                className="group relative aspect-square bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl hover:border-indigo-400 hover:shadow-md cursor-pointer overflow-hidden flex flex-col items-center justify-center p-2.5 transition-all"
              >
                {/* Visual */}
                {item.type === 'image' && (
                  <img
                    src={item.url}
                    alt={item.alt}
                    className="w-full h-full object-cover rounded-xl"
                    onError={(e) => {
                      (e.target as any).src = 'https://placehold.co/400x400/png?text=GMS+Image';
                    }}
                  />
                )}

                {isModel && (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-indigo-50/70 rounded-xl text-indigo-600 p-2 text-center">
                    <Box size={36} className="group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold mt-2 bg-indigo-600 text-white px-2 py-0.5 rounded-full">
                      MODEL 3D
                    </span>
                    <span className="text-[10px] text-[#64748B] font-mono truncate max-w-full mt-1">{item.name}</span>
                  </div>
                )}

                {isVideo && (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-purple-50/70 rounded-xl text-purple-600 p-2 text-center">
                    <Film size={36} className="group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold mt-2 bg-purple-600 text-white px-2 py-0.5 rounded-full">
                      WIDEO MP4
                    </span>
                    <span className="text-[10px] text-[#64748B] font-mono truncate max-w-full mt-1">{item.name}</span>
                  </div>
                )}

                {(isVector || item.type === 'doc') && (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-emerald-50/70 rounded-xl text-emerald-600 p-2 text-center">
                    <Sparkles size={36} className="group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold mt-2 bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                      {isVector ? 'WEKTOR SVG' : 'PLIK HDR'}
                    </span>
                    <span className="text-[10px] text-[#64748B] font-mono truncate max-w-full mt-1">{item.name}</span>
                  </div>
                )}

                {/* Hover overlay with details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-white text-[11px] text-left rounded-2xl">
                  <p className="font-bold line-clamp-1">{item.title}</p>
                  <p className="text-[10px] text-white/80">{item.size} • {item.dimensions || item.type}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs divide-y divide-[#E2E8F0]">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] font-semibold">
                <tr>
                  <th className="py-3 px-4 w-12">Plik</th>
                  <th className="py-3 px-4">Tytuł</th>
                  <th className="py-3 px-4">Typ</th>
                  <th className="py-3 px-4">Rozmiar</th>
                  <th className="py-3 px-4">Wymiary</th>
                  <th className="py-3 px-4">Data dodania</th>
                  <th className="py-3 px-5 text-right">Akcje</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredMedia.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-2.5 px-4">
                      <div
                        onClick={() => setSelectedMedia(item)}
                        className="w-10 h-10 rounded-xl bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center cursor-pointer overflow-hidden shadow-2xs"
                      >
                        {item.type === 'image' ? (
                          <img src={item.url} alt={item.alt} className="w-full h-full object-cover" />
                        ) : item.type === 'model' ? (
                          <Box size={20} className="text-indigo-600" />
                        ) : item.type === 'video' ? (
                          <Film size={20} className="text-purple-600" />
                        ) : (
                          <Sparkles size={20} className="text-emerald-600" />
                        )}
                      </div>
                    </td>
                    <td className="py-2.5 px-4">
                      <button
                        onClick={() => setSelectedMedia(item)}
                        className="font-bold text-[#0F172A] hover:text-indigo-600 text-left transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                      <p className="text-[11px] text-[#64748B] font-mono">{item.name}</p>
                    </td>
                    <td className="py-2.5 px-4 uppercase text-[10px] font-bold text-[#64748B]">{item.type}</td>
                    <td className="py-2.5 px-4 text-[#475569]">{item.size}</td>
                    <td className="py-2.5 px-4 text-[#475569]">{item.dimensions || '-'}</td>
                    <td className="py-2.5 px-4 text-[#64748B]">{item.date}</td>
                    <td className="py-2.5 px-5 text-right space-x-1">
                      <button
                        onClick={() => handleCopyLink(item.url)}
                        className="p-1.5 text-[#64748B] hover:text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors cursor-pointer"
                        title="Kopiuj URL do schowka"
                      >
                        <Copy size={15} />
                      </button>
                      <button
                        onClick={() => onDeleteMedia(item.id)}
                        className="p-1.5 text-[#64748B] hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                        title="Usuń plik z mediów"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Attachment Details Modal */}
      {selectedMedia && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden text-xs">
            {/* Header */}
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
              <h2 className="text-base font-bold text-[#0F172A]">Szczegóły załącznika multimedialnego</h2>
              <button
                onClick={() => setSelectedMedia(null)}
                className="text-[#64748B] hover:text-[#0F172A] p-1.5 rounded-lg hover:bg-[#E2E8F0] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Preview Box */}
              <div className="flex flex-col items-center justify-center bg-[#F8FAFC] rounded-2xl p-4 border border-[#E2E8F0] min-h-[260px]">
                {selectedMedia.type === 'image' && (
                  <img
                    src={selectedMedia.url}
                    alt={selectedMedia.alt}
                    className="max-h-72 max-w-full object-contain rounded-xl shadow-xs"
                  />
                )}
                {selectedMedia.type === 'model' && (
                  <div className="text-center space-y-3">
                    <div className="w-20 h-20 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
                      <Box size={42} />
                    </div>
                    <p className="font-bold text-sm text-[#0F172A]">Model 3D w formacie GLB</p>
                    <p className="text-[#64748B] text-xs max-w-xs">
                      Aktywna makieta przestrzenna dla silnika Three.js, konfiguratora modułowego i WebXR/AR.
                    </p>
                  </div>
                )}
                {selectedMedia.type === 'video' && (
                  <div className="text-center space-y-3 w-full">
                    <video controls className="w-full max-h-56 rounded-xl shadow-xs">
                      <source src={selectedMedia.url} type="video/mp4" />
                    </video>
                  </div>
                )}
                {(selectedMedia.type === 'vector' || selectedMedia.type === 'doc') && (
                  <div className="text-center space-y-3">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
                      <Sparkles size={42} />
                    </div>
                    <p className="font-bold text-sm text-[#0F172A]">{selectedMedia.name}</p>
                    <p className="text-[#64748B] text-xs font-mono">{selectedMedia.url}</p>
                  </div>
                )}
              </div>

              {/* Metadata & Copy URL */}
              <div className="space-y-4">
                <div className="border-b border-[#E2E8F0] pb-3 space-y-1">
                  <p className="text-sm font-bold text-[#0F172A]">{selectedMedia.name}</p>
                  <p className="text-xs text-[#64748B]">
                    Data dodania: {selectedMedia.date} • Rozmiar: {selectedMedia.size}
                  </p>
                  {selectedMedia.dimensions && (
                    <p className="text-xs text-[#64748B]">Rozdzielczość / format: {selectedMedia.dimensions}</p>
                  )}
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">Tekst alternatywny (Alt)</label>
                    <input
                      type="text"
                      defaultValue={selectedMedia.alt}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">Tytuł załącznika</label>
                    <input
                      type="text"
                      defaultValue={selectedMedia.title}
                      className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">Bezpośredni adres URL pliku (CloudFront)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        readOnly
                        value={selectedMedia.url}
                        className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-[#F1F5F9] font-mono text-[11px]"
                      />
                      <button
                        onClick={() => handleCopyLink(selectedMedia.url)}
                        className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                      >
                        {copiedUrl ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copiedUrl ? 'Skopiowano!' : 'Kopiuj URL'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex justify-between items-center">
                  <button
                    onClick={() => {
                      onDeleteMedia(selectedMedia.id);
                      setSelectedMedia(null);
                    }}
                    className="text-red-600 hover:text-red-700 text-xs font-semibold hover:underline flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 size={14} />
                    <span>Usuń plik z mediów</span>
                  </button>

                  <button
                    onClick={() => setSelectedMedia(null)}
                    className="px-4 py-2 bg-white border border-[#CBD5E1] text-[#334155] rounded-xl text-xs font-semibold hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    Zamknij
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
