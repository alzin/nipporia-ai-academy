import React, { useEffect } from "react";
import { Alert, Box, Button, Container, Link as MuiLink, Skeleton, Stack, Typography } from "@mui/material";
import { AccessTime, OndemandVideoOutlined, PlayArrow, SignalCellularAlt } from "@mui/icons-material";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { colors } from "../theme/theme";
import { selectIsMember } from "../store/slices/authSlice";
import { useCourseOverview } from "../hooks/useCourseOverview";
import { formatTotalLength } from "../utils/duration";
import { CourseCover } from "../components/common/CourseCover";
import { CheckList, CourseSection, DotList } from "../components/course-overview/CourseSection";
import { CourseOutline } from "../components/course-overview/CourseOutline";
import { CourseFactsCard } from "../components/course-overview/CourseFactsCard";
import { CertificatePanel } from "../components/certificate/CertificatePanel";

const SITE_TITLE = "Nipporia AI Academy";

const HeroBadge: React.FC<{ icon: React.ReactElement; children: React.ReactNode }> = ({ icon, children }) => (
  <Stack
    direction="row"
    alignItems="center"
    spacing={0.75}
    sx={{
      px: 1.5,
      py: 0.5,
      borderRadius: 999,
      bgcolor: colors.card,
      border: `1px solid ${colors.lineStrong}`,
      color: colors.navy,
      "& svg": { fontSize: 18 },
    }}
  >
    {icon}
    <Typography variant="body2" component="span" fontWeight={700}>
      {children}
    </Typography>
  </Stack>
);

const OverviewSkeleton = () => (
  <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }} role="status" aria-label="読み込み中…">
    <Stack direction={{ xs: "column", md: "row" }} spacing={{ xs: 3, md: 6 }}>
      <Box sx={{ flex: 1 }}>
        <Skeleton width="40%" />
        <Skeleton height={56} />
        <Skeleton height={56} width="70%" />
        <Skeleton />
        <Skeleton width="80%" />
      </Box>
      <Skeleton variant="rounded" sx={{ flex: 1, aspectRatio: "16 / 9", height: "auto" }} />
    </Stack>
    <Skeleton variant="rounded" height={260} sx={{ mt: 5 }} />
  </Container>
);

export const CourseOverviewPage: React.FC = () => {
  const { courseId } = useParams();
  const isMember = useSelector(selectIsMember);
  const { course, lessons, loading, error, isAuthenticated } = useCourseOverview(courseId);

  useEffect(() => {
    if (!course?.title) return;
    document.title = `${course.title} | ${SITE_TITLE}`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [course?.title]);

  if (loading) return <OverviewSkeleton />;

  if (error || !course) {
    return (
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error || "講座が見つかりませんでした。"}
        </Alert>
        <Button component={Link} to="/classroom" variant="outlined">
          講座一覧へ戻る
        </Button>
      </Container>
    );
  }

  const overview = course.overview;
  const learnPath = `/classroom/course/${course.id}/learn`;
  const totalLength = formatTotalLength(lessons.reduce((sum, l) => sum + (l.durationSeconds || 0), 0));
  const completedCount = lessons.filter((l) => l.isCompleted).length;
  const freeLessons = lessons.filter((l) => l.isFree);
  const allDone = lessons.length > 0 && completedCount === lessons.length;
  const about = overview?.about?.length ? overview.about : [course.description].filter(Boolean);

  const startLabel = allDone
    ? "もう一度見る"
    : completedCount > 0
      ? "続きから見る"
      : isMember || freeLessons.length === 0
        ? "講座を始める"
        : "無料の回を見る";

  const actions = (
    <>
      <Button component={Link} to={learnPath} variant="contained" size="large" startIcon={<PlayArrow />}>
        {startLabel}
      </Button>
      {!isMember && (
        <Button component={Link} to={isAuthenticated ? "/subscription" : "/register"} variant="outlined" size="large">
          {isAuthenticated ? "メンバーになって全部見る" : "無料で登録"}
        </Button>
      )}
    </>
  );

  return (
    <Box>
      <Box sx={{ bgcolor: colors.yellowSoft, borderBottom: `1px solid ${colors.line}` }}>
        <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
          <Stack component="nav" aria-label="現在の場所" direction="row" spacing={1} sx={{ mb: { xs: 2, md: 3 } }}>
            <MuiLink component={Link} to="/classroom" variant="body2" color="inherit" underline="always">
              講座一覧
            </MuiLink>
            <Typography variant="body2" aria-hidden>
              /
            </Typography>
            <Typography variant="body2" color="text.secondary" noWrap aria-current="page">
              {course.title}
            </Typography>
          </Stack>

          <Box
            sx={{
              display: "grid",
              gap: { xs: 3, md: 6 },
              alignItems: "center",
              gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) minmax(0, 1.1fr)" },
            }}
          >
            <Box>
              <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 2 }}>
                {overview?.level && <HeroBadge icon={<SignalCellularAlt />}>{overview.level}</HeroBadge>}
                {totalLength && <HeroBadge icon={<AccessTime />}>{totalLength}</HeroBadge>}
                <HeroBadge icon={<OndemandVideoOutlined />}>全{lessons.length}回</HeroBadge>
              </Stack>
              <Typography variant="h1" sx={{ color: colors.navy, mb: 2, overflowWrap: "anywhere" }}>
                {course.title}
              </Typography>
              <Typography sx={{ mb: 3 }}>{course.description}</Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                {actions}
              </Stack>
            </Box>
            <CourseCover
              src={course.coverImageUrl}
              title={course.title}
              eager
              sx={{
                order: { xs: -1, md: 0 },
                borderRadius: "14px",
                border: `1px solid ${colors.lineStrong}`,
              }}
            />
          </Box>
        </Container>
      </Box>

      <Box
        component="nav"
        aria-label="ページ内の移動"
        sx={{
          position: "sticky",
          top: 64,
          zIndex: 10,
          bgcolor: colors.card,
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <Container maxWidth="lg">
          <Stack direction="row" spacing={1}>
            <Button href="#overview" color="inherit">
              概要
            </Button>
            <Button href="#outline" color="inherit">
              レッスン一覧
            </Button>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        {isAuthenticated && allDone && (
          <Box sx={{ mb: { xs: 3, md: 4 } }}>
            <CertificatePanel courseId={course.id} />
          </Box>
        )}

        <Box
          sx={{
            display: "grid",
            gap: { xs: 3, md: 4 },
            alignItems: "start",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) 340px" },
          }}
        >
          <Stack spacing={3} id="overview" sx={{ minWidth: 0, scrollMarginTop: "136px" }}>
            {!!overview?.outcomes?.length && (
              <CourseSection title="この講座でできるようになること">
                <CheckList items={overview.outcomes} columns />
              </CourseSection>
            )}

            {about.length > 0 && (
              <CourseSection title="この講座について">
                <Stack spacing={2}>
                  {about.map((paragraph) => (
                    <Typography key={paragraph}>{paragraph}</Typography>
                  ))}
                </Stack>
                {!!overview?.topics?.length && (
                  <>
                    <Typography variant="h6" component="h3" sx={{ mt: 3, mb: 1.5 }}>
                      動画で見ていくこと
                    </Typography>
                    <DotList items={overview.topics} />
                  </>
                )}
              </CourseSection>
            )}

            {!!overview?.audience?.length && (
              <CourseSection title="こんな人に向いています">
                <CheckList items={overview.audience} />
              </CourseSection>
            )}

            <CourseSection id="outline" title="レッスン一覧">
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {[
                  `全${lessons.length}回`,
                  totalLength,
                  !isMember && freeLessons.length > 0 ? `${freeLessons.length}回分は無料` : "",
                ]
                  .filter(Boolean)
                  .join("・")}
              </Typography>
              <CourseOutline courseId={course.id} lessons={lessons} isMember={isMember} />
            </CourseSection>
          </Stack>

          <Box
            sx={{
              position: { md: "sticky" },
              top: { md: 132 },
              order: { xs: -1, md: 0 },
              maxHeight: { md: "calc(100vh - 152px)" },
              overflowY: { md: "auto" },
            }}
          >
            <CourseFactsCard
              title={course.title}
              level={overview?.level}
              totalLength={totalLength}
              lessonCount={lessons.length}
              freeCount={isMember ? 0 : freeLessons.length}
              hasCaptions={!!overview?.hasCaptions}
              updatedOn={overview?.contentUpdatedOn}
              requirements={overview?.requirements ?? []}
              completedCount={completedCount}
              showProgress={isAuthenticated && completedCount > 0}
              actions={actions}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
