// src/theme/theme.ts
import { createTheme } from "@mui/material/styles";
import { colors, fontSizes } from "@/config/themeConfig";

const theme = createTheme({
  palette: {
    mode: "light",
    primary:    { main: colors.primaryDark },
    secondary:  { main: colors.secondary },
    background: { default: colors.pageBg },
  },
  typography: {
    fontFamily: "'Geist Sans', Arial, sans-serif",
    fontSize: fontSizes.htmlBase,
  },
});

export default theme;
