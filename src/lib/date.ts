const WEEKDAY = new Intl.DateTimeFormat('en-US', { weekday: 'long' })
const FULL_DATE = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})

export function weekdayOf(date: Date): string {
  return WEEKDAY.format(date)
}

export function dateLineOf(date: Date): string {
  return FULL_DATE.format(date)
}
