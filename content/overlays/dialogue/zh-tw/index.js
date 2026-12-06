/**
 * zh-TW authored-dialogue overlay catalogue.
 *
 * Each record is a self-contained authoring row consumed by
 * server/tools/activate-dialogue-overlay.js: a stable content identity, a
 * human-readable name, and the closed dialogue definition validated by
 * content/src/dialogue-definition.js. The definition's `target.id` selects the
 * original NPC whose compiled English script the overlay replaces.
 *
 * Add a new NPC by dropping a `npc-<id>.js` module beside this file and
 * appending it here. Only pure-text/navigation NPCs are eligible; NPCs whose
 * upstream script warps, grants items, starts quests or opens shops must keep
 * their numeric script (see docs/i18n-npc-dialogue.md and the deterministic
 * scanner docs/tools/classify-npc-dialogue.js).
 */
import npc2003 from "./npc-2003.js";
import npc12101 from "./npc-12101.js";
import npc9000000 from "./npc-9000000.js";
import npc1012116 from "./npc-1012116.js";
import npc9010002 from "./npc-9010002.js";
import npc9010021 from "./npc-9010021.js";
import npc2041017 from "./npc-2041017.js";
import npc9000040 from "./npc-9000040.js";
import npc9000041 from "./npc-9000041.js";
import npc1096001 from "./npc-1096001.js";
import npc1200006 from "./npc-1200006.js";
import npc1200005 from "./npc-1200005.js";
import npc1100005 from "./npc-1100005.js";
import npc1100006 from "./npc-1100006.js";
import npc1209001 from "./npc-1209001.js";
import npc1209002 from "./npc-1209002.js";
import npc1209003 from "./npc-1209003.js";
import npc1209004 from "./npc-1209004.js";
import npc1209005 from "./npc-1209005.js";
import npc1032110 from "./npc-1032110.js";
import npc1052109 from "./npc-1052109.js";
import npc1052110 from "./npc-1052110.js";
import npc1052112 from "./npc-1052112.js";
import npc1092015 from "./npc-1092015.js";
import npc1094000 from "./npc-1094000.js";
import npc1102002 from "./npc-1102002.js";
import npc1103000 from "./npc-1103000.js";
import npc1104202 from "./npc-1104202.js";
import npc1104203 from "./npc-1104203.js";
import npc1104204 from "./npc-1104204.js";
import npc1104205 from "./npc-1104205.js";
import npc1104206 from "./npc-1104206.js";
import npc1104207 from "./npc-1104207.js";
import npc1300001 from "./npc-1300001.js";
import npc1300006 from "./npc-1300006.js";
import npc2001000 from "./npc-2001000.js";
import npc2040031 from "./npc-2040031.js";
import npc2041024 from "./npc-2041024.js";
import npc2096000 from "./npc-2096000.js";
import npc2040041 from "./npc-2040041.js";
import npc2082004 from "./npc-2082004.js";
import npc2101000 from "./npc-2101000.js";
import npc2101001 from "./npc-2101001.js";
import npc2101002 from "./npc-2101002.js";
import npc2101003 from "./npc-2101003.js";
import npc2101011 from "./npc-2101011.js";
import npc2131004 from "./npc-2131004.js";
import npc2132000 from "./npc-2132000.js";
import npc2132001 from "./npc-2132001.js";
import npc2132002 from "./npc-2132002.js";
import npc2132003 from "./npc-2132003.js";
import npc9000007 from "./npc-9000007.js";
import npc9000008 from "./npc-9000008.js";
import npc9000009 from "./npc-9000009.js";
import npc9120023 from "./npc-9120023.js";
import npc2120003 from "./npc-2120003.js";
import npc9310058 from "./npc-9310058.js";
import npc9010001 from "./npc-9010001.js";
import npc9010003 from "./npc-9010003.js";
import npc9010004 from "./npc-9010004.js";
import npc1002006 from "./npc-1002006.js";
import npc2131002 from "./npc-2131002.js";

export const PROJECT_ID = "zh-tw-dialogue";

export const DIALOGUE_OVERLAYS = [
  { id: "npc-2003", name: "羅賓(初心者協助員)", definition: npc2003 },
  { id: "npc-12101", name: "瑞恩", definition: npc12101 },
  { id: "npc-9000000", name: "珀爾(活動協助員)", definition: npc9000000 },
  { id: "npc-1012116", name: "弓箭手村草叢", definition: npc1012116 },
  { id: "npc-9010002", name: "羅亞", definition: npc9010002 },
  { id: "npc-9010021", name: "狼魂‧萊克", definition: npc9010021 },
  { id: "npc-2041017", name: "飯輪‧鐵男", definition: npc2041017 },
  { id: "npc-9000040", name: "達利額", definition: npc9000040 },
  { id: "npc-9000041", name: "繳納箱", definition: npc9000041 },
  { id: "npc-1096001", name: "打掃中的船員", definition: npc1096001 },
  { id: "npc-1200006", name: "噗洛(船員)", definition: npc1200006 },
  { id: "npc-1200005", name: "噗洛(船員)", definition: npc1200005 },
  { id: "npc-1100005", name: "奇里盧(船員)", definition: npc1100005 },
  { id: "npc-1100006", name: "奇盧(船員)", definition: npc1100006 },
  { id: "npc-1209001", name: "難民", definition: npc1209001 },
  { id: "npc-1209002", name: "難民", definition: npc1209002 },
  { id: "npc-1209003", name: "難民三人組", definition: npc1209003 },
  { id: "npc-1209004", name: "難民", definition: npc1209004 },
  { id: "npc-1209005", name: "難民", definition: npc1209005 },
  { id: "npc-1032110", name: "魔法圖書館角落", definition: npc1032110 },
  { id: "npc-1052109", name: "地鐵垃圾桶", definition: npc1052109 },
  { id: "npc-1052110", name: "地鐵垃圾桶", definition: npc1052110 },
  { id: "npc-1052112", name: "地鐵垃圾桶", definition: npc1052112 },
  { id: "npc-1092015", name: "淨水器", definition: npc1092015 },
  { id: "npc-1094000", name: "巴爾特", definition: npc1094000 },
  { id: "npc-1102002", name: "奇里督(騎乘教官)", definition: npc1102002 },
  { id: "npc-1103000", name: "優納米斯(上級騎士)", definition: npc1103000 },
  { id: "npc-1104202", name: "那因哈特", definition: npc1104202 },
  { id: "npc-1104203", name: "米哈逸", definition: npc1104203 },
  { id: "npc-1104204", name: "奧茲", definition: npc1104204 },
  { id: "npc-1104205", name: "伊麗娜", definition: npc1104205 },
  { id: "npc-1104206", name: "伊卡勒特", definition: npc1104206 },
  { id: "npc-1104207", name: "鷹眼", definition: npc1104207 },
  { id: "npc-1300001", name: "企鵝國王", definition: npc1300001 },
  { id: "npc-1300006", name: "蘇佩王子", definition: npc1300006 },
  { id: "npc-2001000", name: "克里夫", definition: npc2001000 },
  { id: "npc-2040031", name: "文件捆", definition: npc2040031 },
  { id: "npc-2041024", name: "造型物", definition: npc2041024 },
  { id: "npc-2096000", name: "練習紀錄表", definition: npc2096000 },
  { id: "npc-2040041", name: "海藍氣球", definition: npc2040041 },
  { id: "npc-2082004", name: "安迪(時空旅人)", definition: npc2082004 },
  { id: "npc-2101000", name: "西琳", definition: npc2101000 },
  { id: "npc-2101001", name: "吉優勒", definition: npc2101001 },
  { id: "npc-2101002", name: "艾里斯卡", definition: npc2101002 },
  { id: "npc-2101003", name: "亞廷", definition: npc2101003 },
  { id: "npc-2101011", name: "米奇里", definition: npc2101011 },
  { id: "npc-2131004", name: "好睡小子", definition: npc2131004 },
  { id: "npc-2132000", name: "卡德倫(戰士代表)", definition: npc2132000 },
  { id: "npc-2132001", name: "克魯(盜賊代表)", definition: npc2132001 },
  { id: "npc-2132002", name: "拉爾斯", definition: npc2132002 },
  { id: "npc-2132003", name: "希德里恩", definition: npc2132003 },
  { id: "npc-9000007", name: "千吉", definition: npc9000007 },
  { id: "npc-9000008", name: "權達開", definition: npc9000008 },
  { id: "npc-9000009", name: "百京", definition: npc9000009 },
  { id: "npc-9120023", name: "光晏", definition: npc9120023 },
  { id: "npc-2120003", name: "美伊德", definition: npc2120003 },
  { id: "npc-9310058", name: "聖誕老公公", definition: npc9310058 },
  { id: "npc-9010001", name: "提亞", definition: npc9010001 },
  { id: "npc-9010003", name: "莉亞", definition: npc9010003 },
  { id: "npc-9010004", name: "咪亞", definition: npc9010004 },
  { id: "npc-1002006", name: "吉夫", definition: npc1002006 },
  { id: "npc-2131002", name: "優莉絲", definition: npc2131002 },
];
