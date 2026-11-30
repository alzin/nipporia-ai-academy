import { alpha, createTheme, responsiveFontSizes } from '@mui/material/styles';

// Colors from the course landing page (landing/claude-code, the "designmark" design).
// Navy is the brand colour, yellow is for highlights on navy or as a soft tint,
// and orange-red (cta) is kept for the main action buttons.
export const colors = {
  paper: '#F4F6FB',
  card: '#FFFFFF',
  ink: '#1C2033',
  body: '#343A4F',
  muted: '#5A6178',
  line: '#E2E6F0',
  lineStrong: '#CBD2E3',
  navy: '#1A2659',
  navyDark: '#111A42',
  yellow: '#FFD43B',
  yellowSoft: '#FFF6D6',
  cta: '#CC3D0A',
  ctaHover: '#A9320A',
  ctaEdge: '#8A2905',
  // Brand accents used across components (selected states, icons, borders).
  accent: '#1A2659',
  accentHover: '#24336F',
  accentSoft: '#FFF6D6',
  blue: '#2456D6',
  blueHover: '#1B43AC',
  success: '#2F6B45',
  successSoft: '#E3F1E7',
  error: '#B3261E',
  errorSoft: '#FBE4E1',
  warning: '#8A5A12',
  warningSoft: '#FFF1D2',
  info: '#2456D6',
  infoSoft: '#E6EEFC',
} as const;

export const fontFamily =
  '"Noto Sans JP", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Meiryo", sans-serif';

// Latin display font for the logo and big numbers, as on the landing page.
export const brandFontFamily = `"Montserrat", ${fontFamily}`;

const focusRing = {
  outline: `3px solid ${colors.blue}`,
  outlineOffset: 2,
};

export const theme = responsiveFontSizes(
  createTheme({
    palette: {
      primary: {
        main: colors.navy,
        dark: colors.navyDark,
        light: colors.yellowSoft,
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: colors.blue,
        dark: colors.blueHover,
        light: colors.infoSoft,
        contrastText: '#FFFFFF',
      },
      success: { main: colors.success, light: colors.successSoft, contrastText: '#FFFFFF' },
      error: { main: colors.error, light: colors.errorSoft, contrastText: '#FFFFFF' },
      warning: { main: colors.warning, light: colors.warningSoft, contrastText: '#FFFFFF' },
      info: { main: colors.info, light: colors.infoSoft, contrastText: '#FFFFFF' },
      background: {
        default: colors.paper,
        paper: colors.card,
      },
      text: {
        primary: colors.ink,
        secondary: colors.muted,
      },
      divider: colors.line,
      action: {
        hover: alpha(colors.ink, 0.04),
        selected: colors.accentSoft,
      },
    },
    typography: {
      fontFamily,
      fontSize: 15,
      h1: { fontSize: '2.25rem', fontWeight: 700, lineHeight: 1.45, letterSpacing: '0.01em' },
      h2: { fontSize: '1.875rem', fontWeight: 700, lineHeight: 1.45, letterSpacing: '0.01em' },
      h3: { fontSize: '1.625rem', fontWeight: 700, lineHeight: 1.45, letterSpacing: '0.01em' },
      h4: { fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.5, letterSpacing: '0.01em' },
      h5: { fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.5, letterSpacing: '0.01em' },
      h6: { fontSize: '1.0625rem', fontWeight: 700, lineHeight: 1.55, letterSpacing: '0.01em' },
      subtitle1: { fontWeight: 500, lineHeight: 1.7 },
      subtitle2: { fontWeight: 700, lineHeight: 1.6 },
      body1: { fontSize: '1rem', lineHeight: 1.75 },
      body2: { fontSize: '0.875rem', lineHeight: 1.7 },
      caption: { lineHeight: 1.6 },
      button: { textTransform: 'none', fontWeight: 700, letterSpacing: '0.04em' },
    },
    shape: {
      borderRadius: 10,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: colors.paper,
            color: colors.body,
            fontFeatureSettings: '"palt"',
            letterSpacing: '0.02em',
            lineHeight: 1.75,
            WebkitFontSmoothing: 'antialiased',
          },
          '::selection': { backgroundColor: colors.accentSoft, color: colors.ink },
          'a:focus-visible, button:focus-visible, [role="button"]:focus-visible': focusRing,
        },
      },
      MuiButtonBase: {
        defaultProps: { disableRipple: false },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: 999,
            minHeight: 44,
            paddingLeft: 20,
            paddingRight: 20,
            boxShadow: 'none',
            transition: 'background-color .15s ease, border-color .15s ease, color .15s ease',
            '&.Mui-focusVisible': focusRing,
          },
          sizeSmall: { minHeight: 36, paddingLeft: 14, paddingRight: 14 },
          sizeLarge: { minHeight: 52, paddingLeft: 26, paddingRight: 26, fontSize: '1rem' },
          // Main actions use the landing page's orange-red button with its darker bottom edge.
          containedPrimary: {
            backgroundColor: colors.cta,
            boxShadow: `0 3px 0 ${colors.ctaEdge}`,
            '&:hover': { backgroundColor: colors.ctaHover, boxShadow: `0 3px 0 ${colors.ctaEdge}` },
            '&:active': { boxShadow: `0 1px 0 ${colors.ctaEdge}`, transform: 'translateY(2px)' },
            '&.Mui-disabled': { boxShadow: 'none' },
          },
          outlined: {
            borderColor: colors.lineStrong,
            backgroundColor: colors.card,
          },
          outlinedPrimary: {
            borderColor: colors.navy,
            borderWidth: 2,
            color: colors.navy,
            '&:hover': { backgroundColor: colors.paper, borderColor: colors.navy, borderWidth: 2 },
          },
          textPrimary: {
            color: colors.navy,
            '&:hover': { backgroundColor: colors.paper },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            '&.Mui-focusVisible': focusRing,
          },
        },
      },
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: { backgroundImage: 'none' },
          outlined: { borderColor: colors.line },
        },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            backgroundColor: colors.card,
            border: `1px solid ${colors.line}`,
            borderRadius: 14,
            boxShadow: 'none',
          },
        },
      },
      MuiAppBar: {
        defaultProps: { elevation: 0, color: 'inherit' },
        styleOverrides: {
          root: {
            backgroundColor: colors.card,
            color: colors.ink,
            borderBottom: `1px solid ${colors.line}`,
            boxShadow: 'none',
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 14,
            border: `1px solid ${colors.line}`,
            boxShadow: '0 18px 40px -24px rgba(26,38,89,.30)',
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            border: `1px solid ${colors.line}`,
            boxShadow: '0 12px 28px -18px rgba(26,38,89,.30)',
          },
        },
      },
      MuiPopover: {
        styleOverrides: {
          paper: {
            border: `1px solid ${colors.line}`,
            boxShadow: '0 12px 28px -18px rgba(26,38,89,.30)',
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: { minHeight: 44 },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: { backgroundColor: colors.card, borderColor: colors.line },
        },
      },
      MuiDivider: {
        styleOverrides: { root: { borderColor: colors.line } },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: 8, fontWeight: 500 },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: { backgroundColor: colors.ink, fontSize: '0.8125rem', lineHeight: 1.6 },
          arrow: { color: colors.ink },
        },
      },
      MuiLink: {
        defaultProps: { underline: 'always' },
        styleOverrides: {
          root: {
            color: colors.blue,
            fontWeight: 700,
            textUnderlineOffset: '0.25em',
            textDecorationColor: alpha(colors.blue, 0.35),
            '&:hover': { textDecorationColor: 'currentColor' },
            '&.Mui-focusVisible, &:focus-visible': { ...focusRing, borderRadius: 4 },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: colors.card,
            '& .MuiOutlinedInput-notchedOutline': { borderColor: colors.lineStrong },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: colors.muted },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: colors.navy, borderWidth: 2 },
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            '& .MuiFormLabel-asterisk': { color: colors.error },
            '&.Mui-focused': { color: colors.navy },
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 700,
            minHeight: 48,
            '&.Mui-selected': { color: colors.navy },
            '&.Mui-focusVisible': focusRing,
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: { backgroundColor: colors.navy, height: 3 },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: { borderRadius: 999, backgroundColor: colors.line },
          bar: { borderRadius: 999 },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: { borderRadius: 10, alignItems: 'flex-start' },
          standardSuccess: { backgroundColor: colors.successSoft, color: colors.success },
          standardError: { backgroundColor: colors.errorSoft, color: colors.error },
          standardWarning: { backgroundColor: colors.warningSoft, color: colors.warning },
          standardInfo: { backgroundColor: colors.infoSoft, color: colors.info },
        },
      },
      MuiSnackbarContent: {
        styleOverrides: { root: { backgroundColor: colors.ink } },
      },
      MuiAvatar: {
        styleOverrides: {
          colorDefault: { backgroundColor: colors.yellowSoft, color: colors.navy, fontWeight: 700 },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            '&.Mui-selected': { backgroundColor: colors.accentSoft },
            '&.Mui-selected:hover': { backgroundColor: colors.accentSoft },
            '&.Mui-focusVisible': focusRing,
          },
        },
      },
    },
  }),
);
