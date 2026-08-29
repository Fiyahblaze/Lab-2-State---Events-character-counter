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
