export const designSystem = {
  colors: {
    // Backgrounds
    background: {
      primary: '#0c0c0c', // main page background
      secondary: '#141414', // card background
      tertiary: '#1a1a1a', // elevated card
      overlay: 'rgba(255,255,255,0.04)', // subtle card fill
    },
    // Borders
    border: {
      subtle: 'rgba(255,255,255,0.07)',
      default: 'rgba(255,255,255,0.10)',
      strong: 'rgba(255,255,255,0.15)',
    },
    // Text
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255,255,255,0.55)',
      tertiary: 'rgba(255,255,255,0.35)',
      muted: 'rgba(255,255,255,0.20)',
      subheadline: 'rgba(255,255,255,0.45)',
    },
    // Brand green (the exact green from the landing page)
    brand: {
      primary: '#4ade80', // green dot, CTA button
      primaryDark: '#052012', // text on green button
      tag: 'rgba(74,222,128,0.10)', // pill background
      tagBorder: 'rgba(74,222,128,0.22)', // pill border
      tagText: '#4ade80',
    },
    // Shopify green
    shopify: {
      primary: '#96bf48',
    },
    // Semantic
    semantic: {
      danger: '#ef4444',
      dangerBg: 'rgba(239,68,68,0.12)',
      warning: '#f59e0b',
      warningBg: 'rgba(245,158,11,0.12)',
      success: '#4ade80',
      successBg: 'rgba(74,222,128,0.10)',
    },
    preview: {
      dashboardCardBg: 'rgba(255,255,255,0.06)',
      playRadialBackdrop:
        'radial-gradient(circle at center, rgba(0,0,0,0.3) 0%, transparent 70%)',
    },
  },

  typography: {
    // Font family - system font stack matching the screenshot
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",

    // Font sizes
    fontSize: {
      xs: '11px',
      sm: '12px',
      base: '13px',
      md: '14px',
      lg: '16px',
      xl: '18px',
      '2xl': '20px',
      '3xl': '26px',
      hero: '52px', // large landing headline
      heroClamp: 'clamp(36px, 5vw, 56px)',
    },

    // Font weights
    fontWeight: {
      regular: 400,
      medium: 500,
      semibold: 600,
    },

    // Line heights
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.65,
    },

    // Letter spacing
    letterSpacing: {
      tight: '-0.03em', // hero headlines
      normal: '-0.02em', // subheadings
      wide: '0.06em', // labels/eyebrows
      wider: '0.08em', // uppercase tags
    },
  },

  spacing: {
    none: '0',
    navHeight: '64px',
    pagePadding: '24px',
    sectionGap: '32px',
    stackMd: '16px',
    heroSubtextBottom: '36px',
  },

  layout: {
    heroInnerMaxWidth: '680px',
    heroSubtextMaxWidth: '420px',
    marginHorizontalAuto: 'auto',
    fullWidthStretch: '100%',
    viewportMinFill: '100vh',
  },

  sizes: {
    brandMark: '8px',
    inlineGap: '8px',
    flexNoShrink: 0,
    flexGrowthFill: 1,
  },

  layers: {
    nav: 50,
  },

  borderRadius: {
    sm: '6px',
    md: '8px',
    lg: '10px',
    xl: '12px',
    full: '9999px',
  },

  effects: {
    borderNone: 'none',
    outlineNone: 'none' as const,
  },

  // Component-specific tokens
  components: {
    nav: {
      background: '#0c0c0c',
      borderBottom: '0.5px solid rgba(255,255,255,0.07)',
      height: '64px',
      padding: '0 24px',
    },
    button: {
      primary: {
        background: '#4ade80',
        color: '#052012',
        borderRadius: '10px',
        padding: '14px 28px',
        fontSize: '14px',
        fontWeight: 500,
        hoverBackground: '#6ee89a',
        hoverTransform: 'scale(1.02)',
        transition: 'all 0.15s ease',
      },
      demo: {
        background: 'transparent',
        border: '1px solid rgba(255,255,255,0.15)',
        color: 'rgba(255,255,255,0.65)',
        fontSize: '15px',
        fontWeight: 500,
        borderRadius: '10px',
        padding: '15px 24px',
        transition: 'all 0.15s ease',
        hoverBorder: '1px solid rgba(255,255,255,0.35)',
        hoverColor: 'rgba(255,255,255,0.9)',
        cursor: 'pointer',
      },
      ghost: {
        background: 'rgba(255,255,255,0.06)',
        border: '0.5px solid rgba(255,255,255,0.10)',
        color: 'rgba(255,255,255,0.55)',
        borderRadius: '8px',
        padding: '8px 16px',
        fontSize: '13px',
      },
    },
    tag: {
      background: 'rgba(74,222,128,0.10)',
      border: '0.5px solid rgba(74,222,128,0.22)',
      color: '#4ade80',
      borderRadius: '9999px',
      padding: '5px 14px',
      fontSize: '12px',
    },
    card: {
      background: 'rgba(255,255,255,0.04)',
      border: '0.5px solid rgba(255,255,255,0.10)',
      borderRadius: '10px',
    },
    input: {
      background: 'rgba(255,255,255,0.05)',
      border: '0.5px solid rgba(255,255,255,0.15)',
      borderRadius: '8px',
      color: '#ffffff',
      placeholderColor: 'rgba(255,255,255,0.30)',
      fontSize: '13px',
      padding: '13px 16px',
    },
    ctaRow: {
      display: 'flex',
      gap: '12px',
      justifyContent: 'center',
      alignItems: 'center',
      flexWrap: 'wrap',
      marginBottom: '20px',
    },
  },
} as const;

export type DesignSystem = typeof designSystem;
