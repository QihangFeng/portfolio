import { createTheme } from "@mui/material/styles";

export const portfolioTheme = createTheme({
  palette: {
    primary: { main: "#2563eb" },
    background: { default: "#fafbfc", paper: "#fff" },
    text: { primary: "#0f172a", secondary: "#475569" },
    divider: "#e2e8f0",
  },
  typography: {
    h4: { fontSize: "1.875rem", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.2 },
    h5: { fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-0.015em", lineHeight: 1.35 },
    h6: { fontSize: "1.125rem", fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1.4 },
    body1: { lineHeight: 1.6, letterSpacing: 0 },
    body2: { lineHeight: 1.5, letterSpacing: 0 },
    button: { fontWeight: 500, textTransform: "none", letterSpacing: 0 },
  },
  components: {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          backgroundColor: "#f1f5f9",
          color: "#334155",
          fontWeight: 500,
          fontSize: "0.8125rem",
          height: 27,
        },
        label: { paddingInline: 9 },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 8 } },
    },
  },
});
