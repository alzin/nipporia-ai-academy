import React, { useState, useEffect } from "react";
import { Container, useMediaQuery, useTheme } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Course, CourseProgress } from "../types/course.types";
import { ClassroomService } from "../services/classroom.service";
import { ClassroomHeader } from "../components/classroom/ClassroomHeader";
import { CourseGrid } from "../components/classroom/CourseGrid";
import { RootState } from "../store/store";

interface ClassroomData {
  courses: Course[];
  progress: CourseProgress[];
}

// The last list shown, kept for this tab's session. Coming back to 講座 shows it right away
// and refreshes it quietly, instead of showing grey boxes again for data we already have.
let lastLoaded: { userId: string | null; data: ClassroomData } | null = null;

export const ClassroomPage: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const userId = useSelector((state: RootState) => state.auth.user?.id ?? null);

  const cached = lastLoaded && lastLoaded.userId === userId ? lastLoaded.data : null;
  const [data, setData] = useState<ClassroomData | null>(cached);
  const [loading, setLoading] = useState(!cached);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        // Courses and progress side by side. This used to be courses, then enrollments, then
        // every course's full lesson list: three trips one after another.
        const [courses, progress] = await Promise.all([
          ClassroomService.getCourses(),
          isAuthenticated
            ? ClassroomService.getMyProgress().catch(() => [] as CourseProgress[]) // progress is optional
            : Promise.resolve([] as CourseProgress[]),
        ]);
        if (cancelled) return;
        const next = { courses, progress };
        lastLoaded = { userId, data: next };
        setData(next);
        setError(null);
      } catch {
        if (!cancelled) setError("講座を読み込めませんでした。");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, userId]);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <ClassroomHeader />

      <CourseGrid
        courses={data?.courses ?? []}
        loading={loading && !data}
        error={data ? null : error}
        enrollments={(data?.progress ?? []).map((p) => p.courseId)}
        progressData={data?.progress ?? []}
        onCourseClick={(course) => navigate(`/classroom/course/${course.id}`)}
        isMobile={isMobile}
        showProgressPlaceholder={isAuthenticated}
      />
    </Container>
  );
};
