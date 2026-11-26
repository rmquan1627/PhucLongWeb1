import CONFIG from '../../config.js';

export const money = (value) => new Intl.NumberFormat(CONFIG.currencyLocale, {
  style: 'currency', currency: CONFIG.currency, maximumFractionDigits: 0
}).format(Number(value) || 0);

export function safeText(value = '', max = 180) {
  return String(value).replace(/[<>]/g, '').trim().slice(0, max);
}

export function dispatch(name, detail = {}) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

export function isReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>\"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char]);
}
