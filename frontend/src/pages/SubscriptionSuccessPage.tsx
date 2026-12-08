import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  CircularProgress,
  Stack,
  Card,
  CardContent,
} from "@mui/material";
import { CheckCircle, ErrorOutline, Home, School } from "@mui/icons-material";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";
import { getPlanName } from "../utils/plans";
import { trackPurchase } from "../utils/analytics";


const PROCESSED_SESSIONS_KEY = "processed_payment_sessions";

const getProcessedSessions = (): string[] => {
  try {
    const stored = sessionStorage.getItem(PROCESSED_SESSIONS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const markSessionAsProcessed = (sessionId: string): void => {
  const sessions = getProcessedSessions();
  if (!sessions.includes(sessionId)) {
    sessions.push(sessionId);
    sessionStorage.setItem(PROCESSED_SESSIONS_KEY, JSON.stringify(sessions));
  }
};

const isSessionProcessed = (sessionId: string): boolean => {
  return getProcessedSessions().includes(sessionId);
};

export const SubscriptionSuccessPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [processed, setProcessed] = useState(false);
  const [planName, setPlanName] = useState<string | null>(null);

  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    window.history.replaceState(null, "", window.location.href);

    const handlePopState = () => {
      navigate("/dashboard", { replace: true });
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [navigate]);

  useEffect(() => {
    const verifySession = async () => {
      if (!sessionId) {
        setError("お支払いの情報が見つかりませんでした。");
        setLoading(false);
        return;
      }

      if (isSessionProcessed(sessionId)) {
        navigate("/dashboard", { replace: true });
        return;
      }

      if (processed) return;

      try {
        const response = await api.post("/payment/verify-checkout-session", {
          sessionId,
        });

        if (
          response.data.status === "paid" &&
          response.data.transactionDetails
        ) {
          const { transactionDetails, isFirstEverPaid } = response.data;

          setPlanName(getPlanName(transactionDetails.plan));

          const currency = (transactionDetails.currency || "JPY").toUpperCase();
          const value =
            currency === "JPY"
              ? transactionDetails.value
              : transactionDetails.value / 100;

          if (
            !transactionDetails.isTrial &&
            isFirstEverPaid &&
            transactionDetails.transactionId
          ) {
            trackPurchase({
              transactionId: transactionDetails.transactionId,
              value,
              currency,
              plan: transactionDetails.plan,
              name: transactionDetails.name,
            });
          }
        }

        setProcessed(true);

        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("時間をおいて、もう一度お試しください。");
        setLoading(false);
      }
    };

    verifySession();

    return () => {
      if (sessionId) {
        markSessionAsProcessed(sessionId);
      }
    };
  }, [sessionId, processed, navigate]);

  if (loading) {
    return (
      <Box
        role="status"
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          bgcolor: "background.default",
          px: 2,
        }}
      >
        <CircularProgress />
        <Typography variant="body1" color="text.secondary">
          お支払いを確認しています…
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.default",
          py: 4,
        }}
      >
        <Container maxWidth="sm">
          <Card>
            <CardContent sx={{ p: { xs: 3, md: 4 }, textAlign: "center" }}>
              <ErrorOutline
                aria-hidden
                sx={{ fontSize: 48, color: "error.main", mb: 1 }}
              />
              <Typography variant="h5" component="h1" gutterBottom>
                お支払いを確認できませんでした
              </Typography>
              <Typography variant="body1" color="text.secondary" gutterBottom>
                {error}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                お支払いが済んでいる場合は、確認のメールが届きます。
              </Typography>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                justifyContent="center"
              >
                <Button
                  variant="outlined"
                  onClick={() => navigate("/dashboard", { replace: true })}
                >
                  ホームへ
                </Button>
                <Button
                  variant="contained"
                  onClick={() => navigate("/subscription", { replace: true })}
                >
                  もう一度試す
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        bgcolor: "background.default",
        py: { xs: 4, md: 8 },
      }}
    >
      <Container maxWidth="sm">
        <Card>
          <CardContent sx={{ p: { xs: 3, md: 5 }, textAlign: "center" }}>
            <CheckCircle
              aria-hidden
              sx={{ fontSize: 56, color: "success.main", mb: 1.5 }}
            />
            <Typography variant="h4" component="h1" gutterBottom>
              メンバー登録が済みました
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              {planName ?? "サブスクリプション"}が有効になりました。すべてのレッスンを見られます。コミュニティへの投稿もできます。
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                variant="contained"
                size="large"
                startIcon={<School aria-hidden />}
                onClick={() => navigate("/classroom", { replace: true })}
                fullWidth
              >
                講座を見る
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<Home aria-hidden />}
                onClick={() => navigate("/dashboard", { replace: true })}
                fullWidth
              >
                ホームへ
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};
