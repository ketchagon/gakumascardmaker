(() => {
  "use strict";

  const frameOptions = [
    ["N_A_Frame.svg", "N_Back.png", "N / A"],
    ["N_M_Frame.svg", "N_Back.png", "N / M"],
    ["R_A_Frame.svg", "R_Back.png", "R / A"],
    ["R_M_Frame.svg", "R_Back.png", "R / M"],
    ["SR_A_Frame.svg", "SR_Back.png", "SR / A"],
    ["SR_M_Frame.svg", "SR_Back.png", "SR / M"],
    ["SSR_A_Frame.svg", "SSR_Back.png", "SSR / A"],
    ["SSR_M_Frame.svg", "SSR_Back.png", "SSR / M"],
    ["Leg_A_Frame.svg", "SSR_Back.png", "LEG / A"],
    ["Leg_M_Frame.svg", "SSR_Back.png", "LEG / M"],
    ["K_A_Frame.svg", "K_Back.png", "K / A"],
    ["K_M_Frame.svg", "K_Back.png", "K / M"],
    ["T_Frame.svg", "T_Back.png", "T"],
  ];

  const pItemOptions = [
    ["P_R_Frame.svg", "P_Back.svg", "Pアイテム / R"],
    ["P_SR_Frame.svg", "P_Back.svg", "Pアイテム / SR"],
    ["P_SSR_Frame.svg", "P_Back.svg", "Pアイテム / SSR"],
  ];

  const effectOptions = [
    ["Genki.png", "元気"],
    ["TairyokuKaifuku.png", "体力回復"],
    ["ShouhiTairyokuGenshou.png", "消費体力減少"],
    ["ShouhiTairyokuSakugen.png", "消費体力削減"],
    ["CardShouhiTairyokuZero.png", "消費体力0"],
    ["CardShiyousuTsuika.png", "スキルカード使用数追加"],
    ["CardDraw.png", "ドロー"],
    ["Card2Bai.png", "スキルカード追加発動"],
    ["TeikaJoutaiMukou.png", "低下状態無効"],
    ["TeikaJoutaiKaifuku.png", "低下状態回復"],
    ["ScoreUP.png", "パラメータ上昇量増加"],
    ["Percent.png", "パラメータ上昇"],
    ["NextTurn.png", "次ターン予約"],
    ["ExTurn.png", "ターン追加"],
    ["Kouinshou.png", "好印象"],
    ["KouinshouZoukaryou.png", "好印象増加量増加"],
    ["KouinshouKyouka.png", "好印象強化"],
    ["KouinshouTsuikaHatsudou.png", "好印象追加発動"],
    ["Yaruki.png", "やる気"],
    ["YarukiZoukaryou.png", "やる気増加量増加"],
    ["YarukiZoukaryouTsuika.png", "やる気増加量追加"],
    ["Pride.png", "プライド"],
    ["Kouchou.png", "好調"],
    ["KouchouZoukaryou.png", "好調増加量増加"],
    ["Shuchu.png", "集中"],
    ["ShuchuZoukaryou.png", "集中増加量増加"],
    ["ShuchuZoukaryouTsuika.png", "集中増加量追加"],
    ["ShuchuKyouka.png", "集中強化"],
    ["Zekkouchou.png", "絶好調"],
    ["TsuyokiKyouka.png", "強気強化"],
    ["Zenryokuchi.png", "全力値"],
    ["ZenryokuchiZoukaryou.png", "全力値増加量増加"],
    ["ZenryokuKyouka.png", "全力強化"],
    ["Netsui.png", "熱意"],
    ["NetsuiTsuika.png", "熱意追加"],
    ["NetsuiZouka.png", "熱意増加"],
    ["NetsuiEnchou.png", "熱意延長"],
    ["HoryuuShiyou.png", "保留"],
    ["Onzon.png", "温存"],
    ["Tsuyoki.png", "強気"],
    ["Zenryoku.png", "全力"],
    ["Nonbiri.png", "のんびり"],
    ["Seichou.png", "成長"],
    ["Shitaku.png", "支度"],
    ["Hirou.png", "披露"],
    ["CardGenerate.png", "生成・移動"],
    ["AfterTurn.png", "持続効果"],
    ["Saien.png", "再演"],
    ["Idouji.png", "移動時に発動"],
    ["GenkiZoukaMukou.png", "元気増加無効"],
    ["TairyokuKaifukuMukou.png", "体力回復無効"],
    ["TairyokuShouhi.png", "体力消費"],
    ["ShouhiTairyokuZouka.png", "消費体力増加"],
    ["ShouhiTairyokuTsuika.png", "消費体力追加"],
    ["ScoreDown.png", "パラメータ上昇量減少"],
    ["Slump.png", "スランプ"],
    ["Fuchou.png", "不調"],
    ["Kinchou.png", "緊張"],
    ["Fuan.png", "不安"],
    ["Yowaki.png", "弱気"],
    ["ShishinKotei.png", "指針固定"],
    ["TefudaGenshou.png", "手札減少"],
    ["Kimagure.png", "気まぐれ"],
    ["CardShiyouFuka.png", "スキルカード使用不可"],
  ];
  const effectLabels = Object.fromEntries(effectOptions);

  const costOptions = [
    ["GenkiShouhi.png", "元気"],
    ["TairyokuShouhiryou.png", "体力"],
    ["Kouinshou.png", "好印象"],
    ["Yaruki.png", "やる気"],
    ["Kouchou.png", "好調"],
    ["Zekkouchou.png", "絶好調"],
    ["Shuchu.png", "集中"],
    ["Zenryokuchi.png", "全力値"],
  ];
  // Hearts sit slightly larger and lower than the diamond icons on in-game cards.
  const HEART_COSTS = ["GenkiShouhi.png", "TairyokuShouhiryou.png"];

  const SHARE_TEXT = "#学マススキルカードメーカー\nhttps://ketchagon.github.io/gakumascardmaker/";

  const MAX_EFFECTS = 5;
  // y positions from the bottom slot upward, per layout (1-3 / 4 / 5 effects)
  const effectLayouts = {
    3: [228, 163, 98],
    4: [228, 183, 138, 93],
    5: [228, 193, 158, 123, 88],
  };

  const state = {
    effects: ["Genki.png"],
    effectRenderId: 0,
    selectedFrame: frameOptions[0],
    selectedCost: costOptions[0][0],
    resultRows: null, // rows of the shown description image, null for a plain card
    userImage: null,
    crops: {}, // position and zoom of the image, kept separately for skill cards and P items
    stock: [],
    stockSelected: [],
    stockId: 0,
    descDraft: "", // description of the card being made, used while no card is selected
    descActiveId: null, // selected card whose description is being edited
    lesson: null, // a key of LESSONS
    lessonIcon: true, // whether the lesson also shows its icon on the card
  };

  const byId = (id) => document.getElementById(id);
  const canvasContext = (id) => byId(id).getContext("2d");
  const asset = {
    frame: (name) => `./image/frames/${name}`,
    background: (name) => `./image/backgrounds/${name}`,
    effect: (name) => `./image/effects/${name}`,
    lesson: (name) => `./image/lesson/${name}.svg`,
    overlay: (name) => `./image/overlays/${name}`,
  };

  const loadImage = (source) =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = source;
    });

  function drawLayer(id, image) {
    const context = canvasContext(id);
    context.clearRect(0, 0, 300, 300);
    context.drawImage(image, 0, 0, 300, 300);
  }

  function renderSelectors() {
    const frameButtons = (options) => options
      .map(
        ([frame, background, label]) => `
          <button class="frame-button${frame === state.selectedFrame[0] ? " is-active" : ""}"
            type="button" data-frame="${frame}" data-background="${background}"
            title="${label}">
            <img src="${asset.frame(frame)}" alt="${label}" loading="lazy">
          </button>`,
      )
      .join("");
    byId("frameGrid").innerHTML = frameButtons(frameOptions);
    byId("pItemGrid").innerHTML = frameButtons(pItemOptions);

    byId("effectGrid").innerHTML = effectOptions
      .map(
        ([name, label]) => `
          <button class="icon-button" type="button" data-effect="${name}" title="${label}">
            <img src="${asset.effect(name)}" alt="${label}" loading="lazy">
          </button>`,
      )
      .join("");

    byId("costGrid").innerHTML = costOptions
      .map(
        ([name, label], index) => `
          <button class="cost-button${index === 0 ? " is-active" : ""}"
            type="button" data-cost="${name}" title="${label}">
            <img src="${asset.effect(name)}" alt="${label}" loading="lazy">
          </button>`,
      )
      .join("");
  }

  function renderEffectTray() {
    byId("effectTray").innerHTML = Array.from({ length: MAX_EFFECTS }, (_, index) => {
      const name = state.effects[index];
      if (!name) return `<div class="tray-slot is-empty"><span class="tray-number">${index + 1}</span></div>`;
      return `<div class="tray-slot">
          <span class="tray-number">${index + 1}</span>
          <img src="${asset.effect(name)}" alt="${effectLabels[name]}" title="${effectLabels[name]}">
          <button class="tray-remove" type="button" data-remove="${index}" aria-label="${effectLabels[name]}を外す">×</button>
        </div>`;
    }).join("");
    byId("effectCountLabel").textContent = `${state.effects.length} / ${MAX_EFFECTS}`;
    byId("effectGrid").classList.toggle("is-full", state.effects.length >= MAX_EFFECTS);
    document.querySelectorAll(".icon-button").forEach((button) => {
      const count = state.effects.filter((name) => name === button.dataset.effect).length;
      button.classList.toggle("is-active", count > 0);
    });
  }

  const isPItem = () => state.selectedFrame[0].startsWith("P_");

  // P items have no effects, numbers, cost or framed style, so their settings are hidden (values are kept).
  function updateItemMode() {
    const pItem = isPItem();
    byId("editorCanvas").classList.toggle("is-p-item", pItem);
    byId("effectSection").hidden = pItem;
    byId("generate").textContent = pItem ? "Pアイテム生成" : "カード生成";
    ["number", "cost"].forEach((name) => {
      document.querySelector(`.tab[data-tab="${name}"]`).hidden = pItem;
    });
    applyNameStyle();
  }

  async function selectFrame(frame, background, button) {
    state.selectedFrame = [frame, background];
    updateItemMode();
    document.querySelectorAll(".frame-button").forEach((element) => {
      element.classList.toggle("is-active", element === button);
    });
    renderPlus();
    const [backgroundImage, frameImage] = await Promise.all([
      loadImage(asset.background(background)), loadImage(asset.frame(frame)),
    ]);
    if (state.selectedFrame[0] !== frame) return; // another frame was picked while loading
    drawLayer("Background", backgroundImage);
    drawLayer("Frame", frameImage);
    renderCardImage();
  }

  async function renderEffects() {
    renderEffectTray();
    state.effectRenderId += 1;
    const renderId = state.effectRenderId;
    const names = [...state.effects];
    const images = await Promise.all(names.map((name) => loadImage(asset.effect(name))));
    if (renderId !== state.effectRenderId) return;
    const layout = effectLayouts[Math.max(3, names.length)];
    for (let index = 0; index < MAX_EFFECTS; index += 1) {
      const context = canvasContext(`Effect${index + 1}`);
      context.clearRect(0, 0, 300, 300);
      if (images[index]) context.drawImage(images[index], 2, layout[index], 70, 70);
    }
    placeLayers();
  }

  function addEffect(name) {
    if (state.effects.length >= MAX_EFFECTS) return;
    state.effects.push(name);
    renderEffects();
  }

  function removeEffect(index) {
    state.effects.splice(index, 1);
    renderEffects();
  }

  function clearEffects() {
    state.effects = [];
    renderEffects();
  }

  // A named skill card is taller than a plain one, and its parts are smaller and placed differently.
  // Measured against in-game cards: each layer is drawn at [scale, x, y].
  const NAMED_CARD = {
    height: 394,
    plusRight: 305, // the plus sticks out of the card
    statusNumber: { x: 9, width: 9 }, // replaces the values of NUMBER_STYLES.status
    // Extra distance between the icons, per number of effects. The top icon reaches about 20%
    // into the second row of numbers; its place is the same when that row is off.
    effectSpread: { 4: 14.5, 5: 9.8 },
    font: '500 31px "IBM Plex Sans JP", sans-serif', color: "#2f2f2f", baseline: 374,
    layers: {
      Background: [1.022, -3.3, 16.4], CardArea: [1.022, -3.3, 16.4],
      Genki: [0.765, 68.6, 0.1], GenkiText: [0.72, 78.7, 5.7],
      Shouhi: [0.765, 69.9, 113.7], ShouhiText: [0.79, 64.3, 106.7], Plus: [0.706, 95.3, 153.8],
      StatusText: [0.863, 1, 4.2],
      ...Object.fromEntries([1, 2, 3, 4, 5].map((n) => [`Effect${n}`, [0.885, -3, 73]])),
    },
  };
  // The plain style: the card keeps its shape and gets a name band below.
  const NAME_BAND = { height: 340, font: '700 25px "IBM Plex Sans JP", sans-serif', color: "#444e62", baseline: 330 };
  // "none", "band" or "card". There is no framed style for P items, so they use the band.
  function nameStyle() {
    const { value } = document.querySelector('[name="name-style"]:checked');
    return value === "card" && isPItem() ? "band" : value;
  }

  // [scale, x, y] of a layer on a named card. Four or more effects use the extra height of the card.
  function namedLayer(id) {
    const [scale, x, y] = NAMED_CARD.layers[id] || [1, 0, 0];
    if (!id.startsWith("Effect")) return [scale, x, y];
    const spread = NAMED_CARD.effectSpread[state.effects.length] || 0;
    return [scale, x, y - spread * (Number(id.slice(-1)) - 1)];
  }

  function placeLayers() {
    const framed = nameStyle() === "card";
    Object.keys(NAMED_CARD.layers).forEach((id) => {
      const [scale, x, y] = namedLayer(id);
      byId(id).style.transform = framed ? `matrix(${scale}, 0, 0, ${scale}, ${x}, ${y})` : "";
    });
  }

  // Lays out the preview for the chosen name style. renderName() draws the name itself.
  function applyNameStyle() {
    const style = nameStyle();
    const stack = byId("editorCanvas");
    stack.classList.toggle("has-name", style !== "none");
    stack.classList.toggle("is-named-card", style === "card");
    placeLayers();
    byId("lessonSection").hidden = style === "none" || isPItem();
    byId("lessonHint").hidden = style !== "card";
    updateLessonButtons();
    renderStatus();
  }

  // Japanese web fonts load per character range, so the name is drawn again once its characters arrive.
  async function renderName() {
    renderDescHeading();
    const style = nameStyle();
    if (style === "none") return;
    const frame = state.selectedFrame[0];
    const isCurrent = () => state.selectedFrame[0] === frame && nameStyle() === style;
    const frameImage = style === "card" ? await loadImage(asset.frame(`named/${frame}`)) : null;
    if (!isCurrent()) return; // the frame or the style was changed while loading
    const layout = style === "card" ? NAMED_CARD : NAME_BAND;
    drawName(layout, frameImage);
    await document.fonts.load(layout.font, byId("nametext").value).catch(console.warn);
    if (isCurrent()) drawName(layout, frameImage);
  }

  function drawName(layout, frameImage) {
    const context = canvasContext("NameArea");
    context.clearRect(0, 0, 300, NAMED_CARD.height);
    if (frameImage) {
      context.drawImage(frameImage, 0, 0, 300, NAMED_CARD.height);
    } else {
      context.fillStyle = "#fff";
      context.fillRect(0, 260, 300, 80);
    }
    context.fillStyle = layout.color;
    context.font = layout.font;
    context.textAlign = "center";
    context.fillText(withPlus(byId("nametext").value), 150, layout.baseline, 274);
  }

  const withPlus = (name) => `${name}${byId("plus-switch").checked ? "+" : ""}`;

  // Measured against in-game icons (300px canvas): P items carry the plus in the top right corner.
  const PLUS_POSITIONS = {
    skill: { x: 232.3, y: 114.5, size: 64 },
    pItem: { x: 237, y: -1.5, size: 64 },
  };

  async function renderPlus() {
    const image = await loadImage(asset.overlay("Plus.png"));
    const context = canvasContext("Plus");
    context.clearRect(0, 0, 300, 300);
    if (byId("plus-switch").checked) {
      const { x, y, size } = isPItem() ? PLUS_POSITIONS.pItem : PLUS_POSITIONS.skill;
      context.drawImage(image, x, y, size, size);
    }
    renderName();
  }

  async function renderGenki() {
    const enabled = byId("genki-switch").checked;
    byId("genkiArea").classList.toggle("is-disabled", !enabled);
    const iconContext = canvasContext("Genki");
    const textContext = canvasContext("GenkiText");
    iconContext.clearRect(0, 0, 300, 300);
    textContext.clearRect(0, 0, 300, 300);
    if (!enabled) return;
    const image = await loadImage(asset.effect("GenkiTsuika.png"));
    if (!byId("genki-switch").checked) return; // switched off while loading
    iconContext.clearRect(0, 0, 300, 300);
    textContext.clearRect(0, 0, 300, 300);
    iconContext.drawImage(image, 205, 5, 90, 90);
    drawNumber(textContext, byId("ipt-genki").value, NUMBER_STYLES.genki);
  }

  // Distance between the 1st and 2nd status row, measured from an in-game screenshot (300px canvas).
  const STATUS_LINE_HEIGHT = 69;
  const STATUS_ROWS = [
    { switchId: "status-switch", areaId: "statusArea", valueId: "ipt-status", multId: "ipt-mult" },
    { switchId: "status2-switch", areaId: "statusArea2", valueId: "ipt-status2", multId: "ipt-mult2" },
  ];

  // Named cards can show the lesson of the status number by its colour. Framed ones can add an icon before it.
  // SP numbers have a gradient and no icon. The second row never has an icon.
  const LESSONS = {
    Vocal: { label: "ボーカル", color: "#ff0085", ring: "#ffc2e0" },
    Dance: { label: "ダンス", color: "#1a84f0", ring: "#cddcfb" },
    Visual: { label: "ビジュアル", color: "#ffa604", ring: "#ffe5b3" },
    SP: { label: "SP", gradient: ["#74a9f4", "#b29df5", "#e66cf5"] },
  };
  // Measured against in-game cards, in StatusText coordinates. The number moves to numberX.
  const LESSON_ICON = { x: 45.9, y: 40.3, radius: 36.4, ringRadius: 38.7, size: 77.4, numberX: 80 };
  const lessonIcons = {};

  function renderLessonButtons() {
    byId("lessonButtons").innerHTML = Object.entries(LESSONS)
      .map(([name, { label, color = "" }]) => `
          <button class="lesson-button" type="button" data-lesson="${name}" title="${label}" aria-pressed="false"${color && ` style="--lesson: ${color}"`}>
            <img src="${asset.lesson(name)}" alt="${label}">
          </button>`)
      .join("") + `
          <button id="lessonClear" class="lesson-clear" type="button" title="解除" aria-label="レッスンを解除" disabled>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>
          </button>`;
    Object.keys(LESSONS).forEach(async (name) => {
      lessonIcons[name] = await loadImage(asset.lesson(name));
      if (state.lesson === name) renderStatus();
    });
  }

  // SP has no icon, and neither do cards with the name band.
  const canShowLessonIcon = (lesson, style) => style === "card" && !LESSONS[lesson].gradient;

  // Each press of the same button goes: with the icon, without it, cleared. Without an icon it only goes on and off.
  function selectLesson(name) {
    if (state.lesson !== name) {
      state.lesson = name;
      state.lessonIcon = true;
    } else if (state.lessonIcon && canShowLessonIcon(name, nameStyle())) {
      state.lessonIcon = false;
    } else {
      state.lesson = null;
    }
    if (state.lesson) byId("status-switch").checked = true; // the lesson colours this number
    updateLessonButtons();
    renderStatus();
  }

  function updateLessonButtons() {
    document.querySelectorAll(".lesson-button").forEach((button) => {
      const active = button.dataset.lesson === state.lesson;
      button.classList.toggle("is-active", active);
      button.classList.toggle("is-plain", active && !state.lessonIcon && canShowLessonIcon(state.lesson, nameStyle()));
      button.setAttribute("aria-pressed", String(active));
    });
    byId("lessonClear").disabled = !state.lesson;
  }

  function clearLesson() {
    state.lesson = null;
    updateLessonButtons();
    renderStatus();
  }

  function renderStatus() {
    // Status 2 (the second row) is only available while status 1 is on.
    byId("status2Group").hidden = !byId("status-switch").checked;
    STATUS_ROWS.forEach((row, index) => {
      byId(row.areaId).classList.toggle("is-disabled", !isStatusOn(row, index));
    });
    drawStatus(byId("StatusText"), nameStyle());
  }

  const isStatusOn = (row, index) => byId(row.switchId).checked && (index === 0 || byId("status-switch").checked);

  // Draws the status numbers and returns their right edge.
  function drawStatus(canvas, cardStyle) {
    const lesson = cardStyle === "none" ? null : state.lesson;
    const context = canvas.getContext("2d");
    // The canvas is wider than the card so long numbers can overflow to the right.
    context.clearRect(0, 0, canvas.width, 300);
    let edge = 0;
    STATUS_ROWS.forEach((row, index) => {
      if (!isStatusOn(row, index)) return;
      const offsetY = index * STATUS_LINE_HEIGHT;
      const style = {
        ...NUMBER_STYLES.status,
        ...(cardStyle === "card" && NAMED_CARD.statusNumber),
        y: NUMBER_STYLES.status.y + offsetY,
      };
      if (lesson) {
        style.fill = lessonFill(context, lesson, style.y);
        if (index === 0 && state.lessonIcon && canShowLessonIcon(lesson, cardStyle)) {
          drawLessonIcon(context, lesson);
          style.x = LESSON_ICON.numberX;
        }
      }
      const right = drawNumber(context, byId(row.valueId).value, style);
      const multiplier = Number(byId(row.multId).value);
      const badgeRight = multiplier >= 2 ? drawMultiplier(context, multiplier, right, offsetY) : 0;
      edge = Math.max(edge, right, badgeRight);
    });
    return edge;
  }

  function lessonFill(context, lesson, baseline) {
    const { color, gradient } = LESSONS[lesson];
    if (!gradient) return color;
    const fill = context.createLinearGradient(0, baseline - 57, 0, baseline);
    gradient.forEach((stop, step) => fill.addColorStop(step / (gradient.length - 1), stop));
    return fill;
  }

  function drawLessonIcon(context, lesson) {
    const { x, y, radius, ringRadius, size } = LESSON_ICON;
    const { color, ring } = LESSONS[lesson];
    [[ringRadius, ring], [radius, color]].forEach(([r, fill]) => {
      context.fillStyle = fill;
      context.beginPath();
      context.arc(x, y, r, 0, Math.PI * 2);
      context.fill();
    });
    const icon = lessonIcons[lesson];
    if (icon) context.drawImage(icon, x - size / 2, y - size / 2, size, size);
  }

  async function renderCost() {
    const name = state.selectedCost;
    const image = await loadImage(asset.effect(name));
    if (state.selectedCost !== name) return; // another cost was picked while loading
    const context = canvasContext("Shouhi");
    context.clearRect(0, 0, 300, 300);
    if (HEART_COSTS.includes(name)) context.drawImage(image, 203, 207, 92, 92);
    else context.drawImage(image, 205, 175, 90, 90);
    renderCostNumber();
  }

  function renderCostNumber() {
    const context = canvasContext("ShouhiText");
    context.clearRect(0, 0, 300, 300);
    const cost = Number(byId("ipt-shouhi").value);
    drawNumber(context, cost === 0 ? "0" : `-${cost}`, NUMBER_STYLES.cost);
  }

  // Measured against in-game cards (300px canvas). Outline is drawn behind the fill.
  // Numbers wider than maxWidth are scaled down evenly, keeping their vertical centre.
  // minus: width and centre of the font's minus at this size, the gap to the digits,
  // and how far above the baseline the game puts its centre.
  const NUMBER_STYLES = {
    status: { x: 4, y: 67, size: 64, align: "left", fill: "#575757", stroke: "#fff", width: 7, maxWidth: Infinity },
    genki: { x: 252.5, y: 65, size: 49, align: "center", fill: "#fff", stroke: "#1e2034", width: 6, maxWidth: 86 },
    cost: {
      x: 252, y: 274, size: 46, align: "center", fill: "#fff", stroke: "#1e2034", width: 6, maxWidth: 96, maxRight: 298,
      minus: { width: 23.5, center: 19, gap: 9.5, rise: 14.3 },
    },
  };

  function drawNumber(context, value, style) {
    let text = String(value);
    const minus = style.minus && text.startsWith("-") ? style.minus : null;
    if (minus) text = text.slice(1);
    context.save();
    context.font = `700 ${style.size}px "GkmsNumFont", sans-serif`;
    const minusWidth = minus ? minus.width + minus.gap : 0;
    const fullWidth = minusWidth + context.measureText(text).width;
    let size = style.size;
    if (fullWidth > style.maxWidth) {
      size = style.size * (style.maxWidth / fullWidth);
      context.font = `700 ${size}px "GkmsNumFont", sans-serif`;
    }
    const scale = size / style.size;
    const baseline = style.y - (style.size - size) * 0.47;
    context.lineJoin = "round";
    context.lineWidth = style.width;
    context.strokeStyle = style.stroke;
    context.fillStyle = style.fill;
    const digitsWidth = context.measureText(text).width;
    const prefix = minusWidth * scale;
    let left = style.x;
    if (style.align === "center") left = style.x - (prefix + digitsWidth) / 2;
    if (style.maxRight) left = Math.min(left, style.maxRight - prefix - digitsWidth);
    context.textAlign = "left";
    if (minus) {
      const y = baseline + (minus.center - minus.rise) * scale;
      context.lineJoin = "miter";
      context.miterLimit = 3; // keeps the corners of the outline sharp
      context.strokeText("-", left, y);
      context.fillText("-", left, y);
      context.lineJoin = "round";
    }
    context.strokeText(text, left + prefix, baseline);
    context.fillText(text, left + prefix, baseline);
    context.restore();
    return left + prefix + digitsWidth + style.width / 2;
  }

  // "×N" badge next to the status number, measured against in-game cards (300px canvas).
  // It starts right after the number, but stops at maxLeft and then overlaps long numbers, as in the game.
  const MULTIPLIER_STYLE = {
    gap: 2, maxLeft: 204, top: 8, height: 41,
    fill: "rgba(32, 28, 44, 0.72)",
    padLeft: 9, padRight: 10, cross: 17, crossWidth: 4.5, crossGap: 6,
    digitSize: 25, digitBaseline: 39,
  };

  function drawMultiplier(context, value, numberRight, offsetY = 0) {
    const style = { ...MULTIPLIER_STYLE, top: MULTIPLIER_STYLE.top + offsetY, digitBaseline: MULTIPLIER_STYLE.digitBaseline + offsetY };
    const text = String(value);
    context.save();
    context.font = `700 ${style.digitSize}px "GkmsNumFont", sans-serif`;
    const digitsWidth = context.measureText(text).width;
    const width = style.padLeft + style.cross + style.crossGap + digitsWidth + style.padRight;
    const left = Math.min(numberRight + style.gap, style.maxLeft);
    context.fillStyle = style.fill;
    context.beginPath();
    context.roundRect(left, style.top, width, style.height, style.height / 2);
    context.fill();
    const crossLeft = left + style.padLeft;
    const crossTop = style.top + (style.height - style.cross) / 2;
    context.strokeStyle = "#fff";
    context.lineWidth = style.crossWidth;
    context.lineCap = "butt";
    context.beginPath();
    context.moveTo(crossLeft, crossTop);
    context.lineTo(crossLeft + style.cross, crossTop + style.cross);
    context.moveTo(crossLeft + style.cross, crossTop);
    context.lineTo(crossLeft, crossTop + style.cross);
    context.stroke();
    context.fillStyle = "#fff";
    context.textAlign = "left";
    context.fillText(text, crossLeft + style.cross + style.crossGap, style.digitBaseline);
    context.restore();
    return left + width;
  }

  function clampNumber(input) {
    input.value = Math.max(
      Number(input.min),
      Math.min(Number(input.max), Number(input.value) || Number(input.min)),
    );
  }

  function loadUserImage(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      state.userImage = await loadImage(reader.result);
      state.crops = {};
      renderImagePanel();
      renderCardImage();
    };
    reader.readAsDataURL(file);
  }

  function renderImagePanel() {
    byId("uploadBox").hidden = Boolean(state.userImage);
    byId("currentImage").hidden = !state.userImage;
  }

  // Where the image goes on the 300px canvas. Skill cards: it covers the whole card.
  // P items: it is fitted inside the frame's inner window, over the pink background.
  const IMAGE_AREAS = {
    skill: { offset: 0, size: 300, fit: Math.max, minZoom: 1 },
    pItem: { offset: 25, size: 250, fit: Math.min, minZoom: 0.5 },
  };
  const MAX_ZOOM = 4;
  const imageMode = () => (isPItem() ? "pItem" : "skill");
  const currentCrop = () => state.crops[imageMode()] ?? { zoom: 1, x: 0, y: 0 };

  // Keeps the zoom in range and the image from being dragged out of its area.
  // x and y are the distance (300px canvas) between the centres of the image and the area.
  function clampCrop({ zoom, x, y }) {
    const { size, fit, minZoom } = IMAGE_AREAS[imageMode()];
    const { naturalWidth, naturalHeight } = state.userImage;
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const safeZoom = clamp(zoom, minZoom, MAX_ZOOM);
    const scale = fit(size / naturalWidth, size / naturalHeight) * safeZoom;
    const limitX = Math.abs(naturalWidth * scale - size) / 2;
    const limitY = Math.abs(naturalHeight * scale - size) / 2;
    return { zoom: safeZoom, x: clamp(x, -limitX, limitX), y: clamp(y, -limitY, limitY), scale };
  }

  function imageRect(crop) {
    const { offset, size } = IMAGE_AREAS[imageMode()];
    const width = state.userImage.naturalWidth * crop.scale;
    const height = state.userImage.naturalHeight * crop.scale;
    const centre = offset + size / 2;
    return [centre + crop.x - width / 2, centre + crop.y - height / 2, width, height];
  }

  // Skill card images are masked with the card shape (the background has transparent rounded corners).
  function renderCardImage() {
    const context = canvasContext("CardArea");
    context.clearRect(0, 0, 300, 300);
    if (!state.userImage) return;
    renderImageThumb();
    const { offset, size } = IMAGE_AREAS[imageMode()];
    context.save();
    context.beginPath();
    context.rect(offset, offset, size, size);
    context.clip();
    context.drawImage(state.userImage, ...imageRect(clampCrop(currentCrop())));
    context.restore();
    if (isPItem()) return;
    context.globalCompositeOperation = "destination-in";
    context.drawImage(byId("Background"), 0, 0);
    context.globalCompositeOperation = "source-over";
  }

  // The photo in the image tab: a landscape band across the middle of what is on the card.
  function renderImageThumb() {
    const { offset, size } = IMAGE_AREAS[imageMode()];
    const { width, height } = byId("currentImageThumb");
    const context = canvasContext("currentImageThumb");
    const scale = width / size;
    context.clearRect(0, 0, width, height);
    context.save();
    context.translate(-offset * scale, height / 2 - (offset + size / 2) * scale);
    context.scale(scale, scale);
    context.drawImage(byId("Background"), 0, 0);
    context.drawImage(state.userImage, ...imageRect(clampCrop(currentCrop())));
    context.restore();
  }

  function clearUserImage() {
    state.userImage = null;
    state.crops = {};
    renderImagePanel();
    renderCardImage();
    byId("cardImageInput").value = "";
  }

  // Position dialog: edits a copy of the crop, applied to the card with 決定.
  const CROP_CARD = { offset: 80, size: 520 }; // the card inside the 680px dialog canvas
  let cropDraft = null;

  function openCrop() {
    byId("cropZoom").min = IMAGE_AREAS[imageMode()].minZoom;
    setCropDraft(currentCrop());
    byId("cropDialog").showModal();
  }

  function setCropDraft(crop) {
    cropDraft = clampCrop(crop);
    byId("cropZoom").value = cropDraft.zoom;
    const context = canvasContext("cropCanvas");
    const { offset, size } = CROP_CARD;
    context.clearRect(0, 0, 680, 680);
    context.save();
    context.translate(offset, offset);
    context.scale(size / 300, size / 300);
    context.drawImage(byId("Background"), 0, 0);
    context.drawImage(state.userImage, ...imageRect(cropDraft));
    context.restore();
    // The part of the image outside the card stays visible, but darker (the edge is hidden under the frame).
    context.fillStyle = "rgba(0, 0, 0, 0.55)";
    context.beginPath();
    context.rect(0, 0, 680, 680);
    context.roundRect(offset + 4, offset + 4, size - 8, size - 8, 44);
    context.fill("evenodd");
    context.drawImage(byId("Frame"), offset, offset, size, size);
  }

  // Zooms around the centre of the card.
  function zoomCrop(zoom) {
    const next = clampCrop({ ...cropDraft, zoom }).zoom;
    const ratio = next / cropDraft.zoom;
    setCropDraft({ zoom: next, x: cropDraft.x * ratio, y: cropDraft.y * ratio });
  }

  function applyCrop() {
    state.crops[imageMode()] = cropDraft;
    renderCardImage();
    byId("cropDialog").close();
  }

  function bindCropEvents() {
    const canvas = byId("cropCanvas");
    const pointers = new Map();
    const centre = () => {
      const points = [...pointers.values()];
      return {
        x: points.reduce((sum, point) => sum + point.x, 0) / points.length,
        y: points.reduce((sum, point) => sum + point.y, 0) / points.length,
        spread: points.length > 1 ? Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) : 0,
      };
    };
    canvas.addEventListener("pointerdown", (event) => {
      canvas.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!pointers.has(event.pointerId)) return;
      const before = centre();
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      const after = centre();
      if (before.spread && after.spread) zoomCrop(cropDraft.zoom * (after.spread / before.spread));
      // Screen pixels to card pixels.
      const ratio = (680 / canvas.clientWidth) * (300 / CROP_CARD.size);
      setCropDraft({
        ...cropDraft,
        x: cropDraft.x + (after.x - before.x) * ratio,
        y: cropDraft.y + (after.y - before.y) * ratio,
      });
    });
    ["pointerup", "pointercancel"].forEach((type) => {
      canvas.addEventListener(type, (event) => pointers.delete(event.pointerId));
    });
    canvas.addEventListener("wheel", (event) => {
      event.preventDefault();
      zoomCrop(cropDraft.zoom * Math.exp(-event.deltaY * 0.001));
    }, { passive: false });
    byId("cropZoom").addEventListener("input", (event) => zoomCrop(Number(event.target.value)));
    byId("cropOpen").addEventListener("click", openCrop);
    byId("cropReset").addEventListener("click", () => setCropDraft({ zoom: 1, x: 0, y: 0 }));
    byId("cropCancel").addEventListener("click", () => byId("cropDialog").close());
    byId("cropApply").addEventListener("click", applyCrop);
    byId("cropDialog").addEventListener("close", () => pointers.clear());
  }

  // Composites every layer into one card image.
  function composeCard(allowName) {
    const style = allowName ? nameStyle() : "none";
    const named = style === "card";
    const target = document.createElement("canvas");
    // Drawn again because the image may not use the name style of the preview.
    const statusText = document.createElement("canvas");
    statusText.width = byId("StatusText").width;
    statusText.height = 300;
    const statusRight = drawStatus(statusText, style);
    // Widen the image when the status number overflows the card, as in the game.
    const [statusScale, statusX] = named ? NAMED_CARD.layers.StatusText : [1, 0];
    const plusRight = named && byId("plus-switch").checked ? NAMED_CARD.plusRight : 0;
    target.width = isPItem() ? 300 : Math.max(300, plusRight, Math.ceil(statusRight * statusScale + statusX + 2));
    target.height = { none: 300, band: NAME_BAND.height, card: NAMED_CARD.height }[style];
    const context = target.getContext("2d");
    context.imageSmoothingQuality = "high";
    const layers = [
      "Background", "CardArea", named ? "NameArea" : "Frame", "Effect1", "Effect2", "Effect3",
      "Effect4", "Effect5", "Plus", "Genki", "GenkiText", "Shouhi",
      "ShouhiText", "StatusText",
    ].filter((id) => !isPItem() || !byId(id).classList.contains("skill-layer"));
    if (style === "band") layers.unshift("NameArea");
    layers.forEach((id) => {
      const [scale, x, y] = named ? namedLayer(id) : [1, 0, 0];
      context.save();
      if (id === "Background" || id === "CardArea") {
        // The enlarged art must not stick out at the sides of the card.
        context.beginPath();
        context.rect(0, 0, 300, target.height);
        context.clip();
      }
      context.transform(scale, 0, 0, scale, x, y);
      context.drawImage(id === "StatusText" ? statusText : byId(id), 0, 0);
      context.restore();
    });
    return target;
  }

  // Layout of the in-game card list (orange header, card on the left, name and text on the right).
  // Sizes come from an in-game screenshot, scaled so the card is 300px wide.
  const DESCRIPTION_STYLE = {
    font: '"IBM Plex Sans JP", "Noto Sans JP", sans-serif',
    headerHeight: 82, headerSize: 42,
    padX: 70, padY: 53, gap: 35, textWidth: 800, radius: 16, letterSpacing: "2px",
    titleSize: 40, titleGap: 22, bodySize: 34, lineHeight: 52, rowGap: 40,
    textColor: "#3b3b3b", border: "#e4e4e4",
    noteText: "※非公式", noteSize: 24, noteColor: "#b5b5b5", noteRight: 28, noteBottom: 18,
  };

  function descriptionHeaderText(rows) {
    const labels = [];
    if (rows.some((row) => !row.pItem)) labels.push("スキルカード");
    if (rows.some((row) => row.pItem)) labels.push("Pアイテム");
    return labels.join("・");
  }

  function wrapText(context, text, maxWidth) {
    const lines = [];
    text.split("\n").forEach((paragraph) => {
      let line = "";
      for (const char of paragraph) {
        if (line && context.measureText(line + char).width > maxWidth) {
          lines.push(line);
          line = char;
        } else {
          line += char;
        }
      }
      lines.push(line);
    });
    return lines;
  }

  function drawDescriptionHeader(context, width, style, text) {
    const height = style.headerHeight;
    const gradient = context.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, "#f39a3d");
    gradient.addColorStop(1, "#f7b24f");
    context.save();
    context.beginPath();
    context.roundRect(0, 0, width, height, [style.radius, style.radius, 0, 0]);
    context.clip();
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
    // Lighter diagonal band near the right end.
    context.fillStyle = "rgba(255, 255, 255, 0.28)";
    context.beginPath();
    context.moveTo(width - 330, height);
    context.lineTo(width - 250, 0);
    context.lineTo(width, 0);
    context.lineTo(width, height);
    context.closePath();
    context.fill();
    context.restore();
    context.fillStyle = "#fff";
    context.font = `700 ${style.headerSize}px ${style.font}`;
    context.textBaseline = "middle";
    context.fillText(text, 50, height / 2 + 2);
  }

  // Rows of the description image: each row is a card with its name and description.
  function composeWithDescription(rows) {
    const style = DESCRIPTION_STYLE;
    const measure = document.createElement("canvas").getContext("2d");
    measure.font = `500 ${style.bodySize}px ${style.font}`;
    measure.letterSpacing = style.letterSpacing;
    const cardWidth = Math.max(...rows.map((row) => row.card.width));
    const textLeft = style.padX + cardWidth + style.gap;
    const layouts = rows.map((row) => {
      const lines = row.desc ? wrapText(measure, row.desc, style.textWidth) : [];
      const titleHeight = row.title ? style.titleSize + style.titleGap : 0;
      const height = Math.max(row.card.height, titleHeight + lines.length * style.lineHeight);
      return { ...row, lines, height };
    });
    const rowsHeight = layouts.reduce((sum, row) => sum + row.height, 0)
      + (layouts.length - 1) * style.rowGap * 2;
    const target = document.createElement("canvas");
    target.width = textLeft + style.textWidth + style.padX / 2;
    target.height = style.headerHeight + style.padY * 2 + rowsHeight;
    const context = target.getContext("2d");
    context.letterSpacing = style.letterSpacing;
    // White panel with a light border.
    context.fillStyle = "#fff";
    context.strokeStyle = style.border;
    context.lineWidth = 3;
    context.beginPath();
    context.roundRect(1.5, 1.5, target.width - 3, target.height - 3, style.radius);
    context.fill();
    context.stroke();
    drawDescriptionHeader(context, target.width, style, descriptionHeaderText(rows));
    let top = style.headerHeight + style.padY;
    layouts.forEach((row, index) => {
      if (index > 0) {
        // Divider between rows.
        context.fillStyle = style.border;
        context.fillRect(style.padX - 10, top + style.rowGap - 1, target.width - style.padX * 1.5 + 10, 2);
        top += style.rowGap * 2;
      }
      context.drawImage(row.card, style.padX, top);
      context.fillStyle = style.textColor;
      context.textBaseline = "top";
      let y = top + 4;
      if (row.title) {
        context.font = `700 ${style.titleSize}px ${style.font}`;
        context.fillText(row.title, textLeft, y, style.textWidth);
        y += style.titleSize + style.titleGap;
      }
      context.font = `500 ${style.bodySize}px ${style.font}`;
      row.lines.forEach((line) => {
        context.fillText(line, textLeft, y + (style.lineHeight - style.bodySize) / 2);
        y += style.lineHeight;
      });
      top += row.height;
    });
    if (byId("note-check").checked) {
      // Sits inside the bottom padding, so it never overlaps the descriptions.
      context.font = `500 ${style.noteSize}px ${style.font}`;
      context.fillStyle = style.noteColor;
      context.textAlign = "right";
      context.textBaseline = "bottom";
      context.fillText(style.noteText, target.width - style.noteRight, target.height - style.noteBottom);
    }
    return target;
  }

  // Generated cards are kept here; up to MAX_ROWS of them can be lined up in the description image.
  const MAX_ROWS = 5;

  function currentTitle() {
    const name = byId("nametext").value.trim();
    return name ? withPlus(name) : "";
  }

  // Descriptions are edited afterwards, so they are not part of a card's identity.
  const stockKey = (title, thumb) => `${title}\n${thumb}`;

  // Adds the current card to the stock (identical cards are not added twice).
  function addToStock() {
    const card = composeCard(false);
    const title = currentTitle();
    const desc = state.descDraft;
    const thumb = card.toDataURL("image/png");
    const key = stockKey(title, thumb);
    const existing = state.stock.find((item) => item.key === key);
    if (existing) {
      if (!state.stockSelected.length && desc.trim()) existing.desc = desc;
      return existing;
    }
    state.stockId += 1;
    const item = { id: state.stockId, card, title, desc, thumb, key, pItem: isPItem() };
    state.stock.push(item);
    return item;
  }

  // The most recent MAX_ROWS cards are kept in localStorage so they survive a reload.
  const STOCK_STORAGE_KEY = "gakumas-card-maker:stock";

  function saveStock() {
    const recent = state.stock.slice(-MAX_ROWS);
    const data = {
      items: recent.map(({ id, title, desc, thumb, pItem }) => ({ id, title, desc, thumb, pItem })),
      selected: state.stockSelected.filter((id) => recent.some((item) => item.id === id)),
    };
    try {
      localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.warn("Could not save the card stock", error);
    }
  }

  async function loadStock() {
    let data;
    try {
      data = JSON.parse(localStorage.getItem(STOCK_STORAGE_KEY) || "null");
    } catch {
      return;
    }
    if (!data || !Array.isArray(data.items)) return;
    for (const { id, title, desc, thumb, pItem } of data.items) {
      try {
        const image = await loadImage(thumb);
        const card = document.createElement("canvas");
        card.width = image.naturalWidth;
        card.height = image.naturalHeight;
        card.getContext("2d").drawImage(image, 0, 0);
        state.stock.push({ id, card, title, desc, thumb, pItem: Boolean(pItem), key: stockKey(title, thumb) });
        state.stockId = Math.max(state.stockId, id);
      } catch {
        // Skip broken entries.
      }
    }
    state.stockSelected = (data.selected || []).filter((id) => state.stock.some((item) => item.id === id));
  }

  function renderStock() {
    saveStock();
    byId("stockGrid").innerHTML = state.stock.length
      ? state.stock.map((item) => {
        const order = state.stockSelected.indexOf(item.id);
        const label = item.title || "（名前なし）";
        return `<div class="stock-item${order >= 0 ? " is-selected" : ""}">
            <button class="stock-select" type="button" data-select="${item.id}" aria-pressed="${order >= 0}">
              <img src="${item.thumb}" alt="">
              <span class="stock-title">${label.replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`)}</span>
            </button>
            ${order >= 0 ? `<span class="tray-number">${order + 1}</span>` : ""}
            <button class="tray-remove" type="button" data-delete="${item.id}" aria-label="一覧から削除">×</button>
          </div>`;
      }).join("")
      : '<p class="stock-empty">まだありません</p>';
    byId("stockCountLabel").textContent = `${state.stockSelected.length} / ${MAX_ROWS}`;
    byId("stockGrid").classList.toggle("is-full", state.stockSelected.length >= MAX_ROWS);
    renderDescEditor();
  }

  const activeDescItem = () => state.stock.find((item) => item.id === state.descActiveId);

  // Shows one numbered tab per selected card; the text area edits the active card's description.
  function renderDescEditor() {
    const selected = state.stockSelected;
    if (!selected.includes(state.descActiveId)) state.descActiveId = selected[0] ?? null;
    const item = activeDescItem();
    byId("descTabs").hidden = !item;
    byId("descTabs").innerHTML = selected
      .map((id, index) => {
        const active = id === state.descActiveId;
        return `<button class="desc-tab${active ? " is-active" : ""}" type="button" role="tab"
          data-desc="${id}" aria-selected="${active}">${index + 1}</button>`;
      })
      .join("");
    renderDescHeading();
    byId("descText").value = item ? item.desc : state.descDraft;
  }

  // "<card name>の説明": the active tab's card, or the card being made while none is selected.
  function renderDescHeading() {
    const item = activeDescItem();
    const order = state.stockSelected.indexOf(state.descActiveId) + 1;
    const name = item ? item.title || `${order}枚目` : currentTitle();
    const nameElement = document.createElement("span");
    const suffix = document.createElement("b");
    nameElement.textContent = name;
    suffix.textContent = name ? "の説明" : "説明";
    byId("descHeading").replaceChildren(nameElement, suffix);
  }

  function updateDescription(text) {
    const item = activeDescItem();
    if (!item) {
      state.descDraft = text;
      return;
    }
    item.desc = text;
    saveStock();
  }

  function selectStockItem(item) {
    state.stockSelected.push(item.id);
    state.descActiveId = item.id;
    // The draft now belongs to this card, so the next card starts empty.
    if (item.desc === state.descDraft) state.descDraft = "";
  }

  function toggleStock(id) {
    const index = state.stockSelected.indexOf(id);
    if (index >= 0) state.stockSelected.splice(index, 1);
    else if (state.stockSelected.length < MAX_ROWS) selectStockItem(state.stock.find((item) => item.id === id));
    renderStock();
  }

  function deleteStock(id) {
    state.stock = state.stock.filter((item) => item.id !== id);
    state.stockSelected = state.stockSelected.filter((selected) => selected !== id);
    renderStock();
  }

  function showResult(image) {
    const target = byId("CardGenerateArea");
    target.width = image.width;
    target.height = image.height;
    target.style.width = `${image.width}px`;
    target.getContext("2d").drawImage(image, 0, 0);
    byId("noteOption").hidden = !state.resultRows;
  }

  async function generateCard(withDescription) {
    let image;
    state.resultRows = null;
    if (withDescription) {
      // Selected cards are used as they are; the card being made is added only when none is selected.
      if (!state.stockSelected.length) selectStockItem(addToStock());
      const rows = state.stockSelected
        .map((id) => state.stock.find((stockItem) => stockItem.id === id))
        .filter(Boolean)
        .map((row) => ({ ...row, desc: row.desc.trim() }));
      // Japanese web fonts load per character range, so pass the text that will be drawn.
      const sample = `${DESCRIPTION_STYLE.noteText}${descriptionHeaderText(rows)}${rows.map((row) => row.title + row.desc).join("")}`;
      await Promise.all([
        document.fonts.load(`700 40px ${DESCRIPTION_STYLE.font}`, sample),
        document.fonts.load(`500 34px ${DESCRIPTION_STYLE.font}`, sample),
      ]);
      image = composeWithDescription(rows);
      state.resultRows = rows;
    } else {
      addToStock();
      await renderName();
      image = composeCard(true);
    }
    renderStock();
    showResult(image);
    byId("resultSection").hidden = false;
    byId("resultSection").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // gakumas-skill-card-YYYYMMDD-HHmm.png
  function imageFileName() {
    const now = new Date();
    const pad = (value) => String(value).padStart(2, "0");
    const date = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
    return `gakumas-skill-card-${date}-${pad(now.getHours())}${pad(now.getMinutes())}.png`;
  }

  async function downloadCard() {
    await window.ImageSaveHelper.saveCanvasAsPng(byId("CardGenerateArea"), imageFileName(), SHARE_TEXT);
  }

  async function shareCard() {
    const shared = await window.ImageSaveHelper.shareCanvas(byId("CardGenerateArea"), imageFileName(), SHARE_TEXT);
    if (!shared) byId("shareDialog").showModal();
  }

  function openXPost() {
    byId("shareDialog").close();
    window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}`, "_blank", "noopener");
  }

  async function resetAll() {
    clearUserImage();
    state.effects = ["Genki.png"];
    state.selectedCost = costOptions[0][0];
    state.descDraft = "";
    state.resultRows = null;
    state.lesson = null;
    document.querySelector('[name="name-style"][value="none"]').checked = true;
    ["plus-switch", "genki-switch", "status-switch", "status2-switch"].forEach((id) => {
      byId(id).checked = false;
    });
    ["ipt-genki", "ipt-status", "ipt-mult", "ipt-status2", "ipt-mult2"].forEach((id) => {
      byId(id).value = 1;
    });
    byId("ipt-shouhi").value = 0;
    byId("nametext").value = "";
    byId("note-check").checked = true;
    byId("resultSection").hidden = true;
    renderDescEditor();
    updateLessonButtons();
    document.querySelectorAll(".cost-button").forEach((button, index) => {
      button.classList.toggle("is-active", index === 0);
    });
    await Promise.all([
      selectFrame(frameOptions[0][0], frameOptions[0][1], document.querySelector(".frame-button")),
      renderEffects(), renderGenki(), renderCost(),
    ]);
  }

  function bindEvents() {
    ["frameGrid", "pItemGrid"].forEach((id) => byId(id).addEventListener("click", (event) => {
      const button = event.target.closest("[data-frame]");
      if (button) selectFrame(button.dataset.frame, button.dataset.background, button);
    }));
    byId("effectGrid").addEventListener("click", (event) => {
      const button = event.target.closest("[data-effect]");
      if (button) addEffect(button.dataset.effect);
    });
    byId("effectTray").addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove]");
      if (button) removeEffect(Number(button.dataset.remove));
    });
    byId("costGrid").addEventListener("click", (event) => {
      const button = event.target.closest("[data-cost]");
      if (!button) return;
      state.selectedCost = button.dataset.cost;
      document.querySelectorAll(".cost-button").forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });
      renderCost();
    });
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-number-target]");
      if (!button) return;
      const input = byId(button.dataset.numberTarget);
      const delta = Number(button.dataset.delta);
      // Numbers that start at 1 go to 10 or 100 first, not to 11 or 101.
      const fromStart = input.min === "1" && Number(input.value) === 1 && delta >= 10;
      input.value = fromStart ? delta : Number(input.value) + delta;
      input.dispatchEvent(new Event("input"));
    });
    byId("cardImageInput").addEventListener("change", (event) => loadUserImage(event.target.files[0]));
    byId("imageChange").addEventListener("click", () => byId("cardImageInput").click());
    byId("imageReset").addEventListener("click", clearUserImage);
    bindCropEvents();
    byId("effectReset").addEventListener("click", clearEffects);
    byId("nameStyle").addEventListener("change", () => { applyNameStyle(); renderName(); });
    byId("lessonButtons").addEventListener("click", (event) => {
      const button = event.target.closest("[data-lesson]");
      if (button) selectLesson(button.dataset.lesson);
      else if (event.target.closest("#lessonClear")) clearLesson();
    });
    byId("nametext").addEventListener("input", renderName);
    byId("plus-switch").addEventListener("change", renderPlus);
    byId("genki-switch").addEventListener("change", renderGenki);
    ["status-switch", "status2-switch"].forEach((id) => byId(id).addEventListener("change", renderStatus));
    ["ipt-status2", "ipt-mult", "ipt-mult2"].forEach((id) => {
      byId(id).addEventListener("input", (event) => { clampNumber(event.target); renderStatus(); });
    });
    byId("ipt-genki").addEventListener("input", (event) => { clampNumber(event.target); renderGenki(); });
    byId("ipt-status").addEventListener("input", (event) => { clampNumber(event.target); renderStatus(); });
    byId("ipt-shouhi").addEventListener("input", (event) => { clampNumber(event.target); renderCostNumber(); });
    byId("generate").addEventListener("click", () => generateCard(false));
    byId("generateWithDesc").addEventListener("click", () => generateCard(true));
    byId("stockGrid").addEventListener("click", (event) => {
      const remove = event.target.closest("[data-delete]");
      if (remove) return deleteStock(Number(remove.dataset.delete));
      const select = event.target.closest("[data-select]");
      if (select) toggleStock(Number(select.dataset.select));
    });
    byId("descTabs").addEventListener("click", (event) => {
      const button = event.target.closest("[data-desc]");
      if (!button) return;
      state.descActiveId = Number(button.dataset.desc);
      renderDescEditor();
    });
    byId("descText").addEventListener("input", (event) => updateDescription(event.target.value));
    byId("note-check").addEventListener("change", () => {
      if (state.resultRows) showResult(composeWithDescription(state.resultRows));
    });
    byId("download").addEventListener("click", downloadCard);
    byId("share").addEventListener("click", shareCard);
    byId("shareCancel").addEventListener("click", () => byId("shareDialog").close());
    byId("shareOpen").addEventListener("click", openXPost);
    byId("resetAll").addEventListener("click", resetAll);
    document.querySelectorAll(".tab").forEach((tab) => {
      tab.addEventListener("click", () => selectTab(tab.dataset.tab));
    });
  }

  function selectTab(name) {
    document.querySelectorAll(".tab").forEach((tab) => {
      const active = tab.dataset.tab === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const active = panel.dataset.panel === name;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }

  async function initialize() {
    renderSelectors();
    renderLessonButtons();
    await loadStock();
    renderStock();
    bindEvents();
    renderName();
    await document.fonts.load('700 60px "GkmsNumFont"');
    await Promise.all([
      selectFrame(frameOptions[0][0], frameOptions[0][1], document.querySelector(".frame-button")),
      renderEffects(),
      renderCost(),
    ]);
  }

  initialize().catch(console.error);
})();
