"use client";

import { createTheme } from "@mui/material/styles";

export const bookTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#d1a86e",
      light: "#e8c28f",
      dark: "#9a6d3b",
    },
    background: {
      default: "#0f1117",
      paper: "#171b24",
    },
    text: {
      primary: "#f6efe4",
      secondary: "#b8bdc9",
    },
  },
  shape: {
    borderRadius: 20,
  },
  typography: {
    fontFamily: '"Avenir Next", "PingFang SC", "Noto Serif SC", "Microsoft YaHei", sans-serif',
    h1: {
      fontFamily: '"Iowan Old Style", "Noto Serif SC", serif',
      fontSize: "clamp(3rem, 8vw, 4.8rem)",
      fontWeight: 600,
      lineHeight: 1.02,
      letterSpacing: "-0.04em",
    },
    body1: {
      fontSize: "1.05rem",
      lineHeight: 1.75,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            "radial-gradient(circle at top, rgba(209,168,110,0.18), transparent 24%), linear-gradient(180deg, #171b24 0%, #0f1117 100%)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
        },
      },
    },
  },
});
