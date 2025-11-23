import React, { useState } from "react";
import TextInput from "./components/TextInput.jsx";
import Controls from "./components/Controls.jsx";
import StatsPanel from "./components/StatsPanel.jsx";
import analyzeText from "./utils/analyzer.js";

export default function App() {
  const [text, setText] = useState("");
  const [stats, setStats] = useState(null);

  const handleAnalyze = () => {
    if (!text.trim()) {
      alert("Please enter text to analyze.");
      return;
    }
    setStats(analyzeText(text));
  };

  const handleClear = () => {
    setText("");
    setStats(null);
  };

  return (
    <div className="container">
      <h1 className="title">Text Analyzer</h1>

      <TextInput value={text} onChange={setText} />
      <Controls onAnalyze={handleAnalyze} onClear={handleClear} />

      {stats && <StatsPanel stats={stats} />}
    </div>
  );
}
