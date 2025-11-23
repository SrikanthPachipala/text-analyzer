import React from "react";

export default function TextInput({ value, onChange }) {
  return (
    <div className="text-input-wrapper">
      <label>Enter Text:</label>
      <textarea
        className="text-input"
        rows={10}
        value={value}
        placeholder="Paste text here..."
        onChange={(e) => onChange(e.target.value)}
      ></textarea>
    </div>
  );
}
