import {
  socialView,
  replaceSocialLayer,
  socialText,
  socialTabs,
  socialList,
  admitted,
  socialPrompt,
  memberText,
  runSocialAction,
} from "./ui-social-controls.js";
import { captionButton } from "./ui-caption-button.js";
import { drawRegionCaption } from "./ui-caption.js";
import { JOB_LABELS } from "./ui-job-labels.js";
import { t } from "../online/i18n.js";

// 0087796a controls7001..7025 retain the original job families, not invented candidates.
const JOBS = [
  0, 2100, 100, 110, 120, 130, 1110, 200, 210, 220, 230, 1210, 500, 510, 520,
  1510, 400, 410, 420, 1410, 300, 310, 320, 1310,
];

export function layoutPartySearch(panel, social) {
  const state = socialView(panel, social, drawPartySearch);
  state.tab = panel.owner.restoreTab("PartySearch", [0, 1]);
  state.criteria = { minLevel: 1, maxLevel: 200, jobs: [], text: "" };
  const registration = state.view.partySearch.find(
    (entry) => entry.id === state.view.self.id,
  );
  if (registration) {
    state.criteria = {
      minLevel: registration.minLevel,
      maxLevel: registration.maxLevel,
      jobs: [...registration.jobs],
      text: registration.text,
    };
  }
  state.editing = false;
  state.refresh();
}

function drawPartySearch(state) {
  replaceSocialLayer(state, "PartySearch/backgrnd");
  // 標題帶：DOM 白底文字蓋 v83 燒字「PARTY SEARCH」（底實測純白→無縫）。
  drawRegionCaption(state.layer, {
    x: 4,
    y: 4,
    width: 92,
    height: 12,
    text: t.partySearch.title,
    bg: "#ffffff",
    color: "#556070",
    align: "left",
    size: 11,
    bold: true,
  });
  socialTabs(state, {
    path: "PartySearch/Tab",
    x: 12,
    y: 24,
    width: 100,
    labels: t.partySearch.tabs,
    selected: state.tab,
    domLabels: true,
    select: (tab) => {
      state.tab = tab;
      state.panel.owner.rememberTab("PartySearch", tab);
      state.position = 0;
      state.refresh();
    },
  });
  const registered = state.view.partySearch.find(
    (entry) => entry.id === state.view.self.id,
  );
  state.registration = registered;
  const branch = state.tab === 0 ? "Party" : "PartyMember";
  state.layer.image(`PartySearch/${branch}/party0`, 12, 45);
  // 區段標頭：平藍#4488bb 補丁 + 白 DOM 字蓋整串燒字。量測 v83：圖示 ink 止 x35、
  // FIND 起 x42（abs）、FIND PARTY MEMBER 迄 x157；補丁左緣 x41（圖示與 F 之間）吃掉
  // 起首 F，右緣 x289 蓋到底。
  drawRegionCaption(state.layer, {
    x: 41,
    y: 51,
    width: 248,
    height: 16,
    text:
      state.tab === 0 ? t.partySearch.findParty : t.partySearch.findPartyMember,
    bg: "#4488bb",
    color: "#ffffff",
    align: "left",
    size: 11,
    bold: true,
  });
  if (!registered || state.editing) drawSearchCriteria(state);
  else drawSearchResults(state);
  searchButtons(state);
  state.restoreFocus();
}

// 等級條（party2）：等級(白字藍圓角標籤)／以上／以下 燒字 → DOM 文字蓋；
// 以上/以下白底白蓋無縫，等級用圓角藍蓋。數字框隨後繪於其上，不受影響。
function localizeLevelStrip(layer) {
  const tag = drawRegionCaption(layer, {
    x: 14,
    y: 86,
    width: 38,
    height: 14,
    text: t.partySearch.level,
    bg: "linear-gradient(#4aa8cc,#337a9c)",
    color: "#ffffff",
    align: "center",
    size: 11,
    bold: true,
  });
  tag.style.borderRadius = "3px";
  // 量測 v83 party2：box1=56..81、box2=116..141（abs）；ABOVE=85..109、UNDER=145..168。
  // 白底蓋塊吃掉整個燒字 bbox（避開框與數字）：以上 84..114（框間）、以下 143..169（框右到條尾）。
  for (const [x, width, text] of [
    [84, 30, t.partySearch.levelAbove],
    [143, 26, t.partySearch.levelUnder],
  ]) {
    drawRegionCaption(layer, {
      x,
      y: 85,
      width,
      height: 16,
      text,
      bg: "#ffffff",
      color: "#555555",
      align: "left",
      size: 11,
    });
  }
}

function drawSearchCriteria(state) {
  const fields = state.criteria;
  state.layer.image("PartySearch/Party/party2", 12, 84);
  localizeLevelStrip(state.layer);
  socialText(state.layer, `${fields.minLevel}`, { x: 72, y: 84, width: 27 });
  socialText(state.layer, `${fields.maxLevel}`, { x: 121, y: 84, width: 27 });
  state.layer.hit(
    t.partySearch.minLevelLabel,
    { x: 70, y: 84, width: 28, height: 18 },
    { click: () => editLevel(state, "minLevel") },
  );
  state.layer.hit(
    t.partySearch.maxLevelLabel,
    { x: 120, y: 84, width: 28, height: 18 },
    { click: () => editLevel(state, "maxLevel") },
  );
  socialText(
    state.layer,
    t.partySearch.jobs,
    { x: 17, y: 110, width: 90 },
    { bold: true },
  );
  for (let index = 0; index < JOBS.length; index++) {
    drawJobChoice(state, JOBS[index], index);
  }
  socialText(
    state.layer,
    fields.text,
    { x: 17, y: 322, width: 266, height: 33 },
    { wrap: true },
  );
  state.layer.hit(
    t.partySearch.messageLabel,
    { x: 17, y: 322, width: 266, height: 33 },
    { click: () => editSearchMessage(state) },
    { tooltip: t.partySearch.messageTooltip },
  );
}

function drawJobChoice(state, job, index) {
  const x = 12 + Math.floor(index / 8) * 94;
  const y = 132 + (index % 8) * 22;
  const selected = state.criteria.jobs.includes(job);
  state.layer.image(`PartySearch/check${selected ? 1 : 0}`, x, y);
  const label = JOB_LABELS[job] || t.partySearch.jobFallback(job);
  socialText(state.layer, label, { x: x + 15, y: y - 1, width: 74 });
  const hit = state.layer.hit(
    label,
    { x, y, width: 89, height: 18 },
    {
      click: () => {
        if (selected) {
          state.criteria.jobs.splice(state.criteria.jobs.indexOf(job), 1);
        } else state.criteria.jobs.push(job);
        state.refresh();
      },
    },
  );
  hit.setAttribute("role", "checkbox");
  hit.setAttribute("aria-checked", String(selected));
}

async function editLevel(state, field) {
  try {
    const result = await socialPrompt(state, {
      kind: "number",
      text:
        field === "minLevel"
          ? t.partySearch.minLevelPrompt
          : t.partySearch.maxLevelPrompt,
      value: state.criteria[field],
      min: 1,
      max: 200,
    });
    if (result !== null) {
      state.criteria[field] = result;
      state.refresh();
    }
  } catch (error) {
    state.panel.owner.report(error);
  }
}

async function editSearchMessage(state) {
  try {
    const result = await socialPrompt(state, {
      kind: "text",
      text: t.partySearch.messagePrompt,
      value: state.criteria.text,
      maxLength: 100,
    });
    if (result !== null) {
      state.criteria.text = result;
      state.refresh();
    }
  } catch (error) {
    state.panel.owner.report(error);
  }
}

function drawSearchResults(state) {
  const self = state.view.self;
  const rows = state.view.partySearch.filter((entry) =>
    matchesSearch(state, entry, self),
  );
  socialList(
    state,
    rows,
    { x: 13, y: 84, width: 266, height: 264 },
    {
      rowHeight: 44,
      wrap: true,
      label: (row) => `${memberText(row)}\n${row.mapName}  ${row.text}`,
      tooltip: (row) =>
        t.partySearch.rowTooltip(
          row.name,
          row.minLevel,
          row.maxLevel,
          row.text,
        ),
      activate: (row) =>
        state.social.execute("search.invite", { targetId: row.id }),
      empty: state.registration.paused
        ? t.partySearch.paused
        : t.partySearch.noMatches,
    },
  );
}

function matchesSearch(state, entry, self) {
  if (entry.id === self.id || entry.paused || state.registration.paused) {
    return false;
  }
  if (state.tab === 0) {
    return Boolean(entry.partyId) && matchesCriteria(self, entry);
  }
  return !entry.partyId && matchesCriteria(entry, state.registration);
}

function matchesCriteria(member, criteria) {
  return (
    member.level >= criteria.minLevel &&
    member.level <= criteria.maxLevel &&
    (!criteria.jobs.length || criteria.jobs.includes(member.job))
  );
}

// 繁中字框鈕取代 v83 UIWindow.img/PartySearch 燒字鈕（cyan=Start/Pause/Stop、blue=Reg/Cancel）；
// 每次 refresh 全窗重畫，故建立時即算 disabled，動作走 runSocialAction（維持 pending/刷新語意）。
function tmsSearchButton(state, cfg) {
  const on =
    typeof cfg.enabled === "function" ? cfg.enabled() : cfg.enabled !== false;
  captionButton(state.layer, {
    x: cfg.x,
    y: 373,
    width: cfg.width,
    variant: cfg.variant,
    label: cfg.label,
    ariaLabel: cfg.aria,
    disabled: state.pending || state.view.busy || !on,
    action: () => runSocialAction(state, cfg.action),
  });
}

function toggleCriteria(state, registered) {
  state.editing = !state.editing;
  if (registered) {
    state.criteria = {
      minLevel: registered.minLevel,
      maxLevel: registered.maxLevel,
      jobs: [...registered.jobs],
      text: registered.text,
    };
  }
}

function searchButtons(state) {
  const registered = state.registration;
  const action = registered ? "search.update" : "search.register";
  const active = Boolean(registered && !registered.paused);
  tmsSearchButton(state, {
    x: 5,
    width: 63,
    variant: "cyan",
    label: t.partySearch.startBtn,
    aria: t.partySearch.start,
    enabled: () => admitted(state, action) && (!active || state.editing),
    action: async () => {
      const outcome = await state.social.execute(action, {
        ...state.criteria,
        paused: false,
      });
      if (outcome.ok) state.editing = false;
      return outcome;
    },
  });
  tmsSearchButton(state, {
    x: 73,
    width: 63,
    variant: "cyan",
    label: t.partySearch.pauseBtn,
    aria: t.partySearch.pause,
    enabled: () => admitted(state, "search.update") && active,
    action: () => state.social.execute("search.update", { paused: true }),
  });
  tmsSearchButton(state, {
    x: 141,
    width: 63,
    variant: "cyan",
    label: t.partySearch.stopBtn,
    aria: t.partySearch.stop,
    enabled: () => admitted(state, "search.remove") && Boolean(registered),
    action: () => state.social.execute("search.remove"),
  });
  tmsSearchButton(state, {
    x: 241,
    width: 47,
    variant: "blue",
    label: state.editing ? t.partySearch.cancelBtn : t.partySearch.regBtn,
    aria: state.editing ? t.partySearch.cancelCriteria : t.partySearch.criteria,
    action: () => toggleCriteria(state, registered),
  });
}
