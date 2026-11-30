import { afterpartyTime, festivalEvent as event } from "./festival-event";

const waysToSpendTheEvening = [
  { href: "#program", title: "Послушать психологов", detail: "Живые выступления о близости, конфликтах и новых отношениях." },
  { href: "#consultations", title: "Разобрать свой вопрос", detail: "Запросите бесплатную личную консультацию с психологом. Места ограничены." },
  { href: "#expo", title: "Заглянуть на выставку", detail: "Примеряйте, пробуйте и знакомьтесь с авторами и брендами." },
  { href: "#afterparty", title: "Танцевать под хиты нулевых", detail: `Вечеринка с диджеем после выступлений · ${afterpartyTime}.` },
] as const;

export default function FestivalFormat() {
  return (
    <section className="festival-format" id="festival-format" aria-labelledby="festival-format-title">
      <div className="container">
        <div className="festival-format-intro">
          <div>
            <p className="festival-format-place">Петербург · «{event.venue}»</p>
            <h2 id="festival-format-title">От сцены к психологу. <em>А потом к бару.</em></h2>
            <p className="festival-format-lead">Психологи, личные консультации, выставка и бар в одном гастропространстве. Приходите с вопросом про отношения, с партнёром или с друзьями. Вечер можно собрать по-своему.</p>
            <a className="festival-format-cta" href="#pricing">Хочу на фестиваль</a>
          </div>
          <figure className="festival-format-photo">
            <img src="/venue/venue-tea.jpeg" alt="Гостиная гастропространства «Антресоль и Перец»" width={585} height={371} loading="lazy" />
          </figure>
        </div>
        <ul className="festival-format-choices">
          {waysToSpendTheEvening.map(({ href, title, detail }) => (
            <li key={href}>
              <a href={href}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
