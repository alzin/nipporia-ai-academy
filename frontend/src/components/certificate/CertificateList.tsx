import React, { useEffect, useState } from "react";
import { Alert, Button, Paper, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { Certificate, certificateService } from "../../services/certificateService";
import { formatIssuedDate } from "../../utils/certificateImage";

export const CertificateList: React.FC = () => {
  const [items, setItems] = useState<Certificate[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    certificateService
      .mine()
      .then((list) => active && setItems(list))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, []);

  if (!items && !failed) return null;

  return (
    <Paper variant="outlined" component="section" sx={{ p: { xs: 2.5, sm: 3.5 }, mt: 3, borderRadius: 3 }}>
      <Typography component="h2" variant="h6" gutterBottom>
        修了証
      </Typography>
      {failed && <Alert severity="error">修了証を読み込めませんでした。ページを開き直してください。</Alert>}
      {items?.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          講座のレッスンをすべて完了にすると、その講座のページで修了証を受け取れます。
        </Typography>
      )}
      <Stack spacing={1.5}>
        {items?.map((item) => (
          <Stack
            key={item.id}
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            alignItems={{ sm: "center" }}
            justifyContent="space-between"
          >
            <Stack>
              <Typography fontWeight={700}>{item.courseTitle}</Typography>
              <Typography variant="body2" color="text.secondary">
                {formatIssuedDate(item.issuedAt)}
              </Typography>
            </Stack>
            <Button component={Link} to={`/certificate/${item.id}`} variant="outlined" sx={{ flexShrink: 0 }}>
              修了証を見る
            </Button>
          </Stack>
        ))}
      </Stack>
    </Paper>
  );
};
