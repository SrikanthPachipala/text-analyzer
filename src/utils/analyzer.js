export default function analyzeText(text) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim().length > 0);

  const freq = {};
  let longestWord = "";

  for (let w of words) {
    freq[w] = (freq[w] || 0) + 1;
    if (w.length > longestWord.length) longestWord = w;
  }

  const mostFrequent = Object.entries(freq).reduce(
    (max, curr) => (curr[1] > max[1] ? curr : max),
    ["", 0]
  );

  return {
    wordCount: words.length,
    charCount: text.length,
    charCountNoSpaces: text.replace(/\s/g, "").length,
    sentenceCount: sentences.length,
    paragraphCount: paragraphs.length,
    mostFrequent: { word: mostFrequent[0], count: mostFrequent[1] },
    longestWord,
  };
}
