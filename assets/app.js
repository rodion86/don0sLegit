/* don0s recode — landing interactions */
(() => {
  "use strict";

  const SHA = "261BA6C471EBC0B0BA744FD5AB2EA53C909655476BBA50FBAEA03B4236972D2D";

  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* toast */
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  let toastTimer = 0;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 1800);
  };

  /* client menu preview */
  const modules = {
    combat: [
      ["KillAura", "8 ротаций, захват цели 3.35", true],
      ["TriggerBot", "Удар в момент наводки", true],
      ["AimAssistant", "Плавная помощь прицелу", true],
      ["Velocity", "Контроль отбрасывания", true],
      ["Criticals", "Критический удар", false],
      ["HitBoxes", "Расширение хитбоксов", false],
    ],
    movement: [
      ["Fly", "Motion · Glide · Vanilla", true],
      ["AutoSprint", "Бег без удержания клавиши", true],
      ["KeepSprint", "Скорость после удара", true],
      ["ShiftTAP", "Тап шифтом", true],
      ["Timer", "Ускорение тиков", false],
      ["FreeCam", "Свободная камера", false],
    ],
    render: [
      ["PlayerESP", "Подсветка игроков", true],
      ["MobESP", "Подсветка мобов", true],
      ["Nametags", "Информативные никнеймы", true],
      ["TargetESP", "Метка цели", true],
      ["ItemESP", "Подсветка предметов", false],
      ["MotionBlur", "Смазывание движения", false],
      ["Shaders", "Постобработка", false],
    ],
    player: [
      ["AutoTotem", "Тотем в офф-хенд", true],
      ["AutoArmor", "Броня из инвентаря", true],
      ["ItemScroller", "Быстрый перенос вещей", true],
      ["Avatar PNG", "Мини-аватар у ника с модом", true],
      ["AutoEXP", "Зелья опыта", false],
      ["ChestSorter", "Сортировка сундуков", false],
      ["ItemDropper", "Выброс предметов", false],
    ],
    misc: [
      ["Optimization", "Подъём FPS", true],
      ["FullBright", "Яркость без зелий", true],
      ["Panic", "Мгновенный сброс клиента", true],
      ["NoRender", "Отключение эффектов", false],
      ["NameProtect", "Скрытие ника", false],
      ["ConfigText", "Конфиг как текст", false],
    ],
  };

  const list = document.getElementById("previewList");
  const tabs = [...document.querySelectorAll(".preview-tabs button")];

  const renderList = (key) => {
    if (!list) return;
    list.replaceChildren();
    for (const [name, desc, on] of modules[key] || []) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "preview-row" + (on ? " is-on" : "");
      row.setAttribute("aria-pressed", String(on));

      const text = document.createElement("span");
      text.className = "preview-row__text";
      const strong = document.createElement("strong");
      strong.textContent = name;
      const small = document.createElement("small");
      small.textContent = desc;
      text.append(strong, small);

      const sw = document.createElement("span");
      sw.className = "pv-switch";
      sw.setAttribute("aria-hidden", "true");

      row.append(text, sw);
      row.addEventListener("click", () => {
        const active = row.classList.toggle("is-on");
        row.setAttribute("aria-pressed", String(active));
      });
      list.appendChild(row);
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      renderList(tab.dataset.tab);
    });
  });
  renderList("combat");

  /* nav scroll spy */
  const navLinks = [...document.querySelectorAll(".nav a[data-nav]")];
  const sectionIds = ["home", "features", "download", "install", "faq"];
  const navForSection = { install: "download" };
  const spy = () => {
    let current = "home";
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 130) current = id;
    }
    const navId = navForSection[current] || current;
    navLinks.forEach((a) => {
      if (a.dataset.nav === navId) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  };
  spy();
  window.addEventListener("scroll", spy, { passive: true });

  /* copy sha */
  const copyBtn = document.getElementById("copySha");
  const fallbackCopy = (text) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  };
  copyBtn.addEventListener("click", async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(SHA);
      ok = true;
    } catch {
      ok = fallbackCopy(SHA);
    }
    showToast(ok ? "SHA-256 скопирован" : "Не удалось скопировать");
  });

  const dlBtn = document.getElementById("dlBtn");
  dlBtn.addEventListener("click", () => showToast("Загрузка don0s-recode-5.5.jar…"));
})();
