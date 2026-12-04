import React from "react";
import { Stack, Button, Typography, Box } from "@mui/material";
import { FormatListNumbered, ExpandMore } from "@mui/icons-material";
import { CourseCover } from "../common/CourseCover";

interface Props {
  title?: string;
  /** Course cover; shown as a small 16:9 thumbnail next to the title when set. */
  coverImageUrl?: string | null;
  /** 第N回 of the lesson on screen, and how many lessons the course has. */
  currentOrder?: number;
  totalLessons?: number;
  onOpenDrawer: () => void;
}

/**
 * Phone header for a course: the course title, then one clearly labelled button for the
 * lesson list. (An icon-only ☰ here looked exactly like the site menu in the navbar.)
 */
export const MobileTopBar: React.FC<Props> = ({ title, coverImageUrl, currentOrder, totalLessons, onOpenDrawer }) => {
  return (
    <Box sx={{ mb: 2 }}>
      {title && (
        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1.5 }}>
          {coverImageUrl && (
            <CourseCover src={coverImageUrl} title={title} eager sx={{ width: 72, flexShrink: 0, borderRadius: 1 }} />
          )}
          <Typography variant="subtitle1" component="p" fontWeight={700} sx={{ minWidth: 0, overflowWrap: "anywhere", lineHeight: 1.5 }}>
            {title}
          </Typography>
        </Stack>
      )}
      <Button
        fullWidth
        variant="outlined"
        color="inherit"
        onClick={onOpenDrawer}
        aria-haspopup="dialog"
        startIcon={<FormatListNumbered />}
        endIcon={<ExpandMore />}
        sx={{
          justifyContent: "flex-start",
          minHeight: 48,
          bgcolor: "background.paper",
          borderColor: "divider",
          fontWeight: 700,
          "& .MuiButton-endIcon": { ml: 0.5 },
        }}
      >
        <Box component="span" sx={{ flexGrow: 1, textAlign: "left" }}>
          レッスン一覧
        </Box>
        {currentOrder && totalLessons ? (
          <Box component="span" sx={{ color: "text.secondary", fontWeight: 500, whiteSpace: "nowrap" }}>
            第{currentOrder}回 / 全{totalLessons}回
          </Box>
        ) : null}
      </Button>
    </Box>
  );
};
