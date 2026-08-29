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