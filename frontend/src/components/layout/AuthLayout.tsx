import { Box, Container } from "@mui/material";
import { BrandLogo } from "../common/BrandLogo";
import { colors } from "../../theme/theme";

// Same dotted navy band as the landing page's closing section, so the step
// from 「アカウントを作る」 to this form looks like one site.
const dottedNavy = {
  bgcolor: colors.navy,
  backgroundImage:
    "radial-gradient(circle at 1px 1px, rgba(255,255,255,.08) 1.2px, transparent 1.4px)",
  backgroundSize: "18px 18px",
};

export const AuthLayout = ({ children }: { children: React.ReactNode }) => (
  <Box
    sx={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      bgcolor: "background.default",
    }}
  >
    <Box
      component="header"
      sx={{
        bgcolor: "background.paper",
        borderBottom: "1px solid",
        borderColor: "divider",
        px: { xs: 2, sm: 3 },
        height: 64,
        display: "flex",
        alignItems: "center",
      }}
    >
      <BrandLogo to="/dashboard" />
    </Box>

    <Box
      component="main"
      sx={{
        flex: 1,
        position: "relative",
        py: { xs: 3, sm: 6 },
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          ...dottedNavy,
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: { xs: 140, sm: 220 },
        }}
      />
      <Container maxWidth="sm" sx={{ position: "relative", px: { xs: 2, sm: 3 } }}>
        {children}
      </Container>
    </Box>
  </Box>
);
