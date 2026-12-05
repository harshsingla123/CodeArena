export const getDifficultyBadgeClass = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case "easy":
      return "badge-soft badge-success";
    case "medium":
      return "badge-soft badge-warning";
    case "hard":
      return "badge-soft badge-error";
    default:
      return "badge-ghost";
  }
};

// "easy" -> "Easy"
export const formatDifficulty = (difficulty) =>
  difficulty ? difficulty.charAt(0).toUpperCase() + difficulty.slice(1).toLowerCase() : "";
