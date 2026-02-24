"use client";

import { Box } from "@mui/material";
import SideNav from "../Sidenav/Sidenav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box
      display="flex"
      height="100vh"
      overflow="hidden"
      sx={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      {/* Fixed SideNav */}
      <Box
        position="fixed"
        top={0}
        left={0}
        width={290}
        height="100vh"
        overflow="auto"
        zIndex={1200}
      >
        <SideNav />
      </Box>

      {/* Scrollable Content */}
      <Box
        ml="290px"
        flexGrow={1}
        height="100vh"
        overflow="auto"
        p={3}
      >
        {children}
      </Box>
    </Box>
  );
}
