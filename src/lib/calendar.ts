const CALENDAR_YEAR = 2026

export function isDayUnlocked(day: number, today: Date = new Date()): boolean {
  const unlockDate = new Date(CALENDAR_YEAR, 11, day)
  return today >= unlockDate
}

export function isWrappedUnlocked(today: Date = new Date()): boolean {
  return isDayUnlocked(24, today)
}
