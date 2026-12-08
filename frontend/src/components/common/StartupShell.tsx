import React from "react";
import { AppBar, Box, LinearProgress, Toolbar } from "@mui/material";
import { BrandLogo } from "./BrandLogo";

const AUTH_PAGES = ["/login", "/register", "/forgot-password", "/reset-password"];

export const StartupShell: React.FC = () => {
  const path = window.location.pathname;
  const isAuthPage = AUTH_PAGES.some((p) => path === p || path.startsWith(p + "/"));

  return (
    <Box role="status" aria-label="読み込み中…" sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {!isAuthPage && (
        <AppBar position="fixed" aria-hidden>
          <Toolbar sx={{ minHeight: { xs: 64 }, px: { xs: 1.5, sm: 3 } }}>
            <BrandLogo compact />
          </Toolbar>
        </AppBar>
      )}
      <LinearProgress
        sx={{
          position: "fixed",
          top: isAuthPage ? 0 : 64,
          left: 0,
          right: 0,
          height: 2,
          zIndex: (t) => t.zIndex.appBar + 1,
          bgcolor: "transparent",
        }}
      />
    </Box>
  );
};

export default StartupShell;
