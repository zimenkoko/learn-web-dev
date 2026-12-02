import { useState } from "react";
import Header from "./Header.jsx";
import Steps from "./Steps.jsx";
import Footer from "./Footer.jsx";
import Calendar from "./Calendar.jsx";
import TimeSlots from "./TimeSlots.jsx";
import { formatDate } from "./dates.js";

export default function App() {
  const [today] = useState(() => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
  });
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [date, setDate] = useState(today);
  const [time, setTime] = useState(null);

  function changeMonth(offset) {
    setMonth(current => new Date(current.getFullYear(), current.getMonth() + offset, 1));
  }

  function selectDate(next) {
    if (next.getTime() !== date.getTime()) {
      setDate(next);
      setTime(null);
    }
  }

  return (
    <>
      <Header />
      <Steps />
      <main className="booking" id="booking">
        <div className="heading"><span className="counter">03 / 05</span><h1>Выберите дату и время</h1></div>
        <div className="panels">
          <Calendar month={month} today={today} selectedDate={date} onMonthChange={changeMonth} onSelect={selectDate} />
          <TimeSlots date={date} selectedTime={time} onSelect={setTime} />
        </div>
        <div className="summary">
          <strong aria-live="polite">{formatDate.format(date)} · {time || "Выберите время"}</strong>
          <button type="button" className="continue" disabled={!time}
            onClick={() => window.alert("Вы выбрали: " + formatDate.format(date) + " в " + time)}>
            Продолжить
          </button>
        </div>
      </main>
      <Footer />
    </>
  );
}
