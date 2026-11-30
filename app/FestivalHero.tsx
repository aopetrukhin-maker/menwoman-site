import { festivalEvent as event } from "./festival-event";

export default function FestivalHero() {
  return (
    <section className="audience-hero" id="festival-introduction" aria-labelledby="festival-title">
      <div className="container audience-hero-grid">
        <div className="audience-hero-copy">
          <p className="audience-eyebrow">Фестиваль про настоящие отношения в Петербурге</p>
          <h1 id="festival-title">Хочется стать ближе в паре? <em>Или познакомиться вживую?</em></h1>
          <p className="audience-hero-lead">«Мужчина и Женщина. Тайная резиденция» - вечер о близости, привычных ссорах и первых встречах.</p>
          <ul className="audience-benefits">
            <li>Живые выступления и разборы ситуаций</li>
            <li>Бесплатная консультация с психологом по запросу, при наличии мест</li>
            <li>Личные и деловые знакомства по желанию</li>
          </ul>
          <p className="audience-event-date">{event.dateLabel} · «{event.venue}»</p>
          <p className="audience-event-time">{event.timeLabel}</p>
          <div className="audience-actions">
            <a className="audience-primary" href="#pricing">Выбрать билет</a>
            <a className="audience-secondary audience-speakers-link" href="#program">Смотреть всех спикеров</a>
          </div>
        </div>
        <figure className="audience-hero-photo">
          <img src="/history/festival-guests.jpg" alt="Гости предыдущего фестиваля «Мужчина и Женщина»" width={2048} height={1365} fetchPriority="high" />
          <figcaption>Гости прошлого фестиваля</figcaption>
        </figure>
      </div>
    </section>
  );
}
