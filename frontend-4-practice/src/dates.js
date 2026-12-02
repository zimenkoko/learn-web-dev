export const formatDate = new Intl.DateTimeFormat("ru-RU", { dateStyle: "full" });
export const formatMonth = new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric" });

export function calendarDays(first) {
  const year = first.getFullYear();
  const index = first.getMonth();
  const offset = (first.getDay() + 6) % 7;
  const length = new Date(year, index + 1, 0).getDate();
  const cells = Math.ceil((offset + length) / 7) * 7;
  return Array.from({ length: cells }, (_, i) => new Date(year, index, i + 1 - offset));
}
