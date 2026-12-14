// ui.js
// Surgo 2.0 v2 (Dec 14 2026) — inline-style helpers that match the .s-*
// classes in components.css, for pages that build styles in JS.
//   import { U } from 'surgo2-design/ui';
//   <th style={U.th}>  <td style={U.td}>  <button style={U.btn}>
// Rule: no text under 13px, no hand-rolled fontSize 10/11/12 in pages.
import { theme } from './theme.js';

const c = theme.colors;
const base = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
  fontFamily: theme.typography.fontFamily, fontSize: 14, fontWeight: 600,
  minHeight: 36, padding: '8px 14px', borderRadius: 10, border: 0,
  cursor: 'pointer', whiteSpace: 'nowrap',
};

export const shadow = {
  sm:   '0 1px 2px rgba(13,43,69,0.06)',
  card: '0 1px 2px rgba(13,43,69,0.06), 0 4px 14px rgba(13,43,69,0.05)',
  lift: '0 6px 20px rgba(13,43,69,0.12)',
};

export const U = {
  pageBg: '#F4F7FA',
  card:   { background: c.surface, borderRadius: 14, boxShadow: shadow.card, overflow: 'hidden' },
  table:  { width: '100%', borderCollapse: 'collapse', fontVariantNumeric: 'tabular-nums' },
  th: {
    textAlign: 'left', padding: '12px 16px', fontSize: 13, fontWeight: 600,
    color: c.textSecondary, background: '#f7f9fb',
    borderBottom: `1px solid ${c.border}`, whiteSpace: 'nowrap',
  },
  td: { padding: '13px 16px', fontSize: 14, borderBottom: `1px solid ${c.borderLight}`, verticalAlign: 'middle' },
  kpi:      { background: c.surface, borderRadius: 14, padding: '18px 20px', boxShadow: shadow.card },
  kpiLabel: { fontSize: 13, fontWeight: 600, color: c.textSecondary },
  kpiValue: { fontSize: 28, fontWeight: 700, lineHeight: 1.15, color: c.primary, fontVariantNumeric: 'tabular-nums' },
  label:    { display: 'block', fontSize: 13, fontWeight: 600, color: c.textSecondary, margin: '12px 0 6px' },
  muted:    { fontSize: 14, color: c.textSecondary },
  btn:      { ...base, background: c.primary, color: c.white },
  btnGo:    { ...base, background: c.secondary, color: c.white },
  btnSoft:  { ...base, background: c.primaryLight, color: c.primary },
  btnLink:  { ...base, background: 'none', color: c.primary, textDecoration: 'underline', textUnderlineOffset: 3, padding: '8px 6px' },
  btnSm:    { minHeight: 30, padding: '5px 11px', fontSize: 13, borderRadius: 8 },
  input: {
    fontFamily: theme.typography.fontFamily, fontSize: 15, color: c.textPrimary,
    padding: '10px 14px', borderRadius: 12, border: `1px solid ${c.border}`,
    background: c.white, width: '100%', boxSizing: 'border-box',
  },
};

export default U;
