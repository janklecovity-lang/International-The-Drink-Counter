import { fetchNextHoliday } from "./api.js";
import { calcCountdown } from "./countdown.js";

let currentHoliday = null;
let intervalId = null;

const buttons = document.querySelectorAll(".country-btn");
const holidayNameEl = document.getElementById("holiday-name");
const holidayDateEl = document.getElementById("holiday-date");
const statusEl = document.getElementById("status");
const countdownEl = document.getElementById("countdown");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function showLoading() {
  statusEl.classList.remove("hidden");
  countdownEl.style.visibility = "hidden";
  holidayNameEl.textContent = "—";
  holidayDateEl.textContent = "—";
}

function hideLoading() {
  statusEl.classList.add("hidden");
  countdownEl.style.visibility = "visible";
}

function updateCountdown() {
  if (!currentHoliday) return;
  const { days, hours, minutes, seconds } = calcCountdown(currentHoliday.date);
  daysEl.textContent = days;
  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
}

function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("cs-CZ", { day: "numeric", month: "long", year: "numeric" });
}

async function loadCountry(code) {
  showLoading();
  if (intervalId) clearInterval(intervalId);

  try {
    const holiday = await fetchNextHoliday(code);
    currentHoliday = holiday;

    const name = holiday.localName && holiday.localName !== holiday.name
      ? `${holiday.name} (${holiday.localName})`
      : holiday.name;

    holidayNameEl.textContent = name;
    holidayDateEl.textContent = formatDate(holiday.date);

    hideLoading();
    updateCountdown();
    intervalId = setInterval(updateCountdown, 1000);
  } catch (err) {
    statusEl.textContent = "Chyba: " + err.message;
  }
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    loadCountry(btn.dataset.code);
  });
});

loadCountry("CZ");