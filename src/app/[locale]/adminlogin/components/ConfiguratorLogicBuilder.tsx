'use client';

import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  ChevronDown, 
  ChevronUp, 
  Settings2, 
  Sliders, 
  Layers, 
  HelpCircle, 
  Check, 
  Save, 
  Eye, 
  Sparkles, 
  AlertCircle,
  Copy,
  ChevronRight,
  ListPlus
} from 'lucide-react';
import { 
  ConfiguratorGroup, 
  ConfiguratorField, 
  ConditionRule, 
  LogicOperator, 
  ConditionalLogic,
  evaluatePriceFormula
} from '../types';

interface ConfiguratorLogicBuilderProps {
  groups: ConfiguratorGroup[];
  onChangeGroups: (newGroups: ConfiguratorGroup[]) => void;
  onOpenLiveTester?: () => void;
}

export function ConfiguratorLogicBuilder({
  groups,
  onChangeGroups,
  onOpenLiveTester
}: ConfiguratorLogicBuilderProps) {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    'grp-43147': true,
    'grp-43148': true
  });
  const [expandedFields, setExpandedFields] = useState<Record<string, boolean>>({
    'field-43164': true,
    'field-43165': true
  });
  const [savedMessage, setSavedMessage] = useState(false);
  const [fieldTabs, setFieldTabs] = useState<Record<string, 'general' | 'pricing' | 'display' | 'conditions'>>({
    'field-43164': 'pricing',
    'field-43165': 'conditions'
  });

  const setFieldTab = (fieldId: string, tab: 'general' | 'pricing' | 'display' | 'conditions') => {
    setFieldTabs((prev) => ({ ...prev, [fieldId]: tab }));
  };

  // List of all fields across all groups (for condition selectors)
  const allFields = groups.flatMap((g) => g.fields);

  const toggleGroupExpand = (groupId: string) => {
    setExpandedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const toggleFieldExpand = (fieldId: string) => {
    setExpandedFields((prev) => ({ ...prev, [fieldId]: !prev[fieldId] }));
  };

  // Update group fields
  const updateGroup = (groupId: string, patch: Partial<ConfiguratorGroup>) => {
    const updated = groups.map((g) => (g.id === groupId ? { ...g, ...patch } : g));
    onChangeGroups(updated);
  };

  // Delete group
  const deleteGroup = (groupId: string) => {
    if (confirm('Czy na pewno chcesz usunąć tę grupę pól wraz ze wszystkimi warunkami?')) {
      const updated = groups.filter((g) => g.id !== groupId);
      onChangeGroups(updated);
    }
  };

  // Add new group
  const handleAddGroup = () => {
    const nextCode = `#${Math.floor(43150 + Math.random() * 500)}`;
    const newGroup: ConfiguratorGroup = {
      id: `grp-${Date.now()}`,
      code: nextCode,
      title: `Nowa grupa opcji ${nextCode}`,
      description: 'Opis nowej grupy konfiguratora...',
      layout: 'standard',
      groupClass: '',
      alwaysInOrder: false,
      repeatable: false,
      conditionalLogic: {
        enabled: true,
        action: 'show',
        match: 'any',
        rules: [
          {
            id: `rule-${Date.now()}`,
            fieldId: allFields[0]?.id || '',
            operator: 'is',
            value: allFields[0]?.options[0]?.value || ''
          }
        ]
      },
      fields: []
    };
    const updated = [...groups, newGroup];
    onChangeGroups(updated);
    setExpandedGroups((prev) => ({ ...prev, [newGroup.id]: true }));
  };

  // Add condition rule to a group
  const addGroupRule = (groupId: string) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;

    const sourceField = allFields[0];
    const newRule: ConditionRule = {
      id: `rule-${Date.now()}`,
      fieldId: sourceField?.id || '',
      operator: 'is',
      value: sourceField?.options[0]?.value || ''
    };

    const updatedLogic: ConditionalLogic = {
      ...group.conditionalLogic,
      enabled: true,
      rules: [...group.conditionalLogic.rules, newRule]
    };

    updateGroup(groupId, { conditionalLogic: updatedLogic });
  };

  // Update condition rule in group
  const updateGroupRule = (
    groupId: string,
    ruleId: string,
    patch: Partial<ConditionRule>
  ) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;

    const updatedRules = group.conditionalLogic.rules.map((r) =>
      r.id === ruleId ? { ...r, ...patch } : r
    );

    updateGroup(groupId, {
      conditionalLogic: { ...group.conditionalLogic, rules: updatedRules }
    });
  };

  // Delete condition rule from group
  const deleteGroupRule = (groupId: string, ruleId: string) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;

    const updatedRules = group.conditionalLogic.rules.filter((r) => r.id !== ruleId);
    updateGroup(groupId, {
      conditionalLogic: { ...group.conditionalLogic, rules: updatedRules }
    });
  };

  // Add field to group
  const handleAddFieldToGroup = (groupId: string) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;

    let maxNum = 43159;
    allFields.forEach((f) => {
      const match = (f.code || '').match(/\d+/);
      if (match) {
        const num = parseInt(match[0], 10);
        if (num > maxNum) maxNum = num;
      }
    });
    const nextCode = `#${maxNum + 1}`;
    const newField: ConfiguratorField = {
      id: `field-${Date.now()}`,
      code: nextCode,
      label: `Nowe pole ${nextCode}`,
      type: 'select',
      required: false,
      help: '',
      priceType: 'fixed',
      fieldPrice: 0,
      formula: '',
      priceVisibility: 'visible',
      flatFee: false,
      percentage: false,
      options: [
        { id: `opt-1-${Date.now()}`, code: `${nextCode}-1`, label: 'Wariant A', value: 'var-a', price: 0 },
        { id: `opt-2-${Date.now()}`, code: `${nextCode}-2`, label: 'Wariant B', value: 'var-b', price: 450 }
      ],
      conditionalLogic: {
        enabled: false,
        action: 'show',
        match: 'all',
        rules: []
      }
    };

    const updatedFields = [...group.fields, newField];
    updateGroup(groupId, { fields: updatedFields });
    setExpandedFields((prev) => ({ ...prev, [newField.id]: true }));
  };

  // Delete field from group
  const handleDeleteField = (groupId: string, fieldId: string) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;

    const updatedFields = group.fields.filter((f) => f.id !== fieldId);
    updateGroup(groupId, { fields: updatedFields });
  };

  // Field Condition Operations
  const addFieldRule = (groupId: string, fieldId: string) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    const targetField = group.fields.find((f) => f.id === fieldId);
    if (!targetField) return;

    const otherFields = allFields.filter((f) => f.id !== fieldId);
    const sourceField = otherFields[0] || allFields[0];

    const newRule: ConditionRule = {
      id: `frule-${Date.now()}`,
      fieldId: sourceField?.id || '',
      operator: 'is',
      value: sourceField?.options[0]?.value || ''
    };

    const currentLogic = targetField.conditionalLogic || {
      enabled: true,
      action: 'show',
      match: 'all',
      rules: []
    };

    const updatedLogic: ConditionalLogic = {
      ...currentLogic,
      enabled: true,
      rules: [...currentLogic.rules, newRule]
    };

    const updatedFields = group.fields.map((f) =>
      f.id === fieldId ? { ...f, conditionalLogic: updatedLogic } : f
    );
    updateGroup(groupId, { fields: updatedFields });
  };

  const updateFieldRule = (
    groupId: string,
    fieldId: string,
    ruleId: string,
    patch: Partial<ConditionRule>
  ) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    const field = group.fields.find((f) => f.id === fieldId);
    if (!field) return;

    const updatedRules = field.conditionalLogic.rules.map((r) =>
      r.id === ruleId ? { ...r, ...patch } : r
    );

    const updatedFields = group.fields.map((f) =>
      f.id === fieldId
        ? { ...f, conditionalLogic: { ...f.conditionalLogic, rules: updatedRules } }
        : f
    );
    updateGroup(groupId, { fields: updatedFields });
  };

  const deleteFieldRule = (groupId: string, fieldId: string, ruleId: string) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    const field = group.fields.find((f) => f.id === fieldId);
    if (!field) return;

    const updatedRules = field.conditionalLogic.rules.filter((r) => r.id !== ruleId);
    const updatedFields = group.fields.map((f) =>
      f.id === fieldId
        ? {
            ...f,
            conditionalLogic: {
              ...f.conditionalLogic,
              rules: updatedRules,
              enabled: updatedRules.length > 0
            }
          }
        : f
    );
    updateGroup(groupId, { fields: updatedFields });
  };

  const updateFieldConditionHeader = (
    groupId: string,
    fieldId: string,
    patch: { action?: 'show' | 'hide'; match?: 'any' | 'all'; enabled?: boolean }
  ) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    const field = group.fields.find((f) => f.id === fieldId);
    if (!field) return;

    const updatedLogic: ConditionalLogic = {
      ...field.conditionalLogic,
      ...patch
    };
    const updatedFields = group.fields.map((f) =>
      f.id === fieldId ? { ...f, conditionalLogic: updatedLogic } : f
    );
    updateGroup(groupId, { fields: updatedFields });
  };

  // Save notification
  const handleSaveAll = () => {
    localStorage.setItem('gms_configurator_groups', JSON.stringify(groups));
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Top Banner & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-white rounded-2xl border border-[#E2E8F0] shadow-xs">
        <div>
          <h2 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
            <Sliders size={18} className="text-indigo-600" />
            <span>Kreator Pól &amp; Logika Warunkowa (Conditional Logic)</span>
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Konfiguruj zależności wyświetlania: ukrywaj lub pokazuj pola i grupy opcji, gdy inne pole ma wybraną wartość.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {onOpenLiveTester && (
            <button
              onClick={onOpenLiveTester}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl font-semibold transition-colors cursor-pointer"
            >
              <Eye size={14} className="text-emerald-600" />
              <span>Tester logiki na żywo</span>
            </button>
          )}
          <button
            onClick={handleAddGroup}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0F172A] hover:bg-black text-white rounded-xl font-semibold transition-colors cursor-pointer shadow-xs"
          >
            <Plus size={14} />
            <span>Dodaj nową grupę</span>
          </button>
          <button
            onClick={handleSaveAll}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-colors cursor-pointer shadow-xs"
          >
            <Save size={14} />
            <span>Zapisz schemat</span>
          </button>
        </div>
      </div>

      {savedMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-2 animate-in fade-in">
          <Check size={16} />
          <span className="font-semibold">Reguły logiki warunkowej zostały pomyślnie zapisane!</span>
        </div>
      )}

      {/* Groups List */}
      <div className="space-y-5">
        {groups.map((group) => {
          const isExpanded = expandedGroups[group.id] !== false;
          const hasRules = group.conditionalLogic.enabled && group.conditionalLogic.rules.length > 0;

          return (
            <div
              key={group.id}
              className="bg-white border border-[#CBD5E1] rounded-2xl shadow-xs overflow-hidden transition-all"
            >
              {/* Group Bar Header (matching screenshot) */}
              <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-5 py-3.5 flex items-center justify-between select-none">
                <div 
                  onClick={() => toggleGroupExpand(group.id)}
                  className="flex items-center gap-3 cursor-pointer group flex-1"
                >
                  <span className="font-bold text-sm text-[#0F172A] group-hover:text-indigo-600 transition-colors">
                    Grupa {group.code}: {group.title}
                  </span>
                  {hasRules && (
                    <span className="bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles size={11} className="text-amber-600" />
                      <span>{group.conditionalLogic.rules.length} warunki logiczne</span>
                    </span>
                  )}
                  <span className="text-[11px] text-[#64748B]">
                    ({group.fields.length} {group.fields.length === 1 ? 'pole' : 'pól'})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => deleteGroup(group.id)}
                    className="p-1.5 text-[#94A3B8] hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                    title="Usuń tę grupę"
                  >
                    <Trash2 size={16} />
                  </button>
                  <button
                    onClick={() => toggleGroupExpand(group.id)}
                    className="p-1.5 text-[#64748B] hover:text-[#0F172A] rounded-lg transition-colors cursor-pointer"
                  >
                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </div>
              </div>

              {/* Group Content */}
              {isExpanded && (
                <div className="p-5 sm:p-6 space-y-6">
                  {/* Ustawienia grupy (matching WordPress screenshot) */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider pb-1 border-b border-[#F1F5F9]">
                      Ustawienia grupy
                    </h4>

                    {/* Tytuł grupy */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 items-center">
                      <label className="text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                        <span>Tytuł grupy</span>
                        <HelpCircle size={13} className="text-[#94A3B8]" />
                      </label>
                      <div className="md:col-span-3">
                        <input
                          type="text"
                          value={group.title}
                          onChange={(e) => updateGroup(group.id, { title: e.target.value })}
                          className="w-full text-xs px-3 py-2 border border-[#CBD5E1] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>
                    </div>

                    {/* Opis grupy */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 items-start">
                      <label className="text-xs font-semibold text-[#475569] flex items-center gap-1.5 pt-2">
                        <span>Opis grupy</span>
                        <HelpCircle size={13} className="text-[#94A3B8]" />
                      </label>
                      <div className="md:col-span-3">
                        <textarea
                          rows={2}
                          value={group.description}
                          onChange={(e) => updateGroup(group.id, { description: e.target.value })}
                          className="w-full text-xs px-3 py-2 border border-[#CBD5E1] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                        />
                      </div>
                    </div>

                    {/* Układ grupy & Klasa grupy */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-2 items-center">
                        <label className="text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                          <span>Układ grupy</span>
                          <HelpCircle size={13} className="text-[#94A3B8]" />
                        </label>
                        <select
                          value={group.layout}
                          onChange={(e) => updateGroup(group.id, { layout: e.target.value as any })}
                          className="text-xs px-3 py-2 border border-[#CBD5E1] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        >
                          <option value="standard">Standardowy</option>
                          <option value="two-columns">Dwie kolumny</option>
                          <option value="grid">Siatka kafelków</option>
                        </select>
                      </div>

                      <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-2 items-center">
                        <label className="text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                          <span>Klasa grupy</span>
                          <HelpCircle size={13} className="text-[#94A3B8]" />
                        </label>
                        <input
                          type="text"
                          placeholder="opcjonalna klasa CSS..."
                          value={group.groupClass || ''}
                          onChange={(e) => updateGroup(group.id, { groupClass: e.target.value })}
                          className="text-xs px-3 py-2 border border-[#CBD5E1] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* WARUNKI GRUPY (THE EXACT CONDITIONAL LOGIC INTERFACE FROM USER SCREENSHOT) */}
                  <div className="pt-2 border-t border-[#E2E8F0] space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 items-start">
                      {/* Left Label */}
                      <div className="pt-2">
                        <label className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                          <span>Warunki grupy</span>
                          <HelpCircle size={13} className="text-[#94A3B8]" />
                        </label>
                        <p className="text-[11px] text-[#64748B] mt-1">
                          Określ reguły, według których ta grupa ma się pojawiać lub znikać.
                        </p>
                      </div>

                      {/* Right: Conditional Logic Builder Box */}
                      <div className="md:col-span-3 border border-[#CBD5E1] rounded-2xl p-4 sm:p-5 bg-[#F8FAFC]/50 space-y-4">
                        {/* Header Row: Action selector + Match selector */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {/* Pokaż to pole, jeśli / Ukryj to pole, jeśli */}
                          <div>
                            <select
                              value={group.conditionalLogic.action}
                              onChange={(e) =>
                                updateGroup(group.id, {
                                  conditionalLogic: {
                                    ...group.conditionalLogic,
                                    action: e.target.value as 'show' | 'hide'
                                  }
                                })
                              }
                              className="w-full text-xs font-semibold px-3 py-2 border border-[#94A3B8] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                            >
                              <option value="show">Pokaż to pole, jeśli</option>
                              <option value="hide">Ukryj to pole, jeśli</option>
                            </select>
                          </div>

                          {/* Dowolna reguła jest spełniona / Wszystkie reguły są spełnione */}
                          <div>
                            <select
                              value={group.conditionalLogic.match}
                              onChange={(e) =>
                                updateGroup(group.id, {
                                  conditionalLogic: {
                                    ...group.conditionalLogic,
                                    match: e.target.value as 'any' | 'all'
                                  }
                                })
                              }
                              className="w-full text-xs font-semibold px-3 py-2 border border-[#94A3B8] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                            >
                              <option value="any">Dowolna reguła jest spełniona</option>
                              <option value="all">Wszystkie reguły są spełnione</option>
                            </select>
                          </div>
                        </div>

                        {/* Rules Rows */}
                        <div className="space-y-2.5">
                          {group.conditionalLogic.rules.length === 0 ? (
                            <p className="text-[11px] text-[#94A3B8] italic py-1">
                              Brak reguł warunkowych (grupa jest zawsze widoczna dla klienta).
                            </p>
                          ) : (
                            group.conditionalLogic.rules.map((rule) => {
                              // Find source field to retrieve its available options
                              const sourceField = allFields.find((f) => f.id === rule.fieldId) || allFields[0];
                              const fieldOptions = sourceField?.options || [];

                              return (
                                <div
                                  key={rule.id}
                                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-white p-2 rounded-xl border border-[#CBD5E1] shadow-2xs"
                                >
                                  {/* Field Selector */}
                                  <div className="sm:col-span-5">
                                    <select
                                      value={rule.fieldId}
                                      onChange={(e) => {
                                        const newField = allFields.find((f) => f.id === e.target.value);
                                        updateGroupRule(group.id, rule.id, {
                                          fieldId: e.target.value,
                                          value: newField?.options[0]?.value || ''
                                        });
                                      }}
                                      className="w-full text-xs px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg bg-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                                    >
                                      {allFields.map((f) => (
                                        <option key={f.id} value={f.id}>
                                          {f.label} [{f.code}]
                                        </option>
                                      ))}
                                    </select>
                                  </div>

                                  {/* Operator Selector (EXACT OPERATORS FROM SCREENSHOT) */}
                                  <div className="sm:col-span-3">
                                    <select
                                      value={rule.operator}
                                      onChange={(e) =>
                                        updateGroupRule(group.id, rule.id, {
                                          operator: e.target.value as LogicOperator
                                        })
                                      }
                                      className="w-full text-xs px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg bg-white font-semibold text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                                    >
                                      <option value="is">Jest</option>
                                      <option value="is_not">Nie jest</option>
                                      <option value="contains">Zawiera</option>
                                      <option value="not_contains">Nie zawiera</option>
                                      <option value="equals">Jest równe</option>
                                      <option value="greater_than">Większe niż</option>
                                      <option value="less_than">Mniejsze niż</option>
                                      <option value="gte">&gt;=</option>
                                      <option value="lte">&lt;=</option>
                                    </select>
                                  </div>

                                  {/* Value Selector / Input */}
                                  <div className="sm:col-span-3">
                                    {fieldOptions.length > 0 ? (
                                      <select
                                        value={rule.value}
                                        onChange={(e) =>
                                          updateGroupRule(group.id, rule.id, { value: e.target.value })
                                        }
                                        className="w-full text-xs px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 truncate"
                                      >
                                        {fieldOptions.map((opt) => (
                                          <option key={opt.id} value={opt.value}>
                                            {opt.label}
                                          </option>
                                        ))}
                                      </select>
                                    ) : (
                                      <input
                                        type="text"
                                        value={rule.value}
                                        onChange={(e) =>
                                          updateGroupRule(group.id, rule.id, { value: e.target.value })
                                        }
                                        placeholder="Wartość..."
                                        className="w-full text-xs px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                                      />
                                    )}
                                  </div>

                                  {/* Delete Rule Trash Icon */}
                                  <div className="sm:col-span-1 flex justify-center">
                                    <button
                                      type="button"
                                      onClick={() => deleteGroupRule(group.id, rule.id)}
                                      className="p-1.5 text-[#94A3B8] hover:text-red-600 transition-colors cursor-pointer"
                                      title="Usuń ten warunek"
                                    >
                                      <Trash2 size={16} />
                                    </button>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>

                        {/* Add Rule Button (WordPress-style blue border button) */}
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => addGroupRule(group.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#2271b1] text-[#2271b1] hover:bg-blue-50 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                          >
                            <Plus size={14} />
                            <span>Dodaj warunek</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Extra Toggles: Zawsze uwzględniaj w zamówieniu & Powtarzalne */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-3 border-t border-[#F1F5F9]">
                      <div className="md:col-start-2 md:col-span-3 flex flex-wrap gap-8 items-center text-xs">
                        <label className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={group.alwaysInOrder || false}
                            onChange={(e) => updateGroup(group.id, { alwaysInOrder: e.target.checked })}
                            className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                          />
                          <span className="font-medium text-[#475569]">Zawsze uwzględniaj w zamówieniu</span>
                          <HelpCircle size={13} className="text-[#94A3B8]" />
                        </label>

                        <label className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={group.repeatable || false}
                            onChange={(e) => updateGroup(group.id, { repeatable: e.target.checked })}
                            className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                          />
                          <span className="font-medium text-[#475569]">Powtarzalne pole</span>
                          <HelpCircle size={13} className="text-[#94A3B8]" />
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Pola wewnątrz grupy */}
                  <div className="pt-4 border-t border-[#E2E8F0] space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider flex items-center gap-2">
                        <Layers size={15} className="text-indigo-600" />
                        <span>Pola należące do grupy ({group.fields.length})</span>
                      </h4>
                      <button
                        type="button"
                        onClick={() => handleAddFieldToGroup(group.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-2xs"
                      >
                        <ListPlus size={14} />
                        <span>Dodaj pole do tej grupy</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {group.fields.map((field) => {
                        const isFieldExpanded = expandedFields[field.id];

                        return (
                          <div
                            key={field.id}
                            className="border border-[#E2E8F0] rounded-xl bg-white overflow-hidden shadow-2xs"
                          >
                            {/* Field Summary Bar */}
                            <div className="px-4 py-2.5 bg-[#F8FAFC] flex items-center justify-between">
                              <div
                                onClick={() => toggleFieldExpand(field.id)}
                                className="flex items-center gap-2.5 cursor-pointer flex-1"
                              >
                                <span className="font-mono text-[11px] font-bold text-indigo-600">
                                  {field.code}
                                </span>
                                <span className="font-semibold text-xs text-[#0F172A]">
                                  {field.label}
                                </span>
                                <span className="text-[10px] uppercase font-bold text-[#64748B] bg-white border border-[#E2E8F0] px-2 py-0.5 rounded-md">
                                  {field.type}
                                </span>
                                {field.conditionalLogic.enabled && field.conditionalLogic.rules.length > 0 && (
                                  <span className="text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full">
                                    Logika: {field.conditionalLogic.rules.length} warunków
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteField(group.id, field.id)}
                                  className="text-[#94A3B8] hover:text-red-600 p-1 cursor-pointer"
                                  title="Usuń pole"
                                >
                                  <Trash2 size={14} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleFieldExpand(field.id)}
                                  className="text-[#64748B] hover:text-[#0F172A] p-1 cursor-pointer"
                                >
                                  {isFieldExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                </button>
                              </div>
                            </div>

                            {/* Field Details & Tabs */}
                            {isFieldExpanded && (
                              <div className="bg-white border-t border-[#E2E8F0] overflow-hidden">
                                {/* 4 Tabs Navigation (Ogólne, Cennik, Wyświetlanie, Warunki) */}
                                <div className="flex border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 pt-2 gap-1 overflow-x-auto">
                                  {(['general', 'pricing', 'display', 'conditions'] as const).map((tabKey) => {
                                    const labels = {
                                      general: 'Ogólne',
                                      pricing: 'Cennik',
                                      display: 'Wyświetlanie',
                                      conditions: 'Warunki'
                                    };
                                    const currentTab = fieldTabs[field.id] || 'general';
                                    const isActive = currentTab === tabKey;

                                    return (
                                      <button
                                        key={tabKey}
                                        type="button"
                                        onClick={() => setFieldTab(field.id, tabKey)}
                                        className={`px-3 py-1.5 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                                          isActive
                                            ? 'bg-white text-indigo-600 border-t-2 border-indigo-600 border-x border-[#E2E8F0] shadow-2xs font-bold'
                                            : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9]'
                                        }`}
                                      >
                                        <span>{labels[tabKey]}</span>
                                        {tabKey === 'conditions' && field.conditionalLogic?.rules?.length > 0 && (
                                          <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 text-[10px] flex items-center justify-center font-bold">
                                            {field.conditionalLogic.rules.length}
                                          </span>
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>

                                {/* TAB 1: OGÓLNE */}
                                {(fieldTabs[field.id] || 'general') === 'general' && (
                                  <div className="p-4 space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                                      <div>
                                        <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                                          Kod pola (ID)
                                        </label>
                                        <input
                                          type="text"
                                          value={field.code}
                                          onChange={(e) => {
                                            const updated = group.fields.map((f) =>
                                              f.id === field.id ? { ...f, code: e.target.value } : f
                                            );
                                            updateGroup(group.id, { fields: updated });
                                          }}
                                          className="w-full text-xs font-mono font-bold px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg bg-[#F8FAFC] text-indigo-700"
                                        />
                                      </div>
                                      <div className="sm:col-span-2">
                                        <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                                          Etykieta pola
                                        </label>
                                        <input
                                          type="text"
                                          value={field.label}
                                          onChange={(e) => {
                                            const updated = group.fields.map((f) =>
                                              f.id === field.id ? { ...f, label: e.target.value } : f
                                            );
                                            updateGroup(group.id, { fields: updated });
                                          }}
                                          className="w-full text-xs px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                                          Typ pola
                                        </label>
                                        <select
                                          value={field.type}
                                          onChange={(e) => {
                                            const updated = group.fields.map((f) =>
                                              f.id === field.id ? { ...f, type: e.target.value as any } : f
                                            );
                                            updateGroup(group.id, { fields: updated });
                                          }}
                                          className="w-full text-xs px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg font-medium"
                                        >
                                          <option value="select">Lista rozwijana (Select)</option>
                                          <option value="cards">Karty z opisem (Cards)</option>
                                          <option value="swatches">Paleta barw RAL (Swatches)</option>
                                          <option value="multi">Wielokrotny wybór</option>
                                          <option value="number">Pole liczbowe</option>
                                          <option value="text">Pole tekstowe</option>
                                        </select>
                                      </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                                      <div>
                                        <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                                          Podpowiedź dla klienta
                                        </label>
                                        <input
                                          type="text"
                                          placeholder="Opcjonalna pomoc..."
                                          value={field.help || ''}
                                          onChange={(e) => {
                                            const updated = group.fields.map((f) =>
                                              f.id === field.id ? { ...f, help: e.target.value } : f
                                            );
                                            updateGroup(group.id, { fields: updated });
                                          }}
                                          className="w-full text-xs px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg"
                                        />
                                      </div>
                                      <div className="pt-4">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                          <input
                                            type="checkbox"
                                            checked={field.required}
                                            onChange={(e) => {
                                              const updated = group.fields.map((f) =>
                                                f.id === field.id ? { ...f, required: e.target.checked } : f
                                              );
                                              updateGroup(group.id, { fields: updated });
                                            }}
                                            className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                                          />
                                          <span className="text-xs font-semibold text-[#0F172A]">Pole obowiązkowe (wymagane)</span>
                                        </label>
                                      </div>
                                    </div>

                                    {/* Options list with ID for each option */}
                                    {!['number', 'text'].includes(field.type) && (
                                      <div className="pt-2 border-t border-[#F1F5F9]">
                                        <div className="flex items-center justify-between mb-2">
                                          <label className="text-[11px] font-bold text-[#0F172A] uppercase tracking-wider">
                                            Warianty wyboru i ID opcji ({field.options.length})
                                          </label>
                                          <span className="text-[10px] text-[#64748B]">Każda opcja posiada własny identyfikator</span>
                                        </div>

                                        <div className="space-y-1.5">
                                          {field.options.map((opt, optIdx) => (
                                            <div
                                              key={opt.id}
                                              className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-2 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0]"
                                            >
                                              {/* Option ID/Code */}
                                              <div className="sm:col-span-3">
                                                <input
                                                  type="text"
                                                  placeholder="ID opcji..."
                                                  value={opt.code || `#${field.code.replace(/#/g, '')}-${optIdx + 1}`}
                                                  onChange={(e) => {
                                                    const newOptions = [...field.options];
                                                    newOptions[optIdx] = { ...newOptions[optIdx], code: e.target.value };
                                                    const updated = group.fields.map((f) =>
                                                      f.id === field.id ? { ...f, options: newOptions } : f
                                                    );
                                                    updateGroup(group.id, { fields: updated });
                                                  }}
                                                  className="w-full text-xs font-mono font-semibold px-2 py-1 border border-[#CBD5E1] rounded bg-white text-indigo-700"
                                                  title="Identyfikator tej opcji"
                                                />
                                              </div>

                                              {/* Option Label */}
                                              <div className="sm:col-span-4">
                                                <input
                                                  type="text"
                                                  placeholder="Etykieta wariantu..."
                                                  value={opt.label}
                                                  onChange={(e) => {
                                                    const newOptions = [...field.options];
                                                    newOptions[optIdx] = { ...newOptions[optIdx], label: e.target.value };
                                                    const updated = group.fields.map((f) =>
                                                      f.id === field.id ? { ...f, options: newOptions } : f
                                                    );
                                                    updateGroup(group.id, { fields: updated });
                                                  }}
                                                  className="w-full text-xs px-2 py-1 border border-[#CBD5E1] rounded bg-white"
                                                />
                                              </div>

                                              {/* Option Technical Value */}
                                              <div className="sm:col-span-2">
                                                <input
                                                  type="text"
                                                  placeholder="Wartość..."
                                                  value={opt.value}
                                                  onChange={(e) => {
                                                    const newOptions = [...field.options];
                                                    newOptions[optIdx] = { ...newOptions[optIdx], value: e.target.value };
                                                    const updated = group.fields.map((f) =>
                                                      f.id === field.id ? { ...f, options: newOptions } : f
                                                    );
                                                    updateGroup(group.id, { fields: updated });
                                                  }}
                                                  className="w-full text-xs px-2 py-1 border border-[#CBD5E1] rounded bg-white text-[#475569]"
                                                />
                                              </div>

                                              {/* Option Price (or Swatch color) */}
                                              <div className="sm:col-span-2 flex items-center gap-1">
                                                {field.type === 'swatches' && (
                                                  <input
                                                    type="color"
                                                    value={opt.color || '#383e42'}
                                                    onChange={(e) => {
                                                      const newOptions = [...field.options];
                                                      newOptions[optIdx] = { ...newOptions[optIdx], color: e.target.value };
                                                      const updated = group.fields.map((f) =>
                                                        f.id === field.id ? { ...f, options: newOptions } : f
                                                      );
                                                      updateGroup(group.id, { fields: updated });
                                                    }}
                                                    className="w-6 h-6 rounded border border-[#CBD5E1] cursor-pointer"
                                                  />
                                                )}
                                                <span className="text-[11px] text-[#64748B]">+</span>
                                                <input
                                                  type="number"
                                                  value={opt.price}
                                                  onChange={(e) => {
                                                    const newOptions = [...field.options];
                                                    newOptions[optIdx] = { ...newOptions[optIdx], price: Number(e.target.value) };
                                                    const updated = group.fields.map((f) =>
                                                      f.id === field.id ? { ...f, options: newOptions } : f
                                                    );
                                                    updateGroup(group.id, { fields: updated });
                                                  }}
                                                  className="w-full text-xs px-2 py-1 border border-[#CBD5E1] rounded bg-white text-right font-semibold"
                                                />
                                                <span className="text-[10px] text-[#64748B]">zł</span>
                                              </div>

                                              {/* Delete Option */}
                                              <div className="sm:col-span-1 flex justify-center">
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    const newOptions = field.options.filter((_, idx) => idx !== optIdx);
                                                    const updated = group.fields.map((f) =>
                                                      f.id === field.id ? { ...f, options: newOptions } : f
                                                    );
                                                    updateGroup(group.id, { fields: updated });
                                                  }}
                                                  className="text-[#94A3B8] hover:text-red-600 p-1 cursor-pointer"
                                                  title="Usuń tę opcję"
                                                >
                                                  <Trash2 size={13} />
                                                </button>
                                              </div>
                                            </div>
                                          ))}

                                          <button
                                            type="button"
                                            onClick={() => {
                                              const optIndex = field.options.length + 1;
                                              const newOptions = [
                                                ...field.options,
                                                {
                                                  id: `opt-${Date.now()}`,
                                                  code: `${field.code}-${optIndex}`,
                                                  label: `Nowa opcja ${optIndex}`,
                                                  value: `opcja-${optIndex}`,
                                                  price: 0
                                                }
                                              ];
                                              const updated = group.fields.map((f) =>
                                                f.id === field.id ? { ...f, options: newOptions } : f
                                              );
                                              updateGroup(group.id, { fields: updated });
                                            }}
                                            className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 mt-2 cursor-pointer"
                                          >
                                            <Plus size={13} />
                                            <span>Dodaj wariant wyboru</span>
                                          </button>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}

                                {/* TAB 2: CENNIK */}
                                {(fieldTabs[field.id] || 'general') === 'pricing' && (
                                  <div className="p-4 space-y-4">
                                    {/* Typ ceny */}
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 items-center">
                                      <label className="text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                                        <span>Typ ceny pola</span>
                                        <HelpCircle size={13} className="text-[#94A3B8]" />
                                      </label>
                                      <div className="md:col-span-3">
                                        <select
                                          value={field.priceType || 'fixed'}
                                          onChange={(e) => {
                                            const updated = group.fields.map((f) =>
                                              f.id === field.id ? { ...f, priceType: e.target.value as any } : f
                                            );
                                            updateGroup(group.id, { fields: updated });
                                          }}
                                          className="w-full text-xs font-semibold px-3 py-2 border border-[#CBD5E1] rounded-xl bg-white text-[#0F172A]"
                                        >
                                          <option value="fixed">Kwota stała (np. 228 zł)</option>
                                          <option value="calculation">Kalkulacja (Formuła matematyczna)</option>
                                          <option value="percentage">Wartość procentowa (%)</option>
                                        </select>
                                      </div>
                                    </div>

                                    {/* Cena pola / Formuła */}
                                    {field.priceType === 'calculation' ? (
                                      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 items-start">
                                        <label className="text-xs font-semibold text-[#475569] flex items-center gap-1.5 pt-2">
                                          <span>Formuła kalkulacji</span>
                                          <HelpCircle size={13} className="text-[#94A3B8]" />
                                        </label>
                                        <div className="md:col-span-3 space-y-2.5">
                                          <input
                                            type="text"
                                            placeholder="np. {43160}*{43162}"
                                            value={field.formula || ''}
                                            onChange={(e) => {
                                              const updated = group.fields.map((f) =>
                                                f.id === field.id ? { ...f, formula: e.target.value } : f
                                              );
                                              updateGroup(group.id, { fields: updated });
                                            }}
                                            className="w-full text-xs font-mono font-bold px-3 py-2 border border-indigo-300 rounded-xl bg-indigo-50/30 text-indigo-900 focus:ring-2 focus:ring-indigo-500/20"
                                          />
                                          <div className="p-2.5 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-2">
                                            <div className="flex flex-wrap items-center justify-between gap-1">
                                              <span className="text-[11px] font-semibold text-[#475569] block">
                                                Wstaw ID pola lub operator do formuły:
                                              </span>
                                              <div className="flex items-center gap-1">
                                                {['+', '-', '*', '/', '(', ')'].map((op) => (
                                                  <button
                                                    key={op}
                                                    type="button"
                                                    onClick={() => {
                                                      const currentFormula = (field.formula || '').trim();
                                                      const spacer = ['+', '-', '*', '/'].includes(op) ? ' ' : '';
                                                      const newFormula = currentFormula ? `${currentFormula}${spacer}${op}${spacer}` : op;
                                                      const updated = group.fields.map((item) =>
                                                        item.id === field.id ? { ...item, formula: newFormula } : item
                                                      );
                                                      updateGroup(group.id, { fields: updated });
                                                    }}
                                                    className="w-6 h-6 flex items-center justify-center bg-white border border-[#CBD5E1] hover:border-indigo-500 hover:text-indigo-600 rounded text-xs font-mono font-bold transition-colors cursor-pointer"
                                                  >
                                                    {op}
                                                  </button>
                                                ))}
                                              </div>
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                              {allFields
                                                .filter((f) => f.id !== field.id)
                                                .map((f) => {
                                                  const cleanCode = (f.code || f.id).replace(/[^0-9a-zA-Z_-]/g, '');
                                                  const token = `{${cleanCode}}`;
                                                  return (
                                                    <button
                                                      key={f.id}
                                                      type="button"
                                                      onClick={() => {
                                                        const currentFormula = (field.formula || '').trim();
                                                        const needsPlus = currentFormula && !/[+\-*/(]$/.test(currentFormula);
                                                        const newFormula = needsPlus ? `${currentFormula} * ${token}` : `${currentFormula} ${token}`.trim();
                                                        const updated = group.fields.map((item) =>
                                                          item.id === field.id ? { ...item, formula: newFormula } : item
                                                        );
                                                        updateGroup(group.id, { fields: updated });
                                                      }}
                                                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-[#CBD5E1] hover:border-indigo-500 hover:text-indigo-600 rounded-md text-[10px] font-mono font-medium transition-colors cursor-pointer"
                                                    >
                                                      <span>+</span>
                                                      <strong className="text-indigo-700">{token}</strong>
                                                      <span className="text-[#64748B] truncate max-w-[100px]">{f.label}</span>
                                                    </button>
                                                  );
                                                })}
                                            </div>
                                            <p className="text-[10px] text-[#94A3B8] pt-1 border-t border-[#E2E8F0]">
                                              Dozwolone operatory: +, -, *, /, (, ). Użyj <code>{'{43160}'}</code> lub <code>[#43160]</code> do podstawienia wartości wyboru.
                                            </p>
                                          </div>

                                          {/* Live calculation preview inside this field */}
                                          {(() => {
                                            const mockVals = Object.fromEntries(
                                              allFields.map((f) => [f.id, f.options[0]?.value || f.options[0]?.price || 0])
                                            );
                                            const calculated = evaluatePriceFormula(field.formula || '', mockVals, allFields);
                                            return (
                                              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs space-y-1">
                                                <div className="flex items-center justify-between">
                                                  <span className="font-semibold text-emerald-800">Wynik kalkulacji na żywo w tym polu:</span>
                                                  <span className="font-mono font-bold text-emerald-700 text-sm">{calculated.toFixed(2)} zł</span>
                                                </div>
                                                <p className="text-[10px] text-emerald-600">
                                                  Wartość obliczana na żywo w oparciu o bieżący wybór lub wartości domyślne.
                                                </p>
                                              </div>
                                            );
                                          })()}
                                        </div>
                                      </div>
                                    ) : (
                                      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 items-center">
                                        <label className="text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                                          <span>Cena pola</span>
                                          <HelpCircle size={13} className="text-[#94A3B8]" />
                                        </label>
                                        <div className="md:col-span-3 flex items-center gap-2">
                                          <input
                                            type="number"
                                            value={field.fieldPrice ?? 0}
                                            onChange={(e) => {
                                              const updated = group.fields.map((f) =>
                                                f.id === field.id ? { ...f, fieldPrice: Number(e.target.value) } : f
                                              );
                                              updateGroup(group.id, { fields: updated });
                                            }}
                                            className="w-40 text-xs font-semibold px-3 py-2 border border-[#CBD5E1] rounded-xl bg-white"
                                          />
                                          <span className="text-xs text-[#64748B]">{field.priceType === 'percentage' ? '%' : 'PLN'}</span>
                                        </div>
                                      </div>
                                    )}

                                    {/* Widoczność ceny pola */}
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 items-center">
                                      <label className="text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                                        <span>Widoczność ceny pola</span>
                                        <HelpCircle size={13} className="text-[#94A3B8]" />
                                      </label>
                                      <div className="md:col-span-3">
                                        <select
                                          value={field.priceVisibility || 'visible'}
                                          onChange={(e) => {
                                            const updated = group.fields.map((f) =>
                                              f.id === field.id ? { ...f, priceVisibility: e.target.value as any } : f
                                            );
                                            updateGroup(group.id, { fields: updated });
                                          }}
                                          className="w-full text-xs px-3 py-2 border border-[#CBD5E1] rounded-xl bg-white"
                                        >
                                          <option value="visible">Widoczna</option>
                                          <option value="hidden">Ukryta</option>
                                        </select>
                                      </div>
                                    </div>

                                    {/* Stawka ryczałtowa? & Procent? */}
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2 border-t border-[#F1F5F9]">
                                      <div className="md:col-start-2 md:col-span-3 flex flex-wrap gap-8 items-center text-xs">
                                        <label className="flex items-center gap-2.5 cursor-pointer">
                                          <input
                                            type="checkbox"
                                            checked={field.flatFee || false}
                                            onChange={(e) => {
                                              const updated = group.fields.map((f) =>
                                                f.id === field.id ? { ...f, flatFee: e.target.checked } : f
                                              );
                                              updateGroup(group.id, { fields: updated });
                                            }}
                                            className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                                          />
                                          <span className="font-medium text-[#475569] flex items-center gap-1">
                                            <span>Stawka ryczałtowa?</span>
                                            <HelpCircle size={12} className="text-[#94A3B8]" />
                                          </span>
                                        </label>

                                        <label className="flex items-center gap-2.5 cursor-pointer">
                                          <input
                                            type="checkbox"
                                            checked={field.percentage || false}
                                            onChange={(e) => {
                                              const updated = group.fields.map((f) =>
                                                f.id === field.id ? { ...f, percentage: e.target.checked } : f
                                              );
                                              updateGroup(group.id, { fields: updated });
                                            }}
                                            className="rounded border-[#CBD5E1] text-indigo-600 focus:ring-indigo-500"
                                          />
                                          <span className="font-medium text-[#475569] flex items-center gap-1">
                                            <span>Procent?</span>
                                            <HelpCircle size={12} className="text-[#94A3B8]" />
                                          </span>
                                        </label>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* TAB 3: WYŚWIETLANIE */}
                                {(fieldTabs[field.id] || 'general') === 'display' && (
                                  <div className="p-4 space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 items-center">
                                      <label className="text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                                        <span>Klasa pola CSS</span>
                                        <HelpCircle size={13} className="text-[#94A3B8]" />
                                      </label>
                                      <div className="md:col-span-3">
                                        <input
                                          type="text"
                                          placeholder="np. gms-custom-field"
                                          value={field.cssClass || ''}
                                          onChange={(e) => {
                                            const updated = group.fields.map((f) =>
                                              f.id === field.id ? { ...f, cssClass: e.target.value } : f
                                            );
                                            updateGroup(group.id, { fields: updated });
                                          }}
                                          className="w-full text-xs font-mono px-3 py-2 border border-[#CBD5E1] rounded-xl bg-white"
                                        />
                                      </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 items-center">
                                      <label className="text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                                        <span>Tekst zastępczy (Placeholder)</span>
                                        <HelpCircle size={13} className="text-[#94A3B8]" />
                                      </label>
                                      <div className="md:col-span-3">
                                        <input
                                          type="text"
                                          placeholder="np. Wybierz opcję..."
                                          value={field.placeholder || ''}
                                          onChange={(e) => {
                                            const updated = group.fields.map((f) =>
                                              f.id === field.id ? { ...f, placeholder: e.target.value } : f
                                            );
                                            updateGroup(group.id, { fields: updated });
                                          }}
                                          className="w-full text-xs px-3 py-2 border border-[#CBD5E1] rounded-xl bg-white"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* TAB 4: WARUNKI (Conditional Logic directly inside field!) */}
                                {(fieldTabs[field.id] || 'general') === 'conditions' && (
                                  <div className="p-4 space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 items-start">
                                      <div className="pt-2">
                                        <label className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                                          <span>Warunki</span>
                                          <HelpCircle size={13} className="text-[#94A3B8]" />
                                        </label>
                                        <p className="text-[11px] text-[#64748B] mt-1">
                                          Reguły widoczności tego pola w zależności od innych wyborów klienta.
                                        </p>
                                      </div>

                                      <div className="md:col-span-3 border border-[#CBD5E1] rounded-2xl p-4 bg-[#F8FAFC]/50 space-y-3.5">
                                        {/* Header Row: Ukryj to pole, jeśli / Pokaż to pole, jeśli | Wszystkie reguły / Dowolna */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                          <div>
                                            <select
                                              value={field.conditionalLogic?.action || 'hide'}
                                              onChange={(e) =>
                                                updateFieldConditionHeader(group.id, field.id, {
                                                  action: e.target.value as 'show' | 'hide'
                                                })
                                              }
                                              className="w-full text-xs font-semibold px-3 py-2 border border-[#94A3B8] rounded-xl bg-white"
                                            >
                                              <option value="hide">Ukryj to pole, jeśli</option>
                                              <option value="show">Pokaż to pole, jeśli</option>
                                            </select>
                                          </div>

                                          <div>
                                            <select
                                              value={field.conditionalLogic?.match || 'all'}
                                              onChange={(e) =>
                                                updateFieldConditionHeader(group.id, field.id, {
                                                  match: e.target.value as 'any' | 'all'
                                                })
                                              }
                                              className="w-full text-xs font-semibold px-3 py-2 border border-[#94A3B8] rounded-xl bg-white"
                                            >
                                              <option value="all">Wszystkie reguły są spełnione</option>
                                              <option value="any">Dowolna reguła jest spełniona</option>
                                            </select>
                                          </div>
                                        </div>

                                        {/* Rules List */}
                                        <div className="space-y-2">
                                          {(!field.conditionalLogic?.rules || field.conditionalLogic.rules.length === 0) ? (
                                            <p className="text-[11px] text-[#94A3B8] italic py-1">
                                              Brak warunków (pole jest zawsze widoczne dla klienta).
                                            </p>
                                          ) : (
                                            field.conditionalLogic.rules.map((rule) => {
                                              const otherFields = allFields.filter((f) => f.id !== field.id);
                                              const sourceField = allFields.find((f) => f.id === rule.fieldId) || otherFields[0];
                                              const fieldOptions = sourceField?.options || [];

                                              return (
                                                <div
                                                  key={rule.id}
                                                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-white p-2 rounded-xl border border-[#CBD5E1] shadow-2xs"
                                                >
                                                  {/* Select Source Field from Dropdown List */}
                                                  <div className="sm:col-span-5">
                                                    <select
                                                      value={rule.fieldId}
                                                      onChange={(e) => {
                                                        const newField = allFields.find((f) => f.id === e.target.value);
                                                        updateFieldRule(group.id, field.id, rule.id, {
                                                          fieldId: e.target.value,
                                                          value: newField?.options[0]?.value || ''
                                                        });
                                                      }}
                                                      className="w-full text-xs px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg bg-white font-medium"
                                                    >
                                                      <option value="">-- Wybierz pole --</option>
                                                      {otherFields.map((f) => (
                                                        <option key={f.id} value={f.id}>
                                                          {f.label} [{f.code}]
                                                        </option>
                                                      ))}
                                                    </select>
                                                  </div>

                                                  {/* Operator */}
                                                  <div className="sm:col-span-3">
                                                    <select
                                                      value={rule.operator}
                                                      onChange={(e) =>
                                                        updateFieldRule(group.id, field.id, rule.id, {
                                                          operator: e.target.value as LogicOperator
                                                        })
                                                      }
                                                      className="w-full text-xs px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg bg-white font-semibold text-indigo-700"
                                                    >
                                                      <option value="is">Jest</option>
                                                      <option value="is_not">Nie jest</option>
                                                      <option value="contains">Zawiera</option>
                                                      <option value="not_contains">Nie zawiera</option>
                                                      <option value="equals">Jest równe</option>
                                                      <option value="greater_than">Większe niż</option>
                                                      <option value="less_than">Mniejsze niż</option>
                                                      <option value="gte">&gt;=</option>
                                                      <option value="lte">&lt;=</option>
                                                    </select>
                                                  </div>

                                                  {/* Value: Picked from Dropdown List of Selected Field */}
                                                  <div className="sm:col-span-3">
                                                    {fieldOptions.length > 0 ? (
                                                      <select
                                                        value={rule.value}
                                                        onChange={(e) =>
                                                          updateFieldRule(group.id, field.id, rule.id, { value: e.target.value })
                                                        }
                                                        className="w-full text-xs px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg bg-white truncate font-medium text-[#0F172A]"
                                                      >
                                                        <option value="">-- Wybierz opcję --</option>
                                                        {fieldOptions.map((opt) => (
                                                          <option key={opt.id} value={opt.value}>
                                                            {opt.label} [{opt.code || opt.value}]
                                                          </option>
                                                        ))}
                                                      </select>
                                                    ) : (
                                                      <input
                                                        type="text"
                                                        value={rule.value}
                                                        onChange={(e) =>
                                                          updateFieldRule(group.id, field.id, rule.id, { value: e.target.value })
                                                        }
                                                        placeholder="Wartość..."
                                                        className="w-full text-xs px-2.5 py-1.5 border border-[#CBD5E1] rounded-lg bg-white"
                                                      />
                                                    )}
                                                  </div>

                                                  {/* Delete Rule */}
                                                  <div className="sm:col-span-1 flex justify-center">
                                                    <button
                                                      type="button"
                                                      onClick={() => deleteFieldRule(group.id, field.id, rule.id)}
                                                      className="p-1.5 text-[#94A3B8] hover:text-red-600 transition-colors cursor-pointer"
                                                      title="Usuń ten warunek"
                                                    >
                                                      <Trash2 size={16} />
                                                    </button>
                                                  </div>
                                                </div>
                                              );
                                            })
                                          )}
                                        </div>

                                        {/* Add Rule Button */}
                                        <div>
                                          <button
                                            type="button"
                                            onClick={() => addFieldRule(group.id, field.id)}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#2271b1] text-[#2271b1] hover:bg-blue-50 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                                          >
                                            <Plus size={14} />
                                            <span>Dodaj warunek</span>
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

