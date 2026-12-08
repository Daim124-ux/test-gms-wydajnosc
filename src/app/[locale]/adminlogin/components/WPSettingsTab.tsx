'use client';

import React, { useState } from 'react';
import { 
  Settings, 
  Save, 
  CheckCircle2, 
  Globe, 
  ShieldCheck, 
  RefreshCw, 
  Building 
} from 'lucide-react';

export function WPSettingsTab() {
  const [siteTitle, setSiteTitle] = useState('GMS System - Innowacyjne garaże i konstrukcje modułowe');
  const [tagline, setTagline] = useState('Polski producent konstrukcji stalowych klasy premium');
  const [adminEmail, setAdminEmail] = useState('mateusz.sromek@gms-system.com');
  const [companyName, setCompanyName] = useState('GMS System Sp. z o.o.');
  const [companyNip, setCompanyNip] = useState('PL 679 321 44 55');
  const [companyAddress, setCompanyAddress] = useState('ul. Stalowa 12, 30-001 Kraków');
  const [isSaved, setIsSaved] = useState(false);
  const [isClearingCache, setIsClearingCache] = useState(false);
  const [cacheCleared, setCacheCleared] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleClearCache = () => {
    setIsClearingCache(true);
    setTimeout(() => {
      setIsClearingCache(false);
      setCacheCleared(true);
      setTimeout(() => setCacheCleared(false), 3000);
    }, 1200);
  };

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-xs max-w-3xl space-y-6 text-xs pb-12">
      <div className="border-b border-[#F1F5F9] pb-3">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Ustawienia serwisu</h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Zarządzaj podstawowymi informacjami o witrynie, danymi fakturowymi i pamięcią podręczną CloudFront CDN.
        </p>
      </div>

      {isSaved && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
          <CheckCircle2 size={16} />
          <span className="font-semibold">Ustawienia witryny zostały pomyślnie zapisane!</span>
        </div>
      )}

      {cacheCleared && (
        <div className="p-3.5 bg-blue-50 border border-blue-200 text-blue-800 text-xs rounded-xl flex items-center gap-2">
          <CheckCircle2 size={16} />
          <span className="font-semibold">Pamięć podręczna Next.js ISR oraz CloudFront CDN została wyczyszczona!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-5">
        <div>
          <label className="block text-xs font-bold text-[#0F172A] mb-1.5">Tytuł witryny</label>
          <input
            type="text"
            value={siteTitle}
            onChange={(e) => setSiteTitle(e.target.value)}
            className="w-full text-xs px-3.5 py-2.5 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium"
          />
          <p className="text-[11px] text-[#64748B] mt-1">Główny tytuł widoczny w zakładkach i wynikach Google.</p>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0F172A] mb-1.5">Opis witryny (Tagline)</label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full text-xs px-3.5 py-2.5 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0F172A] mb-1.5">Główny adres email do powiadomień</label>
          <input
            type="email"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
            className="w-full text-xs px-3.5 py-2.5 border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <p className="text-[11px] text-[#64748B] mt-1">Na ten adres trafiają wszystkie zapytania ofertowe i powiadomienia o płatnościach.</p>
        </div>

        {/* Company billing data */}
        <div className="p-5 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] space-y-3.5">
          <h3 className="font-bold text-xs text-[#0F172A] flex items-center gap-2">
            <Building size={16} className="text-indigo-600" />
            Dane firmowe do faktur i zleceń
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">Nazwa spółki</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#475569] mb-1">NIP</label>
              <input
                type="text"
                value={companyNip}
                onChange={(e) => setCompanyNip(e.target.value)}
                className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#475569] mb-1">Adres siedziby</label>
            <input
              type="text"
              value={companyAddress}
              onChange={(e) => setCompanyAddress(e.target.value)}
              className="w-full text-xs px-3 py-2 border border-[#E2E8F0] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        {/* Cache invalidate */}
        <div className="p-5 bg-white rounded-2xl border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
          <div>
            <h4 className="font-bold text-xs text-[#0F172A]">Pamięć podręczna CDN &amp; ISR</h4>
            <p className="text-[11px] text-[#64748B] mt-0.5">
              Wymuś unieważnienie cache statycznych stron w sieci AWS CloudFront.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClearCache}
            disabled={isClearingCache}
            className="px-4 py-2 bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#334155] rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
          >
            <RefreshCw size={14} className={isClearingCache ? 'animate-spin text-indigo-600' : ''} />
            <span>{isClearingCache ? 'Czyszczenie...' : 'Wyczyść Cache CDN'}</span>
          </button>
        </div>

        <div className="pt-3 border-t border-[#E2E8F0] flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs shadow-xs flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Save size={15} />
            <span>Zapisz ustawienia</span>
          </button>
        </div>
      </form>
    </div>
  );
}
