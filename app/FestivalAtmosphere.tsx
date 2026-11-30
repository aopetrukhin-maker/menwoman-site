import { afterpartyTime } from "./festival-event";

export function FestivalDating() {
  return <section className="section city-dating primary-section" id="dating">
    <div className="container dating-introduction">
      <div>
        <h2>Браслет подскажет, к кому можно подойти</h2>
        <p className="city-lead">Браслеты помогают гостям показать, открыты ли они к новым знакомствам. Это удобно и тем, кто приходит один, и тем, кто приходит в паре. Знакомства могут быть дружескими, романтическими и деловыми.</p>
        <div className="bracelet-meaning">
          <article><span className="bracelet-dot green" aria-hidden="true" /><div><h3>Зелёный</h3><p>Я открыт к общению. Можно подойти и познакомиться.</p></div></article>
          <article><span className="bracelet-dot red" aria-hidden="true" /><div><h3>Красный</h3><p>Сегодня хочу провести вечер без новых знакомств.</p></div></article>
        </div>
        <p className="city-fine-print">Выбирайте цвет по настроению. Для участия в программе знакомиться необязательно.</p>
      </div>
      <figure><img src="/visuals/bracelets-red-green.webp" alt="Зелёный и красный браслеты фестиваля" width="1200" height="900" loading="lazy" /></figure>
    </div>
  </section>;
}
export function FestivalBar() {
  return <section className="section city-bar primary-section" id="bar"><div className="container atmosphere-layout"><div className="bar-mark" aria-hidden="true"><svg viewBox="0 0 200 220"><path d="M30 35h140L100 115 30 35Zm70 80v70m-40 0h80M140 25l15-20"/><circle cx="123" cy="56" r="11"/></svg><span>МЖ · БАР</span></div><div><p className="section-label">Бар</p><h2>Разговоры<br /><span>продолжаются у бара</span></h2><p className="city-lead">Сделайте паузу между выступлениями, выберите напиток и продолжите разговор. На площадке работает бар с барменом.</p></div></div></section>;
}
export function FestivalAfterparty() {
  return (
    <section className="festival-afterparty" id="afterparty" aria-labelledby="festival-afterparty-title">
      <div className="container">
        <div className="festival-afterparty-header">
          <div>
            <p className="festival-afterparty-time">Афтепати · {afterpartyTime}</p>
            <h2 id="festival-afterparty-title">Вечеринка <em>нулевых</em></h2>
            <p>После выступлений диджей включает хиты 2000-х. Оставайтесь танцевать до полуночи.</p>
          </div>
          <div className="festival-afterparty-disc" aria-hidden="true" />
        </div>
        <ul className="festival-afterparty-moments">
          <li><strong>МакSим</strong><p>Поём хором прямо на танцполе.</p></li>
          <li><strong>Relax, Take It Easy</strong><p>Танцуем под хит нулевых.</p></li>
          <li><strong>Мистер Кредо</strong><p>Белый танец. Можно пригласить человека, с которым вы только что познакомились.</p></li>
        </ul>
        <a className="festival-afterparty-cta" href="#pricing">Выбрать билет</a>
      </div>
    </section>
  );
}
export function FestivalPartners({ partners }: { partners: { name: string; image: string }[] }) {
  return (
    <section className="section city-partners primary-section" id="partners">
      <div className="container">
        <h2>Партнёры МЖ</h2>
        <details className="review-partners">
          <summary>Все партнёры</summary>
          <div className="partner-grid festival-partner-grid">
            {partners.map(partner => (
              <div className="partner-card" key={partner.name}>
                <img src={partner.image} alt="" loading="lazy" />
                <strong>{partner.name}</strong>
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
