// theme.js
// ─────────────────────────────────────────────────────────────────────────────
// SURGO 2.0 — CENTRAL DESIGN SYSTEM
// Single source of truth for every visual decision across all Surgo 2.0 apps.
// Change a value here, update this package in each app, redeploy — done.
//
// SOURCE: values are taken directly from the live surgomed Shopify theme
// (Hjeff99/surgomed-shopify-theme, config/settings_data.json, "Enterprise"
// preset — the currently installed/live preset) and DESIGN.md in that repo.
// This keeps every internal tool visually aligned with surgomed.com.
//
// DEVIATION FROM THE WEBSITE: body font size is scaled down from the site's
// 18px (correct for a marketing site read at arm's length) to 13-14px, which
// suits dense internal dashboards and data tables. Everything else — colors,
// font family, weights, radius, borders — matches the website exactly.
// ─────────────────────────────────────────────────────────────────────────────

export const theme = {

  // ── BRAND COLOURS ────────────────────────────────────────────────────────
  // Source: settings_data.json "Enterprise" preset (live)
  colors: {
    // Primary — navy. Headings, nav, dark sections, primary UI.
    primary:        '#0D2B45',
    primaryHover:   '#0A2238', // dark gradient end, used as navy hover state
    primaryLight:   '#EBF2FA', // derived light tint for icon backgrounds/badges

    // Secondary — green. CTAs, links, buttons, highlights, borders.
    secondary:      '#008348',
    secondaryHover: '#005330', // green dark from gradient
    secondaryLight: '#E6F4F1', // derived light tint

    // Accent — amber. Star ratings, promo highlights.
    accent:         '#F0A500',

    // Status colours (mapped from Shopify product labels + sensible extensions)
    success:        '#008348', // matches "new" label bg
    successLight:   '#f0fdf4',
    successBorder:  '#bbf7d0',

    warning:        '#d97706',
    warningLight:   '#fffbeb',
    warningBorder:  '#fde68a',

    danger:         '#dc2626',
    dangerLight:    '#fef2f2',
    dangerBorder:   '#fecaca',

    info:           '#2563eb',
    infoLight:      '#eff6ff',
    infoBorder:     '#bfdbfe',

    // Neutrals
    white:          '#ffffff',
    background:     '#F7F9FB', // color_scheme_1_bg / panel_bg_color
    surface:        '#ffffff', // card_bg_color
    border:         '#e8eef2', // card_border_color / coll_border_color
    borderLight:    '#f0f4f7',

    // Text
    textPrimary:    '#1A2E3B', // text_color
    textSecondary:  '#5a7080', // panel/label muted text
    textMuted:      '#5a7080',
    textLight:      '#8a9aa5',
    textDisabled:   '#cccccc',
  },

  // ── TYPOGRAPHY ───────────────────────────────────────────────────────────
  // Source: settings_data.json — heading_font: dm_sans_n7, body_font: dm_sans_n4
  typography: {
    fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",

    headingWeight: 700, // dm_sans_n7
    bodyWeight:    400, // dm_sans_n4

    // Site uses 18px body — scaled down here for dashboard density (see header note)
    size: {
      xs:    10,
      sm:    11,
      base:  13,
      md:    14,
      lg:    16,
      xl:    18,
      '2xl': 20,
      '3xl': 24,
      '4xl': 28,
    },

    weight: {
      normal:   400,
      medium:   500,
      semibold: 600,
      bold:     700,
    },

    tracking: {
      tight:  '-0.5px',
      normal: '0px',
      wide:   '0.5px',
      wider:  '1px',
      widest: '2px',
    },

    lineHeight: {
      tight:   1.3,
      base:    1.6,
      relaxed: 1.7,
    },
  },

  // ── SPACING ──────────────────────────────────────────────────────────────
  spacing: {
    xs:      4,
    sm:      8,
    md:      12,
    lg:      16,
    xl:      24,
    '2xl':   32,
    '3xl':   48, // matches site's section_gap: 48
    page:    48,
    section: 28,
  },

  // ── SHAPE ────────────────────────────────────────────────────────────────
  // Source: settings_data.json — input_button_border_radius: 26, drawer: 16
  radius: {
    none: 0,
    sm:   4,
    md:   8,
    lg:   16,   // matches drawer_border_radius
    xl:   26,   // matches input_button_border_radius (site's pill buttons)
    full: 9999,
  },

  borderWidth: {
    thin:   1,
    normal: 2, // matches input_button_border_width: 2
  },

  // ── SHADOWS ──────────────────────────────────────────────────────────────
  shadow: {
    none:  'none',
    sm:    '0 1px 3px rgba(13, 43, 69, 0.06)',
    md:    '0 4px 12px rgba(13, 43, 69, 0.08)',
    lg:    '0 8px 24px rgba(13, 43, 69, 0.10)',
    modal: '0 20px 60px rgba(13, 43, 69, 0.15)',
  },

  // ── TRANSITIONS ──────────────────────────────────────────────────────────
  transition: {
    fast:   'all 0.1s ease',
    normal: 'all 0.2s ease',
    slow:   'all 0.3s ease',
  },

  // ── PRODUCT/STATUS LABELS ────────────────────────────────────────────────
  // Source: settings_data.json label colors — useful reference for badges
  // that need to visually match the website's own status labels.
  siteLabels: {
    soldOut: { bg: '#0D2B45', text: '#ffffff' },
    new:     { bg: '#008348', text: '#ffffff' },
    sale:    { bg: '#aa1155', text: '#ffffff' },
    preorder:{ bg: '#00a6ed', text: '#ffffff' },
    custom:  { bg: '#008348', text: '#ffffff' },
  },
};

// ── CSS CUSTOM PROPERTIES ────────────────────────────────────────────────────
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
      --color-text-disabled:    ${c.textDisabled};

      --font-family:            ${t.fontFamily};
      --radius-sm:               ${theme.radius.sm}px;
      --radius-md:               ${theme.radius.md}px;
      --radius-lg:               ${theme.radius.lg}px;
      --radius-xl:               ${theme.radius.xl}px;
    }
  `;
}

// ── CONVENIENCE HELPERS ──────────────────────────────────────────────────────
// Ready-made style objects for common elements, matching the website's own
// button/input conventions (26px pill radius, 2px borders, DM Sans).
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
    padding:       '10px 22px',
    fontSize:      theme.typography.size.base,
    fontWeight:    theme.typography.weight.semibold,
    border:        `${theme.borderWidth.normal}px solid ${theme.colors.primary}`,
    borderRadius:  theme.radius.xl,
    background:    theme.colors.primary,
    color:         theme.colors.white,
    cursor:        'pointer',
    fontFamily:    theme.typography.fontFamily,
    transition:    theme.transition.fast,
  },

  btnSecondary: {
    padding:       '10px 22px',
    fontSize:      theme.typography.size.base,
    fontWeight:    theme.typography.weight.semibold,
    border:        `${theme.borderWidth.normal}px solid ${theme.colors.secondary}`,
    borderRadius:  theme.radius.xl,
    background:    theme.colors.secondary,
    color:         theme.colors.white,
    cursor:        'pointer',
    fontFamily:    theme.typography.fontFamily,
    transition:    theme.transition.fast,
  },

  btnOutline: {
    padding:       '9px 20px',
    fontSize:      theme.typography.size.base,
    fontWeight:    theme.typography.weight.semibold,
    border:        `${theme.borderWidth.normal}px solid ${theme.colors.primary}`,
    borderRadius:  theme.radius.xl,
    background:    'transparent',
    color:         theme.colors.primary,
    cursor:        'pointer',
    fontFamily:    theme.typography.fontFamily,
    transition:    theme.transition.fast,
  },

  btnDanger: {
    padding:       '10px 22px',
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
    padding:      '10px 16px',
    fontSize:     theme.typography.size.md,
    border:       `${theme.borderWidth.normal}px solid ${theme.colors.border}`,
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
    letterSpacing: theme.typography.tracking.wide,
    fontWeight:    theme.typography.weight.semibold,
    marginBottom:  8,
  },

  sectionLabel: {
    fontSize:      theme.typography.size.xs,
    color:         theme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.tracking.wide,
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
    color:         theme.colors.primary,
  },

  divider: {
    height:     1,
    background: theme.colors.border,
    border:     'none',
    margin:     `${theme.spacing.xl}px 0`,
  },
};
