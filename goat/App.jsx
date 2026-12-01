import React, { useEffect, useState } from "react";

const WIKI = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const WIKI_PAGE = "https://commons.wikimedia.org/wiki/File:";

const gallery = [
  { file: "African_Pygmy_Goat_001.jpg", caption: "Камерунская коза" },
  { file: "African_Pygmy_Goat_002.jpg", caption: "Коричневая камерунская коза" },
  { file: "African_Pygmy_Goat_003.jpg", caption: "Старая камерунская коза" },
  { file: "African_Pygmy_Goat_005.jpg", caption: "Карликовая камерунская коза" },
  { file: "African_Pygmy_Goat_head.jpg", caption: "Бяша" },
  { file: "African_Pygmy_Goat.jpg", caption: "Яша" },
];

export default function App() {
  const [facts, setFacts] = useState([]);

  useEffect(() => {
    fetch("/api/facts")
      .then((r) => r.json())
      .then(setFacts)
      .catch(() => setFacts([]));
  }, []);

  return (
    <div className="container">
      <h1>🐐 Камерунские козы в Ставропольском зоопарке</h1>

      <nav className="nav">
        <a href="#story">История</a>
        <a href="#about">О виде</a>
        <a href="#media">Медиа</a>
        <a href="#gallery">Галерея</a>
        <a href="#webcam">Трансляция</a>
        <a href="#donate">Поддержать</a>
      </nav>

      {/* История */}
      <section id="story" className="block">
        <h2>История одной семьи: Яша и Бяша</h2>
        <p>
          В контактном зоопарке Ставрополя живёт семейная пара камерунских козлов —{" "}
          <span className="highlight">Яша</span> и <span className="highlight">Бяша</span>.
          Яша прибыл из Калининградского зоопарка первым, но на новом месте он
          чувствовал себя одиноко: отказывался от еды и не шёл на контакт с людьми.
          Сотрудникам зоопарка пришлось снова отправиться в Калининград, чтобы
          привезти его подругу Бяшу.
        </p>
        <p>
          После воссоединения пара быстро освоилась, и теперь они — любимцы
          посетителей. Камерунские козы отличаются небольшим размером и длинными
          плоскоокруглыми рогами, загнутыми назад. Они очень ласковые, приветливые
          и хорошо поддаются дрессировке.
        </p>
        <p>
          Весной 2024 года в семействе камерунских коз Ставропольского зоопарка
          произошло пополнение: на свет появились{" "}
          <span className="highlight">пятеро козлят</span> и трое ягнят. Первые
          детёныши родились 20 января, а самый младший — 29 февраля. Управляющий
          зоопарком Фёдор Тримбалюк отметил, что малыши быстро развиваются: уже
          через пару часов после рождения они уверенно встают на ножки и следуют
          за мамой, а вскоре начинают пробовать сено и сухой корм.
        </p>
        <p>
          В марте 2026 года зоопарк снова пережил бэби-бум: родились четверо
          камерунских козлят, четверо ягнят и три муфлона. Сотрудники отмечают, что
          регулярное пополнение — лучший показатель комфортных условий содержания
          животных.
        </p>
      </section>

      {/* О виде */}
      <section id="about" className="block">
        <h2>📖 Камерунская коза: краткая справка о виде</h2>
        <p>
          <strong>Камерунская коза</strong> (также известная как африканская
          карликовая коза или пигмей) — одна из самых миниатюрных пород домашних
          коз в мире. Порода была выведена в Европе в конце XIX века на основе
          западноафриканских карликовых коз, которых традиционно разводили в
          Камеруне и Нигерии.
        </p>
        <div className="facts">
          {facts.map((f) => (
            <div key={f.title} className={"fact" + (f.highlight ? " fact-highlight" : "")}>
              <h3>
                {f.icon} {f.title}
              </h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Медиа */}
      <section id="media" className="media-section">
        <div className="media-item">
          <h3>📸 Главное фото</h3>
          <img src={WIKI + "African_Pygmy_Goat_001.jpg"} alt="Камерунская карликовая коза" />
        </div>
        <div className="media-item">
          <h3>🎥 Видео</h3>
          <iframe
            src="https://rutube.ru/play/embed/567affc7bd15459fe8e33b122a83e500/"
            title="Ставропольский зоопарк принимает новых жильцов"
            allowFullScreen
          />
          <p className="source-note">
            Видео: «Ставропольский зоопарк принимает новых жильцов» (Rutube)
          </p>
        </div>
      </section>

      {/* Галерея */}
      <section id="gallery" className="block">
        <h2>🖼️ Галерея: камерунские козы</h2>
        <div className="gallery">
          {gallery.map((g) => (
            <div className="gallery-item" key={g.file}>
              <a href={WIKI_PAGE + g.file} target="_blank" rel="noopener noreferrer">
                <img src={WIKI + g.file} alt={g.caption} />
                <div className="caption">{g.caption}</div>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Трансляция */}
      <section id="webcam" className="block">
        <h2>📺 Прямая трансляция</h2>
        <p>
          Камера установлена в главном амбаре и работает{" "}
          <strong>круглосуточно, 365 дней в году</strong>. Вы можете наблюдать за
          повседневной жизнью стада молочных коз: как они играют, едят, отдыхают и
          общаются друг с другом. Ферма также известна тем, что в сезон отёла
          проводит прямые трансляции рождения козлят и позволяет зрителям следить
          за их ростом.
        </p>
        <div className="stream-container">
          <iframe
            src={`https://player.twitch.tv/?channel=thegoatchick&parent=${window.location.hostname}&muted=true&autoplay=true`}
            title="TheGoatChick — Twin Willows Farm goat cam"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
        <p className="source-note">
          Источник: Twitch-канал{" "}
          <a href="https://www.twitch.tv/thegoatchick" target="_blank" rel="noopener noreferrer">
            TheGoatChick
          </a>{" "}
          (Twin Willows Farm, Индиана, США)
        </p>
      </section>

      {/* Донат */}
      <section id="donate" className="block">
        <h2>💛 Поддержать камерунских коз</h2>
        <p>
          Камерунские козы в Ставропольском зоопарке — <span className="highlight">Яша</span> и{" "}
          <span className="highlight">Бяша</span>, а также их потомство — нуждаются в
          постоянной заботе. Ваши пожертвования помогают обеспечить животных
          качественным сеном, свежими овощами, витаминными добавками и поддерживать
          комфортные условия в вольерах.
        </p>
        <p>
          Кроме того, средства идут на развитие контактного зоопарка,
          образовательные программы для детей и улучшение инфраструктуры. Каждый
          вклад, даже небольшой, делает жизнь наших коз еще лучше.
        </p>
        <p style={{ textAlign: "center" }}>
          <a
            className="donate-button"
            href="https://pay.cloudtips.ru/p/f96bfc44"
            target="_blank"
            rel="noopener noreferrer"
          >
            🐐 Поддержать коз
          </a>
        </p>
        <p className="source-note">
          Безопасная оплата через сервис{" "}
          <a href="https://cloudtips.ru" target="_blank" rel="noopener noreferrer">
            CloudTips
          </a>
          .
        </p>
        <p className="thank-you">
          🙏 Спасибо за вашу поддержку! Мы и наши козы искренне благодарим каждого,
          кто откликается.
        </p>
      </section>
    </div>
  );
}