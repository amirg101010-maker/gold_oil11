const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)");
if ("IntersectionObserver" in window) {
  const sections = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("section-enter");
      sections.unobserve(entry.target);
    }
  });
  document.querySelectorAll("section[id], footer").forEach(section => sections.observe(section));
}
document.addEventListener("click", event => {
  const control = event.target.closest("a, button");
  if (!control || !motionAllowed.matches || !control.animate) return;
  control.animate([
    { filter: "brightness(1.45)", scale: ".94" },
    { filter: "brightness(1.08)", scale: "1.03", offset: .65 },
    { filter: "brightness(1)", scale: "1" }
  ], { duration: 320, easing: "ease-out" });
}, true);

const booking = document.querySelector("#demo-booking");
if (booking) {
  const date = document.querySelector("#booking-date");
  const time = document.querySelector("#booking-time");
  const hint = document.querySelector("#booking-time-hint");
  const dialog = document.querySelector("#booking-thanks");
  const kazanToday = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Moscow" });
  date.min = kazanToday.format(new Date());
  time.disabled = true;

  date.addEventListener("change", () => {
    time.replaceChildren(new Option("Выберите время", ""));
    const weekday = date.valueAsDate?.getUTCDay();
    time.disabled = weekday === undefined || weekday === 0;
    hint.textContent = "";
    if (time.disabled) {
      hint.textContent = weekday === 0 ? "В воскресенье сервис закрыт." : "";
      return;
    }

    const open = weekday === 6 ? 10 : 8;
    const close = weekday === 6 ? 18 : 20;
    for (let hour = open; hour < close; hour++) {
      const slot = String(hour).padStart(2, "0") + ":00";
      time.add(new Option(slot, slot));
    }
    hint.textContent = "Пример расписания. Время указано по Казани.";
  });

  for (const link of document.querySelectorAll("[data-select-service]")) {
    link.addEventListener("click", () => {
      document.getElementById(link.dataset.selectService).checked = true;
    });
  }

  booking.addEventListener("submit", event => {
    event.preventDefault();
    if (time.disabled || !time.value) {
      date.focus();
      return;
    }
    const day = new Intl.DateTimeFormat("ru", { timeZone: "UTC" }).format(date.valueAsDate);
    document.querySelector("#booked-time").textContent = day + " в " + time.value + " по Казани.";
    dialog.showModal();
  });
}

const chat = document.querySelector("#manager-chat");
if (chat) {
  const log = document.querySelector("#chat-log");
  const replies = {
    hours: document.querySelector("#hours").textContent,
    booking: "Откройте демо-форму, выберите услугу, дату и пример времени."
  };
  document.querySelector("#chat-open").addEventListener("click", () => chat.showModal());
  document.querySelector("#chat-close").addEventListener("click", () => chat.close());
  document.querySelector("#chat-book").addEventListener("click", () => chat.close());
  for (const button of chat.querySelectorAll("[data-action]")) {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "prices") {
        log.replaceChildren(document.querySelector("#chat-prices").content.cloneNode(true));
        return;
      }
      const reply = document.createElement("p");
      reply.textContent = replies[action];
      log.replaceChildren(reply);
    });
  }
}
