import React from "react";
import { Paper, Typography, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

/**
 * Replaces the post input for signed-in members without a plan.
 * Visitors who are not signed in see nothing here: the header already has ログイン and 無料で登録.
 */
export const JoinPrompt: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Paper
      elevation={0}
      sx={{ p: { xs: 2.5, sm: 3 }, mb: 3, borderRadius: 3.5, border: "1px solid", borderColor: "divider", bgcolor: "background.paper" }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        alignItems={{ xs: "flex-start", sm: "center" }}
        justifyContent="space-between"
      >
        <Typography color="text.secondary">投稿やコメントは、メンバーになると使えます。</Typography>
        <Button
          variant="contained"
          sx={{ flexShrink: 0 }}
          onClick={() => navigate("/subscription")}
        >
          メンバーになる
        </Button>
      </Stack>
    </Paper>
  );
};

export default JoinPrompt;
