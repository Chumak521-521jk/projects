import ContactForm from "./components/ContactForm";
import styles from "./page.module.css";

const BENEFITS = [
  {
    icon: "1",
    title: "Лендинг за 5 рабочих дней",
    text: "Прототип, дизайн и вёрстка — по одному согласованию на каждый этап. Сроки фиксируем в договоре, а не «как получится».",
  },
  {
    icon: "2",
    title: "Форма, которая не теряет заявки",
    text: "Поля проверяются на лету, ошибка подсвечивается рядом с вводом — человек спокойно доходит до кнопки и не уходит.",
  },
  {
    icon: "3",
    title: "Заявки, почта и CRM сразу",
    text: "Подключаем уведомления, UTM-метки и аналитику: вы видите, откуда пришёл клиент и сколько стоило обращение.",
  },
];

const FAQ = [
  {
    question: "Сколько стоит лендинг с формой заявки?",
    answer:
      "Базовая страница — от 45 000 ₽. В цену входят прототип, дизайн, адаптивная вёрстка, форма с проверкой полей и подключение почты. Смету фиксируем до старта и не меняем по ходу работ.",
  },
  {
    question: "Как быстро вы запускаете страницу?",
    answer:
      "Обычно 5 рабочих дней с момента, когда есть бриф и материалы. Если контент готов, соберём страницу за 2 дня — обсудим на первом созвоне.",
  },
  {
    question: "Что нужно от меня на старте?",
    answer:
      "Только заявка: имя, email и пара предложений о бизнесе и цели страницы. Дальше присылаем короткий бриф и помогаем с текстом и структурой блоков.",
  },
  {
    question: "Можно ли что-то поменять после запуска?",
    answer:
      "Да. Две недели правок по текстам и блокам входят в стоимость. Дальше — почасовая доработка или поддержка с A/B-тестами по данным аналитики.",
  },
  {
    question: "Куда уходят данные из формы?",
    answer:
      "На этой странице — никуда: это демонстрационная версия, проверка выполняется прямо в браузере и данные не покидают устройство. В рабочем проекте заявка приходит на почту и в CRM.",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href="#top">
          ЛидЛаб — лендинги под заявки
        </a>
        <nav className={styles.nav}>
          <a href="#benefits">Что получаете</a>
          <a href="#faq">Вопросы</a>
          <a href="#form">Заявка</a>
        </nav>
      </header>

      <main className={styles.main}>
        <section id="top" className={styles.hero}>
          <div className={styles.heroText}>
            <span className={styles.badge}>Собираем лендинги для малого бизнеса</span>
            <h1 className={styles.heroTitle}>
              Страница, которая превращает посетителей в заявки
            </h1>
            <p className={styles.heroLead}>
              Прототип, дизайн, вёрстка и форма с проверкой полей — за 5 рабочих дней. Заявка
              приходит вам на почту и в CRM, а стоимость обращения видна в аналитике.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.buttonPrimary} href="#form">
                Рассчитать проект
              </a>
              <a className={styles.buttonGhost} href="#benefits">
                Что входит в работу
              </a>
            </div>
          </div>
          <aside className={styles.heroCard}>
            <h2 className={styles.heroCardTitle}>Что уже включено</h2>
            <ul className={styles.rules}>
              <li>Прототип и дизайн под ваш продукт</li>
              <li>Адаптив под телефон, планшет и десктоп</li>
              <li>Форма с проверкой полей и уведомлениями</li>
              <li>UTM-метки и подключённая аналитика</li>
            </ul>
          </aside>
        </section>

        <section id="benefits" className={styles.section}>
          <h2 className={styles.sectionTitle}>Почему с нами удобно работать</h2>
          <p className={styles.sectionLead}>
            Никаких «созвонов ради созвонов»: вы видите смету, сроки и результат на каждом этапе.
          </p>
          <div className={styles.grid}>
            {BENEFITS.map((item) => (
              <article key={item.title} className={styles.card}>
                <span className={styles.cardIcon}>{item.icon}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className={styles.section}>
          <h2 className={styles.sectionTitle}>Частые вопросы</h2>
          <p className={styles.sectionLead}>
            Собрали то, о чём спрашивают чаще всего до старта проекта.
          </p>
          <div className={styles.faq}>
            {FAQ.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="form" className={`${styles.section} ${styles.formSection}`}>
          <div className={styles.formAside}>
            <h2 className={styles.sectionTitle}>Расскажите о проекте</h2>
            <p className={styles.sectionLead}>
              Заполните форму — ответим в течение одного рабочего дня, пришлём смету и сроки под
              вашу задачу.
            </p>
            <p className={styles.formNote}>
              Это демонстрационная версия страницы: данные остаются в браузере и никуда не
              отправляются. Проверка полей работает так же, как в рабочем проекте.
            </p>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className={styles.footer}>
        <span>ЛидЛаб — лендинги, которые приносят заявки</span>
        <span>Демо-страница студии: форма работает без отправки на сервер</span>
      </footer>
    </div>
  );
}
