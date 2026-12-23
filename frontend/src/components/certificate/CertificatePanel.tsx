import React, { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { WorkspacePremiumOutlined } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { colors } from "../../theme/theme";
import { Certificate, certificateService } from "../../services/certificateService";

const MAX_NAME_LENGTH = 40;

interface CertificatePanelProps {
  courseId: string;
}

export const CertificatePanel: React.FC<CertificatePanelProps> = ({ courseId }) => {
  const navigate = useNavigate();
  const profileName = useSelector((state: RootState) => state.auth.user?.name);
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(profileName || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    certificateService
      .mine()
      .then((items) => active && setCertificate(items.find((item) => item.courseId === courseId) ?? null))
      .catch(() => undefined)
      .finally(() => active && setReady(true));
    return () => {
      active = false;
    };
  }, [courseId]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("名前を入力してください。");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const issued = await certificateService.issue(courseId, trimmed);
      navigate(`/certificate/${issued.id}`);
    } catch {
      setError("修了証を発行できませんでした。時間をおいて、もう一度試してください。");
      setBusy(false);
    }
  };

  if (!ready) return null;

  return (
    <Paper
      component="section"
      variant="outlined"
      aria-labelledby="certificate-title"
      sx={{ p: { xs: 2.5, sm: 3 }, borderRadius: "14px", bgcolor: colors.yellowSoft, borderColor: colors.yellow }}
    >
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }}>
        <WorkspacePremiumOutlined sx={{ fontSize: 44, color: colors.navy }} aria-hidden />
        <Stack sx={{ flex: 1 }}>
          <Typography id="certificate-title" variant="h6" component="h2">
            すべてのレッスンを修了しました
          </Typography>
          <Typography variant="body2">
            {certificate
              ? "修了証はいつでも開けます。画像で保存したり、リンクで見せたりできます。"
              : "おつかれさまでした。名前の入った修了証を受け取れます。"}
          </Typography>
        </Stack>
        {certificate ? (
          <Button component={Link} to={`/certificate/${certificate.id}`} variant="contained" sx={{ flexShrink: 0 }}>
            修了証を見る
          </Button>
        ) : (
          <Button variant="contained" onClick={() => setOpen(true)} sx={{ flexShrink: 0 }}>
            修了証を受け取る
          </Button>
        )}
      </Stack>

      <Dialog open={open} onClose={() => !busy && setOpen(false)} fullWidth maxWidth="xs">
        <form onSubmit={onSubmit} noValidate>
          <DialogTitle>修了証に入れる名前</DialogTitle>
          <DialogContent>
            <Typography variant="body2" sx={{ mb: 2 }}>
              この名前で発行します。あとから変えられないので、まちがいがないか確かめてください。修了証のリンクを開いた人にも表示されます。
            </Typography>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            <TextField
              autoFocus
              fullWidth
              label="名前"
              value={name}
              onChange={(e) => setName(e.target.value)}
              inputProps={{ maxLength: MAX_NAME_LENGTH, autoComplete: "name" }}
              helperText={`${MAX_NAME_LENGTH}文字まで`}
            />
          </DialogContent>
          <DialogActions
            sx={{
              px: 3,
              pb: 2.5,
              gap: 1,
              flexDirection: { xs: "column-reverse", sm: "row" },
              "& .MuiButton-root": { width: { xs: "100%", sm: "auto" }, ml: 0 },
            }}
          >
            <Button onClick={() => setOpen(false)} color="inherit" disabled={busy}>
              キャンセル
            </Button>
            <Button type="submit" variant="contained" disabled={busy}>
              この名前で発行する
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Paper>
  );
};
