import { useEffect, useRef, useState } from "react";
import { Slide, ValidationResult } from "../types/slide.types";
import confetti from 'canvas-confetti';
import { validateAnswer } from "../utils/validation";

export const useInteractiveSlides = (slides: Slide[], onComplete: () => void) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [slideProgress, setSlideProgress] = useState<Set<number>>(new Set());
  const [interactiveAnswers, setInteractiveAnswers] = useState<Record<string, any>>({});
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({});
  const [validationResults, setValidationResults] = useState<Record<string, ValidationResult>>({});

  const [quizCompletionStatus, setQuizCompletionStatus] = useState<Record<string, boolean>>({});

  const progressionTimers = useRef<Record<string, NodeJS.Timeout>>({});

  const containerRef = useRef<HTMLDivElement>(null);

  const slide = slides[currentSlide];
  const progress = ((currentSlide + 1) / slides.length) * 100;
  const isLastSlide = currentSlide === slides.length - 1;

  useEffect(() => {
    return () => {
      Object.values(progressionTimers.current).forEach(timer => clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    if (slide) {
      const shouldMarkProgressed = !isQuizSlide(slide) || isQuizCompleted(currentSlide);

      if (shouldMarkProgressed) {
        setSlideProgress(prev => new Set(prev).add(currentSlide));
      }
    }
  }, [currentSlide, slide, quizCompletionStatus]);

  const isQuizSlide = (slide: Slide) => {
    return slide.content.type === 'quiz';
  };

  const isQuizCompleted = (slideIndex: number) => {
    const slideAtIndex = slides[slideIndex];
    if (!isQuizSlide(slideAtIndex)) return true;

    const slideId = getSlideId(slideAtIndex);
    return quizCompletionStatus[slideId] === true;
  };

  const getSlideId = (slide: Slide) => {
    if (slide.content.type === 'quiz') {
      return `quiz-${slide.id}`;
    } else if (slide.content.type === 'interactive') {
      const interactiveContent = slide.content.content;
      return `${interactiveContent.type}-${slide.id}`;
    }
    return slide.id;
  };

  const canNavigateToNext = () => {
    if (isQuizSlide(slide)) {
      return isQuizCompleted(currentSlide);
    }
    return true;
  };

  const handleNext = () => {
    if (!isLastSlide) {
      if (!canNavigateToNext()) {
        const slideId = getSlideId(slide);
        setValidationResults(prev => ({
          ...prev,
          [slideId]: {
            isValid: false,
            message: 'このクイズに正解すると、次のスライドに進めます。',
            type: 'warning'
          }
        }));
        setShowFeedback(prev => ({
          ...prev,
          [slideId]: true
        }));

        setTimeout(() => {
          setShowFeedback(prev => ({
            ...prev,
            [slideId]: false
          }));
        }, 3000);

        return;
      }

      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleComplete = () => {
    let allQuizzesCompleted = true;

    for (let i = 0; i < slides.length; i++) {
      if (isQuizSlide(slides[i]) && !isQuizCompleted(i)) {
        allQuizzesCompleted = false;
        break;
      }
    }

    if (allQuizzesCompleted) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      onComplete();
    } else {
      alert('すべてのクイズに答えてから、レッスンを完了にしてください。');
    }
  };

  const checkAnswer = (slideId: string, userAnswer: any, correctAnswer: any, interactiveType?: string): boolean => {
    if (progressionTimers.current[slideId]) {
      clearTimeout(progressionTimers.current[slideId]);
      delete progressionTimers.current[slideId];
    }

    const validation = validateAnswer(slideId, userAnswer, interactiveType || 'generic', slide);
    setValidationResults(prev => ({
      ...prev,
      [slideId]: validation
    }));

    if (!validation.isValid) {
      setShowFeedback(prev => ({
        ...prev,
        [slideId]: true
      }));
      setTimeout(() => {
        setShowFeedback(prev => ({
          ...prev,
          [slideId]: false
        }));
      }, 4000);
      return false;
    }

    let isCorrect = false;

    if (interactiveType === 'flashcard') {
      isCorrect = deepEqual(userAnswer, correctAnswer);

    } else if (interactiveType === 'drag-drop') {
      isCorrect = deepEqual(userAnswer, correctAnswer);
    } else if (Array.isArray(userAnswer) && Array.isArray(correctAnswer)) {
      isCorrect = userAnswer.length === correctAnswer.length &&
        userAnswer.every((val, index) => val === correctAnswer[index]);
    } else if (typeof userAnswer === 'object' && typeof correctAnswer === 'object') {
      isCorrect = deepEqual(userAnswer, correctAnswer);
    } else {
      isCorrect = userAnswer === correctAnswer;
    }

    setShowFeedback(prev => ({
      ...prev,
      [slideId]: true
    }));

    if (isCorrect) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });

      if (interactiveType === 'quiz' || slide.content.type === 'quiz') {
        setQuizCompletionStatus(prev => ({
          ...prev,
          [slideId]: true
        }));

        setSlideProgress(prev => new Set(prev).add(currentSlide));
      } else {
        setSlideProgress(prev => new Set(prev).add(currentSlide));
      }

      if (validation.type !== 'success') {
        setValidationResults(prev => ({
          ...prev,
          [slideId]: {
            isValid: true,
            message: getSuccessMessage(interactiveType),
            type: 'success',
          },
        }));
      }

      const autoProgressionDelay = getAutoProgressionDelay(interactiveType);

      progressionTimers.current[slideId] = setTimeout(() => {
        setShowFeedback(prev => ({
          ...prev,
          [slideId]: false
        }));

        if (!isLastSlide) {
          setTimeout(() => {
            setCurrentSlide(prev => prev + 1);
          }, 500);
        }

        delete progressionTimers.current[slideId];
      }, autoProgressionDelay);

    } else {
      setValidationResults(prev => ({
        ...prev,
        [slideId]: {
          isValid: false,
          message: getErrorMessage(interactiveType),
          type: 'error'
        }
      }));

      if (interactiveType === 'quiz' || slide.content.type === 'quiz') {
        setQuizCompletionStatus(prev => ({
          ...prev,
          [slideId]: false
        }));
      }

      setTimeout(() => {
        setShowFeedback(prev => ({
          ...prev,
          [slideId]: false
        }));
      }, 3000);
    }

    return isCorrect;
  };

  const deepEqual = (obj1: any, obj2: any): boolean => {
    if (obj1 === obj2) return true;

    if (obj1 == null || obj2 == null) return false;

    if (typeof obj1 !== typeof obj2) return false;

    if (typeof obj1 !== 'object') return obj1 === obj2;

    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    if (keys1.length !== keys2.length) return false;

    for (let key of keys1) {
      if (!keys2.includes(key)) return false;
      if (!deepEqual(obj1[key], obj2[key])) return false;
    }

    return true;
  };

  const getSuccessMessage = (interactiveType?: string): string => {
    const messages = {
      'quiz': '正解です。次のスライドに進みます。',
      'drag-drop': '正解です。すべて正しい場所に置けました。',
      'fill-blanks': '正解です。すべての空欄が合っています。',
      'sentence-builder': '正解です。言葉の順番が合っています。',
      'matching': '正解です。すべての組み合わせが合っています。',
      'sorting': '正解です。正しい順番に並べられました。',
      'hotspot': '正解です。すべての場所を見つけました。',
      'timeline': '正解です。すべて正しい順番です。',
      'flashcard': 'すべてのカードを確認しました。',
      'generic': '正解です。'
    };

    return messages[interactiveType as keyof typeof messages] || messages.generic;
  };

  const getErrorMessage = (interactiveType?: string): string => {
    const messages = {
      'quiz': '不正解です。もう一度やってみましょう。',
      'drag-drop': 'まちがっている組み合わせがあります。もう一度やってみましょう。',
      'fill-blanks': 'まちがっている空欄があります。見直してみましょう。',
      'sentence-builder': '言葉の順番がちがいます。並べ替えてみましょう。',
      'matching': 'まちがっている組み合わせがあります。もう一度やってみましょう。',
      'sorting': '順番がちがいます。もう一度並べてみましょう。',
      'hotspot': '見つかっていない場所か、まちがっている場所があります。もう一度やってみましょう。',
      'timeline': '順番がちがいます。もう一度やってみましょう。',
      'flashcard': 'カードを見直して、もう一度やってみましょう。',
      'generic': '不正解です。もう一度やってみましょう。'
    };

    return messages[interactiveType as keyof typeof messages] || messages.generic;
  };

  const getAutoProgressionDelay = (interactiveType?: string): number => {
    const delays = {
      'quiz': 2500,
      'drag-drop': 0,
      'fill-blanks': 0,
      'sentence-builder': 0,
      'matching': 0,
      'sorting': 0,
      'hotspot': 0,
      'timeline': 0,
      'flashcard': 0,
      'generic': 0
    };

    return delays[interactiveType as keyof typeof delays] || delays.generic;
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      if (containerRef.current) {
        containerRef.current.requestFullscreen?.();
      }
    } else {
      exitFullscreen();
    }
  };

  const exitFullscreen = () => {
    setIsFullscreen(false);
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch((err) => {
        console.log('Exit fullscreen error (likely already exited):', err);
      });
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  const slideComponentProps = {
    slide,
    currentSlide,
    interactiveAnswers,
    setInteractiveAnswers,
    showFeedback,
    setShowFeedback,
    validationResults,
    setValidationResults,
    setSlideProgress,
    checkAnswer,
  };

  return {
    slide,
    isFullscreen,
    currentSlide,
    progress,
    slideComponentProps,
    slideProgress,
    isLastSlide,
    containerRef,
    toggleFullscreen,
    exitFullscreen,
    handlePrevious,
    handleNext,
    handleComplete,
    setCurrentSlide,
    canNavigateToNext,
    quizCompletionStatus,
    validationResults,
    showFeedback,
  };
};