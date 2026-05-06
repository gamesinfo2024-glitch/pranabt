import { useState, useCallback } from 'react';

export const useTyping = (targetText: string) => {
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const reset = useCallback(() => {
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setMistakes(0);
    setIsFinished(false);
  }, []);

  const handleInput = useCallback((value: string) => {
    if (isFinished) return;

    if (!startTime) {
      setStartTime(Date.now());
    }

    if (value.length < userInput.length) {
      // Allow backspace
      setUserInput(value);
      return;
    }

    const lastChar = value[value.length - 1];
    const targetChar = targetText[value.length - 1];

    if (lastChar !== targetChar) {
      setMistakes((prev) => prev + 1);
    }

    setUserInput(value);

    if (value.length === targetText.length) {
      setEndTime(Date.now());
      setIsFinished(true);
    }
  }, [userInput, targetText, startTime, isFinished]);

  const calculateWPM = () => {
    if (!startTime) return 0;
    const timeElapsed = ((endTime || Date.now()) - startTime) / 60000; // in minutes
    if (timeElapsed === 0) return 0;
    const words = userInput.length / 5;
    return Math.round(words / timeElapsed);
  };

  const calculateAccuracy = () => {
    if (userInput.length === 0) return 100;
    const accuracy = ((userInput.length - mistakes) / userInput.length) * 100;
    return Math.max(0, Math.round(accuracy));
  };

  return {
    userInput,
    handleInput,
    mistakes,
    isFinished,
    reset,
    wpm: calculateWPM(),
    accuracy: calculateAccuracy(),
    progress: (userInput.length / targetText.length) * 100,
  };
};
