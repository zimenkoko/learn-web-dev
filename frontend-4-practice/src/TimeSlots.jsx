import { useCallback } from "react";
import { fetchSlots } from "./api.js";
import useRequest from "./useRequest.js";

export default function TimeSlots({ date, selectedTime, onSelect }) {
  const load = useCallback(() => fetchSlots({
    day: date.getDate(),
    month: date.getMonth(),
    year: date.getFullYear(),
  }), [date]);
  const result = useRequest(load);
  return (
    <section className="card times" aria-labelledby="hours">
      <h2 id="hours">Свободное время</h2>
      {result.status === "loading" && <p role="status">Загружаем расписание…</p>}
      {result.status === "error" && (
        <div role="alert">
          <p>Не удалось загрузить время на выбранный день.</p>
          <button type="button" className="continue" onClick={result.retry}>Повторить</button>
        </div>
      )}
      {result.status === "ready" && (
        result.data.slots.length === 0 ? <p>На этот день свободного времени нет.</p> : (
          <div className="slots">
            {result.data.slots.map(({ time, available }) => (
              <button type="button" className="slot" key={time} disabled={!available}
                aria-label={available ? time : time + ", занято"}
                aria-pressed={time === selectedTime} onClick={() => onSelect(time)}>
                {time}
              </button>
            ))}
          </div>
        )
      )}
    </section>
  );
}
