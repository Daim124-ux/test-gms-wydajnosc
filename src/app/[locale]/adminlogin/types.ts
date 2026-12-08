export type AdminTab = 'dashboard' | 'pages' | 'media' | 'products' | 'payments' | 'settings';

export interface AdminPage {
  id: string;
  title: string;
  slug: string;
  uri: string;
  template: string;
  status: 'published' | 'draft';
  author: string;
  locale: string;
  date: string;
  seoTitle: string;
  seoDesc: string;
  content: string;
}

export interface AdminMedia {
  id: string;
  name: string;
  title: string;
  type: 'image' | 'model' | 'video' | 'vector' | 'doc';
  url: string;
  size: string;
  dimensions?: string;
  alt: string;
  date: string;
}

export interface AdminProduct {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: 'published' | 'draft';
  has3D: boolean;
  modelName: string;
  template: string;
  date: string;
}

export interface AdminOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  city: string;
  items: string;
  amount: number;
  currency: string;
  paymentMethod: 'Przelewy24' | 'PayU' | 'Stripe' | 'Przelew tradycyjny (Proforma)';
  status: 'paid' | 'pending' | 'review' | 'cancelled';
  date: string;
  depositAmount?: number;
  configSummary?: string;
}

export interface GatewayConfig {
  p24Enabled: boolean;
  p24Sandbox: boolean;
  p24MerchantId: string;
  payuEnabled: boolean;
  payuSandbox: boolean;
  payuPosId: string;
  stripeEnabled: boolean;
  stripePublishableKey: string;
  bankTransferEnabled: boolean;
  bankAccount: string;
  bankName: string;
  depositPercentage: number;
  depositEnabled: boolean;
}

export type LogicOperator =
  | 'is'           // Jest
  | 'is_not'       // Nie jest
  | 'contains'     // Zawiera
  | 'not_contains' // Nie zawiera
  | 'equals'       // Jest równe
  | 'greater_than' // Większe niż
  | 'less_than'    // Mniejsze niż
  | 'gte'          // >=
  | 'lte';         // <=

export interface ConditionRule {
  id: string;
  fieldId: string;
  operator: LogicOperator;
  value: string;
}

export interface ConditionalLogic {
  enabled: boolean;
  action: 'show' | 'hide'; // Pokaż to pole, jeśli / Ukryj to pole, jeśli
  match: 'any' | 'all';    // Dowolna reguła jest spełniona / Wszystkie reguły są spełnione
  rules: ConditionRule[];
}

export interface ConfiguratorFieldOption {
  id: string;
  code?: string; // np. #43164-1 lub opt_tak
  label: string;
  value: string;
  price: number;
  color?: string;
  image?: string;
}

export interface ConfiguratorField {
  id: string;
  code: string; // np. #43164
  label: string;
  type: 'select' | 'cards' | 'swatches' | 'multi' | 'number' | 'text';
  required: boolean;
  help?: string;
  
  // Pricing tab (Cennik)
  priceType?: 'fixed' | 'calculation' | 'percentage';
  fieldPrice?: number;
  formula?: string; // np. "[#43146] * 12.5 + 450"
  priceVisibility?: 'visible' | 'hidden';
  flatFee?: boolean;
  percentage?: boolean;

  // Display tab (Wyświetlanie)
  cssClass?: string;
  placeholder?: string;

  options: ConfiguratorFieldOption[];
  conditionalLogic: ConditionalLogic;
}

export interface ConfiguratorGroup {
  id: string;
  code: string; // np. #43148
  title: string;
  description: string;
  layout: 'standard' | 'two-columns' | 'grid';
  groupClass?: string;
  alwaysInOrder?: boolean;
  repeatable?: boolean;
  conditionalLogic: ConditionalLogic;
  fields: ConfiguratorField[];
}

export function evaluateConditionalLogic(
  logic: ConditionalLogic,
  currentValues: Record<string, any>
): boolean {
  if (!logic.enabled || logic.rules.length === 0) {
    return true; // Domyślnie widoczne jeśli brak reguł
  }

  const checkRule = (rule: ConditionRule): boolean => {
    const rawVal = currentValues[rule.fieldId];
    if (rawVal === undefined || rawVal === null) return false;

    const strVal = String(rawVal).trim().toLowerCase();
    const targetVal = String(rule.value).trim().toLowerCase();
    const numVal = parseFloat(strVal);
    const targetNum = parseFloat(targetVal);

    switch (rule.operator) {
      case 'is':
      case 'equals':
        if (Array.isArray(rawVal)) {
          return rawVal.some((v) => String(v).trim().toLowerCase() === targetVal);
        }
        return strVal === targetVal;
      case 'is_not':
        if (Array.isArray(rawVal)) {
          return !rawVal.some((v) => String(v).trim().toLowerCase() === targetVal);
        }
        return strVal !== targetVal;
      case 'contains':
        return strVal.includes(targetVal);
      case 'not_contains':
        return !strVal.includes(targetVal);
      case 'greater_than':
        return !isNaN(numVal) && !isNaN(targetNum) && numVal > targetNum;
      case 'less_than':
        return !isNaN(numVal) && !isNaN(targetNum) && numVal < targetNum;
      case 'gte':
        return !isNaN(numVal) && !isNaN(targetNum) && numVal >= targetNum;
      case 'lte':
        return !isNaN(numVal) && !isNaN(targetNum) && numVal <= targetNum;
      default:
        return false;
    }
  };

  const results = logic.rules.map(checkRule);
  const isMatch = logic.match === 'all'
    ? results.every(Boolean)
    : results.some(Boolean);

  if (logic.action === 'show') {
    return isMatch;
  } else {
    return !isMatch;
  }
}

export function evaluatePriceFormula(
  formula: string,
  fieldValues: Record<string, any>,
  allFields: ConfiguratorField[]
): number {
  if (!formula || !formula.trim()) return 0;
  try {
    let expr = formula;

    // First replace option-level references if any (e.g. {43160-1})
    allFields.forEach((field) => {
      const selected = fieldValues[field.id];
      const selectedIds = Array.isArray(selected) ? selected : [selected];
      field.options.forEach((opt, optIdx) => {
        const optCode = opt.code || `${field.code}-${optIdx + 1}`;
        const cleanOptCode = optCode.replace(/[^0-9a-zA-Z_-]/g, '');
        const optPatterns = [
          `\\{${cleanOptCode}\\}`,
          `\\{#${cleanOptCode}\\}`,
          `\\[${cleanOptCode}\\]`,
          `\\[#${cleanOptCode}\\]`,
          `\\{${opt.id}\\}`,
          `\\[${opt.id}\\]`
        ];

        const isSelected = selectedIds.includes(opt.id) || selectedIds.includes(opt.value);
        let optVal = 0;
        if (isSelected) {
          const parsed = parseFloat(opt.value);
          optVal = !isNaN(parsed) && String(parsed) === opt.value.trim() ? parsed : (opt.price || 1);
        }

        optPatterns.forEach((pat) => {
          const regex = new RegExp(pat, 'gi');
          expr = expr.replace(regex, String(optVal));
        });
      });
    });

    // Replace field-level references (e.g. {43160} or [#43160])
    allFields.forEach((field) => {
      const cleanCode = (field.code || '').replace(/[^0-9a-zA-Z_-]/g, '');
      const patterns = [
        `\\{${cleanCode}\\}`,
        `\\{#${cleanCode}\\}`,
        `\\[${cleanCode}\\]`,
        `\\[#${cleanCode}\\]`,
        `\\{${field.id}\\}`,
        `\\[${field.id}\\]`
      ];

      const rawVal = fieldValues[field.id];
      let numVal = 0;
      if (typeof rawVal === 'number') {
        numVal = rawVal;
      } else if (typeof rawVal === 'string') {
        const matchingOpt = field.options.find((o) => o.value === rawVal || o.id === rawVal);
        if (matchingOpt) {
          const parsed = parseFloat(matchingOpt.value);
          numVal = !isNaN(parsed) && String(parsed) === matchingOpt.value.trim() ? parsed : (matchingOpt.price || 0);
        } else {
          numVal = parseFloat(rawVal) || 0;
        }
      } else if (Array.isArray(rawVal) && rawVal.length > 0) {
        const matchingOpt = field.options.find((o) => o.value === rawVal[0] || o.id === rawVal[0]);
        if (matchingOpt) {
          const parsed = parseFloat(matchingOpt.value);
          numVal = !isNaN(parsed) && String(parsed) === matchingOpt.value.trim() ? parsed : (matchingOpt.price || 0);
        } else {
          const parsed = parseFloat(rawVal[0]);
          numVal = !isNaN(parsed) ? parsed : 0;
        }
      } else if (field.options && field.options.length > 0) {
        const firstOpt = field.options[0];
        const parsed = parseFloat(firstOpt.value);
        numVal = !isNaN(parsed) ? parsed : (firstOpt.price || 0);
      }

      patterns.forEach((pat) => {
        const regex = new RegExp(pat, 'gi');
        expr = expr.replace(regex, String(numVal));
      });
    });

    const sanitized = expr.replace(/[^0-9+*\/().\s-]/g, '');
    if (!sanitized.trim()) return 0;

    const result = new Function(`"use strict"; return (${sanitized});`)();
    return typeof result === 'number' && !isNaN(result) ? Math.round(result * 100) / 100 : 0;
  } catch (e) {
    console.warn('Formula eval error:', formula, e);
    return 0;
  }
}


