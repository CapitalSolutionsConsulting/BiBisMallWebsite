/** Dates in content are calendar days, so format them in UTC to avoid shifting a day. */
export const longDate = (d: Date) =>
  d.toLocaleDateString('en-CA', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-CA', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' });

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
