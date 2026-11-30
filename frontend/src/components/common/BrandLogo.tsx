import { Box } from "@mui/material";
import { Link } from "react-router-dom";
import { brandFontFamily, colors } from "../../theme/theme";

/** The landing page (served by Express, not by the React router). */
export const LANDING_PATH = "/claude-code";

interface IBrandLogoProps {
  /** Where the logo links to. Leave empty for a plain (non-link) logo. */
  to?: string;
  /** Hide " AI Academy" on very narrow screens, as the landing page does. */
  compact?: boolean;
}

/** The landing page's logo: a navy square with a yellow graduation cap, then the name. */
export const BrandLogo = ({ to, compact = false }: IBrandLogoProps) => {
  const content = (
    <>
      <Box
        component="span"
        aria-hidden="true"
        sx={{
          display: "grid",
          placeItems: "center",
          width: 34,
          height: 34,
          borderRadius: "10px",
          bgcolor: colors.navy,
          color: colors.yellow,
          flexShrink: 0,
        }}
      >
        {/* Lucide "graduation-cap" (ISC licence), the same icon as on the landing page. */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </svg>
      </Box>
      <Box component="span" sx={{ whiteSpace: "nowrap" }}>
        Nipporia
        <Box
          component="span"
          sx={compact ? { display: { xs: "none", sm: "inline" } } : undefined}
        >
          {" "}AI Academy
        </Box>
      </Box>
    </>
  );

  const sx = {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    minHeight: 44,
    fontFamily: brandFontFamily,
    fontWeight: 800,
    fontSize: "1.05rem",
    letterSpacing: "0.01em",
    color: colors.navy,
    textDecoration: "none",
    borderRadius: 1,
  } as const;

  // The landing page is a static page outside the React app, so it needs a full page load.
  if (to && to.startsWith(LANDING_PATH)) {
    return (
      <Box component="a" href={to} aria-label="Nipporia AI Academy" sx={sx}>
        {content}
      </Box>
    );
  }

  return to ? (
    <Box component={Link} to={to} aria-label="Nipporia AI Academy" sx={sx}>
      {content}
    </Box>
  ) : (
    <Box component="span" sx={sx}>
      {content}
    </Box>
  );
};
