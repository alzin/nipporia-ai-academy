import React from "react";
import {
  AccountCircleOutlined,
  AttachFile,
  ExpandLess,
  ExpandMore,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Collapse,
  Link,
  Stack,
  TextField,
} from "@mui/material";
import { SelectedMedia, MediaUpload } from "./MediaUpload";
import { useSelector } from "react-redux";
import { Link as RouterLink } from "react-router-dom";
import { RootState } from "../../store/store";
import { MemberAvatar } from "../common/MemberAvatar";

interface PostInputHeaderProps {
  name?: string | null;
  newPost: string;
  setNewPost: (value: string) => void;
  selectedMedia: SelectedMedia[];
  onMediaChange: (files: SelectedMedia[]) => void;
  mediaExpanded: boolean;
  setMediaExpanded: (v: boolean) => void;
  isSubmitting: boolean;
  dragOver: boolean;
  tabValue: number;
  handleClearPost: () => void;
}

export const PostInputHeader = ({
  name,
  newPost,
  setNewPost,
  selectedMedia,
  onMediaChange,
  mediaExpanded,
  setMediaExpanded,
  isSubmitting,
  dragOver,
  tabValue,
  handleClearPost,
}: PostInputHeaderProps) => {
  const hasContent = newPost.trim().length > 0 || selectedMedia.length > 0;
  const avatarUrl = useSelector((state: RootState) => state.auth.user?.avatarUrl);

  return (
    <>
      <Stack direction="row" spacing={2} mb={2} useFlexGap>
        <MemberAvatar name={name} src={avatarUrl} size={44} sx={{ display: { xs: "none", sm: "flex" } }} />
        <Box sx={{ flexGrow: 1 }}>
          <TextField
            fullWidth
            multiline
            rows={hasContent ? 3 : 2}
            placeholder={
              dragOver
                ? "ファイルをここに置くか、文章を入力してください"
                : tabValue === 2
                ? "わからないことや、講座やサイトで気づいたことを書いてください"
                : "質問や気づきを書いてみましょう"
            }
            inputProps={{
              "aria-label": tabValue === 2 ? "質問・フィードバックの内容" : "投稿の内容",
            }}
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            variant="outlined"
            disabled={isSubmitting}
            sx={{
              "& .MuiOutlinedInput-root": {
                fontSize: "1rem",
              },
            }}
          />

          {/* Until the member has a photo: where to set one. */}
          {!avatarUrl && !hasContent && (
            <Link
              component={RouterLink}
              to="/profile"
              variant="body2"
              underline="hover"
              sx={{ mt: 1, display: "inline-flex", alignItems: "center", gap: 0.5, fontWeight: 600 }}
            >
              <AccountCircleOutlined sx={{ fontSize: 18 }} aria-hidden />
              プロフィール写真を設定する
            </Link>
          )}

          {selectedMedia.length > 0 && !mediaExpanded && (
            <Box sx={{ mt: 1 }}>
              <Button
                variant="text"
                color="inherit"
                startIcon={<AttachFile />}
                endIcon={mediaExpanded ? <ExpandLess /> : <ExpandMore />}
                onClick={() => setMediaExpanded(!mediaExpanded)}
                aria-expanded={mediaExpanded}
              >
                {selectedMedia.length}件のファイルを添付中
              </Button>
            </Box>
          )}
        </Box>
      </Stack>

      <Collapse in={mediaExpanded}>
        <Box sx={{ mb: 2 }}>
          <MediaUpload
            onMediaChange={onMediaChange}
            selectedMedia={selectedMedia}
            maxFiles={5}
            disabled={isSubmitting}
            showPreview={true}
            removeButtonDisabled={isSubmitting}
          />
        </Box>
      </Collapse>
    </>
  );
};

export default PostInputHeader;
