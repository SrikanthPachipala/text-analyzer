import React from "react";

export default function Controls({ onAnalyze, onClear }) {
  return (
    <div className="controls">
      <button className="btn" onClick={onAnalyze}>
        Analyze
      </button>
      <button className="btn outline" onClick={onClear}>
        Clear
      </button>
    </div>
  );
}
