import React, { useState, useEffect, useRef } from "react";
import {
  Alert,
  Box,
  Container,
  Paper,
  Drawer,
  Button,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { Link, useParams } from "react-router-dom";

import { getCourseColors, getLessonIcon } from "../utils/course-details";
import { useCourseDetails } from "../hooks/useCourseDetails";

import { LessonSidebar } from "../components/course-details";
import { MobileTopBar } from "../components/course-details/MobileTopBar";
import { LessonView } from "../components/course-details/LessonView";
import { LessonPrevNext } from "../components/course-details/LessonPrevNext";

export const CourseDetailPage: React.FC = () => {
  const theme = useTheme();
  const { courseId } = useParams();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    return localStorage.getItem("sidebarCollapsed") === "true";
  });
  const [progressExpanded, setProgressExpanded] = useState(true);

  const {
    selectedCourse,
    lessons,
    selectedLesson,
    setSelectedLesson,
    enrollments,
    courseProgress,
    lessonLoading,
    completingLesson,
    handleCompleteLesson,
    isAuthenticated,
    navigate,
    activeItemRef,
    lessonsContainerRef,
  } = useCourseDetails();

  const currentIndex = selectedLesson ? lessons.findIndex((l) => l.id === selectedLesson.id) : -1;
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : undefined;
  const nextLesson = currentIndex >= 0 ? lessons[currentIndex + 1] : undefined;

  const allDone = isAuthenticated && lessons.length > 0 && lessons.every((l) => l.isCompleted);

  const mainRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [selectedLesson?.id]);

  useEffect(() => {
    localStorage.setItem("sidebarCollapsed", String(sidebarCollapsed));
  }, [sidebarCollapsed]);

  const selectedCourseColors = getCourseColors();
  const isEnrolled = enrollments.some(
    (e: any) => e.courseId === selectedCourse?.id,
  );
  const showProgress = isAuthenticated && isEnrolled;
  const currentProgress = courseProgress.find(
    (p) => p.courseId === selectedCourse?.id,
  ) || {
    completedLessons: 0,
    totalLessons: 0,
    completionPercentage: 0,
  };

  const onCompleteInstant = (score?: number) => {
    if (!selectedLesson) return;

    if (isAuthenticated && !selectedLesson.isLocked) {
      setSelectedLesson({ ...selectedLesson, isCompleted: true });
      handleCompleteLesson(score);
    }

    if (nextLesson) {
      setSelectedLesson(nextLesson);
    }
  };

  const SidebarContent = (
    <>
      <Box sx={{ p: 2, borderBottom: "1px solid", borderColor: "divider" }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate(`/classroom/course/${courseId}`)}
          aria-label="講座の紹介へ戻る"
          color="inherit"
          sx={{
            ...(sidebarCollapsed && {
              minWidth: "auto",
              px: 1,
              "& .MuiButton-startIcon": { mr: 0 },
            }),
          }}
        >
          {!sidebarCollapsed && "講座の紹介へ戻る"}
        </Button>
      </Box>
      <LessonSidebar
        selectedCourse={selectedCourse}
        getCourseProgress={() => currentProgress}
        sidebarCollapsed={sidebarCollapsed}
        selectedCourseColors={selectedCourseColors}
        setSidebarCollapsed={setSidebarCollapsed}
        isMobile={isMobile}
        setDrawerOpen={setDrawerOpen}
        isEnrolled={() => showProgress}
        progressExpanded={progressExpanded}
        setProgressExpanded={setProgressExpanded}
        lessonLoading={lessonLoading}
        lessons={lessons}
        selectedLesson={selectedLesson}
        setSelectedLesson={setSelectedLesson}
        getLessonTypeIcon={getLessonIcon}
        navigate={navigate}
        activeItemRef={activeItemRef}
        lessonsContainerRef={lessonsContainerRef}
      />
    </>
  );

  return (
    <Box
      sx={{
        display: "flex",
        height: "calc(100vh - 64px)",
        bgcolor: "background.default",
      }}
    >
      {!isMobile && (
        <Paper
          component="nav"
          aria-label="レッスン一覧"
          sx={{
            width: sidebarCollapsed ? 80 : 380,
            flexShrink: 0,
            borderRadius: 0,
            borderRight: "1px solid",
            borderColor: "divider",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            transition: "width 0.3s ease-in-out",
          }}
        >
          {SidebarContent}
        </Paper>
      )}

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{
          display: { md: "none" },
          "& .MuiDrawer-paper": { width: { xs: "88vw", sm: 380 }, maxWidth: 380 },
        }}
      >
        <Box sx={{ pt: "70px" }}>{SidebarContent}</Box>
      </Drawer>

      <Box component="main" ref={mainRef} sx={{ flexGrow: 1, minWidth: 0, overflowY: "auto" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
          {isMobile && (
            <MobileTopBar
              title={selectedCourse?.title}
              coverImageUrl={selectedCourse?.coverImageUrl}
              currentOrder={selectedLesson?.order}
              totalLessons={lessons.length}
              onOpenDrawer={() => setDrawerOpen(true)}
            />
          )}

          {allDone && (
            <Alert
              severity="success"
              sx={{
                mb: 2,
                alignItems: "center",
                flexWrap: { xs: "wrap", sm: "nowrap" },
                "& .MuiAlert-message": { flex: "1 1 0", minWidth: 0 },
                "& .MuiAlert-action": {
                  flexBasis: { xs: "100%", sm: "auto" },
                  justifyContent: { xs: "flex-end", sm: "flex-start" },
                  p: 0,
                  m: 0,
                },
              }}
              action={
                <Button component={Link} to={`/classroom/course/${courseId}`} color="inherit" sx={{ flexShrink: 0 }}>
                  修了証へ
                </Button>
              }
            >
              すべてのレッスンを修了しました。講座のページで修了証を受け取れます。
            </Alert>
          )}

          <LessonView
            selectedLesson={selectedLesson}
            selectedCourse={selectedCourse}
            onComplete={onCompleteInstant}
            canComplete={isAuthenticated}
            isLoadingNextLesson={completingLesson}
          />

          {selectedLesson && !completingLesson && (
            <LessonPrevNext prev={prevLesson} next={nextLesson} onSelect={setSelectedLesson} />
          )}
        </Container>
      </Box>

    </Box>
  );
};
