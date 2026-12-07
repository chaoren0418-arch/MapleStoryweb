import { HUD_CLIENT_Y, layoutGauges } from "./ui-hud.js";
import { layoutKeys } from "./ui-keyconfig.js";
import { layoutMinimap } from "./ui-minimap.js";
import { NativeScrollbar } from "./ui-scrollbar.js";
import { layoutStatControls, statRows, STAT_OVERLAY_STEP } from "./ui-stat.js";
import { layoutSettings } from "./ui-settings.js";
import { EQUIP_COORDINATES } from "./ui-inspection.js";
import { layoutPetEquipment } from "./ui-equipment.js";
import { captionMenuButton } from "./ui-caption.js";
import { overlayWindowTitle } from "./ui-window-title-overlay.js";
import { t } from "../online/i18n.js";
/** Original status control row translated from CWnd client space (008cfd43..60). */
export const HUD_TOP = 515 + HUD_CLIENT_Y;

// Recovered 008d2fc3..008d36ab control-create calls, reference screen coordinates (800 x 600).
const HUD_BUTTONS = [
  ["BtClaim", 573, HUD_TOP, "GameLogs"],
  ["EquipKey", 618, HUD_TOP, "Equip"],
  ["InvenKey", 648, HUD_TOP, "Item"],
  ["StatKey", 678, HUD_TOP, "Stat"],
  ["SkillKey", 708, HUD_TOP, "Skill"],
  ["KeySet", 738, HUD_TOP, "KeyConfig"],
  ["BtShop", 573, 543 + HUD_CLIENT_Y, "CashShop"],
  ["BtNPT", 629, 543 + HUD_CLIENT_Y, "NPT"],
  ["BtMenu", 685, 543 + HUD_CLIENT_Y, "GameMenu"],
  ["BtShort", 741, 543 + HUD_CLIENT_Y, "ShortCut"],
];
// 00849f3e and 0084a6bc: x=6, y=24+26*n. Only controls actually constructed there.
const MENUS = {
  GameMenu: [
    ["BtChannel", "Channel"],
    ["BtGameOpt", "GameOpt"],
    ["BtSysOpt", "SysOpt"],
    ["BtQuit", "Quit"],
  ],
  ShortCut: [
    ["BtItem", "Item"],
    ["BtEquip", "Equip"],
    ["BtStat", "Stat"],
    ["BtSkill", "Skill"],
    ["BtComm", "Friends"],
    ["BtQuest", "Quest"],
    ["BtMobbook", "MonsterBook"],
    ["BtMessenger", "Messenger"],
  ],
};

/** Original 008d01b2 status controls and 008d850b gauge composition. */
export function layoutHud(panel, index) {
  panel.element.style.pointerEvents = "none";
  panel.image("base/backgrnd", 0, 529);
  layoutGauges(panel);
  for (const [path, x, y, target] of HUD_BUTTONS) {
    const control = panel.button(path, x, y, {
      label:
        target === "GameLogs"
          ? t.inv.gameLogs
          : t.caption.hud[target] || index.help[target]?.title || target,
      tooltip:
        target === "GameLogs"
          ? t.inv.gameLogs
          : index.help[target]
            ? {
                title: t.caption.hud[target] || index.help[target].title,
                lines: [{ text: index.help[target].description }],
              }
            : null,
      action: () => panel.owner.activate(target),
    });
    // 右下 HUD 文字按鈕（SHOP/TRADE/MENU/SHORT-CUT）換台版繁中 GPU 貼圖；缺台版圖或幾何
    // 不符時 swapButtonArt 自動退回英文。小圖示鍵無文字、v83 與台版像素相同，不在表內。
    const art = panel.owner.tmsHud?.[path];
    if (art) panel.swapButtonArt(control, art);
  }
  panel.quickControl = panel.button("QuickSlot", 768, HUD_TOP, {
    label: t.inv.quickSlots,
    action: () => panel.owner.activate("QuickSlot"),
  });
  panel.quickDownControl = panel.button("QuickSlotD", 768, HUD_TOP, {
    label: t.inv.hideQuickSlots,
    action: () => panel.owner.activate("QuickSlot"),
  });
  panel.quickDownControl.setVisible(false);
}

export function layoutWindow(panel) {
  const name = panel.name;
  if (name === "Revive") return layoutRevival(panel);
  if (name === "UtilDlgEx") return layoutDialog(panel);
  if (name === "MiniMap") return layoutMinimap(panel);
  // 保留 backgrnd 精靈參照：供需整張換台版繁中 backgrnd 的視窗（如 SysOpt）以 swapImageArt
  // 換 GPU texture（控制元件稍後 append、在其上不被蓋）。其餘視窗不使用、無副作用。
  panel.windowBackground = panel.image(`${name}/backgrnd`, 0, 0);
  overlayWindowTitle(panel);
  if (MENUS[name]) return layoutMenu(panel);
  if (name === "KeyConfig") return layoutKeys(panel);
  if (name === "Item") return layoutInventory(panel);
  if (name === "Stat") return layoutStats(panel);
  if (name === "Skill") return layoutSkills(panel);
  if (name === "Equip") return layoutEquipment(panel);
  layoutSettings(panel);
}

/** 00898117..008981ba: authored Notice/0 and BtOK2 at (124,115), no browser-rendered duplicate text. */
function layoutRevival(panel) {
  panel.image("Notice/0", 0, 0);
  panel.element.setAttribute("aria-label", t.inv.reviveAria);
  panel.reviveControl = panel.button("BtOK2", 124, 115, {
    label: t.inv.revive,
    action: () => panel.owner.confirmRevival(),
  });
}

function layoutMenu(panel) {
  // 熱鍵選項（ShortCut）標題「功能選項」燒在 backgrnd、寬不符無法走 overlayWindowTitle →
  // 以 swapImageArt 換整張 backgrnd GPU texture（選項鈕稍後 append、在其上不被蓋）。缺則保留英文。
  // GameMenu 標題走 overlayWindowTitle、未匯出此鍵，故不受影響。
  const bg = panel.owner.tmsImages?.[`${panel.name}/backgrnd`];
  if (bg && panel.windowBackground) {
    panel.swapImageArt(panel.windowBackground, bg);
  }
  const entries = MENUS[panel.name];
  for (let i = 0; i < entries.length; i++) {
    const [button, target] = entries[i];
    const path = `${panel.name}/${button}`;
    const control = panel.button(path, 6, 24 + i * 26, {
      label: t.caption.menu[target] ?? target,
      action: () => {
        if (panel.owner.close(panel.name)) panel.owner.activate(target);
      },
    });
    // 選單鈕燒字繁中：台版繁中鈕圖各狀態幾何相符 → swapButtonArt 換 GPU 貼圖；
    // 缺台版圖（如 ShortCut 此 build 未開）時不換、保留英文。
    const art = panel.owner.tmsMenu?.[path];
    if (art) panel.swapButtonArt(control, art);
    captionMenuButton(control, target);
  }
}

/** Inventory type1: Tab2, width170, height19; 004dd790/004de15f/004dd903. */
function inventoryTabs(panel, branch, count, target = panel) {
  const tabs = [];
  panel.tabButtons = [];
  const left = tabParts(panel, "left", 3, 4);
  const span = branch === "Skill" ? 34 * count : 170;
  const width = Math.trunc((span - (count - 1) * 8 - 8) / count);
  const remainder = span - (width + 8) * count;
  let x = 7;
  const select = (selected, notify = true) => {
    if (notify) target.owner.hideTooltip();
    showTabPart(left, selected === 0 ? 1 : 0);
    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];
      tab.on.container.visible = i === selected;
      tab.off.container.visible = i !== selected;
      showTabPart(tab.fill, i === selected ? 1 : 0);
      showTabPart(tab.edge, i === selected ? 1 : i + 1 === selected ? 2 : 0);
      tab.button.setAttribute("aria-selected", String(i === selected));
    }
    updateInventoryTab(target, branch, selected, notify);
  };
  for (let i = 0; i < count; i++) {
    const size = width + (i < remainder ? 1 : 0);
    const fill = tabParts(panel, "fill", x, size);
    const last = i === count - 1;
    const edge = tabParts(
      panel,
      last ? "right" : "middle",
      x + size,
      last ? 4 : 8,
    );
    const on = tabLabel(panel, `${branch}/Tab/enabled/${i}`, x, size);
    const off = tabLabel(panel, `${branch}/Tab/disabled/${i}`, x, size);
    const button = panel.localButton(`Tab ${i + 1}`, x, 23, () => select(i));
    button.className = "maple-ui-hit";
    button.setAttribute("aria-label", `${branch} tab ${i + 1}`);
    button.setAttribute("role", "tab");
    button.textContent = "";
    button.style.width = `${size}px`;
    button.style.height = "19px";
    tabs.push({ on, off, fill, edge, button });
    panel.tabButtons.push(button);
    x += size + 8;
  }
  target.tabButtons = panel.tabButtons;
  const choices = branch === "Skill" ? target.skillTabChoices : [0, 1, 2, 3, 4];
  const saved = target.owner.restoreTab(branch, choices);
  select(branch === "Skill" ? choices.indexOf(saved) : saved, false);
}

function updateInventoryTab(target, branch, selected, notify) {
  if (target.selectedTab !== selected) {
    if (branch === "Item") {
      if (target.selectedTab !== undefined) {
        target.inventoryPages[target.selectedTab] = target.inventoryStart / 4;
      }
      target.inventoryStart = target.inventoryPages[selected] * 4;
    } else target.skillStart = 0;
  }
  target.selectedTab = selected;
  if (notify) {
    target.owner.rememberTab(
      branch,
      branch === "Skill" ? target.skillTabChoices[selected] : selected,
    );
    target.owner.refreshProfilePanel(target);
  }
}

/** Shared native type1 Tab2 strip; all retained constructors use client y23. */
export function tabParts(panel, part, x, width) {
  const sprites = [];
  for (let state = 0; state < (part === "middle" ? 3 : 2); state++) {
    const path = `Tab2/${part}${state}`;
    const sprite = panel.image(path, x, 23);
    sprite.container.scale.x = width / panel.assets[path].width;
    sprites.push(sprite);
  }
  return sprites;
}

export function showTabPart(sprites, state) {
  for (let i = 0; i < sprites.length; i++) {
    sprites[i].container.visible = i === state;
  }
}

export function tabLabel(panel, path, x, width) {
  const top = 23 + 2 + 9;
  // 台版繁中頁籤標籤（如 Item 裝備/消耗/…）：以台版圖建立光柵精靈取代英文精靈，
  // 置中於頁籤槽（台版繁中字較大、尺寸與 v83 不符，但置中吸收尺寸差）。缺圖退回英文。
  const tms = panel.owner.tmsTabs?.get(path);
  if (tms) {
    const sprite = panel.rasterImage(
      tms.image,
      x + Math.trunc(width / 2) - Math.trunc(tms.w / 2),
      top - Math.trunc(tms.h / 2),
    );
    return { container: sprite };
  }
  const asset = panel.assets[path];
  return panel.image(
    path,
    x + Math.trunc(width / 2) - Math.trunc(asset.width / 2),
    top - Math.trunc(asset.height / 2),
  );
}

function layoutInventory(panel) {
  panel.inventoryPages = [0, 0, 0, 0, 0];
  inventoryTabs(panel, "Item", 5);
  panel.inventoryStart = 0;
  panel.inventoryReady = true;
  // 0081dc20 draws formatted currency with its right edge at138, y266.
  panel.currencyValue = panel.text("", 26, 266, 112);
  panel.currencyValue.setAttribute("aria-label", t.inv.mesos);
  panel.currencyValue.style.cssText +=
    "text-align:right;white-space:nowrap;overflow:hidden;line-height:13px;";
  panel.button("Item/BtCoin", 7, 266, {
    label: t.inv.dropMesos,
    action: () =>
      panel.owner.open("MesoDrop").catch((error) => panel.owner.report(error)),
  });
  // 0081c6c9 creates the vertical control at152,51 with extent200.
  panel.inventoryScrollbar = new NativeScrollbar(
    panel,
    { x: 152, y: 51, extent: 200 },
    (position) => {
      panel.inventoryStart = position * 4;
      panel.inventoryPages[panel.selectedTab] = position;
      panel.owner.refreshProfilePanel(panel);
    },
  );
  // 0092c2e8 proves +0x590 is close-X, not width; 0081e3a6 uses close-X minus15.
  panel.gatherControl = panel.button("Item/BtGather", panel.width - 32, 6, {
    label: t.inv.gather,
    action: async () => {
      const result = await panel.owner.hooks
        .inventoryActions()
        .gather(panel.selectedTab + 1);
      if (!result.ok) panel.owner.status(result.reason);
    },
  });
  // 0081c6c9 places BtFull/BtSmall thirty pixels left of the close control.
  panel.fullControl = panel.button("Item/BtFull", panel.width - 47, 6, {
    label: t.inv.expand,
    action: () => panel.owner.toggleInventorySkin(panel),
  });
  panel.smallControl = panel.button("Item/BtSmall", panel.width - 47, 6, {
    label: t.inv.compact,
    action: () => panel.owner.toggleInventorySkin(panel),
  });
  panel.smallControl.setVisible(false);
}

function layoutStats(panel) {
  panel.statControls = [];
  panel.statValues = new Map();
  const rows = statRows(panel);
  // 008c6a9c..008c6b7f: decimal AP, right-aligned at x=85 and drawn at y=215（台版 199）。
  const points = panel.text("", 8, rows.remainingAp, 77);
  points.style.textAlign = "right";
  points.style.lineHeight = "13px";
  panel.statValues.set("remainingAp", points);
  panel.statOverlays = ["STR", "DEX", "INT", "LUK"].map((name, index) => {
    const sprite = panel.image(
      `Stat/Disabled/${name}`,
      8,
      rows.overlayBase + STAT_OVERLAY_STEP * index,
    );
    sprite.container.visible = false;
    return sprite;
  });
  layoutStatControls(panel);
}

function layoutSkills(panel) {
  panel.tabButtons = [];
  panel.skillStart = 0;
  panel.skillsReady = true;
  // Original008a8504: Basic/BtMacro opens the five-group attached editor.
  panel.button("BtMacro", 120, 265, {
    label: t.inv.skillMacros,
    action: () => panel.owner.activate("SkillMacro"),
  });
  // 008aabd7: x153, y99, extent155; count=rows-3, maximum=rows-4.
  panel.skillScrollbar = new NativeScrollbar(
    panel,
    { x: 153, y: 99, extent: 155 },
    (position) => {
      panel.skillStart = position;
      panel.owner.refreshProfilePanel(panel);
    },
  );
}

export function updateSkillTabs(panel, books) {
  const signature = books.join(",");
  if (panel.skillBooksSignature === signature) return;
  panel.skillBooksSignature = signature;
  panel.skillTabLayer?.destroy();
  panel.tabButtons = [];
  panel.selectedTab = 0;
  panel.skillTabChoices = books.slice(0, 5);
  panel.skillStart = 0;
  if (books.length === 0) return;
  const layer = panel.layer("Skill books");
  panel.skillTabLayer = layer;
  // This original normal-Skill window authors five tab glyphs; extended job UIs are separate consumers.
  inventoryTabs(layer, "Skill", Math.min(5, books.length), panel);
}

function layoutEquipment(panel) {
  panel.equipmentReady = true;
  for (let index = 0; index < EQUIP_COORDINATES.length; index++) {
    if (!EQUIP_COORDINATES[index]) continue;
    const [x, y] = EQUIP_COORDINATES[index];
    const slot = panel.hit(t.inv.equipSlot(index + 1), {
      x,
      y,
      width: 32,
      height: 32,
    });
    slot.dataset.itemSlot = String(-index - 1);
  }
  layoutPetEquipment(panel);
}

function layoutDialog(panel) {
  panel.image("UtilDlgEx/t", 0, 0);
  for (let i = 0; i < 6; i++) panel.image("UtilDlgEx/c", 0, 28 + i * 20);
  panel.image("UtilDlgEx/s", 0, 148);
  panel.content = panel.contentArea(24, 30, 480, 116);
  panel.content.classList.add("maple-ui-dialog-text");
  panel.dialogClose = panel.button("UtilDlgEx/BtClose", 425, 176, {
    label: t.inv.closeDialogue,
    action: () => panel.owner.close(panel.name),
  });
}
