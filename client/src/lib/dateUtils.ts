/**
 * Calcula quantos dias se passaram desde o início da experiência (08 de dezembro de 2025)
 * Retorna o número do dia desbloqueado (1-10)
 */
export function getUnlockedDay(): number {
  const startDate = new Date(2025, 11, 8); // 8 de dezembro de 2025
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  startDate.setHours(0, 0, 0, 0);

  const timeDiff = today.getTime() - startDate.getTime();
  const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

  // Retorna o dia desbloqueado (mínimo 1, máximo 10)
  const unlockedDay = Math.min(daysDiff + 1, 10);
  return Math.max(unlockedDay, 1);
}

/**
 * Verifica se um dia específico está desbloqueado
 */
export function isDayUnlocked(dayNumber: number): boolean {
  const unlockedDay = getUnlockedDay();
  return dayNumber <= unlockedDay;
}

/**
 * Retorna a data em que um dia será desbloqueado
 */
export function getUnlockDateForDay(dayNumber: number): Date {
  const startDate = new Date(new Date().getFullYear(), 11, 1); // 1º de dezembro
  const unlockDate = new Date(startDate);
  unlockDate.setDate(unlockDate.getDate() + (dayNumber - 1));
  return unlockDate;
}

/**
 * Formata a data de desbloqueio em formato legível
 */
export function formatUnlockDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  };
  return new Intl.DateTimeFormat("pt-BR", options).format(date);
}
