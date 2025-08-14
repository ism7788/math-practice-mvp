export function nextSmartScore(prev: number, wasCorrect: boolean, prevWasCorrect: boolean) {
  let score = prev ?? 0;
  if (wasCorrect) {
    score += prevWasCorrect ? 10 : 8;       // streak boost
  } else {
    score -= score >= 80 ? 12 : 8;          // bigger penalty near mastery
  }
  return Math.max(0, Math.min(100, score));
}
