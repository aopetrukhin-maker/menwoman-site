import { afterpartyTime, festivalEvent as event } from "./festival-event";
import "./festival-evening.css";

type ScheduleEntry = { time: string; title: string; detail?: string };
type ScheduleChapter = { time: string; title: string; entries: ScheduleEntry[] };

const chapters: ScheduleChapter[] = [
  {
    time: "16:00–17:00",
    title: "Открытие города",
    entries: [
      { time: "16:00–16:45", title: "За закрытыми дверями", detail: "Встреча гостей и знакомство с площадкой." },
      { time: "16:45–17:00", title: "Город открывает двери", detail: "Открытие фестиваля и приветственное слово основателя Алексея Петрухина." },
    ],
  },
  {
    time: "17:00–18:00",
    title: "Любовь без иллюзий",
    entries: [
      { time: "17:03–17:18", title: "Елена Гусева", detail: "«Ты всё придумала!»: когда любовь превращается в абьюз и как из него выбраться" },
      { time: "17:18–17:33", title: "Елена Афанасьева", detail: "В отношениях нас двое — или всё-таки больше? Как вернуть в отношения формат «нас двое»" },
      { time: "17:33–17:45", title: "Вопросы и диалог с экспертами" },
      { time: "17:45–18:00", title: "С первого взгляда", detail: "Интерактив «Три вопроса незнакомцу», свободное общение и выставка." },
    ],
  },
  {
    time: "18:00–19:00",
    title: "О чём молчат в отношениях",
    entries: [
      { time: "18:00–18:15", title: "Ольга Жильникова", detail: "Как вернуть свою женскую силу и стать источником любви и желания" },
      { time: "18:15–18:30", title: "Открытый диалог", detail: "Вопросы из зала и интерактив о близости и отношениях." },
      { time: "18:30–18:45", title: "Светлана Лапухина", detail: "Сначала Я. Потом МЫ. Любовь и отношения после 40" },
      { time: "18:45–19:00", title: "Время для себя", detail: "Знакомство с экспертами, индивидуальные консультации, практики и выставка." },
    ],
  },
  {
    time: "19:00–20:20",
    title: "Всё решает встреча",
    entries: [
      { time: "19:00–19:15", title: "Екатерина Тистол", detail: "Как путешествия меняют наше окружение, отношения и возможности" },
      { time: "19:15–19:30", title: "Наталья Ванюшкина", detail: "«Вы даже не представляете, сколько вам можно!»" },
      { time: "19:30–19:45", title: "Злата Нечаева", detail: "«Ты меня не слышишь!» Почему мы ссоримся и как разорвать этот круг" },
      { time: "19:45–20:15", title: "Ангелина Росла", detail: "Архитектор реальности: 5 ключей манифестации" },
      { time: "20:15–20:20", title: "Второй шанс на первое впечатление", detail: "Короткий интерактив знакомств. Найдите что-то общее с человеком рядом." },
    ],
  },
  {
    time: "20:20–21:50",
    title: "Без масок. По-настоящему",
    entries: [
      { time: "20:20–20:35", title: "Ольга Васильева", detail: "Как сохранить страсть в отношениях" },
      { time: "20:35–21:05", title: "Евгения Цапина", detail: "Резолюция эгоизма: почему любить себя — это не про одиночество, а про готовность к близости" },
      { time: "21:05–21:35", title: "Татьяна Ситникова", detail: "Физика личного бренда: почему у женщин и мужчин разные законы роста" },
      { time: "21:35–21:50", title: "Галина Власова", detail: "Что такое любовь? За что нас любят и как научиться любить. Три закона счастливой жизни" },
    ],
  },
  {
    time: "21:50–22:30",
    title: "Музыкальный финал",
    entries: [
      { time: "21:50–22:16", title: "Босиком. Услышать себя", detail: "Саша Бочар и Олег Гром." },
      { time: "21:53–22:16", title: "Музыкальная сказка", detail: "Живое звучание поющих чаш, гонга и перкуссии." },
      { time: "22:16–22:30", title: "Ключ к новой истории", detail: "Завершение основной программы и переход к вечеринке." },
    ],
  },
];

export default function FestivalSchedule() {
  return (
    <section className="festival-schedule" id="schedule" aria-labelledby="festival-schedule-title">
      <div className="container festival-schedule-layout">
        <header className="festival-schedule-intro">
          <p>{event.dateLabel} · 16:00–00:00</p>
          <h2 id="festival-schedule-title">Расписание вечера</h2>
          <p>Откройте нужный блок, чтобы увидеть время выступлений, темы и интерактивы.</p>
        </header>
        <div>
          <div className="festival-schedule-chapters">
            {chapters.map(({ time, title, entries }, index) => (
              <details key={time} open={index === 0}>
                <summary>
                  <span className="festival-schedule-time">{time}</span>
                  <strong>{title}</strong>
                </summary>
                <ul>
                  {entries.map(entry => (
                    <li key={entry.time}>
                      <span className="festival-schedule-time">{entry.time}</span>
                      <div>
                        <strong>{entry.title}</strong>
                        {entry.detail && <p>{entry.detail}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <a className="festival-schedule-party" href="#afterparty">
              <span className="festival-schedule-time">{afterpartyTime}</span>
              <strong>Вечеринка нулевых</strong>
            </a>
          </div>
          <p className="festival-schedule-note">Весь вечер работают <a href="#consultations">экспертная зона</a> и <a href="#expo">выставка</a>. Программа может измениться.</p>
        </div>
      </div>
    </section>
  );
}
