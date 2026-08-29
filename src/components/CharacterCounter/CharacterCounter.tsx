import { useCallback, useState } from "react";
import { StatsDisplay } from "../StatsDisplay/StatsDisplay";
import { TextInput } from "../TextInput/TextInput";
import type {
  CharacterCounterProps,
  TextStats,
} from "../../types";

const WORDS_PER_MINUTE = 200;

export function CharacterCounter({
  minWords = 25,
  maxWords = 100,
  targetReadingTime = 1,
}: CharacterCounterProps) {
  const [text, setText] = useState("");

  const [stats, setStats] = useState<TextStats>({
    characterCount: 0,
    wordCount: 0,
    readingTime: 0,
  });

  const handleTextChange = useCallback((newText: string) => {
    const trimmedText = newText.trim();

    const wordCount =
      trimmedText === "" ? 0 : trimmedText.split(/\s+/).length;

    setText(newText);

    setStats({
      characterCount: newText.length,
      wordCount,
      readingTime: wordCount / WORDS_PER_MINUTE,
    });
  }, []);

   const wordProgress = Math.min(
    (stats.wordCount / maxWords) * 100,
    100,
  );

  const readingProgress = Math.min(
    (stats.readingTime / targetReadingTime) * 100,
    100,
  );

  function getWordMessage() {
    if (stats.wordCount === 0) {
      return "Start typing to track your progress.";
    }

    if (stats.wordCount < minWords) {
      return `${minWords - stats.wordCount} more words needed to reach the minimum.`;
    }

    if (stats.wordCount > maxWords) {
      return `You are ${stats.wordCount - maxWords} words over the maximum.`;
    }

    return "Your word count is within the goal.";
  }
  
