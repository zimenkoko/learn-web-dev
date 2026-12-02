// 1. Данные демонстрационного расписания
const times = ["10:00", "10:45", "11:30", "12:45", "14:00", "15:30", "17:00", "18:30"];
const busyByWeekday = [
  ["10:00", "18:30"], ["11:30"], ["10:45", "14:00"], ["12:45"],
  ["10:00", "17:00"], ["11:30", "15:30"], ["14:00", "18:30"]
];
const today = new Date();
today.setHours(0, 0, 0, 0);
const formatDate = new Intl.DateTimeFormat("ru-RU", { dateStyle: "full" });
const formatMonth = new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric" });

// 2. Состояние
let month = new Date(today.getFullYear(), today.getMonth(), 1);
let selectedDate = today;
let selectedTime = null;

// 3. Сетка с понедельника по воскресенье, включая края соседних месяцев
function calendarDays(first) {
  const year = first.getFullYear();
  const index = first.getMonth();
  const offset = (first.getDay() + 6) % 7;
  const length = new Date(year, index + 1, 0).getDate();
  const cells = Math.ceil((offset + length) / 7) * 7;
  return Array.from({ length: cells }, (_, i) => new Date(year, index, i + 1 - offset));
}

// 4. Отрисовка и обработчики
const dates = document.querySelector("#dates");
const slots = document.querySelector(".slots");
const summary = document.querySelector(".summary strong");
const nextStep = document.querySelector(".continue");

function choice(text, className, disabled, selected) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = text;
  button.disabled = disabled;
  button.setAttribute("aria-pressed", String(selected));
  return button;
}

function renderCalendar() {
  document.querySelector("#month").textContent = formatMonth.format(month);
  dates.replaceChildren();
  for (const date of calendarDays(month)) {
    const disabled = date < today || date.getMonth() !== month.getMonth();
    const button = choice(date.getDate(), "day", disabled, +date === +selectedDate);
    button.setAttribute("aria-label", formatDate.format(date));
    button.onclick = () => {
      if (+date !== +selectedDate) {
        selectedDate = date;
        selectedTime = null;
        dates.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
        button.setAttribute("aria-pressed", "true");
        renderSlots();
      }
    };
    dates.append(button);
  }
}

function renderSummary() {
  const date = formatDate.format(selectedDate);
  summary.textContent = date + " · " + (selectedTime || "Выберите время");
  nextStep.disabled = !selectedTime;
}

function renderSlots() {
  slots.replaceChildren();
  const busy = busyByWeekday[selectedDate.getDay()];
  for (const time of times) {
    const button = choice(time, "slot", busy.includes(time), time === selectedTime);
    if (button.disabled) button.setAttribute("aria-label", time + ", занято");
    button.onclick = () => {
      slots.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
      selectedTime = time;
      button.setAttribute("aria-pressed", "true");
      renderSummary();
    };
    slots.append(button);
  }
  renderSummary();
}

function changeMonth(offset) {
  month = new Date(month.getFullYear(), month.getMonth() + offset, 1);
  renderCalendar();
}

// 5. Инициализация
const [previous, next] = document.querySelectorAll(".arrows button");
previous.onclick = () => changeMonth(-1);
next.onclick = () => changeMonth(1);
nextStep.onclick = () => {
  window.alert("Вы выбрали: " + formatDate.format(selectedDate) + " в " + selectedTime);
};
renderCalendar();
renderSlots();
