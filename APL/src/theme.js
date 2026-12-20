import { createMuiTheme } from "@material-ui/core/styles";

/*
 * APL design tokens — "floodlit stadium" look.
 * Existing keys (pitch, pitchDark, ball, willow, ground, line, ink, mint) are kept
 * so older imports keep working; new keys are additive.
 */
export const colors = {
  pitch: "#4DB8F0",        // light blue (primary fill)
  pitchDark: "#0A5C8A",    // deep blue for text/icons that sit on white
  pitchLight: "#8FD3F7",
  night: "#0B3552",        // navy: text on light blue
  sky: "#4DB8F0",
  skyDeep: "#2F9FD6",
  skyPale: "#E6F5FD",
  disabled: "#5F6B73",     // dark grey for disabled buttons
  ball: "#B3261E",
  ballLight: "#E5484D",
  willow: "#F2C14E",
  willowDark: "#C99A22",
  ground: "#F3F8FB",
  line: "#D5E3EC",
  ink: "#10293B",
  muted: "#56707F",
  mint: "#E6F5FD",
  white: "#FFFFFF",
};

export const gradients = {
  hero: "linear-gradient(135deg, #8FD3F7 0%, #5EC1F2 55%, #4DB8F0 100%)",
  primary: "linear-gradient(135deg, #5EC1F2 0%, #4DB8F0 100%)",
  gold: "linear-gradient(135deg, #F2C14E 0%, #E8A92B 100%)",
  ball: "linear-gradient(135deg, #B3261E 0%, #E5484D 100%)",
};

export const shadows = {
  card: "0 1px 2px rgba(11,53,82,.06), 0 8px 24px rgba(11,53,82,.08)",
  lift: "0 2px 4px rgba(11,53,82,.08), 0 14px 32px rgba(11,53,82,.16)",
  nav: "0 -2px 20px rgba(11,53,82,.18)",
};

const display = '"Barlow Semi Condensed", "Barlow", "Roboto", "Helvetica", sans-serif';
const body = '"Barlow", "Roboto", "Helvetica", sans-serif';

export default createMuiTheme({
  palette: {
    primary: { main: colors.pitch, light: colors.pitchLight, dark: colors.skyDeep, contrastText: colors.night },
    secondary: { main: colors.pitch, contrastText: colors.night },
    warning: { main: colors.willow },
    background: { default: colors.ground, paper: "#fff" },
    text: { primary: colors.ink, secondary: colors.muted },
    divider: colors.line,
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: body,
    h4: { fontFamily: display, fontWeight: 700, letterSpacing: "-0.01em" },
    h5: { fontFamily: display, fontWeight: 700, fontSize: "1.75rem", letterSpacing: "-0.01em" },
    h6: { fontFamily: display, fontWeight: 700 },
    subtitle1: { fontWeight: 600 },
    button: { fontFamily: display, fontWeight: 700, fontSize: "1rem", textTransform: "none", letterSpacing: "0.01em" },
  },
  overrides: {
    MuiCssBaseline: {
      "@global": { body: { backgroundColor: colors.ground } },
    },
    MuiButton: {
      root: {
        minHeight: 42, borderRadius: 999, padding: "6px 22px",
        transition: "transform .15s ease, box-shadow .15s ease, background .15s ease",
        "&$disabled": { backgroundColor: colors.disabled, background: colors.disabled, color: "#E4E8EB", boxShadow: "none" },
      },
      contained: { boxShadow: "none", color: colors.night, fontWeight: 700, "&:hover": { boxShadow: shadows.card, transform: "translateY(-1px)" } },
      containedPrimary: { background: gradients.primary, color: colors.night, "&:hover": { background: colors.skyDeep } },
      containedSecondary: { background: gradients.primary, color: colors.night, "&:hover": { background: colors.skyDeep } },
      outlinedPrimary: { borderWidth: 2, borderColor: colors.skyDeep, color: colors.pitchDark, "&:hover": { borderWidth: 2, backgroundColor: colors.mint } },
      sizeSmall: { minHeight: 34, padding: "4px 16px" },
    },
    MuiPaper: {
      rounded: { borderRadius: 16 },
      elevation1: { boxShadow: shadows.card },
    },
    MuiCard: { root: { borderRadius: 16, border: `1px solid ${colors.line}`, boxShadow: shadows.card } },
    MuiOutlinedInput: {
      root: {
        backgroundColor: "#fff",
        borderRadius: 12,
        "&:hover $notchedOutline": { borderColor: colors.pitchLight },
        "&$focused $notchedOutline": { borderColor: colors.pitch, borderWidth: 2 },
      },
      notchedOutline: { borderColor: colors.line },
    },
    MuiInputLabel: { outlined: { fontWeight: 500 } },
    MuiTableCell: {
      root: { borderBottom: `1px solid ${colors.line}` },
      head: {
        backgroundColor: "transparent",
        color: colors.ink,
        fontFamily: display,
        fontWeight: 700,
        letterSpacing: ".03em",
        textTransform: "uppercase",
        fontSize: ".78rem",
        borderBottom: `2px solid #F28C28`,
      },
    },
    MuiTableRow: { root: { "&:nth-of-type(even)": { backgroundColor: "#F6FAFD" }, "&:hover": { backgroundColor: colors.mint } }, head: { "&:hover": { backgroundColor: "transparent" } } },
    MuiAccordion: {
      root: {
        border: `1px solid ${colors.line}`,
        boxShadow: "none",
        borderRadius: "14px !important",
        marginBottom: 8,
        "&:before": { display: "none" },
        "&$expanded": { margin: "0 0 8px" },
      },
    },
    MuiChip: { root: { fontWeight: 600 }, colorPrimary: { background: gradients.primary } },
    MuiDialog: { paper: { borderRadius: 20 } },
    MuiDialogTitle: { root: { fontFamily: display } },
    MuiMenu: { paper: { borderRadius: 14, boxShadow: shadows.lift, border: `1px solid ${colors.line}` } },
    MuiMenuItem: { root: { minHeight: 46, fontWeight: 500, "&:hover": { backgroundColor: colors.mint } } },
    MuiTabs: { indicator: { height: 3, borderRadius: 3, backgroundColor: colors.skyDeep } },
    MuiTab: { root: { fontFamily: display, fontWeight: 700, textTransform: "none" } },
    MuiAvatar: { root: { fontFamily: display, fontWeight: 700 } },
    MuiLinearProgress: { root: { borderRadius: 8, height: 8 }, barColorPrimary: { backgroundColor: colors.skyDeep } },
  },
});
