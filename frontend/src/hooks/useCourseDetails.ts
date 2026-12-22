import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "../services/api";
import { fetchDashboardData } from "../store/slices/dashboardSlice";
import { AppDispatch, RootState } from "../store/store";
import { Course, Lesson, Enrollment, CourseProgress } from "../types/course-details.types";

export const useCourseDetails = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [courseProgress, setCourseProgress] = useState<CourseProgress[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [rawLessons, setRawLessons] = useState<Lesson[]>([]);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(lessonId ?? null);

  const [loading, setLoading] = useState(true);
  const [lessonLoading, setLessonLoading] = useState(false);
  const [completingLesson, setCompletingLesson] = useState(false);
  const [error, setError] = useState<string | null>(null);

  
  const activeNodeRef = useRef<HTMLLIElement | null>(null);
  const lessonsContainerRef = useRef<HTMLDivElement | null>(null);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeItemRef = useCallback((node: HTMLLIElement | null) => {
    activeNodeRef.current = node;

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = null;
    }

    if (!node) return;

    scrollTimeoutRef.current = setTimeout(() => {
      if (!node.isConnected) return;

      const container = lessonsContainerRef.current;
      if (!container) return;

      const containerRect = container.getBoundingClientRect();
      const itemRect = node.getBoundingClientRect();
      const itemTopRelative =
        itemRect.top - containerRect.top + container.scrollTop;
      const scrollTarget =
        itemTopRelative - container.clientHeight / 2 + itemRect.height / 2;

      container.scrollTo({
        top: Math.max(0, scrollTarget),
        behavior: "smooth",
      });
    }, 150);
  }, []);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const lessons = useMemo(() => {
    return [...rawLessons].sort((a, b) => a.order - b.order);
  }, [rawLessons]);

  useEffect(() => {
    if (lessonId) setSelectedLessonId(lessonId);
  }, [lessonId]);

  const selectedLesson = useMemo(() => {
    return lessons.find((l) => l.id === selectedLessonId) || null;
  }, [lessons, selectedLessonId]);

  const fetchLessons = useCallback(async (cId: string, signal?: AbortSignal) => {
    if (!cId) return;
    try {
      setLessonLoading(true);
      const response = await api.get(`/courses/${cId}/lessons`, { signal });
      setRawLessons(response.data);
    } catch (err: any) {
      if (err.name !== "CanceledError" && err.code !== "ERR_CANCELED") {
        console.error("Failed to fetch lessons", err);
      }
    } finally {
      setLessonLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!courseId) return;

    const controller = new AbortController();

    const initData = async () => {
      try {
        setLoading(true);

        const courseRes = await api.get(`/courses/${courseId}`, { signal: controller.signal });
        setSelectedCourse(courseRes.data);

        if (isAuthenticated) {
          try {
            const enrollmentsRes = await api.get("/courses/my-enrollments", { signal: controller.signal });
            let list: Enrollment[] = enrollmentsRes.data;
            if (!list.some((e) => e.courseId === courseId)) {
              try {
                await api.post(`/courses/${courseId}/enroll`);
                const again = await api.get("/courses/my-enrollments", { signal: controller.signal });
                list = again.data;
              } catch {
              }
            }
            setEnrollments(list);
          } catch (err: any) {
            if (err.name === "CanceledError" || err.code === "ERR_CANCELED") throw err;
          }
        }

        await fetchLessons(courseId, controller.signal);

      } catch (err: any) {
        if (err.name !== "CanceledError" && err.code !== "ERR_CANCELED") {
          setError("講座を読み込めませんでした。");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    initData();

    return () => {
      controller.abort();
    };
  }, [courseId, fetchLessons, isAuthenticated]);

  useEffect(() => {
    if (!courseId || rawLessons.length === 0) return;

    const completedLessons = rawLessons.filter((l) => l.isCompleted).length;
    const totalLessons = rawLessons.length;
    const completionPercentage = totalLessons > 0
      ? Math.round((completedLessons / totalLessons) * 100)
      : 0;

    setCourseProgress([
      {
        courseId,
        completedLessons,
        totalLessons,
        completionPercentage,
      },
    ]);
  }, [courseId, rawLessons]);

  useEffect(() => {
    const known = lessons.some((l) => l.id === selectedLessonId);
    if (lessons.length > 0 && !known) {
      const next = lessons.find((l) => !l.isCompleted && !l.isLocked);
      const first = lessons.find((l) => l.order === 1);
      const target = next || first;
      if (target) setSelectedLessonId(target.id);
    }
  }, [lessons, selectedLessonId]);

  const handleCompleteLesson = async (quizScore?: number) => {
    if (!isAuthenticated || !selectedLesson || !selectedCourse || selectedLesson.isLocked) return;
    try {
      setCompletingLesson(true);
      await api.post(`/courses/lessons/${selectedLesson.id}/complete`, { quizScore });

      await fetchLessons(selectedCourse.id);
      dispatch(fetchDashboardData());
    } catch (err) {
      console.error(err);
    } finally {
      setCompletingLesson(false);
    }
  };

  return {
    selectedCourse,
    lessons,
    selectedLesson,
    setSelectedLesson: (l: Lesson) => {
      setSelectedLessonId(l.id);
      navigate(`/classroom/course/${courseId}/learn/${l.id}`, { replace: true });
    },
    enrollments,
    courseProgress,
    loading,
    lessonLoading,
    completingLesson,
    error,
    activeItemRef,
    lessonsContainerRef,
    handleCompleteLesson,
    isAuthenticated,
    navigate
  };
};