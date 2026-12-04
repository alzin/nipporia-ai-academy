import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { PhotoCamera, DeleteOutline } from "@mui/icons-material";
import { AppDispatch, RootState } from "../store/store";
import { setUserProfile } from "../store/slices/authSlice";
import { profileService } from "../services/profileService";
import { MemberAvatar } from "../components/common/MemberAvatar";

const SOURCE_MAX_BYTES = 20 * 1024 * 1024; // before we shrink it
const OUTPUT_SIZE = 512;

/** Crops the centre square, shrinks it to 512px and re-encodes it. Re-encoding also drops EXIF data such as GPS. */
async function toSquareImage(file: File): Promise<{ blob: Blob; filename: string }> {
  // Browsers apply the photo's EXIF rotation by default here.
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = OUTPUT_SIZE;
  canvas.height = OUTPUT_SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.drawImage(
    bitmap,
    (bitmap.width - side) / 2,
    (bitmap.height - side) / 2,
    side,
    side,
    0,
    0,
    OUTPUT_SIZE,
    OUTPUT_SIZE,
  );
  bitmap.close();
  const encode = (type: string) =>
    new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.86));
  const webp = await encode("image/webp");
  if (webp && webp.type === "image/webp") return { blob: webp, filename: "avatar.webp" };
  const jpeg = await encode("image/jpeg");
  if (!jpeg) throw new Error("encode");
  return { blob: jpeg, filename: "avatar.jpg" };
}

export const ProfilePage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const fileInput = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(user?.name || "");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(user?.avatarUrl ?? null);
  const [loading, setLoading] = useState(true);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [nameBusy, setNameBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  useEffect(() => {
    let active = true;
    profileService
      .getMyProfile()
      .then((p) => {
        if (!active) return;
        setName(p.name || "");
        setAvatarUrl(p.avatarUrl ?? null);
      })
      .catch(() => active && setError("プロフィールを読み込めませんでした。ページを開き直してください。"))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const onPickPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    if (file.size > SOURCE_MAX_BYTES) {
      setError("画像が大きすぎます。20MBまでの画像を選んでください。");
      return;
    }
    setPhotoBusy(true);
    try {
      let image;
      try {
        image = await toSquareImage(file);
      } catch {
        setError("この画像は読み込めませんでした。JPEG、PNG、WebP の画像を選んでください。");
        return;
      }
      const { avatarUrl: url } = await profileService.uploadAvatar(image.blob, image.filename);
      setAvatarUrl(url);
      dispatch(setUserProfile({ avatarUrl: url }));
      setSaved("写真を保存しました");
    } catch (err: any) {
      setError(err?.response?.data?.error || "写真を保存できませんでした。もう一度試してください。");
    } finally {
      setPhotoBusy(false);
    }
  };

  const onRemovePhoto = async () => {
    setError("");
    setPhotoBusy(true);
    try {
      await profileService.removeAvatar();
      setAvatarUrl(null);
      dispatch(setUserProfile({ avatarUrl: null }));
      setSaved("写真を外しました");
    } catch {
      setError("写真を外せませんでした。もう一度試してください。");
    } finally {
      setPhotoBusy(false);
    }
  };

  const onSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("名前を入力してください。");
      return;
    }
    setError("");
    setNameBusy(true);
    try {
      const p = await profileService.updateProfile({ name: trimmed });
      setName(p.name);
      dispatch(setUserProfile({ name: p.name }));
      setSaved("名前を保存しました");
    } catch {
      setError("名前を保存できませんでした。もう一度試してください。");
    } finally {
      setNameBusy(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "grid", placeItems: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 3, sm: 5 } }}>
      <Typography component="h1" variant="h4" gutterBottom>
        プロフィール
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        名前と写真は、コミュニティの投稿やコメントに表示されます。
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")} closeText="閉じる">
          {error}
        </Alert>
      )}

      <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3.5 }, mb: 3, borderRadius: 3 }}>
        <Typography component="h2" variant="h6" gutterBottom>
          プロフィール写真
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={3} alignItems={{ xs: "flex-start", sm: "center" }}>
          <Box sx={{ position: "relative" }}>
            <MemberAvatar name={name} src={avatarUrl} size={96} sx={{ fontSize: "2.2rem" }} />
            {photoBusy && (
              <CircularProgress size={96} thickness={2} sx={{ position: "absolute", inset: 0 }} aria-label="保存しています" />
            )}
          </Box>
          <Stack spacing={1.5}>
            <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
              <Button
                variant="contained"
                startIcon={<PhotoCamera />}
                onClick={() => fileInput.current?.click()}
                disabled={photoBusy}
              >
                写真を選ぶ
              </Button>
              {avatarUrl && (
                <Button
                  variant="outlined"
                  color="inherit"
                  startIcon={<DeleteOutline />}
                  onClick={onRemovePhoto}
                  disabled={photoBusy}
                >
                  写真を外す
                </Button>
              )}
            </Stack>
            <Typography variant="body2" color="text.secondary">
              写真はほかのメンバーにも見えます。顔写真でなくてもかまいません。真ん中を正方形に切り取って保存します。
            </Typography>
          </Stack>
        </Stack>
        <input
          ref={fileInput}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hidden
          onChange={onPickPhoto}
        />
      </Paper>

      <Paper variant="outlined" component="form" onSubmit={onSaveName} sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 3 }}>
        <Typography component="h2" variant="h6" gutterBottom>
          表示する名前
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ sm: "flex-start" }}>
          <TextField
            fullWidth
            label="名前"
            value={name}
            onChange={(e) => setName(e.target.value)}
            inputProps={{ maxLength: 100 }}
            helperText="ほかのメンバーにも見えます"
          />
          <Button type="submit" variant="contained" disabled={nameBusy} sx={{ minHeight: 56, flexShrink: 0, px: 3 }}>
            保存する
          </Button>
        </Stack>
      </Paper>

      <Snackbar
        open={Boolean(saved)}
        autoHideDuration={2500}
        onClose={() => setSaved("")}
        message={saved}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Container>
  );
};

export default ProfilePage;
