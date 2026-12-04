// frontend/src/components/common/CampaignBanner.tsx
// The Christmas campaign, shown to visitors who are not members yet: a red strip under the
// navbar ("strip") and a larger box on the plan page ("card"). Both count down to the end and
// disappear by themselves after CAMPAIGN.endsAt. Snow and the gift wiggle are skipped when the
// visitor's system asks for reduced motion.
import React, { useEffect, useMemo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { CardGiftcard, ArrowForward } from "@mui/icons-material";
import { CAMPAIGN, isCampaignActive } from "../../utils/campaign";
import { colors } from "../../theme/theme";

const two = (n: number) => String(n).padStart(2, "0");

/** 「21日 05:12:33」, or 「本日まで 05:12:33」 on the last day; null once it has ended. */
export const useCampaignCountdown = (): string | null => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!isCampaignActive()) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const ms = CAMPAIGN.endsAt.getTime() - now;
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const time = `${two(Math.floor((s % 86400) / 3600))}:${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}`;
  return d > 0 ? `${d}日 ${time}` : `本日まで ${time}`;
};

const RED = "linear-gradient(110deg,#A8250B,#CC3D0A 40%,#D9480F 55%,#CC3D0A 75%,#A8250B)";

const motionSx = {
  "@keyframes campaignFall": {
    from: { transform: "translate(0,0)" },
    to: { transform: "translate(14px,var(--fall))" },
  },
  "@keyframes campaignWiggle": {
    "0%, 58%, 100%": { transform: "rotate(0)" },
    "64%": { transform: "rotate(-16deg)" },
    "70%": { transform: "rotate(13deg)" },
    "76%": { transform: "rotate(-8deg)" },
    "82%": { transform: "rotate(4deg)" },
  },
  "@keyframes campaignShine": {
    "0%, 70%": { left: "-60%" },
    "100%": { left: "130%" },
  },
  "@media (prefers-reduced-motion: reduce)": {
    "& .flake, &::after": { display: "none" },
    "& .gift": { animation: "none" },
  },
} as const;

const Snow: React.FC<{ count: number; fall: number }> = ({ count, fall }) => {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        opacity: 0.35 + Math.random() * 0.5,
        duration: 3 + Math.random() * 4,
        delay: Math.random() * 6,
      })),
    [count],
  );
  return (
    <>
      {flakes.map((f, i) => (
        <Box
          key={i}
          component="i"
          className="flake"
          aria-hidden
          style={{ ["--fall" as string]: `${fall}px` }}
          sx={{
            position: "absolute",
            top: -10,
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            borderRadius: "50%",
            bgcolor: "#fff",
            opacity: f.opacity,
            pointerEvents: "none",
            animation: `campaignFall ${f.duration}s linear -${f.delay}s infinite`,
          }}
        />
      ))}
    </>
  );
};

const Gift: React.FC<{ size: number }> = ({ size }) => (
  <CardGiftcard
    className="gift"
    aria-hidden
    sx={{
      fontSize: size,
      color: colors.yellow,
      flexShrink: 0,
      transformOrigin: "50% 85%",
      animation: "campaignWiggle 2.6s ease-in-out infinite",
    }}
  />
);

const Countdown: React.FC<{ value: string }> = ({ value }) => (
  <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, whiteSpace: "nowrap" }}>
    終了まで あと
    <Box
      component="span"
      sx={{
        fontVariantNumeric: "tabular-nums",
        fontWeight: 800,
        letterSpacing: ".02em",
        px: 1,
        borderRadius: "6px",
        bgcolor: "rgba(0,0,0,.24)",
        color: colors.yellow,
      }}
    >
      {value}
    </Box>
  </Box>
);

interface Props {
  variant: "strip" | "card";
  /** Where the strip leads (the plan page for members-to-be, sign-up for guests). */
  to?: string;
}

export const CampaignBanner: React.FC<Props> = ({ variant, to }) => {
  const countdown = useCampaignCountdown();
  if (!countdown) return null;

  if (variant === "strip") {
    return (
      <Box
        component={to ? RouterLink : "div"}
        {...(to ? { to } : {})}
        aria-label={`${CAMPAIGN.name}：最初のお支払いが半額。${CAMPAIGN.endLabel}まで`}
        sx={{
          ...motionSx,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          columnGap: 1.75,
          rowGap: 0.25,
          minHeight: 42,
          px: 1.5,
          py: 0.75,
          background: RED,
          color: "#fff",
          textDecoration: "none",
          fontSize: { xs: 13, sm: 14 },
          fontWeight: 700,
          lineHeight: 1.45,
          textAlign: "center",
          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: "-60%",
            width: "35%",
            height: "100%",
            background: "linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent)",
            transform: "skewX(-20deg)",
            animation: "campaignShine 5s ease-in-out infinite",
            pointerEvents: "none",
          },
          "&:hover .go": { color: colors.yellow },
          "&:focus-visible": { outline: `3px solid ${colors.yellow}`, outlineOffset: -3 },
        }}
      >
        <Snow count={14} fall={64} />
        <Box component="span" sx={{ position: "relative", zIndex: 1, display: "inline-flex", alignItems: "center", gap: 1 }}>
          <Gift size={20} />
          <span>
            {CAMPAIGN.name}　最初のお支払いが
            <Box component="b" sx={{ color: colors.yellow, fontWeight: 900 }}>半額</Box>
          </span>
        </Box>
        <Box component="span" sx={{ position: "relative", zIndex: 1 }}>
          <Countdown value={countdown} />
        </Box>
        {to && (
          <Box
            component="span"
            className="go"
            sx={{
              position: "relative",
              zIndex: 1,
              display: { xs: "none", sm: "inline-flex" },
              alignItems: "center",
              gap: 0.25,
              textDecoration: "underline",
              textUnderlineOffset: 3,
              whiteSpace: "nowrap",
            }}
          >
            プランを見る
            <ArrowForward aria-hidden sx={{ fontSize: 16 }} />
          </Box>
        )}
      </Box>
    );
  }

  return (
    <Box
      component="aside"
      aria-label={CAMPAIGN.name}
      sx={{
        ...motionSx,
        position: "relative",
        overflow: "hidden",
        mb: 3,
        px: { xs: 2, md: 3 },
        py: { xs: 2, md: 2.5 },
        borderRadius: 3,
        background: RED,
        color: "#fff",
        textAlign: "center",
        boxShadow: "0 14px 28px -16px rgba(169,50,10,.7)",
      }}
    >
      <Snow count={12} fall={150} />
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1 }}>
          <Gift size={24} />
          <Typography component="p" sx={{ fontWeight: 900, fontSize: { xs: 18, md: 20 }, color: colors.yellow }}>
            {CAMPAIGN.name}
          </Typography>
        </Box>
        <Typography component="p" sx={{ color: "#fff", mt: 0.5, fontWeight: 700 }}>
          <span style={{ whiteSpace: "nowrap" }}>{CAMPAIGN.endLabel}までに申し込むと、</span>
          <span style={{ whiteSpace: "nowrap" }}>最初のお支払いが半額になります。</span>
        </Typography>
        <Box sx={{ mt: 1, fontWeight: 700 }}>
          <Countdown value={countdown} />
        </Box>
      </Box>
    </Box>
  );
};
