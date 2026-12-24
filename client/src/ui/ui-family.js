import {
  socialView,
  replaceSocialLayer,
  socialText,
  socialButton,
  requestTarget,
  requestText,
  confirmSocial,
  admitted,
  socialHook,
  socialPrompt,
  runSocialAction,
} from "./ui-social-controls.js";
import { captionButton } from "./ui-caption-button.js";
import { drawRegionCaption } from "./ui-caption.js";
import { t } from "../online/i18n.js";

// 繁中文字層：量 v83 Family backgrnd 各燒字 bbox（標題帶白底、彩色圓角標籤、Entitlement
// 灰底置中）一次蓋滿再疊 DOM 文字；color/bg 取自像素採樣。backgrnd 繪於 layer 原點，座標即像素。
const FAMILY_LABELS = [
  {
    x: 8,
    y: 5,
    w: 62,
    h: 11,
    key: "title",
    bg: "#ffffff",
    color: "#556070",
    align: "left",
  },
  {
    x: 6,
    y: 77,
    w: 41,
    h: 17,
    key: "junior",
    bg: "linear-gradient(#cc5590,#cc4477)",
    color: "#ffffff",
    align: "center",
    radius: 3,
  },
  {
    x: 6,
    y: 102,
    w: 45,
    h: 19,
    key: "rep",
    bg: "linear-gradient(#5fa5bb,#4789a0)",
    color: "#ffffff",
    align: "center",
    radius: 3,
  },
  {
    x: 6,
    y: 120,
    w: 95,
    h: 19,
    key: "todayRep",
    bg: "linear-gradient(#6fb3c5,#5fa0b5)",
    color: "#ffffff",
    align: "center",
    radius: 3,
  },
  {
    x: 58,
    y: 155,
    w: 94,
    h: 14,
    key: "entitlement",
    bg: "linear-gradient(#efefef,#dddddd)",
    color: "#556677",
    align: "center",
  },
  {
    x: 15,
    y: 194,
    w: 53,
    h: 15,
    key: "repUsed",
    bg: "linear-gradient(#a89181,#998877)",
    color: "#ffffff",
    align: "center",
    radius: 3,
  },
  {
    x: 124,
    y: 194,
    w: 45,
    h: 15,
    key: "count",
    bg: "linear-gradient(#a89181,#998877)",
    color: "#ffffff",
    align: "center",
    radius: 3,
  },
];

function localizeFamilyChrome(layer) {
  for (const spec of FAMILY_LABELS) {
    const element = drawRegionCaption(layer, {
      x: spec.x,
      y: spec.y,
      width: spec.w,
      height: spec.h,
      text: t.family[spec.key],
      bg: spec.bg,
      color: spec.color,
      align: spec.align,
      size: 11,
      bold: true,
    });
    if (spec.radius) element.style.borderRadius = `${spec.radius}px`;
  }
}

// 繁中字框鈕（Family 文字鈕 → captionButton）；每次 refresh 全窗重畫,建立時即算 disabled。
function famButton(state, cfg) {
  const on =
    typeof cfg.enabled === "function" ? cfg.enabled() : cfg.enabled !== false;
  captionButton(state.layer, {
    x: cfg.x,
    y: cfg.y,
    width: cfg.width,
    variant: cfg.variant,
    label: cfg.label,
    ariaLabel: cfg.aria,
    tooltip: cfg.tooltip,
    disabled: state.pending || state.view.busy || !on,
    action: () => runSocialAction(state, cfg.action),
  });
}

/** Family0080862b/008091d2: entitlement arrows cycle actual authority entries. */
export function layoutFamily(panel, social) {
  const state = socialView(panel, social, drawFamily);
  state.entitlementIndex = 0;
  state.refresh();
}

function drawFamily(state) {
  replaceSocialLayer(state, "Family/backgrnd");
  localizeFamilyChrome(state.layer);
  const family = state.view.family;
  drawFamilyDetails(state, family);
  drawFamilyControls(state, family);
  drawEntitlement(state);
  famButton(state, {
    x: 93,
    y: 368,
    width: 40,
    variant: "amber",
    label: t.family.closeBtn,
    aria: t.family.close,
    action: () => state.panel.owner.close(state.panel.name),
  });
  state.restoreFocus();
}

function drawFamilyDetails(state, family) {
  const self = family?.members.find(
    (member) => member.id === state.view.self.id,
  );
  const juniors =
    family?.members.filter(
      (member) => member.parentId === state.view.self.id,
    ) || [];
  socialText(
    state.layer,
    state.view.self.name,
    { x: 14, y: 31, width: 194 },
    { bold: true, color: "#ffffff" },
  );
  socialText(state.layer, family?.precept || "", { x: 14, y: 56, width: 187 });
  socialText(state.layer, `${juniors.length} / 2`, { x: 48, y: 80, width: 44 });
  socialText(state.layer, String(self?.reputation || 0), {
    x: 53,
    y: 111,
    width: 150,
  });
  socialText(state.layer, String(self?.todayReputation || 0), {
    x: 99,
    y: 129,
    width: 106,
  });
}

function drawFamilyControls(state, family) {
  famButton(state, {
    x: 95,
    y: 77,
    width: 69,
    variant: "rose",
    label: t.family.addJunior,
    aria: t.family.addJunior,
    enabled: () => admitted(state, "family.invite"),
    action: () =>
      requestTarget(state, "family.invite", t.family.addJuniorPrompt),
  });
  famButton(state, {
    x: 164,
    y: 77,
    width: 55,
    variant: "gold",
    label: t.family.viewPedigree,
    aria: t.family.viewPedigree,
    action: () => socialHook(state, "openFamilyTree", state.view.self.id),
  });
  socialButton(state, {
    path: "Family/BtFamilyPrecept",
    x: 209,
    y: 55,
    label: t.family.precept,
    enabled: () => admitted(state, "family.precept"),
    action: () =>
      requestText(state, "family.precept", {
        text: t.family.preceptPrompt,
        value: family?.precept || "",
        maxLength: 200,
      }),
  });
}

function drawEntitlement(state) {
  const entries = state.view.family?.entitlements || [];
  state.entitlementIndex = entries.length
    ? state.entitlementIndex % entries.length
    : 0;
  const entry = entries[state.entitlementIndex];
  drawEntitlementArrows(state, entries);
  drawEntitlementDetails(state, entry);
  const icon = entitlementIcon(entry);
  if (icon !== null) state.layer.image(`Family/RightIcon/${icon}`, 21, 313);
  famButton(state, {
    x: 152,
    y: 322,
    width: 57,
    variant: "blue",
    label: t.family.useEntitlement,
    aria: t.family.useEntitlement,
    enabled: () =>
      Boolean(entry?.available) && admitted(state, "family.entitlement"),
    tooltip: () => entry?.reason || entry?.description,
    action: () => useEntitlement(state, entry),
  });
}

function drawEntitlementArrows(state, entries) {
  const cycle = (delta) => {
    state.entitlementIndex =
      (state.entitlementIndex + entries.length + delta) % entries.length;
  };
  socialButton(state, {
    path: "Family/BtLeft",
    x: 15,
    y: 177,
    label: t.family.prevEntitlement,
    enabled: entries.length > 1,
    action: () => cycle(-1),
  });
  socialButton(state, {
    path: "Family/BtRight",
    x: 196,
    y: 177,
    label: t.family.nextEntitlement,
    enabled: entries.length > 1,
    action: () => cycle(1),
  });
}

function drawEntitlementDetails(state, entry) {
  socialText(state.layer, entry?.name || t.family.noEntitlements, {
    x: 31,
    y: 177,
    width: 160,
  });
  socialText(state.layer, String(entry?.cost || 0), {
    x: 71,
    y: 196,
    width: 47,
  });
  socialText(state.layer, String(Number(Boolean(entry?.used))), {
    x: 169,
    y: 196,
    width: 35,
  });
  socialText(
    state.layer,
    entitlementDescription(entry),
    { x: 18, y: 217, width: 187, height: 95 },
    { wrap: true },
  );
}

function entitlementDescription(entry) {
  return (
    entry?.reason ||
    entry?.description ||
    entry?.name ||
    t.family.entitlementFallback
  );
}

function entitlementIcon(entry) {
  if (entry?.kind === "exp") return entry.party ? 2 : 0;
  if (entry?.kind === "drop") return entry.party ? 3 : 1;
  return entry?.kind === "bonding" ? 4 : null;
}

async function useEntitlement(state, entry) {
  const payload = { entitlement: entry.id };
  if (entry.kind === "travel" || entry.kind === "summon") {
    const name = await socialPrompt(state, {
      kind: "text",
      text: t.family.memberPrompt,
      maxLength: 12,
    });
    if (name === null) return { ok: false, code: "cancelled" };
    const target = await state.social.resolveTarget(name);
    if (state.panel.disposed) return { ok: false, code: "cancelled" };
    if (!target.ok) return target;
    const member = state.view.family?.members.find(
      (member) =>
        member.id === target.targetId && member.id !== state.view.self.id,
    );
    if (!member) {
      return {
        ok: false,
        code: "family-member",
        reason: t.family.chooseOwnMember,
      };
    }
    payload.targetId = member.id;
  }
  return confirmSocial(
    state,
    "family.entitlement",
    t.family.useConfirm(entry.name, entry.cost),
    payload,
  );
}
