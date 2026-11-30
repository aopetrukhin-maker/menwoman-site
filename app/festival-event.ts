export const festivalEvent = {
  name: "Фестиваль МЖ",
  dateLabel: "3 декабря 2026",
  dateShort: "03.12.2026",
  timeLabel: "Сбор с 16:00 · открытие в 16:45 · до 00:00",
  startDate: "2026-12-03T16:00:00+03:00",
  endDate: "2026-12-04T00:00:00+03:00",
  venue: "Антресоль и Перец",
  city: "Санкт-Петербург",
  address: "ул. Марата, 1/71",
  metro: "Маяковская",
  mapUrl: "https://yandex.ru/maps/?text=" + encodeURIComponent("Антресоль и Перец, Санкт-Петербург, ул. Марата, 1/71"),
} as const;

export const afterpartyTime = "22:30–00:00";
export const welcomeTreat = `Приветственный напиток и угощение от ресторана «${festivalEvent.venue}»`;
