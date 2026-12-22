import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import api from "../services/api";
import { RootState } from "../store/store";
import { Course, Lesson } from "../types/course-details.types";

export const useCourseOverview = (courseId?: string) => {
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!courseId) return;
    const controller = new AbortController();
    const { signal } = controller;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const [courseRes, lessonsRes] = await Promise.all([
          api.get(`/courses/${courseId}`, { signal }),
          api.get(`/courses/${courseId}/lessons`, { signal }),
        ]);
        setCourse(courseRes.data);
        setLessons([...lessonsRes.data].sort((a: Lesson, b: Lesson) => a.order - b.order));
      } catch {
        if (!signal.aborted) setError("講座を読み込めませんでした。");
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, [courseId, isAuthenticated]);

  return { course, lessons, loading, error, isAuthenticated };
};
