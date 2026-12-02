import { calendarDays, formatDate, formatMonth } from "./dates.js";

const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export default function Calendar({ month, today, selectedDate, onMonthChange, onSelect }) {
  return (
    <section className="card calendar" aria-labelledby="month">
      <div className="month-bar">
        <h2 id="month">{formatMonth.format(month)}</h2>
        <div className="arrows">
          <button type="button" aria-label="Предыдущий месяц" onClick={() => onMonthChange(-1)}>‹</button>
          <button type="button" aria-label="Следующий месяц" onClick={() => onMonthChange(1)}>›</button>
        </div>
      </div>
      <div className="days">
        {weekdays.map(name => <span className="weekday" key={name}>{name}</span>)}
      </div>
      <div className="days" id="dates">
        {calendarDays(month).map(date => (
          <button key={date.getTime()} type="button" className="day"
            aria-label={formatDate.format(date)}
            aria-pressed={date.getTime() === selectedDate.getTime()}
            disabled={date < today || date.getMonth() !== month.getMonth()}
            onClick={() => onSelect(date)}>
            {date.getDate()}
          </button>
        ))}
      </div>
    </section>
  );
}
