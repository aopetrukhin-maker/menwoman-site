"use client";

import { useEffect, useState } from "react";
import { festivalEvent } from "./festival-event";
import {
  formatPrice,
  giftNominals,
  increasedTicketPrice,
  pairPrices,
  ticketNames,
  ticketPriceIncreaseAt,
  ticketPriceIncreasePercent,
  ticketPrices,
  type TicketTier,
} from "./ticket-tariffs";

const increaseDeadline = Date.parse(ticketPriceIncreaseAt);
const increaseDeadlineLabel = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Moscow",
}).format(increaseDeadline);

const comparison = [
  {
    tier: "start",
    caption: "Включено в тариф",
    items: [
      "Вход на весь фестиваль и все выступления основной сцены",
      "Общие практики и интерактивы, экспертная зона и выставка",
      "Открытый нетворкинг и электронная программа",
    ],
  },
  {
    tier: "reload",
    caption: "Всё из «Старта», плюс",
    items: [
      "Места в приоритетной зоне перед сценой и отдельная быстрая регистрация",
      "Приоритетный доступ на практики с ограниченным числом мест",
      "Одна экспертная мини-диагностика и рабочая тетрадь",
      "Закрытый Telegram-чат и материалы от спикеров после фестиваля",
    ],
  },
  {
    tier: "vip",
    caption: `Всё из тарифа «${ticketNames.reload}», плюс`,
    items: [
      "Первые ряды и отдельная VIP-регистрация",
      "Приоритетная запись на экспертные разборы и практики",
      "Закрытая встреча со спикерами, партнёрами и организаторами",
      "Специальный кофе-брейк и премиальный подарочный набор",
      "Профессиональные фотографии и сопровождение координатора",
    ],
  },
] satisfies { tier: TicketTier; caption: string; items: string[] }[];

export default function FestivalPricing() {
  const [purchaseFormat, setPurchaseFormat] = useState<"single" | "pair">("single");
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const isPair = purchaseFormat === "pair";
  const hasIncreased = secondsLeft === 0;

  useEffect(() => {
    let interval: number | undefined;
    const update = () => {
      const remaining = Math.max(0, Math.ceil((increaseDeadline - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) window.clearInterval(interval);
    };
    if (Date.now() < increaseDeadline) interval = window.setInterval(update, 1000);
    update();
    return () => window.clearInterval(interval);
  }, []);

  const countdown = secondsLeft === null ? null : [
    Math.floor(secondsLeft / 3600),
    Math.floor((secondsLeft % 3600) / 60),
    secondsLeft % 60,
  ].map(part => String(part).padStart(2, "0")).join(":");

  return (
    <section className="section pricing-section primary-section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-heading center-heading">
          <h2 id="pricing-title">Билеты</h2>
          <p>Выберите тариф и количество гостей. Актуальные цены и доступность билетов указаны в Qtickets.</p>
          <p className="audience-ticket-support">Уже получали предложение по другой цене или хотите уточнить условия подарков? <a href="https://t.me/redheadlitle" target="_blank" rel="noreferrer">Напишите организатору в Telegram</a>.</p>
          <a className="audience-gift-jump" href="#bonuses">Подарки партнёров до {formatPrice(giftNominals.vip)}</a>
        </div>
        {!hasIncreased && <div className="ticket-countdown">
          <p>До планового повышения цен на {ticketPriceIncreasePercent}%</p>
          {countdown && <strong role="timer" aria-label="Осталось часов, минут и секунд">{countdown}</strong>}
          <time dateTime={ticketPriceIncreaseAt}>{increaseDeadlineLabel} МСК</time>
        </div>}
        <div className="ticket-format-choice" role="group" aria-label="Количество участников в билете">
          <button type="button" aria-pressed={!isPair} onClick={() => setPurchaseFormat("single")}>Один</button>
          <button type="button" aria-pressed={isPair} onClick={() => setPurchaseFormat("pair")}>Вдвоём</button>
        </div>
        {isPair && <div className="ticket-pair-note">
          <strong>Два места со скидкой 30% от стоимости двух одиночных билетов</strong>
          <p>Qtickets не уточняет, положены ли мини-диагностика, тетрадь и подарочный набор каждому гостю или на пару.</p>
        </div>}
        <div className="pricing-grid">
          {comparison.map(({ tier, caption, items }) => {
            const basePrice = (isPair ? pairPrices : ticketPrices)[tier];
            const nextPrice = increasedTicketPrice(basePrice);
            const currentPrice = hasIncreased ? nextPrice : basePrice;
            return (
              <article className={`price-card price-card-${tier}${tier === "reload" ? " featured" : ""}`} key={tier}>
                <div className="price-head">
                  <h3>{ticketNames[tier]}{isPair && " для двоих"}</h3>
                  <dl className="ticket-price-lines">
                    <div>
                      <dt>{isPair ? "Общая цена за двоих" : "Цена за одного гостя"}</dt>
                      <dd className="ticket-total">{formatPrice(currentPrice)}</dd>
                    </div>
                    {isPair && <div className="ticket-per-person">
                      <dt>На человека</dt>
                      <dd>{formatPrice(currentPrice / 2)}</dd>
                    </div>}
                  </dl>
                  {!hasIncreased && <p className="ticket-next-price">Плановая цена после повышения: <strong>{formatPrice(nextPrice)}</strong></p>}
                </div>
                {tier === "reload" && <div className="ticket-gift-feature">
                  <p>Бонус тарифа: подарки от спонсоров</p>
                  <strong>{formatPrice(giftNominals.reload)}</strong>
                  <p>Номинал корзины. После фестиваля выберите для неё услуги и сертификаты.</p>
                  <a href="#bonuses">Посмотреть подарки</a>
                </div>}
                <div className="ticket-comparison">
                  <p>{caption}</p>
                  <ul>{items.map(item => <li key={item}>{item}</li>)}
                    {tier === "vip" && <li><a href="#bonuses">Подарочная корзина до {formatPrice(giftNominals.vip)}</a></li>}
                  </ul>
                </div>
                <p className="ticket-purchase-note" id={`qtickets-${tier}`}>Перед оплатой в Qtickets проверьте дату ({festivalEvent.dateLabel}), тариф, формат и цену. Если указана другая дата, <a href="https://t.me/redheadlitle" target="_blank" rel="noreferrer">напишите организатору</a>.</p>
                <a href="https://qtickets.ru/event/275542" target="_blank" rel="noreferrer" aria-describedby={`qtickets-${tier}`} data-tier={tier} data-format={purchaseFormat} data-cta-location={`tariff-${tier}`}>Купить билет</a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
