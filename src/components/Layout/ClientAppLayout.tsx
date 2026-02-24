"use client";

import { ReactNode, useEffect, useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { CacheProvider } from "@emotion/react";
import AppLayout from "./AppLayout";
import theme from "@/theme/theme";
import { createEmotionCache } from "@/theme/createEmotionCache";

const clientSideEmotionCache = createEmotionCache();

export default function ClientAppLayout({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div style={{ visibility: 'hidden' }}>
        <AppLayout>{children}</AppLayout>
      </div>
    );
  }

  return (
    <CacheProvider value={clientSideEmotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppLayout>{children}</AppLayout>
      </ThemeProvider>
    </CacheProvider>
  );
}
