import React, { useEffect, useRef, useState } from "react";
import { Alert, Box, Button, Container, Skeleton, Snackbar, Stack, Typography } from "@mui/material";
import { Download, Link as LinkIcon } from "@mui/icons-material";
import { Link, useParams } from "react-router-dom";
import { CertificateImage } from "../components/certificate/CertificateImage";
import { Certificate, certificateService } from "../services/certificateService";
import { formatIssuedDate } from "../utils/certificateImage";

const SITE_TITLE = "Nipporia AI Academy";

export const CertificatePage: React.FC = () => {
  const { certificateId } = useParams();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "missing" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!certificateId) return;
    let active = true;
    setStatus("loading");
    certificateService
      .byId(certificateId)
      .then((item) => {
        if (!active) return;
        setCertificate(item);
        setStatus("ready");
      })
      .catch((err) => active && setStatus(err?.response?.status === 404 ? "missing" : "error"));
    return () => {
      active = false;
    };
  }, [certificateId]);

  useEffect(() => {
    document.title = `修了証 | ${SITE_TITLE}`;
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => {
      document.title = SITE_TITLE;
      robots.remove();
    };
  }, []);

  const onDownload = () => {
    canvasRef.current?.toBlob((blob) => {
      if (!blob || !certificate) {
        setMessage("画像を保存できませんでした");
        return;
      }
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `certificate-${certificate.id}.png`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/certificate/${certificate?.id}`);
      setMessage("リンクをコピーしました");
    } catch {
      setMessage("コピーできませんでした。アドレス欄からコピーしてください");
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography component="h1" variant="h4" sx={{ mb: 1 }}>
        修了証
      </Typography>

      {status === "loading" && <Skeleton variant="rounded" sx={{ width: "100%", height: "auto", aspectRatio: "2000 / 1414" }} />}

      {status === "missing" && (
        <Alert severity="warning">この番号の修了証は見つかりませんでした。番号かリンクを確かめてください。</Alert>
      )}

      {status === "error" && (
        <Alert severity="error">修了証を読み込めませんでした。ページを開き直してください。</Alert>
      )}

      {status === "ready" && certificate && (
        <>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Nipporia AI Academy が {formatIssuedDate(certificate.issuedAt)} に発行した修了証です。
          </Typography>
          <CertificateImage certificate={certificate} canvasRef={canvasRef} />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 3 }}>
            <Button variant="contained" size="large" startIcon={<Download />} onClick={onDownload}>
              画像で保存する
            </Button>
            <Button variant="outlined" size="large" startIcon={<LinkIcon />} onClick={onCopy}>
              リンクをコピーする
            </Button>
          </Stack>
          <Box sx={{ mt: 3 }}>
            <Button component={Link} to={`/classroom/course/${certificate.courseId}`}>
              この講座の内容を見る
            </Button>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            講座のレッスンをすべて修了した人に、Nipporia が発行しています。国家資格や、Anthropic の認定資格ではありません。
          </Typography>
        </>
      )}

      <Snackbar
        open={Boolean(message)}
        autoHideDuration={2500}
        onClose={() => setMessage("")}
        message={message}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Container>
  );
};
