import type { StatsDisplayProps } from "../../types";

export function StatsDisplay({
  stats,
  showReadingTime = true,
}: StatsDisplayProps) {
  function formatReadingTime(minutes: number) {
    const totalSeconds = Math.round(minutes * 60);
    const displayMinutes = Math.floor(totalSeconds / 60);
    const displaySeconds = totalSeconds % 60;

    return `${displayMinutes}:${displaySeconds
      .toString()
      .padStart(2, "0")}`;
  }

   return (
    <section
      aria-live="polite"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      <div className="rounded-lg bg-blue-50 p-5 text-center">
        <p className="text-sm font-semibold text-gray-600">Characters</p>
        <p className="mt-2 text-3xl font-bold text-blue-700">
          {stats.characterCount}
        </p>
      </div>
       <div className="rounded-lg bg-green-50 p-5 text-center">
        <p className="text-sm font-semibold text-gray-600">Words</p>
        <p className="mt-2 text-3xl font-bold text-green-700">
          {stats.wordCount}
        </p>
      </div>

        {showReadingTime && (
        <div className="rounded-lg bg-purple-50 p-5 text-center sm:col-span-2 lg:col-span-1">
          <p className="text-sm font-semibold text-gray-600">
            Reading Time
          </p>
          <p className="mt-2 text-3xl font-bold text-purple-700">
            {formatReadingTime(stats.readingTime)}
          </p>
        </div>
      )}
    </section>
  );
}