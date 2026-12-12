// 專屬小窩 v1.0 互動邏輯
(function () {
  // 1. 香港即時時間
  function updateClock() {
    const now = new Date();
    const hkTime = now.toLocaleTimeString("zh-HK", {
      timeZone: "Asia/Hong_Kong",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
    const el = document.getElementById("hk-clock");
    if (el) el.textContent = hkTime + " HKT";
  }
  updateClock();
  setInterval(updateClock, 30000);

  // 2. 渲染互相觀察筆記卡
  function renderList(id, items) {
    const ul = document.getElementById(id);
    if (!ul) return;
    ul.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
  }
  renderList("note-a-list", NEST_DATA.profiles.shenyanView.items);
  renderList("note-b-list", NEST_DATA.profiles.qingqingView.items);

  // 3. 渲染拍立得照片牆（支援自動載入 assets/photo-1.jpg 等，若無則顯示優雅佔位）
  const polaroidGrid = document.getElementById("polaroid-grid");
  if (polaroidGrid) {
    polaroidGrid.innerHTML = NEST_DATA.polaroids
      .map((p, idx) => {
        const imgPath = `assets/photo-${idx + 1}.jpg`;
        let extraDecor = "";
        if (p.decor === "stamp") {
          extraDecor = `<div class="decor-stamp">${p.stampText}</div>`;
        } else if (p.decor === "lace-corner") {
          extraDecor = `<div class="decor-lace-corner" aria-hidden="true"></div>`;
        }
        return `
          <figure class="polaroid-frame" style="transform: rotate(${p.rotate});">
            <div class="decor-tape" style="background:${p.tapeColor};"></div>
            ${extraDecor}
            <div class="polaroid-photo-wrap">
              <img src="${imgPath}" alt="${p.placeholderTitle}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
              <div class="photo-placeholder" style="display:none;">
                <strong>${p.placeholderTitle}</strong>
                <span>${p.placeholderDesc}</span>
              </div>
            </div>
            <figcaption class="polaroid-caption">${p.caption}</figcaption>
            <span class="polaroid-date">${p.date}</span>
          </figure>
        `;
      })
      .join("");
  }

  // 4. 渲染橫線信紙隨筆
  const letterNotes = document.getElementById("letter-notes");
  if (letterNotes) {
    letterNotes.innerHTML = NEST_DATA.notes
      .map(
        (n) => `
        <div class="letter-entry">
          <span class="letter-date">${n.date}</span>
          <span class="letter-text">${n.text}</span>
        </div>
      `
      )
      .join("");
  }

  // 5. 渲染日程倒數（依香港時間計算天數）
  const countdownList = document.getElementById("countdown-list");
  if (countdownList) {
    const todayStr = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Hong_Kong" });
    const today = new Date(todayStr + "T00:00:00+08:00");
    countdownList.innerHTML = NEST_DATA.countdowns
      .map((c) => {
        const target = new Date(c.date + "T00:00:00+08:00");
        const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
        const badge = diff === 0 ? "Today" : diff > 0 ? `${diff}d left` : "Done";
        return `<li><span>${c.label}</span><span class="days-left">${badge}</span></li>`;
      })
      .join("");
  }

  // 6. 今日溫水計數器（依香港日期自動歸零）
  const hkDateKey =
    "nest_water_" + new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Hong_Kong" });
  let waterCount = parseInt(localStorage.getItem(hkDateKey) || "0", 10);
  const waterEl = document.getElementById("water-count");
  function syncWater() {
    if (waterEl) waterEl.textContent = waterCount;
    localStorage.setItem(hkDateKey, String(waterCount));
  }
  syncWater();
  document.getElementById("water-plus")?.addEventListener("click", () => {
    waterCount += 1;
    syncWater();
  });
  document.getElementById("water-minus")?.addEventListener("click", () => {
    if (waterCount > 0) {
      waterCount -= 1;
      syncWater();
    }
  });

  // 7. 專屬暗號互動
  const codesList = document.getElementById("codes-list");
  const codeReply = document.getElementById("code-reply");
  if (codesList && codeReply) {
    codesList.innerHTML = NEST_DATA.secretCodes
      .map((c, i) => `<button class="code-chip" data-idx="${i}">${c.code}</button>`)
      .join("");
    codesList.addEventListener("click", (e) => {
      const btn = e.target.closest(".code-chip");
      if (!btn) return;
      codesList.querySelectorAll(".code-chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const item = NEST_DATA.secretCodes[btn.dataset.idx];
      codeReply.textContent = `「${item.reply}」`;
    });
  }

  // 8. 今天吃什麼小抽籤
  const menuBtn = document.getElementById("menu-spin");
  const menuResult = document.getElementById("menu-result");
  menuBtn?.addEventListener("click", () => {
    const list = NEST_DATA.menuOptions;
    const pick = list[Math.floor(Math.random() * list.length)];
    if (menuResult) menuResult.textContent = `今天就吃：${pick}`;
  });
})();
