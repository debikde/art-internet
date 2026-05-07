// script.js
const screens = [
  "loading",
  "news",
  "statement",
  "flag",
  "serbia",
  "error"
];

const versions = [
  "версия без гарантии",
  "локальная копия",
  "страница на честном слове",
  "содержимое не закреплено",
  "доступ уточняется"
];

const titles = {
  loading: "Загрузка",
  news: "Новости из места, где есть интернет",
  statement: "Сообщение на экране",
  flag: "Цветовая диагностика",
  serbia: "Маршрут построен",
  error: "Ошибка доступа к доступу"
};

const subtitles = {
  loading: "Информация доступна с задержкой.",
  news: "Ниже опубликована новость.",
  statement: "Информация с текстом.",
  flag: "Сегодня ставишь ВПН, а завтра НАТО сдашься в плен.",
  serbia: "Интернет не нашёл обходной маршрут.",
  error: "Волк не тот кто волк, а тот кто волк."
};

const connectionTexts = {
  loading: "WAIT",
  news: "SIGNAL",
  statement: "TEXT",
  flag: "PIXELS",
  serbia: "ROUTE",
  error: "ERROR"
};

const connectionSpecs = {
  loading: "идёт",
  news: "ловит слухи",
  statement: "держится",
  flag: "проверяет",
  serbia: "смотрит на Балканы",
  error: "упало"
};

const technologySpecs = {
  loading: "загрузка",
  news: "новость",
  statement: "надпись",
  flag: "пиксели",
  serbia: "маршрут",
  error: "сбой"
};

const vpnSpecs = {
  loading: "не помогает",
  news: "не объясняет",
  statement: "не нужен",
  flag: "не при делах",
  serbia: "молчит",
  error: "опоздал"
};

const loadingPhrases = [
  "Проверяем, можно ли открыть смысл.",
  "Ищем маршрут между листовкой и экраном.",
  "Удаляем слишком уверенные формулировки.",
  "Переводим содержание.",
  "Согласовываем страницу.",
  "Пытаемся загрузить.",
  "Ожидание.",
  "Система не зависла."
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
  "ЕСЛИ СТРАНИЦА НЕ ОТКРЫЛАСЬ, ОНА ВСЁ РАВНО ПРОИЗОШЛА",
  "ИНТЕРНЕТ ЗДЕСЬ.",
  "СОДЕРЖАНИЕ ВРЕМЕННО ПРИНЯЛО ВИД НОСИТЕЛЯ",
  "НЕ ВСЯКАЯ ЗАГРУЗКА ХОЧЕТ ЗАКОНЧИТЬСЯ",
  "ЛИСТОВКА ОТКРЫВАЕТСЯ С УВЕРЕННОСТЬЮ В ЗАВТРАШНЕМ ДНЕ"
];

const flagTexts = [
  "Система просит относиться к ним как к цветам.",
  "Цветовая комбинация выглядит знакомо, но мы настаиваем: это просто три полосы.",
  "Система показывает объект. Объект утверждает, что он графический элемент."
];

const serbiaTexts = [
  "Маршрут построен через место, где красный, синий и белый снова встретились, но уже в другой последовательности.",
  "Балканский режим включается.",
  "Сербия на карте выглядит как дружелюбная промежуточная вкладка.",
  "Система нашла обходной путь, но решила не хвастаться."
];

const serbiaResults = [
  "Роуминг проверен. Ничего не стало понятнее.",
  "Маршрут отвечает вежливо.",
  "Связь есть.",
  "Пакеты данных ушли в сторону Белграда.",
  "Проверка завершена. Кнопка чувствует себя полезной."
];

const errors = [
  {
    code: "404",
    title: "Страница не найдена.",
    text: "Интернет вышел покурить. Звоните по номеру +7 800 200 0 200"
  },
  {
    code: "451",
    title: "Контент предпочёл не раскрываться",
    text: "Это не запрет."
  },
  {
    code: "200",
    title: "Всё в порядке, просто ничего не произошло",
    text: "Сервер сообщает об успехе."
  },
  {
    code: "503",
    title: "Смысл временно занят",
    text: "Он обязательно вернётся, главное верить."
  },
  {
    code: "418",
    title: "Сайт оказался чайником",
    text: "А вы что хотели?"
  }
];

const tickerMessages = [
  "бумажная версия загружена успешно",
  "скролл глазами доступен",
  "цифровой слой проверяет свой пульс",
  "cookies не обнаружены, крошки возможны",
  "если ничего не происходит, это тоже поведение",
  "страница не обновляется сама",
  "для нового варианта полностью обновите страницу",
  "интернет временно притворяется листовкой"
];

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function cloneTemplate(id) {
  const template = document.getElementById(id);
  return template.content.firstElementChild.cloneNode(true);
}

function setMeta(screen) {
  setText("versionLabel", pick(versions));
  setText("mainTitle", titles[screen]);
  setText("mainSubtitle", subtitles[screen]);
  setText("statusText", connectionTexts[screen]);
  setText("connectionSpec", connectionSpecs[screen]);
  setText("technologySpec", technologySpecs[screen]);
  setText("vpnSpec", vpnSpecs[screen]);
}

function renderLoading(container) {
  const node = cloneTemplate("tpl-loading");
  node.querySelector("#loadingPhrase").textContent = pick(loadingPhrases);
  container.appendChild(node);

  const phrase = node.querySelector("#loadingPhrase");

  window.setInterval(() => {
    phrase.textContent = pick(loadingPhrases);
  }, 3200);
}

function renderNews(container) {
  const node = cloneTemplate("tpl-news");
  const item = pick(news);

  node.querySelector("#newsDate").textContent = new Date().toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });

  node.querySelector("#newsTitle").textContent = item.title;
  node.querySelector("#newsText").textContent = item.text;

  container.appendChild(node);
}

function renderStatement(container) {
  const node = cloneTemplate("tpl-statement");
  node.querySelector("#statementText").textContent = pick(statements);
  container.appendChild(node);
}

function renderFlag(container) {
  const node = cloneTemplate("tpl-flag");
  node.querySelector("#flagText").textContent = pick(flagTexts);
  container.appendChild(node);
}

function renderSerbia(container) {
  const node = cloneTemplate("tpl-serbia");
  node.querySelector("#serbiaText").textContent = pick(serbiaTexts);

  const button = node.querySelector("#serbiaBtn");
  const result = node.querySelector("#serbiaResult");

  button.addEventListener("click", () => {
    result.textContent = pick(serbiaResults);
  });

  container.appendChild(node);
}

function renderError(container) {
  const node = cloneTemplate("tpl-error");
  const item = pick(errors);

  node.querySelector("#errorCode").textContent = item.code;
  node.querySelector("#errorTitle").textContent = item.title;
  node.querySelector("#errorText").textContent = item.text;

  const button = node.querySelector("#tryAgainBtn");

  button.addEventListener("click", () => {
    const next = pick(errors);
    node.querySelector("#errorCode").textContent = next.code;
    node.querySelector("#errorTitle").textContent = next.title;
    node.querySelector("#errorText").textContent = next.text;
  });

  container.appendChild(node);
}

function renderTicker() {
  const ticker = document.getElementById("ticker");
  const text = [...tickerMessages, ...tickerMessages]
      .map((item) => `∙ ${item}`)
      .join("  ");

  ticker.textContent = text;
}

function render() {
  const container = document.getElementById("dynamicContent");
  const screen = pick(screens);

  container.innerHTML = "";
  setMeta(screen);

  if (screen === "loading") renderLoading(container);
  if (screen === "news") renderNews(container);
  if (screen === "statement") renderStatement(container);
  if (screen === "flag") renderFlag(container);
  if (screen === "serbia") renderSerbia(container);
  if (screen === "error") renderError(container);

  renderTicker();
}

render();