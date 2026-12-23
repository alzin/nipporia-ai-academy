import { Box } from "@mui/material";
import { Link } from "react-router-dom";
import { brandFontFamily, colors } from "../../theme/theme";

export const LANDING_PATH = "/claude-code";

export const BrandMark = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" style={{ flexShrink: 0 }}>
    <rect width="64" height="64" rx="14" fill={colors.navy} />
    <path
      d="M16.5 49V15.5M16.5 30.5a15.5 15.5 0 0 1 31 0V49"
      fill="none"
      stroke="#fff"
      strokeWidth="8"
      strokeLinecap="round"
    />
    <path
      d="M27.2 32.1v13.8a1.6 1.6 0 0 0 2.4 1.4l10.9-6.9a1.6 1.6 0 0 0 0-2.8l-10.9-6.9a1.6 1.6 0 0 0-2.4 1.4z"
      fill={colors.yellow}
    />
  </svg>
);

interface IBrandLogoProps {
  to?: string;
  compact?: boolean;
}

export const BrandLogo = ({ to, compact = false }: IBrandLogoProps) => {
  const content = (
    <>
      <BrandMark size={36} />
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
