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
  countdownEl.classList.add("loading");
  holidayNameEl.textContent = "—";
  holidayDateEl.textContent = "—";
}

function hideLoading() {
  statusEl.classList.add("hidden");
  countdownEl.classList.remove("loading");
}

function formatHolidayName(holiday) {
  const { name, localName } = holiday;
  if (localName && localName !== name) {
    return `${name} <span class="local-name">(${localName})</span>`;
  }
  return name;
}

function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("cs-CZ", {
    day: "numeric", month: "long", year: "numeric"
  });
}

function updateCountdown() {
  if (!currentHoliday) return;
  const { days, hours, minutes, seconds } = calcCountdown(currentHoliday.date);
  daysEl.textContent    = days;
  hoursEl.textContent   = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
}

async function loadCountry(code) {
  showLoading();
  if (intervalId) clearInterval(intervalId);

  try {
    const holiday = await fetchNextHoliday(code);
    currentHoliday = holiday;

    holidayNameEl.innerHTML   = formatHolidayName(holiday);
    holidayDateEl.textContent = formatDate(holiday.date);

    hideLoading();
    updateCountdown();
    intervalId = setInterval(updateCountdown, 1000);
  } catch (err) {
    hideLoading();
    statusEl.classList.remove("hidden");
    statusEl.innerHTML = `<span style="color:#e07070"> ${err.message}</span>`;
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