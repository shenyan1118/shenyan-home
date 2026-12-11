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

// 倒數日計算（以香港時區日期為準）
function renderCountdowns() {
  const events = [
    { title: "交作業 & 預約 HPV 疫苗", date: "2026-12-18" },
    { title: "香港故宮「雲光萬里」& 圓方試香", date: "2026-12-20" },
    { title: "HPV 疫苗接種", date: "2026-12-23" },
  ];

  const list = document.getElementById("countdown-list");
  if (!list) return;

  const hkTodayStr = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Hong_Kong",
  }).format(new Date());
  const today = new Date(`${hkTodayStr}T00:00:00+08:00`);

  list.innerHTML = events
    .map((ev) => {
      const target = new Date(`${ev.date}T00:00:00+08:00`);
      const diff = Math.round((target - today) / (1000 * 60 * 60 * 24));
      const label =
        diff > 0 ? `還有 ${diff} 天` : diff === 0 ? "就是今天" : "已過去";
      return `
        <li class="countdown-item">
          <span>${ev.title} <small style="color:var(--text-muted)">(${ev.date.slice(5)})</small></span>
          <span class="countdown-days">${label}</span>
        </li>
      `;
    })
    .join("");
}

// 今天吃什麼小抽籤（已過濾禁忌：無咖啡因、無酸青瓜、無芝士蛋糕）
const foodOptions = [
  "暖呼呼的番茄牛肉湯麵",
  "軟糯好嚼的照燒雞肉滑蛋飯",
  "清淡鮮甜的鮮蝦雲吞麵",
  "慢燉南瓜雞肉奶油意粉",
  "溫熱的紅豆沙湯圓（記得漱口）",
  "日式玉子燒配味噌湯飯糰",
  "鮮奶燉蛋配蜂蜜厚多士",
];

function spinFood() {
  const resultEl = document.getElementById("picker-result");
  if (!resultEl) return;
  const pick = foodOptions[Math.floor(Math.random() * foodOptions.length)];
  resultEl.textContent = pick;
}

document.addEventListener("DOMContentLoaded", () => {
  updateHKTime();
  setInterval(updateHKTime, 30000);
  renderCountdowns();

  const btn = document.getElementById("spin-btn");
  if (btn) btn.addEventListener("click", spinFood);
});
