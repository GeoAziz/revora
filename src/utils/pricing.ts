import { CurrencyConfig, Product, ProductVariant, REV_CONFIG } from '../data/revoraData';

export interface PricingBreakdown {
  hasBundle: boolean;
  unitEffective: number;
  saleTotal: number;
  regTotal: number;
  savings: number;
  savePct: number;
}

export function convertCad(cadAmount: number, currency: CurrencyConfig): number {
  const raw = cadAmount * currency.rate;
  return currency.zeroDecimal ? Math.round(raw) : Number(raw.toFixed(2));
}

export function formatMoney(cadAmount: number, currency: CurrencyConfig): string {
  const val = cadAmount * currency.rate;
  const formatted = currency.zeroDecimal
    ? Math.round(val).toLocaleString('en-US')
    : val.toFixed(2);
  return `${currency.symbol}${formatted}`;
}

export function getFirstAvailableVariant(product: Product): ProductVariant {
  return product.variants.find((v) => v.available) || product.variants[0];
}

export function getProductUnitPriceCad(product: Product): number {
  return product.saleCad ?? REV_CONFIG.unitSaleCad;
}

export function calcQtyPricingCad(qty: number): PricingBreakdown {
  const n = Math.max(0, qty);
  if (n === 0) {
    return {
      hasBundle: false,
      unitEffective: REV_CONFIG.unitSaleCad,
      saleTotal: 0,
      regTotal: 0,
      savings: 0,
      savePct: 0,
    };
  }

  const hasBundle = n >= 2;
  const regTotal = Number((n * REV_CONFIG.unitRegCad).toFixed(2));
  let unitEffective: number;
  let saleTotal: number;

  if (n === 2) {
    unitEffective = REV_CONFIG.twoCarDisplayEachCad;
    saleTotal = REV_CONFIG.twoCarDisplayTotalCad;
  } else if (hasBundle) {
    unitEffective = Number((REV_CONFIG.unitSaleCad * (1 - REV_CONFIG.bundleDiscountRate)).toFixed(2));
    saleTotal = Number((unitEffective * n).toFixed(2));
  } else {
    unitEffective = REV_CONFIG.unitSaleCad;
    saleTotal = Number((REV_CONFIG.unitSaleCad * n).toFixed(2));
  }

  const savings = Number((regTotal - saleTotal).toFixed(2));
  const savePct = regTotal > 0 ? Math.round((savings / regTotal) * 100) : 0;
  return { hasBundle, unitEffective, saleTotal, regTotal, savings, savePct };
}

export function shopifySrc(url: string | undefined, width: number): string {
  if (!url) return '';
  if (!url.includes('cdn.shopify.com')) return url;
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}width=${width}`;
}

export function shopifySrcSet(url: string | undefined, isThumb?: boolean): string {
  if (!url || !url.includes('cdn.shopify.com')) return '';
  const widths = isThumb ? [160, 320] : [360, 600, 900, 1200];
  return widths.map((w) => `${shopifySrc(url, w)} ${w}w`).join(', ');
}
