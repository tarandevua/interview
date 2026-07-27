const eventDateFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

export function formatEventDate(value: string): string {
  return eventDateFormatter.format(new Date(value));
}
