import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Paper,
  Alert,
  Grid,
  Fade,
  LinearProgress,
  Chip,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  CheckCircle,
  Error,
  Warning,
  Refresh,
  DragIndicator,
  CheckCircleOutline,
  Close,
  Check,
} from "@mui/icons-material";
import { SlideComponentProps } from "../../types/slide.types";

const shuffleArray = <T,>(array: T[]): T[] => {
  if (!array || array.length === 0) return [];

  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

interface DragDropItem {
  id: string | number;
  text: string;
  target: string;
}

interface DragDropContent {
  instruction?: string;
  items?: DragDropItem[];
}

interface UserAnswers {
  [itemText: string]: string;
}

interface CorrectAnswers {
  [itemText: string]: string;
}

export const DragDropSlide: React.FC<SlideComponentProps> = ({
  slide,
  interactiveAnswers,
  setInteractiveAnswers,
  showFeedback,
  validationResults,
  checkAnswer,
}) => {
  const [draggedItem, setDraggedItem] = useState<DragDropItem | null>(null);
  const [isDragOver, setIsDragOver] = useState<string | null>(null);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [autoResetTimer, setAutoResetTimer] = useState<NodeJS.Timeout | null>(
    null
  );
  const [isValidating, setIsValidating] = useState(false);
  const [localValidation, setLocalValidation] = useState<any>(null);
  const [forceUpdate, setForceUpdate] = useState(0);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const content = slide.content.content as DragDropContent;
  const slideId = `drag-drop-${slide.id}`;
  const userAnswer = (interactiveAnswers[slideId] as UserAnswers) || {};
  const showSlideFeeback = showFeedback[slideId];
  const validation = validationResults[slideId];

  const items = useMemo(() => {
    if (!content.items || !Array.isArray(content.items)) {
      console.warn("Invalid or missing items in drag-drop content");
      return [];
    }

    return content.items.filter(
      (item) =>
        item &&
        typeof item === "object" &&
        "id" in item &&
        "text" in item &&
        "target" in item &&
        item.text &&
        item.target
    );
  }, [content.items]);

  const correctAnswers = useMemo<CorrectAnswers>(() => {
    const answers: CorrectAnswers = {};
    items.forEach((item) => {
      const normalizedText = item.text.trim();
      const normalizedTarget = item.target.trim();
      answers[normalizedText] = normalizedTarget;
    });
    return answers;
  }, [items]);

  const shuffledItems = useMemo(() => {
    return shuffleArray(items);
  }, [items, resetTrigger]);

  const shuffledTargets = useMemo(() => {
    const targets = items.map((item) => ({
      id: item.id,
      target: item.target,
    }));
    return shuffleArray(targets);
  }, [items, resetTrigger]);

  useEffect(() => {
    return () => {
      if (autoResetTimer) {
        clearTimeout(autoResetTimer);
      }
    };
  }, [autoResetTimer]);

  useEffect(() => {
    if (validation && !localValidation) {
      setLocalValidation(validation);
      setForceUpdate((prev) => prev + 1);
    }
  }, [validation, showSlideFeeback]);

  useEffect(() => {
    if (autoResetTimer) {
      clearTimeout(autoResetTimer);
      setAutoResetTimer(null);
    }

    if (localValidation?.type === "error" && showSlideFeeback) {
      const timer = setTimeout(() => {
        handleReset();
        setIsValidating(false);
        setLocalValidation(null);
      }, 2000);

      setAutoResetTimer(timer);
    } else if (localValidation?.type === "success") {
      setIsValidating(false);

      const successTimer = setTimeout(() => {
        handleReset();
      }, 3000);

      setAutoResetTimer(successTimer);
    }
  }, [localValidation, showSlideFeeback]);

  const handleDragStart = useCallback(
    (e: React.DragEvent, item: DragDropItem) => {
      if (userAnswer[item.text] || isValidating) {
        e.preventDefault();
        return;
      }

      setDraggedItem(item);
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", JSON.stringify(item));

      const target = e.currentTarget as HTMLElement;
      target.style.opacity = "0.5";
    },
    [userAnswer, isValidating]
  );

  const handleDragEnd = useCallback((e: React.DragEvent) => {
    setDraggedItem(null);
    setIsDragOver(null);

    const target = e.currentTarget as HTMLElement;
    target.style.opacity = "1";
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  const handleDragEnter = useCallback(
    (e: React.DragEvent, target: string) => {
      e.preventDefault();
      if (!Object.values(userAnswer).includes(target) && !isValidating) {
        setIsDragOver(target);
      }
    },
    [userAnswer, isValidating]
  );

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;

    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
      setIsDragOver(null);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, target: string) => {
      e.preventDefault();
      setIsDragOver(null);

      if (isValidating) {
        setDraggedItem(null);
        return;
      }

      try {
        const draggedData = e.dataTransfer.getData("text/plain");
        const item = JSON.parse(draggedData) as DragDropItem;

        if (!item || !item.text) {
          console.error("Invalid dragged item data");
          return;
        }

        if (Object.values(userAnswer).includes(target)) {
          return;
        }

        const updatedAnswer = { ...userAnswer };

        delete updatedAnswer[item.text];

        updatedAnswer[item.text] = target;

        setInteractiveAnswers((prev) => ({
          ...prev,
          [slideId]: updatedAnswer,
        }));
      } catch (error) {
        console.error("Error handling drop:", error);
      }

      setDraggedItem(null);
    },
    [userAnswer, slideId, setInteractiveAnswers, correctAnswers, isValidating]
  );

  const handleCheckAnswer = useCallback(() => {
    if (items.length === 0) {
      console.error("No items available for validation");
      return;
    }

    setIsValidating(true);
    setLocalValidation(null);

    const correctAnswerForValidation = { ...correctAnswers };


    const userAnswerKeys = Object.keys(userAnswer);
    const expectedKeys = Object.keys(correctAnswerForValidation);


    let correctCount = 0;
    const detailedResults: string[] = [];

    expectedKeys.forEach((key) => {
      const userValue = userAnswer[key];
      const correctValue = correctAnswerForValidation[key];
      const isCorrect = userValue === correctValue;

      if (isCorrect) correctCount++;

      const status = isCorrect ? "✅ CORRECT" : "❌ WRONG";
      const result = `${key} -> "${userValue}" | Expected: "${correctValue}" | ${status}`;
      detailedResults.push(result);
    });

    const allCorrect = correctCount === expectedKeys.length;


    const localValidationResult = {
      type: allCorrect ? ("success" as const) : ("error" as const),
      message: allCorrect
        ? "正解です。すべての組み合わせが合っています。"
        : `${expectedKeys.length}個中${correctCount}個が正解です。もう一度やってみましょう。`,
      isValid: allCorrect,
    };

    setLocalValidation(localValidationResult);
    setIsValidating(false);

    try {
      checkAnswer(slideId, userAnswer, correctAnswerForValidation, "drag-drop");
    } catch (error) {
      console.error("Error calling parent checkAnswer:", error);
    }


    setForceUpdate((prev) => prev + 1);
  }, [items, userAnswer, slideId, checkAnswer, correctAnswers]);

  const handleReset = useCallback(() => {

    if (autoResetTimer) {
      clearTimeout(autoResetTimer);
      setAutoResetTimer(null);
    }

    setInteractiveAnswers((prev) => ({ ...prev, [slideId]: {} }));
    setDraggedItem(null);
    setIsDragOver(null);
    setIsValidating(false);
    setLocalValidation(null);
    setResetTrigger((prev) => prev + 1);
    setForceUpdate((prev) => prev + 1);
  }, [slideId, setInteractiveAnswers, autoResetTimer]);

  const handleRemoveMatch = useCallback(
    (itemText: string) => {
      if (isValidating) return;

      const updatedAnswer = { ...userAnswer };
      delete updatedAnswer[itemText];
      setInteractiveAnswers((prev) => ({
        ...prev,
        [slideId]: updatedAnswer,
      }));

    },
    [userAnswer, slideId, setInteractiveAnswers, isValidating]
  );

  const matchedCount = Object.keys(userAnswer).length;
  const totalCount = items.length;
  const isComplete = matchedCount === totalCount && totalCount > 0;
  const progressPercentage =
    totalCount > 0 ? (matchedCount / totalCount) * 100 : 0;

  if (items.length === 0) {
    return (
      <Box sx={{ padding: { xs: 2, md: 4 }, maxWidth: "900px", margin: "0 auto" }}>
        <Alert severity="error" sx={{ borderRadius: 2 }}>
          <Typography variant="h6">表示できません</Typography>
          <Typography>
            このスライドには、まだ項目が登録されていません。
          </Typography>
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{
      padding: { xs: 2, sm: 3, md: 4 },
      maxWidth: "900px",
      margin: "0 auto"
    }}>
      <Typography
        variant="h3"
        gutterBottom
        fontWeight={600}
        textAlign="center"
        sx={{ mb: { xs: 2, md: 3 } }}
      >
        {slide.content.title}
      </Typography>

      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          mb: { xs: 3, md: 4 },
          px: { xs: 1, sm: 0 }
        }}
      >
        {content.instruction ||
          "左の項目を、右の対応するものへドラッグしてください。"}
      </Typography>

      <Box sx={{ mb: { xs: 3, md: 4 } }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1,
          }}
        >
          <Typography
            variant={isMobile ? "body1" : "h6"}
            color="primary.main"
            fontWeight={600}
          >
            組み合わせた数：{matchedCount}/{totalCount}
          </Typography>
          <Chip
            label={`${Math.round(progressPercentage)}%`}
            color={isComplete ? "success" : "primary"}
            variant={isComplete ? "filled" : "outlined"}
            size={isMobile ? "small" : "medium"}
          />
        </Box>
        <LinearProgress
          variant="determinate"
          value={progressPercentage}
          sx={{
            height: { xs: 6, md: 8 },
            borderRadius: 4,
            bgcolor: "divider",
            "& .MuiLinearProgress-bar": {
              borderRadius: 4,
              bgcolor: isComplete ? "success.main" : "primary.main",
            },
          }}
        />
      </Box>

      {showSlideFeeback && localValidation && (
        <Fade in key={`${forceUpdate}-${localValidation.type}`}>
          <Alert
            severity={localValidation.type}
            sx={{
              mt: { xs: 2, md: 3 },
              borderRadius: 2,
              fontSize: { xs: "0.9rem", md: "1rem" }
            }}
            icon={
              localValidation.type === "success" ? (
                <CheckCircle />
              ) : localValidation.type === "error" ? (
                <Error />
              ) : (
                <Warning />
              )
            }
          >
            <Typography variant="body1" fontWeight={500}>
              {localValidation.message}
            </Typography>
            {localValidation.type === "error" && (
              <Typography variant="body2" sx={{ mt: 1, opacity: 0.8 }}>
                まもなく最初からやり直しになります。
              </Typography>
            )}
            {localValidation.type === "success" && (
              <Typography
                variant="body2"
                sx={{ mt: 1, opacity: 0.8 }}
              >
                まもなくリセットされます。もう一度練習できます。
              </Typography>
            )}
          </Alert>
        </Fade>
      )}

      <Grid container spacing={{ xs: 2, md: 4 }} sx={{ mb: { xs: 3, md: 4 } }}>
        <Grid size={{ xs: 6, md: 6 }}>
          <Paper sx={{
            p: { xs: 2, md: 3 },
            bgcolor: "background.default",
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            borderRadius: { xs: 2, md: 3 },
            height: '100%'
          }}>
            <Typography
              variant={isMobile ? "body1" : "h6"}
              gutterBottom
              textAlign="center"
              fontWeight={600}
              sx={{ mb: { xs: 1.5, md: 2 } }}
            >
              項目
            </Typography>
            <Stack spacing={{ xs: 1.5, md: 2 }}>
              {shuffledItems.map((item) => {
                const isMatched = !!userAnswer[item.text];
                const isDragging = draggedItem?.id === item.id;

                return (
                  <Paper
                    key={item.id}
                    draggable={!isMatched && !isValidating}
                    onDragStart={(e) => handleDragStart(e, item)}
                    onDragEnd={handleDragEnd}
                    sx={{
                      p: { xs: 1.5, sm: 2, md: 2.5 },
                      cursor: isMatched || isValidating ? "default" : "grab",
                      textAlign: "center",
                      backgroundColor: isMatched
                        ? "success.light"
                        : isDragging
                          ? "primary.light"
                          : "background.paper",
                      opacity: isDragging
                        ? 0.5
                        : isValidating && !isMatched
                          ? 0.6
                          : 1,
                      transition: "all 0.3s ease",
                      border: "2px solid",
                      borderColor: isMatched
                        ? "success.main"
                        : isDragging
                          ? "primary.main"
                          : "transparent",
                      transform: isDragging
                        ? "rotate(3deg) scale(0.98)"
                        : "none",
                      "&:hover": {
                        transform:
                          isMatched || isValidating
                            ? "none"
                            : isDragging
                              ? "rotate(3deg) scale(0.98)"
                              : isMobile ? "none" : "translateY(-2px)",
                        boxShadow: isMatched ? 1 : 3,
                      },
                      "&:active": {
                        cursor:
                          isMatched || isValidating ? "default" : "grabbing",
                      },
                      position: "relative",
                    }}
                  >
                    {!isMatched && !isValidating && !isMobile && (
                      <DragIndicator
                        sx={{
                          position: "absolute",
                          top: 8,
                          right: 8,
                          color: "text.disabled",
                          fontSize: "1rem",
                        }}
                      />
                    )}
                    <Typography
                      variant={isMobile ? "body1" : "h6"}
                      fontWeight={500}
                      sx={{
                        fontSize: { xs: "1.1rem", sm: "1.2rem", md: "1.4rem" },
                        wordBreak: "break-word"
                      }}
                    >
                      {item.text}
                    </Typography>
                    {isMatched && !isMobile && (
                      <Box
                        sx={{
                          mt: 1,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 1,
                        }}
                      >
                        <Typography
                          variant="body2"
                          color="success.dark"
                          sx={{ fontWeight: 500 }}
                        >
                          組み合わせ済み
                        </Typography>
                        {!isValidating && (
                          <Button
                            size="small"
                            onClick={() => handleRemoveMatch(item.text)}
                            aria-label="組み合わせを外す"
                            sx={{
                              minWidth: "auto",
                              p: 0.5,
                              color: "text.secondary",
                              "&:hover": { color: "error.main" },
                            }}
                          >
                            <Close fontSize="small" />
                          </Button>
                        )}
                      </Box>
                    )}
                    {isMatched && isMobile && (
                      <CheckCircleOutline
                        sx={{
                          position: 'absolute',
                          top: 4,
                          right: 4,
                          color: "success.main",
                          fontSize: "1rem"
                        }}
                      />
                    )}
                  </Paper>
                );
              })}
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 6, md: 6 }}>
          <Paper sx={{
            p: { xs: 2, md: 3 },
            bgcolor: "background.default",
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            borderRadius: { xs: 2, md: 3 },
            height: '100%'
          }}>
            <Typography
              variant={isMobile ? "body1" : "h6"}
              gutterBottom
              textAlign="center"
              fontWeight={600}
              sx={{ mb: { xs: 1.5, md: 2 } }}
            >
              対応するもの
            </Typography>
            <Stack spacing={{ xs: 1.5, md: 2 }}>
              {shuffledTargets.map((targetItem) => {
                const isMatched = Object.values(userAnswer).includes(
                  targetItem.target
                );
                const isDraggedOver = isDragOver === targetItem.target;
                const matchedItem = isMatched
                  ? Object.keys(userAnswer).find(
                    (key) => userAnswer[key] === targetItem.target
                  )
                  : null;

                return (
                  <Paper
                    key={`target-${targetItem.id}`}
                    onDragOver={!isValidating ? handleDragOver : undefined}
                    onDragEnter={
                      !isValidating
                        ? (e) => handleDragEnter(e, targetItem.target)
                        : undefined
                    }
                    onDragLeave={!isValidating ? handleDragLeave : undefined}
                    onDrop={
                      !isValidating
                        ? (e) => handleDrop(e, targetItem.target)
                        : undefined
                    }
                    sx={{
                      p: { xs: 1.5, sm: 2, md: 2.5 },
                      textAlign: "center",
                      border: "2px dashed",
                      borderColor: isMatched
                        ? "success.main"
                        : isDraggedOver && !isValidating
                          ? "primary.main"
                          : "divider",
                      backgroundColor: isMatched
                        ? "success.light"
                        : isDraggedOver && !isValidating
                          ? "primary.light"
                          : "background.paper",
                      minHeight: { xs: "60px", md: "70px" },
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.3s ease",
                      transform:
                        isDraggedOver && !isValidating ? "scale(1.03)" : "none",
                      opacity: isValidating ? 0.8 : 1,
                      "&:hover": {
                        borderColor: isMatched
                          ? "success.dark"
                          : !isValidating
                            ? "primary.main"
                            : "divider",
                        backgroundColor: isMatched
                          ? "success.light"
                          : !isValidating && !isMobile
                            ? "action.hover"
                            : "background.paper",
                      },
                      position: "relative",
                    }}
                  >
                    <Typography
                      variant={isMobile ? "body2" : "h6"}
                      fontWeight={500}
                      sx={{
                        fontSize: { xs: "0.95rem", sm: "1rem", md: "1.2rem" },
                        wordBreak: "break-word"
                      }}
                    >
                      {targetItem.target}
                    </Typography>
                    {isMatched && matchedItem && !isMobile && (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          mt: 0.5,
                        }}
                      >
                        <CheckCircleOutline
                          sx={{ color: "success.main", fontSize: "1rem" }}
                        />
                        <Typography
                          variant="caption"
                          color="success.dark"
                          fontWeight={500}
                        >
                          {matchedItem}
                        </Typography>
                      </Box>
                    )}
                    {isMatched && isMobile && (
                      <Typography
                        variant="caption"
                        sx={{
                          position: 'absolute',
                          bottom: 2,
                          fontSize: '0.7rem',
                          color: 'success.dark',
                          fontWeight: 600
                        }}
                      >
                        <Check sx={{ fontSize: "inherit" }} />
                      </Typography>
                    )}
                  </Paper>
                );
              })}
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        justifyContent="center"
      >
        <Button
          variant="outlined"
          size={isMobile ? "medium" : "large"}
          onClick={handleReset}
          disabled={isValidating}
          startIcon={<Refresh />}
          sx={{
            px: { xs: 3, md: 4 },
            py: { xs: 1, md: 2 },
            fontSize: { xs: "0.9rem", md: "1rem" },
            borderRadius: 3,
          }}
        >
          {localValidation?.type === "success"
            ? isMobile ? "リセット" : "もう一度練習する"
            : isMobile ? "リセット" : "シャッフルしてやり直す"}
        </Button>
        <Button
          variant="contained"
          size={isMobile ? "medium" : "large"}
          onClick={handleCheckAnswer}
          disabled={!isComplete || isValidating}
          startIcon={isComplete ? <CheckCircle /> : <CheckCircleOutline />}
          sx={{
            px: { xs: 4, md: 6 },
            py: { xs: 1, md: 2 },
            fontSize: { xs: "1rem", md: "1.1rem" },
            borderRadius: 3,
          }}
        >
          {isValidating
            ? "確認中…"
            : isComplete
              ? "答え合わせ"
              : `答え合わせ（${matchedCount}/${totalCount}）`}
        </Button>
      </Stack>
    </Box>
  );
};