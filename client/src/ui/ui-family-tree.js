import { familyTreeView } from "../social/local-social-view.js";
import { JOB_LABELS } from "./ui-job-labels.js";
import {
  socialView,
  replaceSocialLayer,
  socialText,
  requestTarget,
  confirmSocial,
  admitted,
  socialPrompt,
  runSocialAction,
} from "./ui-social-controls.js";
import { captionButton } from "./ui-caption-button.js";
import { drawRegionCaption } from "./ui-caption.js";
import { t } from "../online/i18n.js";

// 繁中文字層：量 v83 FamilyTree backgrnd(578×386)燒字 bbox 一次蓋滿再疊 DOM 文字。
// 盒標頭「Total Family Members」深棕底/淡褐字；Leader/Senior/Junior 橘金圓角標籤（白字），
// 色/座標取自像素採樣。注意：此 backgrnd canvas 盒標頭英文渲染帶比單行高（內容層
// y7-47 整段、含 origin 位移），故盒標頭用「夠高的深色帶」(y7 h40)一次蓋滿到人數框上緣，
// 繁中 flex 垂直置中於帶中，而非對位單行；紅蓋塊實證 display y5-35 可全蓋無殘。
const FTREE_ORANGE = "linear-gradient(#ffc040,#e59100)";
const FTREE_LABELS = [
  {
    x: 4,
    y: 7,
    w: 150,
    h: 40,
    key: "totalMembers",
    bg: "#2b2113",
    color: "#d8b488",
    align: "center",
  },
  {
    x: 181,
    y: 44,
    w: 41,
    h: 14,
    key: "leader",
    bg: FTREE_ORANGE,
    color: "#ffffff",
    align: "center",
    radius: 3,
  },
  {
    x: 183,
    y: 150,
    w: 40,
    h: 14,
    key: "senior",
    bg: FTREE_ORANGE,
    color: "#ffffff",
    align: "center",
    radius: 3,
  },
  {
    x: 44,
    y: 253,
    w: 37,
    h: 14,
    key: "junior",
    bg: FTREE_ORANGE,
    color: "#ffffff",
    align: "center",
    radius: 3,
  },
  {
    x: 329,
    y: 253,
    w: 37,
    h: 14,
    key: "junior",
    bg: FTREE_ORANGE,
    color: "#ffffff",
    align: "center",
    radius: 3,
  },
];

function localizeFamilyTreeChrome(layer) {
  for (const spec of FTREE_LABELS) {
    const element = drawRegionCaption(layer, {
      x: spec.x,
      y: spec.y,
      width: spec.w,
      height: spec.h,
      text: t.familyTree[spec.key],
      bg: spec.bg,
      color: spec.color,
      align: spec.align,
      size: 11,
      bold: true,
    });
    if (spec.radius) element.style.borderRadius = `${spec.radius}px`;
  }
}

// 繁中字框鈕（FamilyTree 文字鈕 → captionButton tan variant）；全窗每次 refresh 重畫。
function ftButton(state, cfg) {
  const on =
    typeof cfg.enabled === "function" ? cfg.enabled() : cfg.enabled !== false;
  captionButton(state.layer, {
    x: cfg.x,
    y: cfg.y,
    width: cfg.width,
    variant: "tan",
    label: cfg.label,
    ariaLabel: cfg.aria,
    disabled: state.pending || state.view.busy || !on,
    action: () => runSocialAction(state, cfg.action),
  });
}

// Maplestory_UNPACKED.exe00809ab9: type0x1c, (111,107),578×386, depth10.
// 00be2778..00be27cc /0080acd3: eleven133×34 plate hit rectangles.
const PLATES = Object.freeze([
  [222, 40],
  [222, 94],
  [222, 146],
  [222, 198],
  [365, 198],
  [80, 250],
  [365, 250],
  [13, 302],
  [148, 302],
  [297, 302],
  [432, 302],
]);
const MUTABLE_SLOTS = Object.freeze([2, 5, 6]);

/** Native FamilyTree is a separate owner; this observer never becomes the viewed actor. */
export function layoutFamilyTree(panel, social) {
  const state = socialView(panel, social, drawFamilyTree);
  state.rootId = panel.owner.hooks.familyTreeTarget?.() ?? state.view.self.id;
  panel.setFamilyRoot = (id) => {
    if (panel.disposed) {
      return {
        ok: false,
        code: "window-closed",
        reason: t.familyTree.closed,
      };
    }
    const view = familyTreeView(social, id);
    if (!view.ok) return view;
    state.rootId = id;
    state.selected = null;
    state.refresh();
    return { ok: true };
  };
  panel.cleanups.push(() => {
    delete panel.setFamilyRoot;
    delete panel.localRefresh;
  });
  state.refresh();
}

/** 0080a5f7: leader, grand-senior, senior, root, sibling, two juniors and four grand-juniors. */
function treeSlots(tree) {
  const byId = new Map(tree.members.map((member) => [member.id, member]));
  const children = new Map();
  for (const member of tree.members) {
    if (!children.has(member.parentId)) children.set(member.parentId, []);
    children.get(member.parentId).push(member);
  }
  const parent = byId.get(tree.root.parentId),
    juniors = children.get(tree.root.id) || [];
  const sibling =
    parent &&
    children.get(parent.id)?.find((member) => member.id !== tree.root.id);
  const left = children.get(juniors[0]?.id) || [],
    right = children.get(juniors[1]?.id) || [];
  return {
    byId,
    children,
    members: [
      byId.get(tree.leaderId),
      byId.get(parent?.parentId),
      parent,
      tree.root,
      sibling,
      juniors[0],
      juniors[1],
      left[0],
      left[1],
      right[0],
      right[1],
    ],
  };
}

function drawFamilyTree(state) {
  replaceSocialLayer(state, "FamilyTree/backgrnd");
  localizeFamilyTreeChrome(state.layer);
  state.tree = familyTreeView(state.social, state.rootId);
  if (!state.tree.ok) {
    socialText(
      state.layer,
      state.tree.reason,
      { x: 130, y: 80, width: 410, height: 45 },
      { color: "#ffffff", wrap: true },
    );
    drawTreeControls(state);
    state.restoreFocus();
    return;
  }
  state.slots = treeSlots(state.tree);
  if (!state.slots.members.some((member) => member?.id === state.selected)) {
    state.selected = null;
  }
  const leader = state.slots.members[0];
  treeText(
    state,
    leader
      ? t.familyTree.familyOf(leader.name)
      : t.familyTree.familyOf(state.tree.root.name),
    { x: 205, y: 10, width: 167 },
    "#ffffff",
  );
  treeText(state, state.tree.members.length || 1, { x: 29, y: 41, width: 72 });
  for (let index = 0; index < PLATES.length; index++) drawPlate(state, index);
  state.selectionImage = state.layer.image("FamilyTree/selected", 0, 0, true);
  updateSelection(state);
  drawHiddenCounts(state);
  drawTreeControls(state);
  state.restoreFocus();
}

function treeText(state, text, rect, color = "#000000") {
  const node = socialText(state.layer, text, rect, { color, lineHeight: 13 });
  node.style.textAlign = "center";
}

function drawPlate(state, index) {
  const member = state.slots.members[index],
    [x, y] = PLATES[index];
  if (!member) return drawEmptyPlate(state, index);
  drawPlateDetails(state, member, index);
  const tooltip = `${member.name}\nLv.${member.level} ${JOB_LABELS[member.job] || t.familyTree.unknownJob}\n${t.familyTree.reputation}: ${member.reputation ?? 0}\n${t.familyTree.todayReputation}: ${member.todayReputation ?? 0}\n${t.familyTree.totalReputation}: ${member.totalReputation ?? 0}\n${member.mapName}\n${t.familyTree.inspectHint}`;
  state.layer.hit(
    t.familyTree.memberAria(member.name),
    { x, y, width: 133, height: 34 },
    {
      click: () => choosePlate(state, member, index),
      dblclick: () => {
        if (ownsRoot(state) && MUTABLE_SLOTS.includes(index)) {
          runSocialAction(state, () => severRelationship(state, member.id));
        }
      },
      contextmenu: (event) => {
        event.preventDefault();
        runSocialAction(state, () => navigateTree(state, member.id));
      },
      keydown: (event) => {
        if (event.key === "Enter" && event.shiftKey) {
          event.preventDefault();
          runSocialAction(state, () => navigateTree(state, member.id));
        }
      },
    },
    { tooltip },
  );
}

function drawEmptyPlate(state, index) {
  const [x, y] = PLATES[index];
  const junior = index === 5 || index === 6;
  if (index !== 3) {
    treeText(
      state,
      junior ? t.familyTree.addJunior : t.familyTree.none,
      { x, y: y + 11, width: 133 },
      "#aaaaaa",
    );
  }
  if (junior && canInvite(state)) {
    state.layer.hit(
      t.familyTree.addJunior,
      { x, y, width: 133, height: 34 },
      { click: () => runSocialAction(state, () => inviteJunior(state)) },
      { tooltip: t.familyTree.addJuniorTooltip },
    );
  }
}

function drawPlateDetails(state, member, index) {
  const [x, y] = PLATES[index];
  // 0080aed4: plate variant is online, not whether this identity is the current player.
  if (index !== 3) {
    state.layer.image(
      `FamilyTree/${index === 0 ? "PlateLeader" : "PlateOthers"}/${Number(member.online)}`,
      x,
      y,
    );
  }
  const parent = state.slots.byId.get(member.parentId);
  const warning =
    ownsRoot(state) && index >= 5 && parent && member.level > parent.level;
  treeText(
    state,
    member.name,
    { x, y: y + (index === 0 ? 6 : 5), width: 133 },
    warning ? "#ff0000" : "#000000",
  );
  treeText(
    state,
    `Lv.${member.level} ${JOB_LABELS[member.job] || t.familyTree.unknownJob}`,
    { x: x - 10, y: y + (index === 0 ? 21 : 20), width: 153 },
    "#aaaaaa",
  );
}

/** Read-only local navigation extends the source plate surface, never its mutation authority. */
function choosePlate(state, member, index) {
  if (state.pending || state.view.busy) return;
  if (ownsRoot(state) && MUTABLE_SLOTS.includes(index)) {
    state.selected = member.id;
    updateSelection(state);
    state.panel.renderArtwork();
  } else if (member.id !== state.rootId) {
    runSocialAction(state, () => navigateTree(state, member.id));
  }
}

function updateSelection(state) {
  const index = MUTABLE_SLOTS.find(
    (slot) => state.slots.members[slot]?.id === state.selected,
  );
  state.selectionImage.container.visible =
    ownsRoot(state) && index !== undefined;
  if (index !== undefined) state.selectionImage.setPosition(...PLATES[index]);
}

function navigateTree(state, id) {
  const current = familyTreeView(state.social, state.rootId);
  if (!current.ok) return current;
  if (!current.members.some((member) => member.id === id)) {
    return {
      ok: false,
      code: "family-member-missing",
      reason: t.familyTree.notInGenealogy,
    };
  }
  return state.panel.setFamilyRoot(id);
}

function ownsRoot(state) {
  return state.tree.ok && state.rootId === state.view.self.id;
}

function canInvite(state) {
  return (
    ownsRoot(state) &&
    admitted(state, "family.invite") &&
    (state.slots.children.get(state.rootId)?.length || 0) < 2
  );
}

function inviteJunior(state) {
  if (!canInvite(state)) {
    return {
      ok: false,
      code: "family-view-only",
      reason: t.familyTree.onlyOwnAddJunior,
    };
  }
  return requestTarget(state, "family.invite", t.family.addJuniorPrompt);
}

function drawTreeControls(state) {
  // 00809ccc constructs only these two controls; arrows/connectors belong to backgrnd.
  ftButton(state, {
    x: 21,
    y: 57,
    width: 48,
    label: t.familyTree.addBtn,
    aria: t.familyTree.addJunior,
    enabled: () => canInvite(state),
    action: () => inviteJunior(state),
  });
  ftButton(state, {
    x: 71,
    y: 57,
    width: 48,
    label: t.familyTree.severBtn,
    aria: t.familyTree.sever,
    enabled: () => ownsRoot(state) && admitted(state, "family.sever"),
    action: () => severRelationship(state, state.selected),
  });
}

async function severRelationship(state, selectedId) {
  if (!ownsRoot(state) || !admitted(state, "family.sever")) {
    return {
      ok: false,
      code: "family-view-only",
      reason: t.familyTree.onlyOwnSever,
    };
  }
  let member = state.tree.members.find((entry) => entry.id === selectedId);
  if (!member) {
    const name = await socialPrompt(state, {
      kind: "text",
      text: t.familyTree.severPrompt,
      maxLength: 12,
    });
    if (name === null) return { ok: false, code: "cancelled" };
    const target = await state.social.resolveTarget(name);
    if (state.panel.disposed) return { ok: false, code: "cancelled" };
    if (!target.ok) return target;
    member = state.tree.members.find((entry) => entry.id === target.targetId);
  }
  if (!ownsRoot(state) || !member) {
    return {
      ok: false,
      code: "family-link",
      reason: t.familyTree.chooseSever,
    };
  }
  const root = state.tree.root;
  const targetId =
    root.parentId === member.id
      ? root.id
      : member.parentId === root.id
        ? member.id
        : null;
  if (!targetId) {
    return {
      ok: false,
      code: "family-link",
      reason: t.familyTree.onlyOwnSever,
    };
  }
  return confirmSocial(
    state,
    "family.sever",
    t.familyTree.severConfirm(member.name),
    { targetId },
  );
}

/** Bounded saved-tree counts; no imaginary continuation nodes are generated. */
function descendantCount(state, id) {
  const queue = [id],
    seen = new Set(queue);
  for (let index = 0; index < queue.length; index++) {
    for (const member of state.slots.children.get(queue[index]) || []) {
      if (seen.has(member.id) || seen.size >= state.tree.members.length) {
        throw new Error("Invalid saved family genealogy");
      }
      seen.add(member.id);
      queue.push(member.id);
    }
  }
  return queue.length - 1;
}

function drawHiddenCounts(state) {
  for (let index = 7; index < PLATES.length; index++) {
    const member = state.slots.members[index],
      [x, y] = PLATES[index];
    treeText(
      state,
      member ? descendantCount(state, member.id) : 0,
      { x, y: y + 58, width: 133 },
      "#aaaaaa",
    );
  }
  let remaining = 0,
    member = state.slots.members[1];
  const seen = new Set();
  while (member?.parentId) {
    if (seen.has(member.id) || seen.size >= state.tree.members.length) {
      throw new Error("Invalid saved family ancestry");
    }
    seen.add(member.id);
    member = state.slots.byId.get(member.parentId);
    if (member) remaining++;
  }
  treeText(state, remaining, { x: 275, y: 80, width: 40 }, "#aaaaaa");
}
