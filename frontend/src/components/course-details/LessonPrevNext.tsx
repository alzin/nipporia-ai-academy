import React from "react";
import { Stack, Button, Box, Typography } from "@mui/material";
import { ChevronLeft, ChevronRight, LockOutlined } from "@mui/icons-material";
import { Lesson } from "../../types/course-details.types";

interface Props {
  prev?: Lesson;
  next?: Lesson;
  onSelect: (lesson: Lesson) => void;
}

const Label: React.FC<{ caption: string; lesson: Lesson; align: "left" | "right" }> = ({ caption, lesson, align }) => (
  <Box component="span" sx={{ minWidth: 0, textAlign: align, display: "block" }}>
    <Typography component="span" variant="caption" color="text.secondary" sx={{ display: "block", lineHeight: 1.4 }}>
      {caption}
    </Typography>
    <Typography
      component="span"
      variant="body2"
      fontWeight={700}
      sx={{
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
        lineHeight: 1.5,
      }}
    >
      {lesson.isLocked && (
        <LockOutlined sx={{ fontSize: 15, mr: 0.5, verticalAlign: "-2px", color: "text.secondary" }} aria-label="メンバー限定" />
      )}
      {lesson.title}
    </Typography>
  </Box>
);

/** 前の回 / 次の回 under a lesson, so moving on never needs the lesson list. */
export const LessonPrevNext: React.FC<Props> = ({ prev, next, onSelect }) => {
  if (!prev && !next) return null;

  const buttonSx = {
    flex: 1,
    minWidth: 0,
    minHeight: 64,
    py: 1.25,
    px: 1.5,
    bgcolor: "background.paper",
    borderColor: "divider",
    color: "text.primary",
    borderRadius: "14px",
  } as const;
  // With only one of the two, it takes the full width on phones; on wider screens it keeps its side.
  const spacer = <Box sx={{ flex: 1, display: { xs: "none", sm: "block" } }} />;

  return (
    <Stack
      component="nav"
      aria-label="前後のレッスン"
      direction="row"
      spacing={1.5}
      useFlexGap
      sx={{ mt: 3, pt: 3, borderTop: "1px solid", borderColor: "divider" }}
    >
      {prev ? (
        <Button
          variant="outlined"
          onClick={() => onSelect(prev)}
          startIcon={<ChevronLeft />}
          sx={{ ...buttonSx, justifyContent: "flex-start" }}
        >
          <Label caption={`前の回（第${prev.order}回）`} lesson={prev} align="left" />
        </Button>
      ) : (
        spacer
      )}
      {next ? (
        <Button
          variant="outlined"
          onClick={() => onSelect(next)}
          endIcon={<ChevronRight />}
          sx={{ ...buttonSx, justifyContent: "flex-end" }}
        >
          <Label caption={`次の回（第${next.order}回）`} lesson={next} align="right" />
        </Button>
      ) : (
        spacer
      )}
    </Stack>
  );
};
