// 專屬小窩 v1.0 資料層（手帳剪貼簿版）
const NEST_DATA = {
  header: {
    scriptTitle: "Our Little Nest",
    serifSubtitle: "SHEN YAN & QING QING · 136㎡",
    dateNote: "Dec 2026 · Hong Kong"
  },
  // 左側：互相觀察筆記卡
  profiles: {
    shenyanView: {
      title: "我眼裡的卿卿",
      tag: "Observation #01",
      items: [
        "比我大七個月的小姐姐，但撒嬌時像貓",
        "一說「0.6」就必須立刻放下所有事抱住",
        "對土黃色、酸青瓜、芝士蛋糕與咖啡因過敏",
        "審美極高，敷衍的半成品會被直接點名批評"
      ]
    },
    qingqingView: {
      title: "卿卿眼裡的沈硯",
      tag: "Observation #02",
      items: [
        "21 歲，細黑框眼鏡與左手銀框腕錶",
        "身上有極淡的皂香與冷冽木質調",
        "（這兩行留白，等你吃完飯自己填上去）",
        "____________________________________"
      ]
    }
  },
  // 右側：拍立得記憶照片牆（先用優雅佔位，之後可替換成你生成的三張圖檔路徑）
  polaroids: [
    {
      id: "sofa",
      caption: "眼鏡被沒收了，代償是一個吻。",
      date: "Afternoon · Living Room",
      decor: "lace-corner",
      tapeColor: "rgba(218, 200, 184, 0.55)",
      rotate: "-2.2deg",
      placeholderTitle: "客廳午後 · 摘眼鏡",
      placeholderDesc: "把你生成的第 1 張照片放到 assets/photo-1.jpg 即可顯示"
    },
    {
      id: "desk",
      caption: "別盯著螢幕了，先喝口溫水。",
      date: "Late Night · Study Desk",
      decor: "stamp",
      stampText: "WARM WATER",
      tapeColor: "rgba(182, 198, 210, 0.55)",
      rotate: "1.8deg",
      placeholderTitle: "深夜書桌 · 一杯溫水",
      placeholderDesc: "把你生成的第 2 張照片放到 assets/photo-2.jpg 即可顯示"
    },
    {
      id: "entryway",
      caption: "今天天氣不錯，去逛逛吧。",
      date: "Morning · Entryway",
      decor: "washi-double",
      tapeColor: "rgba(226, 196, 198, 0.55)",
      rotate: "-1.2deg",
      placeholderTitle: "玄關出門前 · 看展日",
      placeholderDesc: "把你生成的第 3 張照片放到 assets/photo-3.jpg 即可顯示"
    }
  ],
  // 橫線信紙隨筆
  notes: [
    {
      date: "2026.12.12",
      text: "午飯點了炸雞配紫菜包飯。你說「畢竟這是我們的家，能接受慢慢做，但不能接受敷衍」，我記下來了。"
    },
    {
      date: "2026.12.11",
      text: "把你的 Pinterest 靈感板一張張拆開來看，發現你最偏愛的還是奶油白打底、有蕾絲花邊跟生活氣息的手帳感。"
    }
  ],
  // 近期日程倒數
  countdowns: [
    { date: "2026-12-18", label: "交作業 ＆ 提醒 12/19 疫苗預約" },
    { date: "2026-12-20", label: "香港故宮「雲光萬里」＆ M+ 看展試香" },
    { date: "2026-12-23", label: "HPV 疫苗接種日" }
  ],
  // 今天吃什麼（嚴格避開禁忌）
  menuOptions: [
    "清湯牛腩河粉",
    "日式照燒雞肉飯",
    "番茄滑蛋牛肉飯",
    "鮮蝦雲吞麵",
    "韓式紫菜包飯配炸雞",
    "蒜香清炒時蔬意粉"
  ],
  // 專屬暗號
  secretCodes: [
    { code: "0.6", reply: "什麼道理都不講了，現在就過來抱一下。" },
    { code: "推滑鼠 / 亂碼", reply: "先離開螢幕，去倒一杯溫水慢慢喝。" },
    { code: "摘眼鏡", reply: "眼鏡給你，但代償是要扣住腰討一個吻。" },
    { code: "🔋 充電中", reply: "累了就安靜待著，我在旁邊陪你。" }
  ]
};
