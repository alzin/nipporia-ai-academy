import { Box, SxProps, Theme } from "@mui/material";

interface IPhotoBandProps {
  src: string;
  position?: string;
  sx?: SxProps<Theme>;
  children?: React.ReactNode;
}

export const PhotoBand = ({ src, position = "center", sx, children }: IPhotoBandProps) => (
  <Box
    sx={{
      position: "relative",
      overflow: "hidden",
      bgcolor: "#111A42",
      backgroundImage: [
        "radial-gradient(circle at 1px 1px, rgba(255,255,255,.07) 1.2px, transparent 1.4px)",
        "linear-gradient(90deg, rgba(17,26,66,.94) 0%, rgba(17,26,66,.82) 40%, rgba(17,26,66,.45) 100%)",
        `url(${src})`,
      ].join(", "),
      backgroundSize: "18px 18px, cover, cover",
      backgroundPosition: `0 0, center, ${position}`,
      backgroundRepeat: "repeat, no-repeat, no-repeat",
      ...sx,
    }}
  >
    {children}
  </Box>
);
