import React from "react";
import { AppBar, Box, LinearProgress, Toolbar } from "@mui/material";
import { BrandLogo } from "./BrandLogo";

const AUTH_PAGES = ["/login", "/register", "/forgot-password", "/reset-password"];

/**
 * Shown while the app checks who is logged in. It has the same header bar as the pages, so the
 * page builds up under a header that is already there instead of after a blank white screen with
 * a small spinner in the middle (which looked like the site had stopped working).
 */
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
