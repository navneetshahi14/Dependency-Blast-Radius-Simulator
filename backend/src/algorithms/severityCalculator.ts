export function calculateSeverity(
  affectedCount: number,
  maxDepth: number,
): number {
  const score = affectedCount * 10 + maxDepth * 15;

  return Math.min(score, 100);
}
