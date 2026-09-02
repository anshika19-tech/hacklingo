export function calculateStreak(lastLoginDate, currentStreak) {
  const today = new Date();
  const last = new Date(lastLoginDate);

  const diffTime = today - last;
  const diffDays = Math.floor(
    diffTime / (1000 * 60 * 60 * 24)
  );

  if (!lastLoginDate) {
    return 1;
  }

  if (diffDays === 1) {
    return currentStreak + 1;
  }

  if (diffDays === 0) {
    return currentStreak;
  }

  return 1;
}