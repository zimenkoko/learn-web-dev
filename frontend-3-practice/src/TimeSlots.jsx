import { times, busyByWeekday } from "./schedule.js";

export default function TimeSlots({ date, selectedTime, onSelect }) {
  return (
    <section className="card times" aria-labelledby="hours">
      <h2 id="hours">Свободное время</h2>
      <div className="slots">
        {times.map(time => {
          const busy = busyByWeekday[date.getDay()].includes(time);
          return (
            <button type="button" className="slot" key={time} disabled={busy}
              aria-label={busy ? time + ", занято" : time}
              aria-pressed={time === selectedTime} onClick={() => onSelect(time)}>
              {time}
            </button>
          );
        })}
      </div>
    </section>
  );
}
