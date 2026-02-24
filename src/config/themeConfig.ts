/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║          CENTRAL THEME CONFIGURATION — ticket_booking        ║
 * ║                                                              ║
 * ║  ONE FILE controls ALL styles across every page:             ║
 * ║    • Colors (brand, status, background, text, borders)       ║
 * ║    • Font sizes (all MUI sx + inline style values)           ║
 * ║    • Gradients                                               ║
 * ║    • Shadows                                                 ║
 * ║    • Border radius                                           ║
 * ║    • Spacing tokens                                          ║
 * ║    • Status badge Tailwind classes                           ║
 * ║                                                              ║
 * ║  To restyle the whole app → edit values here only.           ║
 * ║  NOTE: html { font-size } in globals.css must stay in        ║
 * ║  sync with fontSizes.htmlBase below.                         ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

// ─────────────────────────────────────────────────────────────────
// 1. BRAND / PRIMARY COLORS
// ─────────────────────────────────────────────────────────────────
export const colors = {
  // Primary brand
  primary:           '#667eea',
  primaryDark:       '#5b68e8',
  primaryDeep:       '#5568d3',
  secondary:         '#764ba2',

  // Sidebar
  sidebarBg:         '#1a1a2e',
  sidebarText:       '#ffffff',
  sidebarMuted:      '#a8a8b8',
  sidebarActive:     'rgba(255,255,255,0.16)',
  sidebarHover:      'rgba(255,255,255,0.08)',
  sidebarScrollThumb:'rgba(255,255,255,0.15)',
  sidebarScrollHover:'rgba(255,255,255,0.25)',
  sidebarScrollTrack:'rgba(255,255,255,0.05)',
  sidebarHighlight:  'rgba(102, 126, 234, 0.2)',

  // Page backgrounds
  pageBg:            '#f8f9fa',
  cardBg:            '#ffffff',
  rowAltBg:          '#f7f8fa',
  inputBg:           '#f8f9ff',
  hoverRowBg:        '#f9fafb',

  // Text
  textPrimary:       '#111827',
  textSecondary:     '#4b5563',
  textMuted:         '#6b7280',
  textLight:         '#9ca3af',
  textOnDark:        '#ffffff',
  textDark:          '#1f2937',
  textSubtle:        '#666',
  textCaption:       '#555',

  // Borders
  borderLight:       '#e5e7eb',
  borderMid:         '#d1d5db',
  borderFocus:       '#667eea',

  // Status — success / green
  successText:       '#00b894',
  successBg:         'rgba(0,184,148,0.1)',
  successDark:       '#27ae60',
  successMUI:        '#2e7d32',
  successLight:      '#e8f5e9',

  // Status — error / red
  errorText:         '#d63031',
  errorBg:           'rgba(214,48,49,0.1)',
  errorDark:         '#c0392b',
  errorMUI:          '#d32f2f',
  errorLight:        '#fee2e2',
  errorStrong:       '#ef4444',

  // Status — warning / amber
  warningText:       '#f39c12',
  warningBg:         'rgba(253,203,110,0.2)',
  warningDark:       '#e65100',
  warningLight:      '#fef3c7',
  warningMid:        '#f59e0b',

  // Status — info / blue
  infoText:          '#2563eb',
  infoBg:            '#dbeafe',
  infoBgLight:       '#EFF8FF',
  infoMUI:           '#1976d2',
  infoBlue:          '#3b82f6',
  infoSky:           '#0984e3',

  // Status — purple
  purpleText:        '#7c3aed',
  purpleBg:          '#ede9fe',
  purpleBgLight:     '#F4F3FF',
  purpleMid:         '#8b5cf6',

  // Misc UI
  overlayDark:       'rgba(0,0,0,0.5)',
  overlayLight:      'rgba(0,0,0,0.1)',
  overlayXLight:     'rgba(0,0,0,0.06)',
  scrollThumb:       '#c1c1c1',
  scrollHover:       '#a1a1a1',
  divider:           'rgba(255,255,255,0.2)',
  progressTrack:     '#e4eaf2',
  primaryRing:       'rgba(91, 104, 232, 0.1)',
  primaryFocusRing:  '0 0 0 3px rgba(91, 104, 232, 0.2)',
} as const;

// ─────────────────────────────────────────────────────────────────
// 2. GRADIENTS
// ─────────────────────────────────────────────────────────────────
export const gradients = {
  primary:    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  avatar:     'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  cardAccent: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
} as const;

// ─────────────────────────────────────────────────────────────────
// 3. SHADOWS
// ─────────────────────────────────────────────────────────────────
export const shadows = {
  card:    '0 4px 12px rgba(102, 126, 234, 0.15)',
  focus:   '0 0 0 3px rgba(91, 104, 232, 0.2)',
  subtle:  '0 1px 3px rgba(0, 0, 0, 0.08)',
  medium:  '0 4px 20px rgba(0, 0, 0, 0.1)',
} as const;

// ─────────────────────────────────────────────────────────────────
// 4. BORDER RADIUS
// ─────────────────────────────────────────────────────────────────
export const radius = {
  sm:     '6px',
  md:     '8px',
  lg:     '12px',
  xl:     '16px',
  pill:   '50px',
  badge:  '18px',
  circle: '50%',
  // MUI numeric (multiples of 4px)
  muiSm:  1,
  muiMd:  2,
  muiLg:  3,
  muiXl:  4,
} as const;

// ─────────────────────────────────────────────────────────────────
// 5. FONT SIZES
// ─────────────────────────────────────────────────────────────────
export const fontSizes = {
  // ── Base (keep in sync with globals.css html { font-size }) ──
  htmlBase: 14, // px — change here AND in globals.css

  // ── MUI rem tokens ──
  modalTitle:      '1.125rem',
  modalCloseIcon:  '1rem',
  formButton:      '0.875rem',
  formFieldLabel:  '0.875rem',
  dashboardFont:   '1rem',
  sidenavItem:     '1rem',

  // ── Explicit px tokens ──
  formFieldInput:    '14px',
  ticketInfoText:    '14px',
  searchInputText:   '16px',
  selectInputText:   '16px',
  selectOptionText:  '14px',
  actionIcon:        '18px',

  // ── MUI numeric tokens ──
  tableHeaderBold:  14,
  trendIcon:        12,
  restartIcon:      28,
  dashboardNavIcon: 40,
} as const;

// ─────────────────────────────────────────────────────────────────
// 6. SPACING
// ─────────────────────────────────────────────────────────────────
export const spacing = {
  pagePadding:     '28px',    // main page inner padding (p-7)
  cardPadding:     '24px',    // cards (p-6)
  sectionGap:      '24px',    // gap between sections
  inputHeight:     '40px',
  buttonHeight:    '36px',
  sidebarWidth:    290,       // px
  tableRowPy:      '16px',    // py-4
  tableRowPx:      '24px',    // px-6
} as const;

// ─────────────────────────────────────────────────────────────────
// 7. STATUS BADGE STYLES  (Tailwind className strings)
// ─────────────────────────────────────────────────────────────────
export const statusStyles = {
  // Chip (Active / Inactive pill)
  chip: {
    Active:   'bg-green-500 text-white font-bold',
    Inactive: 'bg-red-500 text-white font-bold',
  },

  // Show / Ticket status
  show: {
    Completed: 'bg-green-100 text-green-700',
    Scheduled: 'bg-blue-100 text-blue-700',
    Cancelled: 'bg-red-100 text-red-700',
  },

  // Canteen items
  canteen: {
    Active:          `text-[${colors.successText}] bg-[${colors.successBg}] font-medium`,
    Inactive:        `text-[${colors.errorText}] bg-[${colors.errorBg}] font-medium`,
    'Out of Stock':  `text-[${colors.warningText}] bg-[${colors.warningBg}] font-medium`,
  },

  // Parking
  parking: {
    Active:   `text-[${colors.successText}] bg-[${colors.successBg}] font-medium`,
    Inactive: `text-[${colors.errorText}] bg-[${colors.errorBg}] font-medium`,
    Occupied: `text-[${colors.successText}] bg-[${colors.successBg}] font-medium`,
  },

  // Staff
  staff: {
    Active:    `text-[${colors.successText}] bg-[${colors.successBg}] font-medium`,
    Inactive:  `text-[${colors.errorText}] bg-[${colors.errorBg}] font-medium`,
    'On Leave':`text-[${colors.errorText}] bg-[${colors.errorBg}] font-medium`,
  },

  // Employee Salary
  salary: {
    Paid:      `text-[${colors.successText}] bg-[${colors.successBg}] font-medium`,
    'Not Paid':`text-[${colors.errorText}] bg-[${colors.errorBg}] font-medium`,
  },
} as const;
