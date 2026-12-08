import { colors } from "../theme/theme";

export const COURSE_THEME = {
  primary: colors.accent,
  secondary: colors.accentHover,
  accent: colors.accentSoft,
} as const;

export const getCourseTheme = (_course?: unknown) => COURSE_THEME;

export const createCourseGradient = (theme: { primary: string; secondary: string }) => theme.primary;
