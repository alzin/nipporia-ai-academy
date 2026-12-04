import React from "react";
import { Stack, Button, Tooltip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useCommunityAccess } from "../../hooks/useCommunityAccess";
import { ThumbUp, Comment, Share } from "@mui/icons-material";

interface PostCardActionsProps {
  isLiked: boolean;
  likesCount: number;
  commentsCount: number | string;
  isDeleting: boolean;
  commentsOpen: boolean;
  onToggleLike: () => void;
  onToggleComments: () => void;
  onShare: () => void;
}

// Tighter on phones so all three fit on one line (down to a 320px screen).
const buttonSx = {
  px: { xs: 1, sm: 1.5 },
  fontSize: { xs: "0.875rem", sm: undefined },
  whiteSpace: "nowrap",
  "& .MuiButton-startIcon": { mr: { xs: 0.5, sm: 1 } },
} as const;

export const PostCardActions: React.FC<PostCardActionsProps> = ({
  isLiked,
  likesCount,
  commentsCount,
  isDeleting,
  commentsOpen,
  onToggleLike,
  onToggleComments,
  onShare,
}) => {
  const navigate = useNavigate();
  // Guests and non-members can read but not like. A greyed-out button explains nothing on a
  // phone (no hover for the tooltip), so a tap takes them to log in or to the plans instead.
  const { canWrite, isGuest, disabledReason } = useCommunityAccess();
  const handleLike = canWrite ? onToggleLike : () => navigate(isGuest ? "/login" : "/subscription");

  return (
    <Stack direction="row" spacing={{ xs: 0.5, sm: 1.5 }} flexGrow={1} flexWrap="wrap" useFlexGap>
      <Tooltip title={disabledReason}>
        <Button
          startIcon={<ThumbUp />}
          color={isLiked ? "primary" : "inherit"}
          sx={buttonSx}
          onClick={handleLike}
          disabled={isDeleting}
          aria-pressed={canWrite ? isLiked : undefined}
          aria-label={canWrite ? undefined : `いいね ${likesCount}（${disabledReason}）`}
        >
          いいね {likesCount}
        </Button>
      </Tooltip>
      <Button
        startIcon={<Comment />}
        sx={buttonSx}
        onClick={onToggleComments}
        disabled={isDeleting}
        color={commentsOpen ? "primary" : "inherit"}
        aria-expanded={commentsOpen}
      >
        コメント {commentsCount}
      </Button>
      <Button
        startIcon={<Share />}
        color="inherit"
        sx={buttonSx}
        onClick={onShare}
        disabled={isDeleting}
      >
        共有
      </Button>
    </Stack>
  );
};

export default PostCardActions;
