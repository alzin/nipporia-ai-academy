import React, { useMemo } from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Alert,
  RadioGroup,
  FormControlLabel,
  Radio,
  Chip,
  Fade,
  Paper,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { CheckCircle, Error, Quiz as QuizIcon } from "@mui/icons-material";
import { SlideComponentProps } from "../../types/slide.types";

export const QuizSlide: React.FC<SlideComponentProps> = ({
  slide,
  interactiveAnswers,
  setInteractiveAnswers,
  showFeedback,
  validationResults,
  checkAnswer,
}) => {
  const theme = useTheme();
  const content = slide.content.content;
  const quizId = `quiz-${slide.id}`;
  const userAnswer = interactiveAnswers[quizId];
  const showQuizFeedback = showFeedback[quizId];
  const validation = validationResults[quizId];

  const isQuizCompleted = validation?.type === "success";
  const hasWrongAnswer = validation?.type === "error";

  const randomizedMapping = useMemo(() => {
    if (!content.options) return { shuffledOptions: [], indexMap: [] };

    const indices = content.options.map((_: string, index: number) => index);
    
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }

    const shuffledOptions = indices.map((originalIndex: number) => content.options![originalIndex]);
    
    return {
      shuffledOptions,
      indexMap: indices,
      reverseMap: indices.reduce((acc: Record<number, number>, originalIndex: number, displayIndex: number) => {
        acc[originalIndex] = displayIndex;
        return acc;
      }, {} as Record<number, number>)
    };
  }, [content.options, slide.id]);

  const getDisplayAnswer = (originalAnswer: number | number[] | undefined) => {
    if (originalAnswer === undefined) return originalAnswer;
    
    if (Array.isArray(originalAnswer)) {
      return originalAnswer.map((originalIndex: number) => randomizedMapping.reverseMap[originalIndex]);
    } else {
      return randomizedMapping.reverseMap[originalAnswer];
    }
  };

  const getOriginalAnswer = (displayAnswer: number | number[] | undefined) => {
    if (displayAnswer === undefined) return displayAnswer;
    
    if (Array.isArray(displayAnswer)) {
      return displayAnswer.map((displayIndex: number) => randomizedMapping.indexMap[displayIndex]);
    } else {
      return randomizedMapping.indexMap[displayAnswer];
    }
  };

  const displayUserAnswer = getDisplayAnswer(userAnswer);

  const isOptionWrong = (displayIndex: number) => {
    if (!hasWrongAnswer || !showQuizFeedback) return false;
    
    const originalIndex = randomizedMapping.indexMap[displayIndex];
    
    if (content.type === "single-choice") {
      return userAnswer === originalIndex && originalIndex !== content.correctAnswer;
    }
    
    if (content.type === "multiple-choice") {
      const correctAnswers = content.correctAnswers || [];
      const userAnswers = userAnswer || [];
      
      const userSelected = userAnswers.includes(originalIndex);
      const isCorrectAnswer = correctAnswers.includes(originalIndex);
      
      return userSelected && !isCorrectAnswer;
    }
    
    return false;
  };

  const isOptionCorrect = (displayIndex: number) => {
    return false;
  };

  const handleSingleChoiceAnswer = (displayAnswerIndex: string) => {
    const displayIndex = parseInt(displayAnswerIndex);
    const originalIndex = randomizedMapping.indexMap[displayIndex];
    
    setInteractiveAnswers((prev) => ({
      ...prev,
      [quizId]: originalIndex,
    }));
  };

  const handleMultipleChoiceAnswer = (
    displayAnswerIndex: number,
    isChecked: boolean
  ) => {
    const originalIndex = randomizedMapping.indexMap[displayAnswerIndex];
    
    setInteractiveAnswers((prev) => {
      const currentAnswers = prev[quizId] || [];
      let newAnswers;

      if (isChecked) {
        newAnswers = [...currentAnswers, originalIndex];
      } else {
        newAnswers = currentAnswers.filter(
          (index: number) => index !== originalIndex
        );
      }

      return {
        ...prev,
        [quizId]: newAnswers,
      };
    });
  };

  const handleCheckQuizAnswer = () => {
    if (content.type === "single-choice") {
      const correctAnswer = content.correctAnswer;
      checkAnswer(quizId, userAnswer, correctAnswer, "quiz");
    } else if (content.type === "multiple-choice") {
      const correctAnswers = content.correctAnswers || [];
      const userAnswers = userAnswer || [];
      const sortedUserAnswers = [...userAnswers].sort();
      const sortedCorrectAnswers = [...correctAnswers].sort();
      checkAnswer(quizId, sortedUserAnswers, sortedCorrectAnswers, "quiz");
    }
  };

  return (
    <Box sx={{ p: 4, maxWidth: 800, mx: "auto" }}>
      <Typography variant="h3" fontWeight={600} gutterBottom sx={{ mb: 3 }}>
        {slide.content.title || "クイズ"}
      </Typography>

      <Typography variant="h6" gutterBottom sx={{ mb: 4, lineHeight: 1.6 }}>
        {content.question}
      </Typography>

    {showQuizFeedback && validation && (
      <Fade in>
        <Alert
          severity={validation.type}
          sx={{
            mb: 3,
            borderRadius: 2,
            fontSize: "1rem",
            "& .MuiAlert-message": { fontSize: "1rem" },
          }}
          icon={validation.type === "success" ? <CheckCircle /> : <Error />}
        >
          <Typography 
            variant="body1" 
            sx={{ 
              fontWeight: 500,
              color: "inherit",
            }}
          >
            {validation.message}
          </Typography>
          {content.explanation && validation.type === "success" && (
            <Typography 
              variant="body2" 
              sx={{ 
                mt: 1, 
                opacity: 0.9,
                color: "inherit",
              }}
            >
              解説：{content.explanation}
            </Typography>
          )}
        </Alert>
      </Fade>
    )}

      {content.type === "single-choice" && (
        <RadioGroup
          value={displayUserAnswer?.toString() || ""}
          onChange={(e) => handleSingleChoiceAnswer(e.target.value)}
        >
          {randomizedMapping.shuffledOptions?.map((option: string, displayIndex: number) => {
            const isSelected = displayUserAnswer === displayIndex;
            const isWrong = isOptionWrong(displayIndex);
            const isCorrect = isOptionCorrect(displayIndex);
            
            let borderColor = "divider";
            let backgroundColor = "background.paper";
            let textColor = "text.primary";
            
            if (showQuizFeedback && isCorrect) {
              borderColor = "success.main";
              backgroundColor = "success.50";
            } else if (isWrong) {
              borderColor = "error.main";
              backgroundColor = "error.50";
              textColor = "error.main";
            } else if (isSelected) {
              borderColor = "primary.main";
              backgroundColor = "primary.50";
            }

            return (
              <FormControlLabel
                key={displayIndex}
                value={displayIndex.toString()}
                control={<Radio color="primary" />}
                label={
                  <Typography
                    variant="body1"
                    sx={{ 
                      fontSize: "1.1rem", 
                      py: 0.5,
                      color: textColor,
                      fontWeight: isWrong ? 500 : 400
                    }}
                  >
                    {option}
                  </Typography>
                }
                sx={{
                  mb: 2,
                  p: 1,
                  borderRadius: 2,
                  border: "2px solid",
                  borderColor: borderColor,
                  backgroundColor: backgroundColor,
                  "&:hover": {
                    bgcolor: isWrong ? "error.100" : "action.hover",
                    borderColor: isWrong ? "error.main" : "primary.light",
                  },
                  transition: "all 0.2s ease",
                  width: "100%",
                  ml: 0,
                  mr: 0,
                }}
              />
            );
          })}
        </RadioGroup>
      )}

      {content.type === "multiple-choice" && (
        <Box>
          <Typography
            variant="body2"
            color="primary.main"
            sx={{ mb: 2, fontWeight: 500 }}
          >
            正しいものをすべて選んでください
          </Typography>
          {randomizedMapping.shuffledOptions?.map((option: string, displayIndex: number) => {
            const isChecked = (displayUserAnswer || []).includes(displayIndex);
            const isWrong = isOptionWrong(displayIndex);
            const isCorrect = isOptionCorrect(displayIndex);

            let borderColor = "divider";
            let backgroundColor = "background.paper";
            let textColor = "text.primary";
            
            if (showQuizFeedback && isCorrect) {
              borderColor = "success.main";
              backgroundColor = "success.50";
            } else if (isWrong) {
              borderColor = "error.main";
              backgroundColor = "error.50";
              textColor = "error.main";
            } else if (isChecked) {
              borderColor = "primary.main";
              backgroundColor = "primary.50";
            }

            return (
              <FormControlLabel
                key={displayIndex}
                control={
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={(e) =>
                      handleMultipleChoiceAnswer(displayIndex, e.target.checked)
                    }
                    style={{
                      width: 20,
                      height: 20,
                      accentColor: isWrong ? theme.palette.error.main : theme.palette.primary.main,
                      cursor: "pointer",
                      marginRight: "12px",
                    }}
                  />
                }
                label={
                  <Typography
                    variant="body1"
                    sx={{ 
                      fontSize: "1.1rem", 
                      py: 0.5,
                      color: textColor,
                      fontWeight: isWrong ? 500 : 400
                    }}
                  >
                    {option}
                  </Typography>
                }
                sx={{
                  mb: 2,
                  p: 2,
                  borderRadius: 2,
                  border: "2px solid",
                  borderColor: borderColor,
                  backgroundColor: backgroundColor,
                  "&:hover": {
                    bgcolor: isWrong ? "error.100" : "action.hover",
                    borderColor: isWrong ? "error.main" : "primary.light",
                  },
                  transition: "all 0.2s ease",
                  width: "100%",
                  ml: 0,
                  mr: 0,
                  display: "flex",
                  alignItems: "center",
                }}
              />
            );
          })}
        </Box>
      )}

      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
        <Button
          variant="contained"
          size="large"
          onClick={handleCheckQuizAnswer}
          color={isQuizCompleted ? "success" : "primary"}
          disabled={
            isQuizCompleted ||
            (content.type === "single-choice"
              ? typeof userAnswer !== "number"
              : content.type === "multiple-choice" &&
                (!userAnswer || userAnswer.length === 0))
          }
          sx={{
            px: 4,
            py: 1.5,
            width: "100%",
            fontSize: "1.1rem",
            borderRadius: 3,
          }}
        >
          {isQuizCompleted ? "正解です" : "答え合わせ"}
          {content.type === "multiple-choice" &&
            userAnswer &&
            !isQuizCompleted && (
              <Chip
                label={`${userAnswer.length}個を選択中`}
                size="small"
                sx={{ ml: 2, bgcolor: "rgba(255,255,255,0.2)", color: "inherit" }}
              />
            )}
        </Button>
      </Stack>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        {content.type === "single-choice"
          ? "答えを1つ選ぶ問題です"
          : "当てはまるものをすべて選ぶ問題です"}
      </Typography>

    </Box>
  );
};