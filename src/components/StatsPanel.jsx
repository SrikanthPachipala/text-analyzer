import React from "react";
import StatCard from "./StatCard.jsx";

export default function StatsPanel({ stats }) {
  return (
    <div className="stats-panel">
      <StatCard title="Word Count" value={stats.wordCount} />
      <StatCard title="Characters (with spaces)" value={stats.charCount} />
      <StatCard title="Characters (no spaces)" value={stats.charCountNoSpaces} />
      <StatCard title="Sentences" value={stats.sentenceCount} />
      <StatCard title="Paragraphs" value={stats.paragraphCount} />
      <StatCard
        title="Most Frequent Word"
        value={`${stats.mostFrequent.word} (${stats.mostFrequent.count})`}
      />
      <StatCard title="Longest Word" value={stats.longestWord} />
    </div>
  );
}
