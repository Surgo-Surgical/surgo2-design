// theme.js
// ─────────────────────────────────────────────────────────────────────────
// SURGO 2.0 — DESIGN TOKENS
// Single source of truth for colors, type, spacing, radius, shadow, and
// transitions across every Surgo 2.0 app (surgo-2, surgo-sync-monitor, etc).
//
// Sourced from the live surgomed Shopify theme, "Enterprise" preset
// (surgomed-shopify-theme/config/settings_data.json + DESIGN.md), so the
// internal platform stays visually aligned with surgomed.com.
//
// One change here, re-import in each app, redeploy that app — done.
// Body/UI text sizes are scaled down from the 18px marketing-site base for
// dashboard density; colors, font family, and radius are carried as-is.
//
// Dec 13 2026 (HJ: "the whole PIM is grey and washed out, hard to read"):
// readability pass. Body 13 -> 15px, nothing below 12px. Muted text
// #5a7080 -> #475867 (7.3:1 on white) and light text #8a9aa5 -> #64748b
// (4.8:1; was 2.9:1, below the 4.5:1 minimum for normal text). Borders
// #e8eef2 -> #d5dee5 and background #F7F9FB -> #F1F4F7 so cards and rows
// separate. globals.css matches.
// ─────────────────────────────────────────────────────────────────────────

export const theme = {

  // ── BRAND COLOURS ─────────────────────────────────────────────────────
  // Source: surgomed-shopify-theme DESIGN.md + config/settings_data.json
  // ("Enterprise" preset — the live, installed preset as of July 2026)
  colors: {
    // Primary — navy. Headings, nav, dark sections, primary/alt buttons.
    primary:        '#0D2B45',
    primaryHover:   '#0A2238', // dark gradient end / navy hover state
    primaryLight:   '#EBF2FA',

    // Secondary — green. CTAs, links, Buy Now, check icons, borders.
    secondary:      '#008348',
    secondaryHover: '#005330', // green dark / gradient start
    secondaryLight: '#E6F4F1',

    // Accent — amber. Star ratings, promo highlights.
    accent:         '#F0A500',

    // Status colours
    // success/new-label and secondary green are the same brand green.
    success:        '#008348',
    successLight:   '#f0fdf4',
    successBorder:  '#bbf7d0',

    warning:        '#d97706',
    warningLight:   '#fffbeb',
    warningBorder:  '#fde68a',

    // danger uses the site's sold-out navy is NOT used here — sold-out on
    // the site is navy, but for internal dashboards red communicates
    // "error/failed" more clearly than navy would. Using a standard red.
    danger:         '#dc2626',
    dangerLight:    '#fef2f2',
    dangerBorder:   '#fecaca',

    info:           '#2563eb',
    infoLight:      '#eff6ff',
    infoBorder:     '#bfdbfe',

    // Neutrals
    white:          '#ffffff',
    background:     '#F1F4F7', // Dec 13 2026: was #F7F9FB (too close to white)
    surface:        '#ffffff', // card_bg_color
    border:         '#d5dee5', // Dec 13 2026: was #e8eef2 (borders invisible)
    borderLight:    '#e6ecf0', // Dec 13 2026: was #f0f4f7

    // Text
    textPrimary:    '#1A2E3B', // text_color
    textSecondary:  '#475867', // Dec 13 2026: was #5a7080
    textMuted:      '#475867', // Dec 13 2026: was #5a7080
    textLight:      '#64748b', // Dec 13 2026: was #8a9aa5 (failed contrast)
    textDisabled:   '#c3ccd2',
  },

  // ── TYPOGRAPHY ────────────────────────────────────────────────────────
  // Font family matches the live site exactly (DM Sans, heading weight 700,
  // body weight 400). Sizes are NOT copied 1:1 from the marketing site
  // (18px body) — scaled down for dense, data-heavy internal dashboards.
  typography: {
    fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    headingWeight: 700, // dm_sans_n7
    bodyWeight: 400,    // dm_sans_n4

    size: {
      xs:    12, // Dec 13 2026: was 10
      sm:    13, // Dec 13 2026: was 11
      base:  15, // Dec 13 2026: was 13 (too small and thin to read)
      md:    15, // Dec 13 2026: was 14
      lg:    16,
      xl:    20,
      '2xl': 24,
      '3xl': 28,
      '4xl': 32,
    },

    weight: {
      regular:  400,
      medium:   500,
      semibold: 600,
      bold:     700,
    },

    tracking: {
      tight:  '-0.5px',
      normal: '0px',
      wide:   '0.5px',
      wider:  '1px',
      widest: '0.06em', // matches site's section-label tracking exactly
    },

    // Site headings are NOT uppercase (heading_uppercase: false in the
    // live Enterprise preset) — only small section labels use uppercase.
    headingUppercase: false,
  },

  // ── SPACING ───────────────────────────────────────────────────────────────
  spacing: {
    xs:      4,
    sm:      8,
    md:      12,
    lg:      16,
    xl:      24,
    '2xl':   32,
    '3xl':   48, // matches site's section_gap (48px)
    page:    48,
    section: 28,
  },

  // ── SHAPE ─────────────────────────────────────────────────────────────────
  // Pill-shaped buttons/inputs and generous drawer radius match the live
  // site's Enterprise preset exactly (input_button_border_radius: 26,
  // drawer_border_radius: 16).
  radius: {
    none: 0,
    sm:   4,
    md:   8,
    lg:   16,  // matches site drawer radius
    xl:   26,  // matches site button/input radius (pill)
    full: 9999,
  },

  borderWidth: {
    thin: 1,
    thick: 2, // matches site's input_button_border_width
  },

  // ── SHADOWS ───────────────────────────────────────────────────────────────
  shadow: {
    none:  'none',
    sm:    '0 1px 3px rgba(13,43,69,0.06)',
    md:    '0 4px 12px rgba(13,43,69,0.08)',
    lg:    '0 8px 24px rgba(13,43,69,0.10)',
    modal: '0 20px 60px rgba(13,43,69,0.15)',
  },

  // ── TRANSITIONS ───────────────────────────────────────────────────────
  transition: {
    fast:   'all 0.1s ease',
    normal: 'all 0.2s ease',
    slow:   'all 0.3s ease',
  },

  // ── LAYOUT ──────────────────────────────────────────────────────────────
  layout: {
    maxPageWidth: 1260, // matches site max_page_width
  },
};

// ── CSS CUSTOM PROPERTIES ──────────────────────────────────────────────────
// Generates the :root block for globals.css. Import and call once per app,
// or just import globals.css directly (already includes this output).
export function getThemeCSS() {
  const c = theme.colors;
  const t = theme.typography;
  return `
    :root {
      --color-primary:          ${c.primary};
      --color-primary-hover:    ${c.primaryHover};
      --color-primary-light:    ${c.primaryLight};
      --color-secondary:        ${c.secondary};
      --color-secondary-hover:  ${c.secondaryHover};
      --color-secondary-light:  ${c.secondaryLight};
      --color-accent:           ${c.accent};
      --color-success:          ${c.success};
      --color-success-light:    ${c.successLight};
      --color-success-border:   ${c.successBorder};
      --color-warning:          ${c.warning};
      --color-warning-light:    ${c.warningLight};
      --color-warning-border:   ${c.warningBorder};
      --color-danger:           ${c.danger};
      --color-danger-light:     ${c.dangerLight};
      --color-danger-border:    ${c.dangerBorder};
      --color-info:             ${c.info};
      --color-info-light:       ${c.infoLight};
      --color-info-border:      ${c.infoBorder};
      --color-white:            ${c.white};
      --color-background:       ${c.background};
      --color-surface:          ${c.surface};
      --color-border:           ${c.border};
      --color-border-light:     ${c.borderLight};
      --color-text-primary:     ${c.textPrimary};
      --color-text-secondary:   ${c.textSecondary};
      --color-text-muted:       ${c.textMuted};
      --color-text-light:       ${c.textLight};
      --font-family:            ${t.fontFamily};
      --radius-sm:              ${theme.radius.sm}px;
      --radius-md:              ${theme.radius.md}px;
      --radius-lg:              ${theme.radius.lg}px;
      --radius-xl:              ${theme.radius.xl}px;
      --radius-full:            ${theme.radius.full}px;
    }
  `;
}

// ── CONVENIENCE STYLE HELPERS ───────────────────────────────────────────────
// Ready-made style objects for common elements — same shape as the pattern
// already used in surgo-quotematch's theme.js, updated to Surgo 2.0 values.
export const T = {

  card: {
    background:   theme.colors.surface,
    border:       `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.md,
    padding:      `${theme.spacing.xl}px ${theme.spacing['2xl']}px`,
  },

  cardFlush: {
    background:   theme.colors.surface,
    border:       `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.md,
  },

  btnPrimary: {
    padding:       '10px 20px',
    fontSize:      theme.typography.size.base,
    fontWeight:    theme.typography.weight.semibold,
    border:        `${theme.borderWidth.thick}px solid ${theme.colors.primary}`,
    borderRadius:  theme.radius.xl, // pill, matches site
    background:    theme.colors.primary,
    color:         theme.colors.white,
    cursor:        'pointer',
    fontFamily:    theme.typography.fontFamily,
    transition:    theme.transition.fast,
  },

  btnSecondary: {
    padding:       '10px 20px',
    fontSize:      theme.typography.size.base,
    fontWeight:    theme.typography.weight.semibold,
    border:        `${theme.borderWidth.thick}px solid ${theme.colors.secondary}`,
    borderRadius:  theme.radius.xl,
    background:    theme.colors.secondary,
    color:         theme.colors.white,
    cursor:        'pointer',
    fontFamily:    theme.typography.fontFamily,
    transition:    theme.transition.fast,
  },

  btnOutline: {
    padding:       '9px 18px',
    fontSize:      theme.typography.size.base,
    fontWeight:    theme.typography.weight.semibold,
    border:        `${theme.borderWidth.thick}px solid ${theme.colors.primary}`,
    borderRadius:  theme.radius.xl,
    background:    'transparent',
    color:         theme.colors.primary,
    cursor:        'pointer',
    fontFamily:    theme.typography.fontFamily,
    transition:    theme.transition.fast,
  },

  btnDanger: {
    padding:       '10px 20px',
    fontSize:      theme.typography.size.base,
    fontWeight:    theme.typography.weight.semibold,
    border:        'none',
    borderRadius:  theme.radius.xl,
    background:    theme.colors.danger,
    color:         theme.colors.white,
    cursor:        'pointer',
    fontFamily:    theme.typography.fontFamily,
  },

  btnGhost: {
    padding:      '8px 14px',
    fontSize:     theme.typography.size.xs,
    fontWeight:   theme.typography.weight.medium,
    border:       `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.md,
    background:   'transparent',
    color:        theme.colors.textMuted,
    cursor:       'pointer',
    fontFamily:   theme.typography.fontFamily,
  },

  input: {
    width:        '100%',
    padding:      '10px 14px',
    fontSize:     theme.typography.size.md,
    border:       `${theme.borderWidth.thick}px solid ${theme.colors.border}`,
    borderRadius: theme.radius.xl,
    outline:      'none',
    color:        theme.colors.textPrimary,
    background:   theme.colors.white,
    fontFamily:   theme.typography.fontFamily,
    boxSizing:    'border-box',
  },

  label: {
    display:       'block',
    fontSize:      theme.typography.size.xs,
    color:         theme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.tracking.widest,
    fontWeight:    theme.typography.weight.semibold,
    marginBottom:  8,
  },

  sectionLabel: {
    fontSize:      theme.typography.size.xs,
    color:         theme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.tracking.widest,
    fontWeight:    theme.typography.weight.semibold,
  },

  badgeSuccess: {
    display:      'inline-block',
    padding:      '3px 10px',
    fontSize:     theme.typography.size.xs,
    fontWeight:   theme.typography.weight.semibold,
    borderRadius: theme.radius.full,
    background:   theme.colors.successLight,
    color:        theme.colors.success,
    border:       `1px solid ${theme.colors.successBorder}`,
  },

  badgeWarning: {
    display:      'inline-block',
    padding:      '3px 10px',
    fontSize:     theme.typography.size.xs,
    fontWeight:   theme.typography.weight.semibold,
    borderRadius: theme.radius.full,
    background:   theme.colors.warningLight,
    color:        theme.colors.warning,
    border:       `1px solid ${theme.colors.warningBorder}`,
  },

  badgeDanger: {
    display:      'inline-block',
    padding:      '3px 10px',
    fontSize:     theme.typography.size.xs,
    fontWeight:   theme.typography.weight.semibold,
    borderRadius: theme.radius.full,
    background:   theme.colors.dangerLight,
    color:        theme.colors.danger,
    border:       `1px solid ${theme.colors.dangerBorder}`,
  },

  badgeInfo: {
    display:      'inline-block',
    padding:      '3px 10px',
    fontSize:     theme.typography.size.xs,
    fontWeight:   theme.typography.weight.semibold,
    borderRadius: theme.radius.full,
    background:   theme.colors.infoLight,
    color:        theme.colors.info,
    border:       `1px solid ${theme.colors.infoBorder}`,
  },

  badgeNeutral: {
    display:      'inline-block',
    padding:      '3px 10px',
    fontSize:     theme.typography.size.xs,
    fontWeight:   theme.typography.weight.semibold,
    borderRadius: theme.radius.full,
    background:   '#f1f5f9',
    color:        '#64748b',
    border:       '1px solid #e2e8f0',
  },

  pageTitle: {
    fontSize:      theme.typography.size['3xl'],
    fontWeight:    theme.typography.headingWeight,
    margin:        0,
    letterSpacing: theme.typography.tracking.tight,
    color:         theme.colors.textPrimary,
  },

  divider: {
    height:     1,
    background: theme.colors.border,
    border:     'none',
    margin:     `${theme.spacing.xl}px 0`,
  },
};
