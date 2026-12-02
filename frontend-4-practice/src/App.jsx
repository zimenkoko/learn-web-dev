import Booking from "./Booking.jsx";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import Steps from "./Steps.jsx";
import { fetchToday } from "./api.js";
import useRequest from "./useRequest.js";

export default function App() {
  const today = useRequest(fetchToday);
  return (
    <>
      <Header />
      <Steps />
      {today.status === "ready" ? (
        <Booking today={new Date(today.data.year, today.data.month, today.data.day)} />
      ) : (
        <main className="booking" id="booking">
          <h1>Выберите дату и время</h1>
          {today.status === "loading" ? <p role="status">Загружаем календарь…</p> : (
            <div role="alert">
              <p>Не удалось загрузить календарь.</p>
              <button type="button" className="continue" onClick={today.retry}>Повторить</button>
            </div>
          )}
        </main>
      )}
      <Footer />
    </>
  );
}
