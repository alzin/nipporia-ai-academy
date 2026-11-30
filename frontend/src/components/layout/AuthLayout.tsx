import { Box, Container } from "@mui/material";
import { BrandLogo, LANDING_PATH } from "../common/BrandLogo";
import { PhotoBand } from "../common/PhotoBand";

// The same navy photo band as the landing page's hero, so the step from
// 「アカウントを作る」 to this form looks like one site. The form card sits
// over the lower edge of the band.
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
      <BrandLogo to={LANDING_PATH} />
    </Box>

    <Box
      component="main"
      sx={{
        flex: 1,
        position: "relative",
        py: { xs: 3, sm: 6 },
      }}
    >
      <PhotoBand
        src="/images/auth-photo.webp"
        position="78% 30%"
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: { xs: 170, sm: 320, md: 380 },
        }}
      />
      <Container maxWidth="sm" sx={{ position: "relative", px: { xs: 2, sm: 3 } }}>
        {children}
      </Container>
    </Box>
  </Box>
);
