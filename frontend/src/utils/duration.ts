export const formatLessonLength = (seconds?: number | null): string => {
  if (!seconds) return "";
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;
};

export const formatTotalLength = (seconds?: number | null): string => {
  if (!seconds) return "";
  const total = Math.max(1, Math.round(seconds / 60));
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  if (hours === 0) return `約${total}分`;
  return minutes === 0 ? `約${hours}時間` : `約${hours}時間${minutes}分`;
};
