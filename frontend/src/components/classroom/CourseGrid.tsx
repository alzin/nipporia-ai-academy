import React, { useEffect } from "react";
import { Grid, Alert, Skeleton, Card, CardContent, Box, Typography, Stack } from "@mui/material";
import { colors } from "../../theme/theme";
import { Course, CourseProgress } from "../../types/course.types";
import { CourseCard } from "./CourseCard";

interface CourseGridProps {
  courses: Course[];
  loading: boolean;
  error: string | null;
  enrollments: string[];
  progressData: CourseProgress[];
  onCourseClick: (course: Course) => void;
  onCourseResume: (course: Course) => void;
  isMobile: boolean;
  showProgressPlaceholder?: boolean;
}

const COUNT_KEY = "classroom:courseCount";

const skeletonCount = (isMobile: boolean) => {
  let count = 3;
  try {
    const saved = Number(window.localStorage.getItem(COUNT_KEY));
    if (saved > 0 && saved <= 12) count = saved;
  } catch {
  }
  return isMobile ? Math.min(count, 2) : count;
};

const CourseCardSkeleton = ({ showProgress }: { showProgress?: boolean }) => (
  <Card
    aria-hidden
    sx={{
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      borderTop: `4px solid ${colors.accent}`,
    }}
  >
    <Box sx={{ width: "100%", aspectRatio: "16 / 9", bgcolor: colors.accentSoft, flexShrink: 0 }} />
    <CardContent
      sx={{
        p: { xs: 2.5, sm: 3 },
        flex: 1,
        display: "flex",
        flexDirection: "column",
        "&:last-child": { pb: { xs: 2.5, sm: 3 } },
      }}
    >
      <Typography variant="h5" sx={{ mb: 1 }}>
        <Skeleton width="70%" />
      </Typography>
      <Typography variant="body2" sx={{ mb: 1.5 }}>
        <Skeleton width="45%" />
      </Typography>
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2"><Skeleton /></Typography>
        <Typography variant="body2"><Skeleton /></Typography>
        <Typography variant="body2"><Skeleton width="60%" /></Typography>
      </Box>
      {showProgress && (
        <Box sx={{ mb: 3 }}>
          <Stack direction="row" justifyContent="space-between" mb={1}>
            <Typography variant="body2" sx={{ width: "40%" }}><Skeleton /></Typography>
            <Typography variant="body2" sx={{ width: 32 }}><Skeleton /></Typography>
          </Stack>
          <Skeleton variant="rounded" height={8} sx={{ borderRadius: 999 }} />
        </Box>
      )}
      <Box sx={{ mt: "auto" }}>
        <Skeleton variant="rounded" height={44} sx={{ borderRadius: 999 }} />
      </Box>
    </CardContent>
  </Card>
);

export const CourseGrid = ({
  courses,
  loading,
  error,
  enrollments,
  progressData,
  onCourseClick,
  onCourseResume,
  isMobile,
  showProgressPlaceholder,
}: CourseGridProps) => {
  useEffect(() => {
    if (loading || courses.length === 0) return;
    try {
      window.localStorage.setItem(COUNT_KEY, String(courses.length));
    } catch {
    }
  }, [loading, courses.length]);

  if (loading) {
    return (
      <Grid container spacing={{ xs: 2, sm: 3 }} role="status" aria-label="読み込み中…">
        {Array.from({ length: skeletonCount(isMobile) }).map((_, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index} sx={{ display: "flex" }}>
            <CourseCardSkeleton showProgress={showProgressPlaceholder} />
          </Grid>
        ))}
      </Grid>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 4 }}>
        {error}
      </Alert>
    );
  }

  if (courses.length === 0) {
    return (
      <Typography variant="body1" color="text.secondary">
        公開中の講座はまだありません。
      </Typography>
    );
  }

  return (
    <Grid container spacing={{ xs: 2, sm: 3 }}>
      {courses.map((course) => {
        const progress = progressData.find((p) => p.courseId === course.id) || {
          completedLessons: 0,
          totalLessons: 0,
          completionPercentage: 0,
        };

        return (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={course.id} sx={{ display: "flex" }}>
            <CourseCard
              course={course}
              isEnrolled={enrollments.includes(course.id)}
              progress={progress.completionPercentage}
              lessonCount={progress.totalLessons || course.lessonCount || 0}
              completedCount={progress.completedLessons}
              onClick={() => onCourseClick(course)}
              onResume={() => onCourseResume(course)}
            />
          </Grid>
        );
      })}
    </Grid>
  );
};
