import { t } from "../online/i18n.js";

const GAME_OPTIONS = [
  ["allowWhisper", 33],
  ["allowFriend", 51],
  ["allowMessenger", 69],
  ["allowTrade", 87],
  ["allowParty", 105],
  ["allowPartySearch", 123],
  ["allowGame", 141],
  ["allowGuildChat", 159],
  ["allowGuildInvite", 177],
  ["allowAllianceChat", 195],
  ["allowAllianceInvite", 213],
  ["allowFamily", 231],
];

function checkbox(panel, label, point, state) {
  const unchecked = panel.image(
    `CheckBox/${state.disabled ? 2 : 0}`,
    point.x,
    point.y,
  );
  const checked = panel.image(
    `CheckBox/${state.disabled ? 3 : 1}`,
    point.x,
    point.y,
  );
  const input = panel.hit(
    label,
    { ...point, width: 12, height: 12 },
    {
      click: () => {
        if (panel.settingsPending || state.disabled) return;
        state.set(!state.get());
        refresh();
      },
    },
    { tooltip: state.disabled || null },
  );
  input.setAttribute("role", "checkbox");
  input.setAttribute("aria-disabled", String(Boolean(state.disabled)));
  function refresh() {
    const value = state.get();
    unchecked.container.visible = !value;
    checked.container.visible = value;
    input.setAttribute("aria-checked", String(value));
  }
  refresh();
}

/**00994163: source Slider,20 positions; only its one-pixel middle is stretched. */
function slider(panel, label, geometry, state) {
  const { x, y, width } = geometry;
  panel.image("Slider/left", x, y + 3);
  const middle = panel.image("Slider/mid", x + 3, y + 3);
  middle.container.scale.x = width - 6;
  panel.image("Slider/right", x + width - 3, y + 3);
  const thumbs = ["thumbNormal", "thumbMouseOver", "thumbPressed"].map((part) =>
    panel.image(`Slider/${part}`, x, y),
  );
  const show = (selected) => {
    for (let index = 0; index < thumbs.length; index++) {
      thumbs[index].container.visible = index === selected;
    }
  };
  const input = document.createElement("input");
  input.type = "range";
  input.min = "0";
  input.max = "19";
  input.step = "1";
  input.value = String(state.get());
  input.setAttribute("aria-label", label);
  input.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${width}px;height:14px;opacity:0;cursor:pointer;margin:0;`;
  const refresh = () => {
    for (const thumb of thumbs) {
      thumb.container.position.x =
        x + Math.trunc(((width - 22) * Number(input.value)) / 19);
    }
    input.setAttribute("aria-valuetext", state.label(Number(input.value)));
  };
  panel.listen(input, "input", () => {
    if (panel.settingsPending) {
      input.value = String(state.get());
      return;
    }
    state.set(Number(input.value));
    refresh();
  });
  panel.listen(input, "keydown", (event) => event.stopPropagation());
  panel.listen(input, "pointerenter", () => show(1));
  panel.listen(input, "pointerleave", () => show(0));
  panel.listen(input, "pointerdown", () => show(2));
  panel.listen(window, "pointerup", () =>
    show(document.activeElement === input ? 1 : 0),
  );
  panel.listen(input, "focus", () => show(1));
  panel.listen(input, "blur", () => show(0));
  show(0);
  panel.element.append(input);
  refresh();
}

function explain(panel, label, rect, reason) {
  const hit = panel.hit(label, rect, {}, { tooltip: reason });
  hit.setAttribute("aria-disabled", "true");
}

/** VIEWING MODE 列繁中 DOM 標籤（台版 backgrnd 無此列、補白處為空白米白，故直接疊字、無需底）。
 *  pink=左側粉紅標籤（顯示模式）；否則為米白上深色值字（視窗/全螢幕）。pointer-events:none 不擋。 */
function viewModeLabel(panel, text, rect) {
  const span = document.createElement("span");
  span.textContent = text;
  span.setAttribute("aria-hidden", "true");
  span.style.cssText =
    `position:absolute;left:${rect.x}px;top:${rect.y}px;width:${rect.w}px;height:${rect.h}px;` +
    `display:flex;align-items:center;justify-content:${rect.pink ? "center" : "flex-start"};` +
    `font:12px/1 "Microsoft JhengHei","微軟正黑體",Arial,sans-serif;` +
    `pointer-events:none;white-space:nowrap;` +
    (rect.pink ? "background:#bf3a6b;color:#fff;" : "color:#2a2a2a;");
  panel.element.append(span);
}

/**
 * SysOpt 內文整張繁中：以台版 backgrnd（補白到 v83 的 366 高）swapImageArt 像素對位換整張 GPU
 * backgrnd（控制元件稍後 append、在其上不被蓋）→ 一次把所有燒字標籤＋值中文化（畫質/音量/靜音/
 * 滑鼠/HP·MP 警示值…）。VIEWING MODE 列台版無、補白處為空白 → 僅在成功換台版 backgrnd 後疊
 * 繁中 DOM（顯示模式/視窗/全螢幕），避免蓋在英文上。缺台版圖時整個維持英文、不疊 DOM。
 * （取代前版左欄 clip 疊圖：整張換已含左側標籤，不再需要。）
 */
function localizeSysOpt(panel) {
  const art = panel.owner.tmsImages?.["SysOpt/backgrnd"];
  if (!art || !panel.windowBackground) return;
  if (!panel.swapImageArt(panel.windowBackground, art)) return;
  viewModeLabel(panel, t.settings.viewMode, {
    x: 2,
    y: 302,
    w: 54,
    h: 20,
    pink: true,
  });
  viewModeLabel(panel, t.settings.windowed, { x: 76, y: 300, w: 110, h: 12 });
  viewModeLabel(panel, t.settings.fullScreen, { x: 76, y: 311, w: 110, h: 12 });
}

function systemOptions(panel) {
  const draft = panel.settingsDraft;
  for (const [category, y] of [
    ["BGM", 70],
    ["SE", 100],
  ]) {
    slider(
      panel,
      category === "BGM" ? t.settings.musicVolume : t.settings.soundVolume,
      { x: 99, y, width: 105 },
      {
        get: () => Math.round((draft[category].volume * 19) / 128),
        set: (value) => {
          draft[category].volume = Math.round((value * 128) / 19);
          panel.owner.hooks.applyAudioSettings(draft);
        },
        label: (value) => `${Math.round((value * 100) / 19)}%`,
      },
    );
    checkbox(
      panel,
      t.settings.mute(category),
      { x: 239, y },
      {
        get: () => draft[category].mute,
        set: (value) => {
          draft[category].mute = value;
          panel.owner.hooks.applyAudioSettings(draft);
        },
      },
    );
  }
  for (const [kind, y] of [
    ["hp", 190],
    ["mp", 220],
  ]) {
    slider(
      panel,
      t.settings.alertThreshold(kind.toUpperCase()),
      { x: 99, y, width: 147 },
      {
        get: () => draft.alerts[kind],
        set: (value) => {
          draft.alerts[kind] = value;
        },
        label: (value) => (value ? `${value * 5}%` : t.settings.off),
      },
    );
  }
  unsupportedSystemOptions(panel);
}

function unsupportedSystemOptions(panel) {
  explain(
    panel,
    t.settings.pictureQuality,
    { x: 62, y: 32, width: 220, height: 27 },
    t.settings.pictureQualityReason,
  );
  explain(
    panel,
    t.settings.screenshotLocation,
    { x: 62, y: 122, width: 220, height: 26 },
    t.settings.screenshotLocationReason,
  );
  explain(
    panel,
    t.settings.mouseSpeed,
    { x: 62, y: 153, width: 220, height: 26 },
    t.settings.mouseSpeedReason,
  );
  explain(
    panel,
    t.settings.screenShake,
    { x: 62, y: 244, width: 220, height: 26 },
    t.settings.screenShakeReason,
  );
  explain(
    panel,
    t.settings.monsterInfo,
    { x: 62, y: 274, width: 220, height: 25 },
    t.settings.monsterInfoReason,
  );
  fullscreenOptions(panel);
}

function fullscreenOptions(panel) {
  const controls = [];
  for (const [full, y] of [
    [false, 303],
    [true, 314],
  ]) {
    const off = panel.image("CheckBox/0", 62, y);
    const on = panel.image("CheckBox/1", 62, y);
    const hit = panel.hit(
      full ? t.settings.fullScreen : t.settings.windowed,
      { x: 62, y, width: 190, height: 11 },
      {
        click: async () => {
          try {
            if (full && !document.fullscreenElement) {
              await panel.owner.app.canvas.parentElement.requestFullscreen();
            } else if (!full && document.fullscreenElement) {
              await document.exitFullscreen();
            }
          } catch (error) {
            panel.owner.report(error);
          }
        },
      },
    );
    hit.setAttribute("role", "radio");
    controls.push({ full, off, on, hit });
  }
  const refresh = () => {
    for (const control of controls) {
      const selected = control.full === Boolean(document.fullscreenElement);
      control.on.container.visible = selected;
      control.off.container.visible = !selected;
      control.hit.setAttribute("aria-checked", String(selected));
    }
  };
  panel.listen(document, "fullscreenchange", refresh);
  refresh();
}

/** 一個 GameOpt 內文繁中 DOM 疊字 span（絕對定位、不擋互動）。css 給位置/配色。 */
function gameOptLabel(panel, text, css) {
  const span = document.createElement("span");
  span.textContent = text;
  span.setAttribute("aria-hidden", "true");
  span.style.cssText =
    "position:absolute;display:flex;align-items:center;" +
    'font:12px/1 "Microsoft JhengHei","微軟正黑體",Arial,sans-serif;' +
    "pointer-events:none;white-space:nowrap;overflow:hidden;" +
    css;
  panel.element.append(span);
}

/**
 * GameOpt 內文繁中：台版 GameOpt backgrnd 125x272 與 v83 158x284 **寬不符**，無法整張
 * swapImageArt（會錯位，異於 SysOpt 方案 a）；但 12 列 y 座標兩版完全一致，故逐標籤 DOM 疊字。
 * 蓋三處：標題列「GAME OPTION」→遊戲選項(白底黑字)、12 粉紅標籤→台版繁中(白字)、
 * 12「ALLOW」→接收(深藍字於米白格)。接收置於核取方塊(x=128)左側不相覆；全部 pointer-events:none。
 * 無台版圖相依（純 DOM）→ 一律套用，不破壞互動。
 */
function localizeGameOpt(panel) {
  gameOptLabel(
    panel,
    t.settings.gameOptTitle,
    "left:8px;top:4px;width:108px;height:16px;justify-content:flex-start;" +
      "background:#fff;color:#111;font-weight:bold;",
  );
  for (const [key, y] of GAME_OPTIONS) {
    gameOptLabel(
      panel,
      t.settings.gameOptions[key],
      `left:6px;top:${y - 1}px;width:100px;height:16px;justify-content:center;` +
        "background:#cc4d7e;color:#fff;border-radius:6px;",
    );
    gameOptLabel(
      panel,
      t.settings.gameOptAllow,
      `left:93px;top:${y - 1}px;width:33px;height:16px;justify-content:center;` +
        "background:#ddddcc;color:#114466;",
    );
  }
}

function gameOptions(panel) {
  const options = panel.settingsDraft.gameOptions;
  for (const [key, y] of GAME_OPTIONS) {
    checkbox(
      panel,
      t.settings.allow(t.settings.gameOptions[key]),
      { x: 128, y },
      {
        get: () => options[key],
        set: (value) => {
          options[key] = value;
        },
        disabled: key === "allowGame" ? t.settings.allowGameDisabled : null,
      },
    );
  }
}

function selectedSettings(panel) {
  const settings = structuredClone(panel.owner.store.profile.settings);
  const fields =
    panel.name === "GameOpt" ? ["gameOptions"] : ["BGM", "SE", "alerts"];
  for (const field of fields) {
    settings[field] = structuredClone(panel.settingsDraft[field]);
  }
  return settings;
}

async function saveSettings(panel) {
  if (panel.settingsPending || panel.owner.hooks.isOperationPending?.()) return;
  panel.settingsPending = true;
  panel.settingsSave.setDisabled(true);
  try {
    const draft = panel.settingsDraft;
    if (typeof panel.owner.hooks.saveSettings !== "function") {
      throw new Error("Settings persistence is unavailable.");
    }
    await panel.owner.hooks.saveSettings(selectedSettings(panel));
    panel.settingsCommitted = true;
    if (panel.name === "SysOpt") {
      panel.settingsOriginal = structuredClone({
        BGM: draft.BGM,
        SE: draft.SE,
      });
      panel.owner.hooks.applyAudioSettings({ BGM: draft.BGM, SE: draft.SE });
    }
    panel.owner.refreshProfile();
    panel.owner.close(panel.name, true);
  } catch (error) {
    panel.owner.report(error);
  } finally {
    panel.settingsPending = false;
    if (!panel.disposed) panel.settingsSave.setDisabled(false);
  }
}

/**00993a30/00994163 controls use actual saved local preferences, never pretend remote success. */
export function layoutSettings(panel) {
  panel.nativeClose = true;
  panel.settingsPending = false;
  panel.settingsDraft = structuredClone(panel.owner.store.profile.settings);
  panel.settingsCommitted = false;
  if (panel.name === "SysOpt") {
    panel.settingsOriginal = panel.owner.hooks.getAudioSettings();
    panel.settingsDraft.BGM = { ...panel.settingsOriginal.BGM };
    panel.settingsDraft.SE = { ...panel.settingsOriginal.SE };
    panel.cleanups.push(() => {
      if (!panel.settingsCommitted) {
        panel.owner.hooks.applyAudioSettings(panel.settingsOriginal);
      }
    });
  }
  panel.canClose = () => !panel.settingsPending;
  if (panel.name === "GameOpt") {
    gameOptions(panel);
    localizeGameOpt(panel);
  } else {
    systemOptions(panel);
    localizeSysOpt(panel);
  }
  const point =
    panel.name === "GameOpt" ? { x: 34, y: 262 } : { x: 194, y: 342 };
  //00994163/00993a30 select string IDs0x4e9/0x4ea: Basic's47×18 controls.
  panel.settingsSave = panel.button("BtOK2", point.x, point.y, {
    label: t.settings.save,
    action: () => saveSettings(panel),
  });
  const cancelButton = panel.button("BtCancel2", point.x + 50, point.y, {
    label: t.settings.cancel,
    action: () => panel.owner.close(panel.name),
  });
  // 底部確定/取消鈕燒字繁中：台版 Basic 繁中鈕圖 47x18→47x19（寬同高差1）→ swapButtonArt
  // 換 GPU 貼圖（SysOpt/GameOpt 共用）。缺台版圖時保留英文 OK/CANCEL。
  const okArt = panel.owner.tmsMenu?.["Basic/BtOK2"];
  if (okArt) panel.swapButtonArt(panel.settingsSave, okArt);
  const cancelArt = panel.owner.tmsMenu?.["Basic/BtCancel2"];
  if (cancelArt) panel.swapButtonArt(cancelButton, cancelArt);
}
