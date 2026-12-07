import { t } from "../online/i18n.js";

const DAMAGE_FORMAT = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});
const AP_TARGETS = ["hp", "mp", "str", "dex", "int", "luk"];

// Stat 內文座標分兩套。台版 v113 的 Stat backgrnd 版面比 GMS v83 緊湊（337 vs 347，
// 各列上移），實測台版欄位列（value_y = 台版標籤列中心 − 7）。當台版 Stat 疊圖生效時
// （整張台版 backgrnd 蓋住 v83 燒字標籤）必須用台版座標，數值/按鈕才落在台版欄位框內；
// 否則沿用 v83，缺台版圖時自動退回英文版面。x 兩版相同（標籤右緣 x=55，數值 x=61）。
const STAT_ROWS_GMS = {
  name: 33,
  job: 55,
  level: 79,
  guild: 96,
  hp: 115,
  mp: 133,
  exp: 151,
  fame: 169,
  str: 244,
  dex: 262,
  int: 280,
  luk: 298,
  remainingAp: 215,
  apRows: [117, 135, 247, 265, 283, 301],
  detail: 324,
  overlayBase: 244,
};
const STAT_ROWS_TMS = {
  name: 33,
  job: 51,
  level: 69,
  guild: 87,
  hp: 105,
  mp: 123,
  exp: 139,
  fame: 159,
  str: 235,
  dex: 253,
  int: 271,
  luk: 289,
  remainingAp: 199,
  apRows: [107, 125, 238, 256, 274, 292],
  detail: 314,
  overlayBase: 235,
};
const STAT_OVERLAY_STEP = 18;

/** 台版 Stat 疊圖生效時（寬相符、PORTED_FULL 含 Stat）回傳台版列座標，否則 v83。 */
export function statRows(panel) {
  return panel.owner.tmsWindows?.Stat?.w === panel.width
    ? STAT_ROWS_TMS
    : STAT_ROWS_GMS;
}

export { STAT_OVERLAY_STEP };
// 008c2870 renders the actual calculated combat values over Stat/backgrnd2.
const DETAIL_ROWS = [
  ["damage", 8],
  ["pdd", 26],
  ["mad", 44],
  ["mdd", 62],
  ["acc", 80],
  ["eva", 98],
  ["hands", 116],
  ["speed", 134],
  ["jump", 152],
];

export function layoutStatControls(panel) {
  const rows = statRows(panel);
  for (let i = 0; i < AP_TARGETS.length; i++) {
    const target = AP_TARGETS[i];
    panel.statControls.push(
      panel.button("Stat/BtApUp", 153, rows.apRows[i], {
        label: t.stat.increase(target.toUpperCase()),
        action: () => spendAp(panel, target),
        disabled: true,
      }),
    );
  }
  //008c4c7f creates BtDetail at124,324 for every job/level;008c5531 places the child.
  panel.detailControl = panel.button("Stat/BtDetail", 124, rows.detail, {
    label: t.stat.detail,
    action: () => toggleStatDetail(panel),
  });
}

export function updateApControls(panel, profile) {
  panel.detailControl.setVisible(Boolean(profile));
  for (let i = 0; i < AP_TARGETS.length; i++) {
    const result = panel.owner.hooks.apAdmission?.(AP_TARGETS[i]);
    panel.statControls[i].setDisabled(
      !profile || Boolean(panel.apPending) || result?.ok !== true,
    );
  }
}

async function spendAp(panel, target) {
  const owner = panel.owner;
  const store = owner.store;
  if (panel.apPending || owner.hooks.apAdmission?.(target)?.ok !== true) return;
  panel.apPending = true;
  updateApControls(panel, store.profile);
  try {
    await commitApSpend(panel, target, store);
  } catch (error) {
    if (ownsApRequest(panel, store)) owner.report(error);
  } finally {
    panel.apPending = false;
    if (!panel.disposed) owner.refreshProfilePanel(panel);
  }
}

function ownsApRequest(panel, store) {
  return !panel.disposed && panel.owner.store === store;
}

function needsApConfirmation(target, profile) {
  return (target === "hp" || target === "mp") && profile.level > 19;
}

async function commitApSpend(panel, target, store) {
  const owner = panel.owner;
  let confirmed = false;
  if (needsApConfirmation(target, store.profile)) {
    if (typeof owner.hooks.confirmAp !== "function") {
      throw new Error("Native HP/MP confirmation is unavailable");
    }
    confirmed = await owner.hooks.confirmAp(target);
    if (!confirmed) return;
  }
  if (!ownsApRequest(panel, store)) return;
  const result = await owner.hooks.spendAp(target, { confirmed });
  if (!result.ok && ownsApRequest(panel, store)) {
    owner.status(result.reason || result.code);
  }
}

function toggleStatDetail(panel) {
  if (panel.statDetail) {
    panel.statDetail.destroy();
    panel.statDetail = null;
    panel.renderArtwork();
    return;
  }
  const detail = panel.layer("Stat Detail");
  panel.statDetail = detail;
  detail.width = 177;
  detail.height = 203;
  detail.element.style.width = "177px";
  detail.element.style.height = "203px";
  detail.position(170, 144);
  detail.image("Stat/backgrnd2", 0, 0);
  detail.button("BtHide", 155, 182, {
    label: t.stat.closeDetail,
    action: () => toggleStatDetail(panel),
  });
  detail.statValues = new Map();
  for (const [key, y] of DETAIL_ROWS) {
    const value = detail.text("", 77, y, 91);
    value.style.cssText += "white-space:nowrap;line-height:13px;";
    detail.statValues.set(key, value);
  }
  updateStatDetail(panel);
  panel.owner.positionWindow(panel, panel.x, panel.y);
  panel.renderArtwork();
}

export function updateStatDetail(panel) {
  if (!panel.statDetail) return;
  const stats = panel.owner.hooks.characterStats?.();
  const display = stats ? { ...stats } : null;
  if (display) statDamage(display);
  for (const [key, element] of panel.statDetail.statValues) {
    const value = statDetailValue(display, key);
    element.textContent =
      value === undefined || value === null ? "—" : String(value);
    const exact =
      key === "damage" && display
        ? `${display.damageMin} ~ ${display.damageMax}`
        : value;
    element.setAttribute(
      "aria-label",
      `${key}: ${exact ?? t.stat.unavailable}`,
    );
    element.setAttribute("title", String(exact ?? t.stat.unavailable));
  }
}

function statDetailValue(stats, key) {
  let value = stats?.[key];
  if (
    key === "damage" &&
    Number.isFinite(stats?.damageMin) &&
    Number.isFinite(stats?.damageMax)
  ) {
    value = `${DAMAGE_FORMAT.format(stats.damageMin)} ~ ${DAMAGE_FORMAT.format(stats.damageMax)}`;
  }
  if ((key === "speed" || key === "jump") && Number.isFinite(value)) {
    value = `${value}%`;
  }
  return value;
}
import { statDamage } from "./ui-stat-damage.js";
