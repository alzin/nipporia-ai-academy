import React from "react";
import { Box, Divider, LinearProgress, Paper, Stack, Typography } from "@mui/material";
import {
  AccessTime,
  ClosedCaptionOutlined,
  EventOutlined,
  LockOpenOutlined,
  OndemandVideoOutlined,
  SignalCellularAlt,
  WorkspacePremiumOutlined,
} from "@mui/icons-material";
import { colors } from "../../theme/theme";

interface CourseFactsCardProps {
  title: string;
  level?: string;
  totalLength: string;
  lessonCount: number;
  freeCount: number;
  hasCaptions: boolean;
  updatedOn?: string;
  requirements: string[];
  completedCount: number;
  showProgress: boolean;
  actions: React.ReactNode;
}

const formatDate = (value?: string) => {
  const match = value?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return match ? `${match[1]}年${Number(match[2])}月${Number(match[3])}日` : "";
};

export const CourseFactsCard: React.FC<CourseFactsCardProps> = ({
  title,
  level,
  totalLength,
  lessonCount,
  freeCount,
  hasCaptions,
  updatedOn,
  requirements,
  completedCount,
  showProgress,
  actions,
}) => {
  const updated = formatDate(updatedOn);
  const facts = [
    level && { icon: <SignalCellularAlt />, label: "レベル", value: level },
    totalLength && { icon: <AccessTime />, label: "合計時間", value: totalLength },
    { icon: <OndemandVideoOutlined />, label: "動画", value: `${lessonCount}本` },
    freeCount > 0 && { icon: <LockOpenOutlined />, label: "無料で見られる回", value: `${freeCount}回` },
    hasCaptions && { icon: <ClosedCaptionOutlined />, label: "字幕", value: "全回あり" },
    { icon: <WorkspacePremiumOutlined />, label: "修了証", value: "全回の修了で発行" },
    updated && { icon: <EventOutlined />, label: "更新日", value: updated },
  ].filter(Boolean) as { icon: React.ReactElement; label: string; value: string }[];

  const progress = lessonCount > 0 ? Math.round((completedCount / lessonCount) * 100) : 0;

  return (
    <Paper
      component="aside"
      variant="outlined"
      aria-label="講座の詳細"
      sx={{ p: 3, borderRadius: "14px", borderTop: `4px solid ${colors.yellow}` }}
    >
      <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
        {title}
      </Typography>

      <Box component="dl" sx={{ m: 0 }}>
        {facts.map((fact) => (
          <Stack
            key={fact.label}
            direction="row"
            alignItems="center"
            spacing={1.25}
            sx={{ py: 0.75, "& svg": { fontSize: 20, color: colors.navy } }}
          >
            {fact.icon}
            <Typography component="dt" variant="body2" color="text.secondary" sx={{ flex: 1 }}>
              {fact.label}
            </Typography>
            <Typography component="dd" variant="body2" sx={{ m: 0, fontWeight: 700, color: "text.primary" }}>
              {fact.value}
            </Typography>
          </Stack>
        ))}
      </Box>

      {showProgress && (
        <Box sx={{ mt: 2 }}>
          <Stack direction="row" justifyContent="space-between" mb={0.75}>
            <Typography variant="body2" color="text.secondary">
              {lessonCount}本中 {completedCount}本完了
            </Typography>
            <Typography variant="body2" fontWeight={700}>
              {progress}%
            </Typography>
          </Stack>
          <LinearProgress variant="determinate" value={progress} aria-label="講座の進み具合" sx={{ height: 8 }} />
        </Box>
      )}

      <Stack spacing={1.5} sx={{ mt: 2.5 }}>
        {actions}
      </Stack>

      {requirements.length > 0 && (
        <>
          <Divider sx={{ my: 2.5 }} />
          <Typography variant="subtitle2" component="h3" sx={{ mb: 1 }}>
            用意するもの
          </Typography>
          <Box component="ul" sx={{ pl: 2.5, m: 0, "& li": { mb: 0.5 } }}>
            {requirements.map((item) => (
              <Typography component="li" variant="body2" key={item}>
                {item}
              </Typography>
            ))}
          </Box>
        </>
      )}
    </Paper>
  );
};
