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

const isOverMaximum = stats.wordCount > maxWords;

  return (
    <main className="mx-auto w-full max-w-4xl rounded-2xl bg-white p-6 shadow-lg sm:p-8">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Character Counter
        </h1>

        <p className="mt-2 text-gray-600">
          Enter text to see your writing statistics in real time.
        </p>
      </div>

      <TextInput
        onTextChange={handleTextChange}
        placeholder="Start writing your content here..."
      />

      <p className="mt-2 text-right text-sm text-gray-500">
        Current characters: {text.length}
      </p>

      <div className="mt-6">
        <StatsDisplay stats={stats} />
      </div>

      <section className="mt-6 rounded-lg border border-gray-200 p-5">
        <div className="flex flex-wrap justify-between gap-2">
          <h2 className="font-semibold text-gray-800">
            Word Count Goal
          </h2>

          <p className="text-sm text-gray-600">
            Min: {minWords} | Max: {maxWords}
          </p>
        </div>

        <div
          className="mt-3 h-3 overflow-hidden rounded-full bg-gray-200"
          role="progressbar"
          aria-label="Word count progress"
          aria-valuemin={0}
          aria-valuemax={maxWords}
          aria-valuenow={Math.min(stats.wordCount, maxWords)}
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isOverMaximum ? "bg-red-500" : "bg-blue-600"
            }`}
            style={{ width: `${wordProgress}%` }}
          />
        </div>

        <p
          className={`mt-3 text-sm font-medium ${
            isOverMaximum ? "text-red-600" : "text-gray-600"
          }`}
        >
          {getWordMessage()}
        </p>
      </section>

      <section className="mt-4 rounded-lg border border-gray-200 p-5">
        <div className="flex flex-wrap justify-between gap-2">
          <h2 className="font-semibold text-gray-800">
            Reading Time Goal
          </h2>

          <p className="text-sm text-gray-600">
            Target: {targetReadingTime} minute
          </p>
        </div>

        <div
          className="mt-3 h-3 overflow-hidden rounded-full bg-gray-200"
          role="progressbar"
          aria-label="Reading time progress"
          aria-valuemin={0}
          aria-valuemax={targetReadingTime}
          aria-valuenow={Math.min(
            stats.readingTime,
            targetReadingTime,
          )}
        >
          <div
            className="h-full rounded-full bg-purple-600 transition-all duration-300"
            style={{ width: `${readingProgress}%` }}
          />
        </div>
      </section>
    </main>
  );
}