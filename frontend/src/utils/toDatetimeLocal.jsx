// Helper to format ISO date to a value suitable for <input type="datetime-local" />
export const toDatetimeLocal = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  // Adjust for timezone offset so the local time is shown in the input
  const tzOffset = date.getTimezoneOffset() * 60000;
  const localISOTime = new Date(date - tzOffset).toISOString().slice(0, 16);
  return localISOTime;
};
