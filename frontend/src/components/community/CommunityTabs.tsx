import React from "react";
import { Tabs, Tab } from "@mui/material";
import {
  Campaign,
  People,
  Feedback as FeedbackIcon,
} from "@mui/icons-material";

interface CommunityTabsProps {
  value: number;
  onChange: (event: React.SyntheticEvent, newValue: number) => void;
  /** Feedback needs login to read */
  showFeedback?: boolean;
  /** お知らせ stays hidden unless a link opens it (?tab=announcements) */
  showAnnouncements?: boolean;
}

export const CommunityTabs: React.FC<CommunityTabsProps> = ({
  value,
  onChange,
  showFeedback = true,
  showAnnouncements = false,
}) => {
  // A single tab (visitors only see みんなの投稿) adds nothing, so there's no bar.
  if (!showFeedback && !showAnnouncements) return null;

  return (
    <Tabs
      value={value}
      onChange={onChange}
      sx={{ mb: 3, borderBottom: 1, borderColor: "divider" }}
      variant="scrollable"
      scrollButtons="auto"
      allowScrollButtonsMobile
      aria-label="コミュニティのタブ"
    >
      <Tab value={1} label="みんなの投稿" icon={<People />} iconPosition="start" />
      {showFeedback && (
        <Tab
          value={2}
          label="質問・フィードバック"
          icon={<FeedbackIcon />}
          iconPosition="start"
        />
      )}
      {showAnnouncements && (
        <Tab value={0} label="お知らせ" icon={<Campaign />} iconPosition="start" />
      )}
    </Tabs>
  );
};

export default CommunityTabs;
