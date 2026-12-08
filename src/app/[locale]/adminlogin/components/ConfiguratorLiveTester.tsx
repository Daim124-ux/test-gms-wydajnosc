'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  Sparkles, 
  RotateCcw, 
  HelpCircle, 
  Eye, 
  EyeOff, 
  Sliders, 
  DollarSign, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { 
  ConfiguratorGroup, 
  ConfiguratorField, 
  evaluateConditionalLogic,
  evaluatePriceFormula 
} from '../types';

interface ConfiguratorLiveTesterProps {
  groups: ConfiguratorGroup[];
  basePrice?: number;
}

export function ConfiguratorLiveTester({
  groups,
  basePrice = 12500
}: ConfiguratorLiveTesterProps) {
  // Store customer selections: { [fieldId]: value }
  const [selections, setSelections] = useState<Record<string, any>>({
    'field-43147': 'GMS-A',
    'field-43146': '4000',
    'field-43149': '40mm',
    'field-43150': 'std',
    'field-43154': 'double'
  });

  const [showDebug, setShowDebug] = useState(true);

  // Reset selections
  const handleReset = () => {
    setSelections({
      'field-43147': 'GMS-A',
      'field-43146': '4000',
      'field-43149': '40mm',
      'field-43150': 'std',
      'field-43154': 'double'
    });
  };

  // Handle single selection
  const handleSelect = (fieldId: string, value: any) => {
    setSelections((prev) => ({ ...prev, [fieldId]: value }));
  };

  const allFields = groups.flatMap((g) => g.fields);

  // Calculate dynamic surcharge
  const calculatedSurcharge = groups.reduce((accGroup, group) => {
    // If group is hidden by logic, do not calculate its surcharge
    const isGroupVisible = evaluateConditionalLogic(group.conditionalLogic, selections);
    if (!isGroupVisible) return accGroup;

    const groupTotal = group.fields.reduce((accField, field) => {
      const isFieldVisible = evaluateConditionalLogic(field.conditionalLogic, selections);
      if (!isFieldVisible) return accField;

      const chosenVal = selections[field.id];
      const matchingOpt = field.options.find((opt) => opt.value === chosenVal);
      let fieldCost = matchingOpt?.price || 0;

      // Handle formula calculation or fixed field surcharge
      if (field.priceType === 'calculation' && field.formula && chosenVal && chosenVal !== 'no' && chosenVal !== 'none') {
        fieldCost += evaluatePriceFormula(field.formula, selections, allFields);
      } else if (field.priceType === 'fixed' && field.fieldPrice && chosenVal && chosenVal !== 'no' && chosenVal !== 'none') {
        fieldCost += field.fieldPrice;
      }

      return accField + fieldCost;
    }, 0);

    return accGroup + groupTotal;
  }, 0);

  const totalPrice = basePrice + calculatedSurcharge;

  return (
    <div className="space-y-6 text-xs">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">
            Symulator Klienta &amp; Silnik Reguł
          </span>
          <h3 className="text-lg font-bold text-white mt-0.5">
            Podgląd działania logiki warunkowej na żywo
          </h3>
          <p className="text-xs text-indigo-200 mt-1 max-w-xl">
            Przetestuj, jak pola i grupy opcji automatycznie pojawiają się lub znikają, gdy klient zmienia swoje wybory w konfiguratorze.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowDebug(!showDebug)}
            className="px-3 py-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            {showDebug ? 'Ukryj panel reguł' : 'Pokaż panel reguł'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Resetuj wybory</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: The Interactive Customer Configurator */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {groups.map((group) => {
              const isGroupVisible = evaluateConditionalLogic(group.conditionalLogic, selections);

              if (!isGroupVisible) {
                return null;
              }

              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 shadow-xs space-y-5"
                >
                  <div className="border-b border-[#F1F5F9] pb-3 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                        <span>{group.title}</span>
                        <span className="font-mono text-[10px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
                          {group.code}
                        </span>
                      </h4>
                      {group.description && (
                        <p className="text-xs text-[#64748B] mt-0.5">{group.description}</p>
                      )}
                    </div>
                    {group.conditionalLogic.enabled && (
                      <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                        <Eye size={11} />
                        <span>Pokazane przez warunek</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-5">
                    {group.fields.map((field) => {
                      const isFieldVisible = evaluateConditionalLogic(field.conditionalLogic, selections);

                      if (!isFieldVisible) {
                        return null;
                      }

                      const currentVal = selections[field.id];

                      return (
                        <div key={field.id} className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <label className="font-semibold text-xs text-[#334155] flex items-center gap-1.5">
                              <span>{field.label}</span>
                              {field.required && <span className="text-red-500">*</span>}
                            </label>
                            {field.conditionalLogic.enabled && (
                              <span className="text-[10px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                                Warunek pola aktywny
                              </span>
                            )}
                          </div>

                          {/* Render based on field type */}
                          {field.type === 'cards' ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {field.options.map((opt) => {
                                const isSelected = currentVal === opt.value;

                                return (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => handleSelect(field.id, opt.value)}
                                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                                      isSelected
                                        ? 'border-indigo-600 bg-indigo-50/60 shadow-xs ring-1 ring-indigo-600'
                                        : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-indigo-300 hover:bg-white'
                                    }`}
                                  >
                                    <div>
                                      <p className="font-bold text-xs text-[#0F172A]">{opt.label}</p>
                                      <p className="text-[11px] text-[#64748B] mt-0.5">
                                        {opt.price === 0 ? 'W cenie bazowej' : `+${opt.price} PLN`}
                                      </p>
                                    </div>
                                    <div
                                      className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                                        isSelected
                                          ? 'border-indigo-600 bg-indigo-600 text-white'
                                          : 'border-[#CBD5E1] bg-white'
                                      }`}
                                    >
                                      {isSelected && <Check size={12} />}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          ) : field.type === 'select' ? (
                            <select
                              value={currentVal || ''}
                              onChange={(e) => handleSelect(field.id, e.target.value)}
                              className="w-full text-xs px-3 py-2.5 border border-[#CBD5E1] rounded-xl bg-white font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                            >
                              <option value="">Wybierz opcję...</option>
                              {field.options.map((opt) => (
                                <option key={opt.id} value={opt.value}>
                                  {opt.label} {opt.price > 0 ? `(+${opt.price} PLN)` : ''}
                                </option>
                              ))}
                            </select>
                          ) : (
                            /* Simple fallback */
                            <div className="flex flex-wrap gap-2">
                              {field.options.map((opt) => (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => handleSelect(field.id, opt.value)}
                                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                                    currentVal === opt.value
                                      ? 'bg-indigo-600 text-white border-indigo-600'
                                      : 'bg-white text-[#334155] border-[#CBD5E1] hover:bg-[#F8FAFC]'
                                  }`}
                                >
                                  {opt.label} {opt.price > 0 ? `(+${opt.price} PLN)` : ''}
                                </button>
                              ))}
                            </div>
                          )}

                          {field.help && (
                            <p className="text-[11px] text-[#64748B]">{field.help}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Right 1 Col: Summary & Logic Inspector */}
        <div className="space-y-6">
          {/* Price Summary Box */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-xs space-y-4">
            <h4 className="font-bold text-xs text-[#0F172A] uppercase tracking-wider pb-2 border-b border-[#F1F5F9]">
              Kalkulator Ceny na Żywo
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-[#64748B]">
                <span>Cena bazowa konstrukcji:</span>
                <span className="font-semibold text-[#0F172A]">{basePrice.toLocaleString('pl-PL')} PLN</span>
              </div>
              <div className="flex justify-between text-[#64748B]">
                <span>Dopłaty z wybranych pól:</span>
                <span className="font-semibold text-indigo-600">+{calculatedSurcharge.toLocaleString('pl-PL')} PLN</span>
              </div>
              <div className="pt-2 border-t border-[#F1F5F9] flex justify-between items-baseline">
                <span className="font-bold text-xs text-[#0F172A]">Łącznie brutto:</span>
                <span className="font-bold text-xl text-indigo-700">
                  {totalPrice.toLocaleString('pl-PL')} PLN
                </span>
              </div>
            </div>
            <p className="text-[11px] text-[#94A3B8]">
              Wartości pól ukrytych przez logikę warunkową nie są wliczane do ceny końcowej.
            </p>
          </div>

          {/* Logic Inspector (shows which rules triggered) */}
          {showDebug && (
            <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-2xl p-5 shadow-xs space-y-3.5">
              <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs pb-1 border-b border-[#E2E8F0]">
                <Sliders size={15} />
                <span>Stan reguł logiki (Debug / Inspector)</span>
              </div>

              <div className="space-y-2">
                {groups.map((group) => {
                  const hasRules = group.conditionalLogic.enabled && group.conditionalLogic.rules.length > 0;
                  const isVisible = evaluateConditionalLogic(group.conditionalLogic, selections);

                  if (!hasRules) {
                    return (
                      <div key={group.id} className="p-2.5 bg-white rounded-xl border border-[#E2E8F0] text-[11px] space-y-0.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#0F172A]">Grupa {group.code}</span>
                          <span className="text-slate-500 font-medium">Brak reguł (zawsze ON)</span>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={group.id}
                      className={`p-2.5 rounded-xl border text-[11px] space-y-1.5 transition-colors ${
                        isVisible
                          ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                          : 'bg-slate-100 border-slate-200 text-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold">Grupa {group.code}</span>
                        <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                          isVisible ? 'bg-emerald-600 text-white' : 'bg-slate-400 text-white'
                        }`}>
                          {isVisible ? 'WIDOCZNA' : 'UKRYTA'}
                        </span>
                      </div>
                      <div className="text-[10px] space-y-0.5">
                        <p className="font-semibold">
                          Warunek: {group.conditionalLogic.action === 'show' ? 'Pokaż, jeśli' : 'Ukryj, jeśli'} ({group.conditionalLogic.match})
                        </p>
                        {group.conditionalLogic.rules.map((r, i) => (
                          <p key={r.id} className="font-mono text-[#64748B]">
                            • Pole #{r.fieldId} {r.operator} &quot;{r.value}&quot; (Aktualnie: &quot;{selections[r.fieldId] || 'brak'}&quot;)
                          </p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

