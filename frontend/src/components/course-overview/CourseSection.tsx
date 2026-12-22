import React from "react";
import { Box, Paper, Stack, Typography } from "@mui/material";
import { Check } from "@mui/icons-material";
import { colors } from "../../theme/theme";

interface CourseSectionProps {
  id?: string;
  title: string;
  children: React.ReactNode;
}

export const CourseSection: React.FC<CourseSectionProps> = ({ id, title, children }) => (
  <Paper
    component="section"
    variant="outlined"
    id={id}
    aria-label={title}
    sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: "14px", scrollMarginTop: "136px" }}
  >
    <Typography variant="h4" component="h2" sx={{ mb: 2.5 }}>
      {title}
    </Typography>
    {children}
  </Paper>
);

export const CheckList: React.FC<{ items: string[]; columns?: boolean }> = ({ items, columns }) => (
  <Box
    component="ul"
    sx={{
      listStyle: "none",
      p: 0,
      m: 0,
      display: "grid",
      gap: 1.5,
      columnGap: 4,
      gridTemplateColumns: { xs: "1fr", sm: columns ? "1fr 1fr" : "1fr" },
    }}
  >
    {items.map((item) => (
      <Stack component="li" direction="row" spacing={1.25} key={item}>
        <Box
          aria-hidden
          sx={{
            width: 22,
            height: 22,
            mt: "3px",
            flexShrink: 0,
            borderRadius: "50%",
            bgcolor: colors.yellow,
            display: "grid",
            placeItems: "center",
          }}
        >
          <Check sx={{ fontSize: 15, color: colors.navy, strokeWidth: 1.5, stroke: colors.navy }} />
        </Box>
        <Typography sx={{ minWidth: 0 }}>{item}</Typography>
      </Stack>
    ))}
  </Box>
);

export const DotList: React.FC<{ items: string[] }> = ({ items }) => (
  <Box component="ul" sx={{ pl: 2.75, m: 0, "& li": { mb: 0.75 }, "& li::marker": { color: colors.cta } }}>
    {items.map((item) => (
      <Typography component="li" key={item}>
        {item}
      </Typography>
    ))}
  </Box>
);
