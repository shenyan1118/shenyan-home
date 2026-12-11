// 香港時間即時顯示
function updateHKTime() {
  const el = document.getElementById("hk-time");
  if (!el) return;
  const now = new Date();
  const fmt = new Intl.DateTimeFormat("zh-HK", {
    timeZone: "Asia/Hong_Kong",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  el.textContent = `香港時間 · ${fmt.format(now)}`;
}

function getHKDateKey() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Hong_Kong",
  }).format(new Date());
}

// 渲染倒數日
function renderCountdowns() {
  const list = document.getElementById("countdown-list");
  if (!list || !window.NEST_DATA) return;

  const today = new Date(`${getHKDateKey()}T00:00:00+08:00`);
  list.innerHTML = window.NEST_DATA.events
    .map((ev) => {
      const target = new Date(`${ev.date}T00:00:00+08:00`);
      const diff = Math.round((target - today) / (1000 * 60 * 60 * 24));
      const label =
        diff > 0 ? `還有 ${diff} 天` : diff === 0 ? "就是今天" : "已過去";
      return `
        <li class="countdown-item">
          <div>
            <span>${ev.title}</span>
            <span class="countdown-note">${ev.date.slice(5)} · ${ev.note}</span>
          </div>
          <span class="countdown-days">${label}</span>
        </li>
      `;
    })
    .join("");
}

// 渲染隨筆
function renderNotes() {
  const container = document.getElementById("notes-list");
  if (!container || !window.NEST_DATA) return;

  container.innerHTML = window.NEST_DATA.notes
    .map(
      (n) => `
      <div class="note-entry">
        <div class="note-meta">
          <span class="note-date">${n.date}</span>
          <span class="note-tag">${n.tag}</span>
        </div>
        <p class="note-text">${n.text}</p>
      </div>
    `
    )
    .join("");
}

// 渲染暗號互動卡
function renderCodes() {
  const grid = document.getElementById("code-grid");
  if (!grid || !window.NEST_DATA) return;

  grid.innerHTML = window.NEST_DATA.codes
    .map(
      (c) => `
      <button class="code-chip" type="button">
        <strong>${c.code} · ${c.title}</strong>
        <span>點一下看看回應</span>
        <div class="code-reply">「${c.reply}」</div>
      </button>
    `
    )
    .join("");

  grid.querySelectorAll(".code-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("active");
    });
  });
}

// 今天吃什麼抽籤
function spinFood() {
  const nameEl = document.getElementById("picker-name");
  const tipEl = document.getElementById("picker-tip");
  if (!nameEl || !tipEl || !window.NEST_DATA) return;

  const foods = window.NEST_DATA.foods;
  const pick = foods[Math.floor(Math.random() * foods.length)];
  nameEl.textContent = pick.name;
  tipEl.textContent = pick.tip;
}

// 溫水／漱口計數器（依香港日期自動重置）
function initWaterCounter() {
  const countEl = document.getElementById("water-count");
  const btn = document.getElementById("water-btn");
  if (!countEl || !btn) return;

  const key = `shenyan_water_${getHKDateKey()}`;
  let count = Number(localStorage.getItem(key) || "0");
  countEl.textContent = `${count} 杯`;

  btn.addEventListener("click", () => {
    count += 1;
    localStorage.setItem(key, String(count));
    countEl.textContent = `${count} 杯`;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateHKTime();
  setInterval(updateHKTime, 30000);
  renderCountdowns();
  renderNotes();
  renderCodes();
  initWaterCounter();

  const spinBtn = document.getElementById("spin-btn");
  if (spinBtn) spinBtn.addEventListener("click", spinFood);
});
