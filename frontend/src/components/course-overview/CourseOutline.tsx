import React from "react";
import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import { CheckCircle, LockOutlined, PlayArrow } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { colors } from "../../theme/theme";
import { Lesson } from "../../types/course-details.types";
import { formatLessonLength } from "../../utils/duration";
import { lessonTypeLabel } from "../course-details/LessonsList";

interface CourseOutlineProps {
  courseId: string;
  lessons: Lesson[];
  isMember: boolean;
}

export const FreeBadge: React.FC = () => (
  <Box
    component="span"
    sx={{
      px: 1,
      borderRadius: "6px",
      bgcolor: colors.yellow,
      color: colors.navy,
      fontSize: 12,
      fontWeight: 700,
      lineHeight: 1.75,
      flexShrink: 0,
    }}
  >
    無料
  </Box>
);

export const CourseOutline: React.FC<CourseOutlineProps> = ({ courseId, lessons, isMember }) => (
  <Box component="ol" sx={{ listStyle: "none", p: 0, m: 0 }}>
    {lessons.map((lesson) => {
      const length = formatLessonLength(lesson.durationSeconds);
      const type = lessonTypeLabel(lesson.lessonType);
      return (
        <Box component="li" key={lesson.id} sx={{ borderTop: `1px solid ${colors.line}` }}>
          <ButtonBase
            component={Link}
            to={`/classroom/course/${courseId}/learn/${lesson.id}`}
            sx={{
              width: "100%",
              textAlign: "left",
              alignItems: "flex-start",
              justifyContent: "flex-start",
              gap: { xs: 1.5, sm: 2.5 },
              py: 2,
              px: { xs: 0.5, sm: 1 },
              borderRadius: "10px",
              "&:hover": { bgcolor: colors.paper },
            }}
          >
            {lesson.thumbnailUrl && (
              <Box
                sx={{
                  width: { xs: 120, sm: 176 },
                  aspectRatio: "16 / 9",
                  flexShrink: 0,
                  borderRadius: "8px",
                  overflow: "hidden",
                  border: `1px solid ${colors.line}`,
                  bgcolor: colors.accentSoft,
                }}
              >
                <Box
                  component="img"
                  src={lesson.thumbnailUrl}
                  alt=""
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </Box>
            )}
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="body2" sx={{ color: colors.cta, fontWeight: 700 }}>
                第{lesson.order}回
              </Typography>
              <Typography component="h3" sx={{ fontWeight: 700, color: "text.primary", lineHeight: 1.6, overflowWrap: "anywhere" }}>
                {lesson.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, display: { xs: "none", sm: "block" } }}>
                {lesson.description}
              </Typography>
              <Box sx={{ mt: 0.75, color: "text.secondary", display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 1, whiteSpace: "nowrap" }}>
                <Stack direction="row" alignItems="center" spacing={0.25}>
                  <PlayArrow sx={{ fontSize: 18 }} aria-hidden />
                  <Typography variant="body2" component="span" sx={{ fontVariantNumeric: "tabular-nums" }}>
                    {[type, length].filter(Boolean).join(" ")}
                  </Typography>
                </Stack>
                {lesson.isCompleted ? (
                  <Stack direction="row" alignItems="center" spacing={0.5} sx={{ color: "success.main" }}>
                    <CheckCircle sx={{ fontSize: 17 }} aria-hidden />
                    <Typography variant="body2" component="span">完了</Typography>
                  </Stack>
                ) : lesson.isLocked ? (
                  <Stack direction="row" alignItems="center" spacing={0.5}>
                    <LockOutlined sx={{ fontSize: 16 }} aria-hidden />
                    <Typography variant="body2" component="span">メンバー限定</Typography>
                  </Stack>
                ) : (
                  lesson.isFree && !isMember && <FreeBadge />
                )}
              </Box>
            </Box>
          </ButtonBase>
        </Box>
      );
    })}
  </Box>
);
