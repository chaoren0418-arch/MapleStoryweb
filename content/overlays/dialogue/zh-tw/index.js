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
import npc9201051 from "./npc-9201051.js";
import npc9201052 from "./npc-9201052.js";
import npc9201054 from "./npc-9201054.js";
import npc9201083 from "./npc-9201083.js";
import npc9201094 from "./npc-9201094.js";
import npc9201102 from "./npc-9201102.js";
import npc9201071 from "./npc-9201071.js";
import npc9201072 from "./npc-9201072.js";
import npc9201073 from "./npc-9201073.js";
import npc9201082 from "./npc-9201082.js";
import npc9201093 from "./npc-9201093.js";
import npc9201143 from "./npc-9201143.js";
import npc9201142 from "./npc-9201142.js";
import npc9201106 from "./npc-9201106.js";
import npc9201111 from "./npc-9201111.js";
import npc2101004 from "./npc-2101004.js";
import npc2101005 from "./npc-2101005.js";
import npc2101006 from "./npc-2101006.js";
import npc2101007 from "./npc-2101007.js";
import npc2101008 from "./npc-2101008.js";
import npc2101009 from "./npc-2101009.js";
import npc2111001 from "./npc-2111001.js";
import npc2111004 from "./npc-2111004.js";
import npc2111005 from "./npc-2111005.js";
import npc2111007 from "./npc-2111007.js";
import npc2111008 from "./npc-2111008.js";
import npc2111009 from "./npc-2111009.js";
import npc9040007 from "./npc-9040007.js";
import npc9040011 from "./npc-9040011.js";
import npc9040012 from "./npc-9040012.js";
import npc9040002 from "./npc-9040002.js";
import npc2131000 from "./npc-2131000.js";
import npc2012012 from "./npc-2012012.js";
import npc2041029 from "./npc-2041029.js";
import npc9270031 from "./npc-9270031.js";
import npc9201013 from "./npc-9201013.js";
import npc9000013 from "./npc-9000013.js";
import npc2040030 from "./npc-2040030.js";
import npc2000 from "./npc-2000.js";
import npc2001 from "./npc-2001.js";
import npc2004 from "./npc-2004.js";
import npc2005 from "./npc-2005.js";
import npc2006 from "./npc-2006.js";
import npc2102 from "./npc-2102.js";
import npc2103 from "./npc-2103.js";
import npc10000 from "./npc-10000.js";
import npc12000 from "./npc-12000.js";
import npc12100 from "./npc-12100.js";
import npc20000 from "./npc-20000.js";
import npc20001 from "./npc-20001.js";
import npc20002 from "./npc-20002.js";
import npc20100 from "./npc-20100.js";
import npc1002001 from "./npc-1002001.js";
import npc1002101 from "./npc-1002101.js";
import npc1002103 from "./npc-1002103.js";
import npc1002104 from "./npc-1002104.js";
import npc1010100 from "./npc-1010100.js";
import npc1012003 from "./npc-1012003.js";
import npc1012101 from "./npc-1012101.js";
import npc1012102 from "./npc-1012102.js";
import npc1012106 from "./npc-1012106.js";
import npc1012107 from "./npc-1012107.js";
import npc1012108 from "./npc-1012108.js";
import npc1012109 from "./npc-1012109.js";
import npc1012110 from "./npc-1012110.js";
import npc1012111 from "./npc-1012111.js";
import npc1020000 from "./npc-1020000.js";
import npc1022002 from "./npc-1022002.js";
import npc1022006 from "./npc-1022006.js";
import npc1022007 from "./npc-1022007.js";
import npc1022100 from "./npc-1022100.js";
import npc1022102 from "./npc-1022102.js";
import npc1032101 from "./npc-1032101.js";
import npc1032104 from "./npc-1032104.js";
import npc1032105 from "./npc-1032105.js";
import npc1032106 from "./npc-1032106.js";
import npc1032107 from "./npc-1032107.js";
import npc1032108 from "./npc-1032108.js";
import npc1032112 from "./npc-1032112.js";
import npc2101 from "./npc-2101.js";
import npc2007 from "./npc-2007.js";
import npc9101002 from "./npc-9101002.js";
import npc9101003 from "./npc-9101003.js";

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
  { id: "npc-9201051", name: "強 貝瑞加德", definition: npc9201051 },
  { id: "npc-9201052", name: "福斯魏德教授", definition: npc9201052 },
  { id: "npc-9201054", name: "莉塔 羅莉絲", definition: npc9201054 },
  { id: "npc-9201083", name: "新葉城市民", definition: npc9201083 },
  { id: "npc-9201094", name: "新葉城市民", definition: npc9201094 },
  { id: "npc-9201102", name: "新葉城市民", definition: npc9201102 },
  { id: "npc-9201071", name: "日見石墓穴", definition: npc9201071 },
  { id: "npc-9201072", name: "月長石墓穴", definition: npc9201072 },
  { id: "npc-9201073", name: "墓碑", definition: npc9201073 },
  { id: "npc-9201082", name: "新葉城市民", definition: npc9201082 },
  { id: "npc-9201093", name: "新葉城市民", definition: npc9201093 },
  { id: "npc-9201143", name: "新葉城市民", definition: npc9201143 },
  { id: "npc-9201142", name: "惡夢守衛", definition: npc9201142 },
  { id: "npc-9201106", name: "遠征隊招募者", definition: npc9201106 },
  { id: "npc-9201111", name: "禁忌之槍傳說", definition: npc9201111 },
  { id: "npc-2101004", name: "提肯", definition: npc2101004 },
  { id: "npc-2101005", name: "巴伊倫", definition: npc2101005 },
  { id: "npc-2101006", name: "小王子", definition: npc2101006 },
  { id: "npc-2101007", name: "雅莉達", definition: npc2101007 },
  { id: "npc-2101008", name: "沙惠拉吉德", definition: npc2101008 },
  { id: "npc-2101009", name: "阿都拉八世", definition: npc2101009 },
  { id: "npc-2111001", name: "麥德(卡帕萊特協會長)", definition: npc2111001 },
  { id: "npc-2111004", name: "菲莉亞", definition: npc2111004 },
  { id: "npc-2111005", name: "琪妮", definition: npc2111005 },
  { id: "npc-2111007", name: "仲介商", definition: npc2111007 },
  { id: "npc-2111008", name: "派登", definition: npc2111008 },
  { id: "npc-2111009", name: "勒塞倫", definition: npc2111009 },
  { id: "npc-9040007", name: "威廉公爵的遺書", definition: npc9040007 },
  { id: "npc-9040011", name: "留言板", definition: npc9040011 },
  { id: "npc-9040012", name: "騎士盔甲", definition: npc9040012 },
  { id: "npc-9040002", name: "杉峰(公會任務說明員)", definition: npc9040002 },
  { id: "npc-2131000", name: "赫麗娜(探險隊長)", definition: npc2131000 },
  { id: "npc-2012012", name: "麗莎", definition: npc2012012 },
  { id: "npc-2041029", name: "可玲", definition: npc2041029 },
  { id: "npc-9270031", name: "大衛&艾瑞絲", definition: npc9270031 },
  {
    id: "npc-9201013",
    name: "瑪格麗特修女(結婚禮堂幫手)",
    definition: npc9201013,
  },
  { id: "npc-9000013", name: "東尼(活動協助員)", definition: npc9000013 },
  { id: "npc-2040030", name: "小精靈(寵物說明)", definition: npc2040030 },
  { id: "npc-2000", name: "羅傑(楓之島新手協助員)", definition: npc2000 },
  { id: "npc-2001", name: "桑", definition: npc2001 },
  { id: "npc-2004", name: "扥德", definition: npc2004 },
  { id: "npc-2005", name: "桑姆", definition: npc2005 },
  { id: "npc-2006", name: "迪昂克(營業員)", definition: npc2006 },
  { id: "npc-2102", name: "妮娜", definition: npc2102 },
  { id: "npc-2103", name: "瑪麗亞", definition: npc2103 },
  { id: "npc-10000", name: "皮奧", definition: npc10000 },
  { id: "npc-12000", name: "路卡斯", definition: npc12000 },
  { id: "npc-12100", name: "麥加", definition: npc12100 },
  { id: "npc-20000", name: "約翰", definition: npc20000 },
  { id: "npc-20001", name: "白瑞德", definition: npc20001 },
  { id: "npc-20002", name: "比格斯", definition: npc20002 },
  { id: "npc-20100", name: "尤娜", definition: npc20100 },
  // batch 6 — 維多利亞島城鎮無腳本 default-talk NPC
  { id: "npc-1002001", name: "特奧(維多利亞港)", definition: npc1002001 },
  { id: "npc-1002101", name: "坤(維多利亞港)", definition: npc1002101 },
  { id: "npc-1002103", name: "領袖阿爾(維多利亞港)", definition: npc1002103 },
  { id: "npc-1002104", name: "特魯(維多利亞港)", definition: npc1002104 },
  { id: "npc-1010100", name: "麗娜(弓箭手村)", definition: npc1010100 },
  { id: "npc-1012003", name: "長老斯坦(弓箭手村)", definition: npc1012003 },
  { id: "npc-1012101", name: "瑪亞(弓箭手村)", definition: npc1012101 },
  { id: "npc-1012102", name: "皮亞(弓箭手村)", definition: npc1012102 },
  { id: "npc-1012106", name: "明明夫人(弓箭手村)", definition: npc1012106 },
  { id: "npc-1012107", name: "猶塔(弓箭手村)", definition: npc1012107 },
  { id: "npc-1012108", name: "卡蜜拉(弓箭手村)", definition: npc1012108 },
  { id: "npc-1012109", name: "傑伊(弓箭手村)", definition: npc1012109 },
  { id: "npc-1012110", name: "小安(弓箭手村)", definition: npc1012110 },
  { id: "npc-1012111", name: "布魯斯(弓箭手村)", definition: npc1012111 },
  { id: "npc-1020000", name: "酋長(勇士之村)", definition: npc1020000 },
  { id: "npc-1022002", name: "麥吉(勇士之村)", definition: npc1022002 },
  { id: "npc-1022006", name: "溫斯頓(勇士之村)", definition: npc1022006 },
  { id: "npc-1022007", name: "義安(勇士之村)", definition: npc1022007 },
  { id: "npc-1022100", name: "索非亞(勇士之村)", definition: npc1022100 },
  {
    id: "npc-1022102",
    name: "遺跡發掘隊佈告欄(勇士之村)",
    definition: npc1022102,
  },
  { id: "npc-1032101", name: "妖精 羅雯(魔法森林)", definition: npc1032101 },
  { id: "npc-1032104", name: "蓓蒂(魔法森林)", definition: npc1032104 },
  { id: "npc-1032105", name: "艾斯達(魔法森林)", definition: npc1032105 },
  { id: "npc-1032106", name: "妖精維英(魔法森林)", definition: npc1032106 },
  { id: "npc-1032107", name: "利普(魔法森林)", definition: npc1032107 },
  { id: "npc-1032108", name: "利普(魔法森林)", definition: npc1032108 },
  { id: "npc-1032112", name: "說話的樹(魔法森林)", definition: npc1032112 },
  { id: "npc-2101", name: "希娜(傳送:菇菇村訓練所出口)", definition: npc2101 },
  // batch 7 — 楓之谷島/菇菇村訓練營 點擊對話
  {
    id: "npc-2007",
    name: "楓之谷管理者(傳送:維多利亞港)",
    definition: npc2007,
  },
  { id: "npc-9101002", name: "扥德(菇菇村訓練營)", definition: npc9101002 },
  { id: "npc-9101003", name: "彼特(菇菇村訓練營)", definition: npc9101003 },
];
