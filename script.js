// script.js

const versions = [
  "не основная версия",
  "попытка цифровой копии",
  "страница после листовки",
  "доступ через привычку",
  "приложение без файла"
];

const downloadStatuses = [
  "проверяем бумажный носитель",
  "ищем цифровую копию",
  "сравниваем с тем, что уже было в руках",
  "создаём видимость передачи",
  "загрузка выглядит почти убедительно",
  "файл не найден",
  "возвращаемся к листовке"
];

const news = [
  {
    title: "Флаг в Мурманске ненадолго открыл балканский портал",
    text: "Утром над входом в учебное заведение заметили триколор в непривычном порядке: красный, синий, белый. Студенты решили, что здание на пару часов стало филиалом Сербии или сдало экзамен по панславизму раньше расписания. Геополитический сдвиг ограничился одним крыльцом."
  },
  {
    title: "Пользователь обнаружил контент без авторизации",
    text: "Очевидцы сообщают: человек несколько секунд искал кнопку принятия условий, потом понял, что уже читает. Случай признан редким, почти бумажным."
  },
  {
    title: "Онлайн-слой пообещал раскрыться позже, но выглядел убедительно",
    text: "Редакция не смогла подтвердить наличие продолжения, зато зафиксировала красивую загрузку. Иногда этого хватает, чтобы все сделали вид, что процесс идёт."
  },
  {
    title: "Листовка заявила, что не собирает cookies, и ей поверили",
    text: "На поверхности бумаги нашли только сгибы, отпечатки пальцев и следы человека, который всё-таки дочитал. Передача данных третьим лицам не выявлена."
  },
  {
    title: "Интернет снова стал не местом встречи, а условием входа",
    text: "Участники обсуждения согласились, что сеть похожа на комнату, куда все вошли через разные двери и теперь не уверены, что находятся в одном здании."
  },
  {
    title: "Бумажная версия открылась быстрее цифровой и начала держаться увереннее",
    text: "Листовка была доступна сразу после передачи из рук в руки. Сайт в это время размышлял, грузиться ли ему полностью или сохранить интригу."
  }
];

const statements = [
  "БУМАГА НЕ ПРОСИТ РАЗРЕШЕНИЯ БЫТЬ ПРОЧИТАННОЙ",
  "ЭКРАН ОБЕЩАЛ БОЛЬШЕ, ЧЕМ СМОГ ПОКАЗАТЬ",
  "СНАЧАЛА БЫЛ ДОСТУП. ПОТОМ УЖЕ УСЛОВИЯ",
  "QR-КОД НЕ СОДЕРЖАЛ СООБЩЕНИЕ. ОН СОДЕРЖАЛ ПРИВЫЧКУ",
  "ИНТЕРНЕТ ЗДЕСЬ. НО НЕ ГЛАВНЫЙ",
  "СООБЩЕНИЕ НЕ ИСЧЕЗЛО. ОНО ОСТАЛОСЬ НА БУМАГЕ",
  "НЕ ВСЯКАЯ ЗАГРУЗКА ХОЧЕТ ЗАКОНЧИТЬСЯ",
  "ЛИСТОВКА ОТКРЫЛАСЬ ДО ТОГО, КАК САЙТ НАЧАЛ СТАРАТЬСЯ"
];

const flagTexts = [
  "Система просит относиться к цветам как к цветам. У системы не всегда получается.",
  "Цветовая комбинация выглядит знакомо, но мы настаиваем: это просто три полосы.",
  "Объект утверждает, что он графический элемент. Среда смотрит на него слишком внимательно."
];

const serbiaTexts = [
  "Маршрут построен через место, где красный, синий и белый снова встретились, но уже в другой последовательности.",
  "Балканский режим включается, когда цифровой путь хочет казаться обходным, но остаётся привычкой.",
  "Сербия на карте выглядит как дружелюбная промежуточная вкладка.",
  "Система нашла обходной путь, но решила не хвастаться."
];

const errors = [
  {
    code: "404",
    title: "Файл не найден",
    text: "Цифровая версия не создана. Основная версия уже была передана на бумаге."
  },
  {
    code: "204",
    title: "Нет содержимого",
    text: "Сервер ничего не вернул. Листовка, в отличие от сервера, уже всё сделала."
  },
  {
    code: "200",
    title: "Всё в порядке",
    text: "Запрос выполнен успешно. Ничего скачивать не нужно."
  },
  {
    code: "503",
    title: "Цифровой путь временно занят",
    text: "Он занят тем, что пытается выглядеть необходимым."
  },
  {
    code: "418",
    title: "Сайт оказался чайником",
    text: "А бумага оказалась носителем. Неловко вышло."
  }
];

const tickerMessages = [
  "бумажная версия уже загружена",
  "цифровой файл не создан",
  "скролл не является продолжением",
  "cookies не используются",
  "для нового варианта обновите страницу полностью",
  "основной носитель: листовка",
  "передача возможна из рук в руки"
];

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function chance(value) {
  return Math.random() < value;
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setMeta(state) {
  const meta = {
    intro: {
      title: "Вы покинули бумажную версию",
      subtitle: "Листовка уже была доступна. Вы перешли по QR-коду, чтобы попробовать привычный цифровой путь.",
      status: "PAPER LEFT"
    },
    loading: {
      title: "Подготовка цифровой версии",
      subtitle: "Сайт пытается сделать файл из того, что уже было передано физически.",
      status: "DOWNLOAD"
    },
    result: {
      title: "Цифровая версия не скачана",
      subtitle: "Файл не появился. Сообщение осталось там, где оно уже было: на листовке.",
      status: "NO FILE"
    },
    noise: {
      title: "Получен сетевой остаток",
      subtitle: "Вместо полной версии сайт выдал фрагмент: новость, цвет, ошибку или надпись.",
      status: "NOISE"
    }
  };

  const current = meta[state] || meta.intro;

  setText("versionLabel", pick(versions));
  setText("mainTitle", current.title);
  setText("mainSubtitle", current.subtitle);
  setText("statusText", current.status);
}

function renderTicker() {
  const ticker = document.getElementById("ticker");
  if (!ticker) return;

  const text = [...tickerMessages, ...tickerMessages]
      .map((item) => `∙ ${item}`)
      .join("  ");

  ticker.textContent = text;
}

function renderIntro() {
  const container = document.getElementById("dynamicContent");

  container.innerHTML = "";
  setMeta("intro");

  const node = document.createElement("div");
  node.className = "download-intro";

  node.innerHTML = `
    <p class="small-label">QR-код открыт</p>

    <h2>Попробуйте скачать оффлайн интернет</h2>
    <p>
      Здесь это движение будет выполнено до конца.
    </p>

    <button class="absurd-button download-button" type="button" id="downloadBtn">
      скачать оффлайн интернет
    </button>

    <p class="micro">
      Сайт не скачивает файлы на устройство.
    </p>
  `;

  container.appendChild(node);

  const button = node.querySelector("#downloadBtn");
  button.addEventListener("click", renderDownload, { once: true });
}

function renderDownload() {
  const container = document.getElementById("dynamicContent");

  container.innerHTML = "";
  setMeta("loading");

  const node = document.createElement("div");
  node.className = "download-process";

  node.innerHTML = `
    <div class="loader" aria-hidden="true"></div>

    <h2>Скачивание не началось</h2>

    <p id="downloadStatus">проверяем бумажный носитель</p>

    <div class="progress-shell" aria-hidden="true">
      <div class="progress-bar"></div>
    </div>

    <p class="micro">
      Файл готовится ровно до того места, где становится ясно, что он не нужен.
    </p>
  `;

  container.appendChild(node);

  const status = node.querySelector("#downloadStatus");
  let index = 0;

  const interval = window.setInterval(() => {
    index += 1;
    status.textContent = downloadStatuses[index] || pick(downloadStatuses);

    if (index >= downloadStatuses.length - 1) {
      window.clearInterval(interval);

      window.setTimeout(() => {
        if (chance(0.78)) {
          renderResult();
        } else {
          renderNoise();
        }
      }, 850);
    }
  }, 850);
}

function renderResult() {
  const container = document.getElementById("dynamicContent");

  container.innerHTML = "";
  setMeta("result");

  const node = document.createElement("div");
  node.className = "download-result";

  node.innerHTML = `
    <p class="small-label">результат попытки</p>

    <h2>Файл не создан</h2>

    <p>
      Цифровая версия не стала основной.
      Она только проверила привычку искать продолжение в экране.
    </p>

    <p>
      Полная версия уже была у вас в руках.
    </p>

    <div class="result-card">
      <span>основной носитель</span>
      <strong>листовка</strong>
    </div>

    <p class="micro">
      Обратная сторона листовки доступна для вашего сообщения. Передавайте информацию.
    </p>
  `;

  container.appendChild(node);
}

function renderNoise() {
  const container = document.getElementById("dynamicContent");

  container.innerHTML = "";
  setMeta("noise");

  const type = pick(["news", "statement", "flag", "serbia", "error"]);
  let fragment;

  if (type === "news") fragment = renderNewsNode();
  if (type === "statement") fragment = renderStatementNode();
  if (type === "flag") fragment = renderFlagNode();
  if (type === "serbia") fragment = renderSerbiaNode();
  if (type === "error") fragment = renderErrorNode();

  const wrapper = document.createElement("div");
  wrapper.className = "noise-wrapper";

  wrapper.innerHTML = `
    <p class="small-label">вместо файла получен фрагмент</p>
  `;

  wrapper.appendChild(fragment);

  const note = document.createElement("p");
  note.className = "micro";
  note.textContent = "Фрагмент не является полной версией. Полная версия осталась на бумаге.";

  wrapper.appendChild(note);
  container.appendChild(wrapper);
}

function renderNewsNode() {
  const item = pick(news);
  const node = document.createElement("div");

  node.className = "news-block";

  node.innerHTML = `
    <div class="label-row">
      <span class="label">новость</span>
      <span class="date">${new Date().toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  })}</span>
    </div>

    <h2>${item.title}</h2>
    <p>${item.text}</p>
  `;

  return node;
}

function renderStatementNode() {
  const node = document.createElement("div");

  node.className = "statement-block";

  node.innerHTML = `
    <p class="big-statement">${pick(statements)}</p>
  `;

  return node;
}

function renderFlagNode() {
  const node = document.createElement("div");

  node.className = "flag-block";

  node.innerHTML = `
    <div class="flag-card" aria-label="три горизонтальные полосы: белая, синяя и красная">
      <div class="flag stripe-white"></div>
      <div class="flag stripe-blue"></div>
      <div class="flag stripe-red"></div>
    </div>

    <h2>Цветовая комбинация</h2>
    <p>${pick(flagTexts)}</p>
  `;

  return node;
}

function renderSerbiaNode() {
  const node = document.createElement("div");

  node.className = "serbia-block";

  node.innerHTML = `
    <div class="route-map" aria-hidden="true">
      <span>RU</span>
      <i></i>
      <span>RS</span>
      <i></i>
      <span>?</span>
    </div>

    <h2>Маршрут построен</h2>
    <p>${pick(serbiaTexts)}</p>
  `;

  return node;
}

function renderErrorNode() {
  const item = pick(errors);
  const node = document.createElement("div");

  node.className = "error-block";

  node.innerHTML = `
    <div class="error-code">${item.code}</div>
    <h2>${item.title}</h2>
    <p>${item.text}</p>
  `;

  return node;
}

function renderNetworkNoise() {
  const container = document.getElementById("networkNoise");
  if (!container) return;

  if (!chance(0.42)) {
    container.innerHTML = `
      <p class="network-quiet">
        Никаких дополнительных данных ниже не обнаружено.
      </p>
    `;
    return;
  }

  const item = pick([
    pick(news).title,
    pick(statements),
    pick(flagTexts),
    pick(serbiaTexts),
    pick(errors).title
  ]);

  container.innerHTML = `
    <p class="noise-label">случайный остаток сети</p>
    <p class="noise-text">${item}</p>
  `;
}

function render() {
  renderIntro();
  renderTicker();
  renderNetworkNoise();
}

render();