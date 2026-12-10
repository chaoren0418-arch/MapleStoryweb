/**
 * zh-TW ambient NPC-speech overlay catalogue.
 *
 * Each record is a self-contained authoring row consumed by
 * server/tools/activate-dialogue-overlay.js (which seats the dialogue and
 * ambient-speech overlays in one world release): a stable content identity, a
 * human-readable name, and the closed npc-speech definition validated by
 * content/src/npc-speech-definition.js. The definition's `target.id` selects
 * the original NPC whose extracted English floating-bubble lines the overlay
 * replaces, index for index.
 *
 * Add a new NPC by dropping a `npc-speech-<id>.js` module beside this file and
 * appending it here. Ids are namespaced `npc-speech-<id>` so an NPC can carry
 * both a dialogue overlay (`npc-<id>`) and an ambient-speech overlay without a
 * release-selection collision. Text must be copied verbatim from the Taiwan
 * v113 String.wz Npc.img/<id> speak keys; never invent lines.
 */
import npcSpeech2101 from "./npc-speech-2101.js";
// batch — 楓之谷島/菇菇村訓練營 ambient speech (client/tools/npc-speech-overlays.js)
import npcSpeech2000 from "./npc-speech-2000.js";
import npcSpeech2001 from "./npc-speech-2001.js";
import npcSpeech2002 from "./npc-speech-2002.js";
import npcSpeech2003 from "./npc-speech-2003.js";
import npcSpeech2004 from "./npc-speech-2004.js";
import npcSpeech2005 from "./npc-speech-2005.js";
import npcSpeech2100 from "./npc-speech-2100.js";
import npcSpeech2102 from "./npc-speech-2102.js";
import npcSpeech9101001 from "./npc-speech-9101001.js";
import npcSpeech9101002 from "./npc-speech-9101002.js";
import npcSpeech9101003 from "./npc-speech-9101003.js";
// batch — 維多利亞島五大城鎮 ambient speech (client/tools/npc-speech-overlays.js)
import npcSpeech2006 from "./npc-speech-2006.js";
import npcSpeech20000 from "./npc-speech-20000.js";
import npcSpeech1001000 from "./npc-speech-1001000.js";
import npcSpeech1001001 from "./npc-speech-1001001.js";
import npcSpeech1001100 from "./npc-speech-1001100.js";
import npcSpeech1002000 from "./npc-speech-1002000.js";
import npcSpeech1002001 from "./npc-speech-1002001.js";
import npcSpeech1002002 from "./npc-speech-1002002.js";
import npcSpeech1002003 from "./npc-speech-1002003.js";
import npcSpeech1002005 from "./npc-speech-1002005.js";
import npcSpeech1002006 from "./npc-speech-1002006.js";
import npcSpeech1002100 from "./npc-speech-1002100.js";
import npcSpeech1002101 from "./npc-speech-1002101.js";
import npcSpeech1002103 from "./npc-speech-1002103.js";
import npcSpeech1010100 from "./npc-speech-1010100.js";
import npcSpeech1011000 from "./npc-speech-1011000.js";
import npcSpeech1011001 from "./npc-speech-1011001.js";
import npcSpeech1011100 from "./npc-speech-1011100.js";
import npcSpeech1012002 from "./npc-speech-1012002.js";
import npcSpeech1012003 from "./npc-speech-1012003.js";
import npcSpeech1012004 from "./npc-speech-1012004.js";
import npcSpeech1012005 from "./npc-speech-1012005.js";
import npcSpeech1012006 from "./npc-speech-1012006.js";
import npcSpeech1012007 from "./npc-speech-1012007.js";
import npcSpeech1012008 from "./npc-speech-1012008.js";
import npcSpeech1012009 from "./npc-speech-1012009.js";
import npcSpeech1012100 from "./npc-speech-1012100.js";
import npcSpeech1012101 from "./npc-speech-1012101.js";
import npcSpeech1012102 from "./npc-speech-1012102.js";
import npcSpeech1012103 from "./npc-speech-1012103.js";
import npcSpeech1012104 from "./npc-speech-1012104.js";
import npcSpeech1012105 from "./npc-speech-1012105.js";
import npcSpeech1012106 from "./npc-speech-1012106.js";
import npcSpeech1012108 from "./npc-speech-1012108.js";
import npcSpeech1012109 from "./npc-speech-1012109.js";
import npcSpeech1012111 from "./npc-speech-1012111.js";
import npcSpeech1012112 from "./npc-speech-1012112.js";
import npcSpeech1012117 from "./npc-speech-1012117.js";
import npcSpeech1020000 from "./npc-speech-1020000.js";
import npcSpeech1021000 from "./npc-speech-1021000.js";
import npcSpeech1021001 from "./npc-speech-1021001.js";
import npcSpeech1021100 from "./npc-speech-1021100.js";
import npcSpeech1022000 from "./npc-speech-1022000.js";
import npcSpeech1022002 from "./npc-speech-1022002.js";
import npcSpeech1022003 from "./npc-speech-1022003.js";
import npcSpeech1022004 from "./npc-speech-1022004.js";
import npcSpeech1022005 from "./npc-speech-1022005.js";
import npcSpeech1022007 from "./npc-speech-1022007.js";
import npcSpeech1022100 from "./npc-speech-1022100.js";
import npcSpeech1022101 from "./npc-speech-1022101.js";
import npcSpeech1031000 from "./npc-speech-1031000.js";
import npcSpeech1031001 from "./npc-speech-1031001.js";
import npcSpeech1031100 from "./npc-speech-1031100.js";
import npcSpeech1032001 from "./npc-speech-1032001.js";
import npcSpeech1032002 from "./npc-speech-1032002.js";
import npcSpeech1032003 from "./npc-speech-1032003.js";
import npcSpeech1032004 from "./npc-speech-1032004.js";
import npcSpeech1032006 from "./npc-speech-1032006.js";
import npcSpeech1032007 from "./npc-speech-1032007.js";
import npcSpeech1032008 from "./npc-speech-1032008.js";
import npcSpeech1032009 from "./npc-speech-1032009.js";
import npcSpeech1032100 from "./npc-speech-1032100.js";
import npcSpeech1032101 from "./npc-speech-1032101.js";
import npcSpeech1032102 from "./npc-speech-1032102.js";
import npcSpeech1032104 from "./npc-speech-1032104.js";
import npcSpeech1032106 from "./npc-speech-1032106.js";
import npcSpeech1051000 from "./npc-speech-1051000.js";
import npcSpeech1051001 from "./npc-speech-1051001.js";
import npcSpeech1051002 from "./npc-speech-1051002.js";
import npcSpeech1052000 from "./npc-speech-1052000.js";
import npcSpeech1052001 from "./npc-speech-1052001.js";
import npcSpeech1052002 from "./npc-speech-1052002.js";
import npcSpeech1052003 from "./npc-speech-1052003.js";
import npcSpeech1052004 from "./npc-speech-1052004.js";
import npcSpeech1052005 from "./npc-speech-1052005.js";
import npcSpeech1052006 from "./npc-speech-1052006.js";
import npcSpeech1052017 from "./npc-speech-1052017.js";
import npcSpeech1052100 from "./npc-speech-1052100.js";
import npcSpeech1052101 from "./npc-speech-1052101.js";
import npcSpeech1052102 from "./npc-speech-1052102.js";
import npcSpeech1052103 from "./npc-speech-1052103.js";
import npcSpeech1052105 from "./npc-speech-1052105.js";
import npcSpeech1052106 from "./npc-speech-1052106.js";
import npcSpeech1100007 from "./npc-speech-1100007.js";
import npcSpeech1103001 from "./npc-speech-1103001.js";
import npcSpeech1103002 from "./npc-speech-1103002.js";
import npcSpeech1103003 from "./npc-speech-1103003.js";
import npcSpeech1103004 from "./npc-speech-1103004.js";
import npcSpeech1200004 from "./npc-speech-1200004.js";
import npcSpeech2041017 from "./npc-speech-2041017.js";
import npcSpeech2042002 from "./npc-speech-2042002.js";
import npcSpeech9000001 from "./npc-speech-9000001.js";
import npcSpeech9000008 from "./npc-speech-9000008.js";
import npcSpeech9000009 from "./npc-speech-9000009.js";
import npcSpeech9000017 from "./npc-speech-9000017.js";
import npcSpeech9000020 from "./npc-speech-9000020.js";
import npcSpeech9000021 from "./npc-speech-9000021.js";
import npcSpeech9000036 from "./npc-speech-9000036.js";
import npcSpeech9000040 from "./npc-speech-9000040.js";
import npcSpeech9000069 from "./npc-speech-9000069.js";
import npcSpeech9010000 from "./npc-speech-9010000.js";
import npcSpeech9010001 from "./npc-speech-9010001.js";
import npcSpeech9010002 from "./npc-speech-9010002.js";
import npcSpeech9010003 from "./npc-speech-9010003.js";
import npcSpeech9010009 from "./npc-speech-9010009.js";
import npcSpeech9010010 from "./npc-speech-9010010.js";
import npcSpeech9010014 from "./npc-speech-9010014.js";
import npcSpeech9020000 from "./npc-speech-9020000.js";
import npcSpeech9200000 from "./npc-speech-9200000.js";
import npcSpeech9201022 from "./npc-speech-9201022.js";
import npcSpeech9201023 from "./npc-speech-9201023.js";
import npcSpeech9201057 from "./npc-speech-9201057.js";
import npcSpeech9209000 from "./npc-speech-9209000.js";
import npcSpeech9209001 from "./npc-speech-9209001.js";
import npcSpeech9209008 from "./npc-speech-9209008.js";
import npcSpeech9250052 from "./npc-speech-9250052.js";
import npcSpeech9270041 from "./npc-speech-9270041.js";

export const NPC_SPEECH_OVERLAYS = [
  {
    id: "npc-speech-2101",
    name: "希娜(浮動對話:楓葉島)",
    definition: npcSpeech2101,
  },
  // batch — 楓之谷島/菇菇村訓練營 (台版 v113 String.wz speak 鍵 verbatim)
  { id: "npc-speech-2000", name: "羅傑(浮動對話)", definition: npcSpeech2000 },
  { id: "npc-speech-2001", name: "桑(浮動對話)", definition: npcSpeech2001 },
  { id: "npc-speech-2002", name: "彼特(浮動對話)", definition: npcSpeech2002 },
  { id: "npc-speech-2003", name: "羅賓(浮動對話)", definition: npcSpeech2003 },
  { id: "npc-speech-2004", name: "扥德(浮動對話)", definition: npcSpeech2004 },
  { id: "npc-speech-2005", name: "桑姆(浮動對話)", definition: npcSpeech2005 },
  { id: "npc-speech-2100", name: "莎麗(浮動對話)", definition: npcSpeech2100 },
  { id: "npc-speech-2102", name: "妮娜(浮動對話)", definition: npcSpeech2102 },
  {
    id: "npc-speech-9101001",
    name: "彼特(浮動對話)",
    definition: npcSpeech9101001,
  },
  {
    id: "npc-speech-9101002",
    name: "扥德(浮動對話)",
    definition: npcSpeech9101002,
  },
  {
    id: "npc-speech-9101003",
    name: "彼特(浮動對話)",
    definition: npcSpeech9101003,
  },
  // batch — 維多利亞島(維多利亞港/弓箭手村/魔法森林/勇士之村/墮落城市)台版 v113 String.wz speak verbatim
  {
    id: "npc-speech-2006",
    name: "迪昂克(浮動對話)",
    definition: npcSpeech2006,
  },
  {
    id: "npc-speech-20000",
    name: "約翰(浮動對話)",
    definition: npcSpeech20000,
  },
  {
    id: "npc-speech-1001000",
    name: "賽爾文(浮動對話)",
    definition: npcSpeech1001000,
  },
  {
    id: "npc-speech-1001001",
    name: "娜塔莎(浮動對話)",
    definition: npcSpeech1001001,
  },
  {
    id: "npc-speech-1001100",
    name: "米娜(浮動對話)",
    definition: npcSpeech1001100,
  },
  {
    id: "npc-speech-1002000",
    name: "比爾(浮動對話)",
    definition: npcSpeech1002000,
  },
  {
    id: "npc-speech-1002001",
    name: "特奧(浮動對話)",
    definition: npcSpeech1002001,
  },
  {
    id: "npc-speech-1002002",
    name: "佩森(浮動對話)",
    definition: npcSpeech1002002,
  },
  {
    id: "npc-speech-1002003",
    name: "智慧爺爺(浮動對話)",
    definition: npcSpeech1002003,
  },
  {
    id: "npc-speech-1002005",
    name: "倉庫老闆 金先生(浮動對話)",
    definition: npcSpeech1002005,
  },
  {
    id: "npc-speech-1002006",
    name: "吉夫(浮動對話)",
    definition: npcSpeech1002006,
  },
  {
    id: "npc-speech-1002100",
    name: "珍(浮動對話)",
    definition: npcSpeech1002100,
  },
  {
    id: "npc-speech-1002101",
    name: "坤(浮動對話)",
    definition: npcSpeech1002101,
  },
  {
    id: "npc-speech-1002103",
    name: "領袖阿爾(浮動對話)",
    definition: npcSpeech1002103,
  },
  {
    id: "npc-speech-1010100",
    name: "麗娜(浮動對話)",
    definition: npcSpeech1010100,
  },
  {
    id: "npc-speech-1011000",
    name: "克爾(浮動對話)",
    definition: npcSpeech1011000,
  },
  {
    id: "npc-speech-1011001",
    name: "山姆(浮動對話)",
    definition: npcSpeech1011001,
  },
  {
    id: "npc-speech-1011100",
    name: "露娜(浮動對話)",
    definition: npcSpeech1011100,
  },
  {
    id: "npc-speech-1012002",
    name: "比休斯(浮動對話)",
    definition: npcSpeech1012002,
  },
  {
    id: "npc-speech-1012003",
    name: "長老斯坦(浮動對話)",
    definition: npcSpeech1012003,
  },
  {
    id: "npc-speech-1012004",
    name: "科爾(浮動對話)",
    definition: npcSpeech1012004,
  },
  {
    id: "npc-speech-1012005",
    name: "科洛伊(浮動對話)",
    definition: npcSpeech1012005,
  },
  {
    id: "npc-speech-1012006",
    name: "寵物訓練師巴特斯(浮動對話)",
    definition: npcSpeech1012006,
  },
  {
    id: "npc-speech-1012007",
    name: "寵物訓練師巴羅德(浮動對話)",
    definition: npcSpeech1012007,
  },
  {
    id: "npc-speech-1012008",
    name: "凱茜(浮動對話)",
    definition: npcSpeech1012008,
  },
  {
    id: "npc-speech-1012009",
    name: "倉庫李老闆(浮動對話)",
    definition: npcSpeech1012009,
  },
  {
    id: "npc-speech-1012100",
    name: "赫麗娜(浮動對話)",
    definition: npcSpeech1012100,
  },
  {
    id: "npc-speech-1012101",
    name: "瑪亞(浮動對話)",
    definition: npcSpeech1012101,
  },
  {
    id: "npc-speech-1012102",
    name: "皮亞(浮動對話)",
    definition: npcSpeech1012102,
  },
  {
    id: "npc-speech-1012103",
    name: "美髮師娜塔麗(浮動對話)",
    definition: npcSpeech1012103,
  },
  {
    id: "npc-speech-1012104",
    name: "伯麗特(浮動對話)",
    definition: npcSpeech1012104,
  },
  {
    id: "npc-speech-1012105",
    name: "沃美妮(浮動對話)",
    definition: npcSpeech1012105,
  },
  {
    id: "npc-speech-1012106",
    name: "明明夫人(浮動對話)",
    definition: npcSpeech1012106,
  },
  {
    id: "npc-speech-1012108",
    name: "卡蜜拉(浮動對話)",
    definition: npcSpeech1012108,
  },
  {
    id: "npc-speech-1012109",
    name: "傑伊(浮動對話)",
    definition: npcSpeech1012109,
  },
  {
    id: "npc-speech-1012111",
    name: "布魯斯(浮動對話)",
    definition: npcSpeech1012111,
  },
  {
    id: "npc-speech-1012112",
    name: "達爾利(浮動對話)",
    definition: npcSpeech1012112,
  },
  {
    id: "npc-speech-1012117",
    name: "大頭沃爾德(浮動對話)",
    definition: npcSpeech1012117,
  },
  {
    id: "npc-speech-1020000",
    name: "酋長(浮動對話)",
    definition: npcSpeech1020000,
  },
  {
    id: "npc-speech-1021000",
    name: "利伯(浮動對話)",
    definition: npcSpeech1021000,
  },
  {
    id: "npc-speech-1021001",
    name: "海里(浮動對話)",
    definition: npcSpeech1021001,
  },
  {
    id: "npc-speech-1021100",
    name: "格里高利(浮動對話)",
    definition: npcSpeech1021100,
  },
  {
    id: "npc-speech-1022000",
    name: "武術教練(浮動對話)",
    definition: npcSpeech1022000,
  },
  {
    id: "npc-speech-1022002",
    name: "麥吉(浮動對話)",
    definition: npcSpeech1022002,
  },
  {
    id: "npc-speech-1022003",
    name: "辛德(浮動對話)",
    definition: npcSpeech1022003,
  },
  {
    id: "npc-speech-1022004",
    name: "史密斯(浮動對話)",
    definition: npcSpeech1022004,
  },
  {
    id: "npc-speech-1022005",
    name: "倉庫王老闆(浮動對話)",
    definition: npcSpeech1022005,
  },
  {
    id: "npc-speech-1022007",
    name: "義安(浮動對話)",
    definition: npcSpeech1022007,
  },
  {
    id: "npc-speech-1022100",
    name: "索非亞(浮動對話)",
    definition: npcSpeech1022100,
  },
  {
    id: "npc-speech-1022101",
    name: "露妮(浮動對話)",
    definition: npcSpeech1022101,
  },
  {
    id: "npc-speech-1031000",
    name: "妖精 佛羅拉(浮動對話)",
    definition: npcSpeech1031000,
  },
  {
    id: "npc-speech-1031001",
    name: "妖精 舍拉比(浮動對話)",
    definition: npcSpeech1031001,
  },
  {
    id: "npc-speech-1031100",
    name: "妖精 蓮(浮動對話)",
    definition: npcSpeech1031100,
  },
  {
    id: "npc-speech-1032001",
    name: "漢斯(浮動對話)",
    definition: npcSpeech1032001,
  },
  {
    id: "npc-speech-1032002",
    name: "易德(浮動對話)",
    definition: npcSpeech1032002,
  },
  {
    id: "npc-speech-1032003",
    name: "賽恩(浮動對話)",
    definition: npcSpeech1032003,
  },
  {
    id: "npc-speech-1032004",
    name: "路易士(浮動對話)",
    definition: npcSpeech1032004,
  },
  {
    id: "npc-speech-1032006",
    name: "倉庫管理員朴先生(浮動對話)",
    definition: npcSpeech1032006,
  },
  {
    id: "npc-speech-1032007",
    name: "售票員(浮動對話)",
    definition: npcSpeech1032007,
  },
  {
    id: "npc-speech-1032008",
    name: "檢票員(浮動對話)",
    definition: npcSpeech1032008,
  },
  {
    id: "npc-speech-1032009",
    name: "船員 普林(浮動對話)",
    definition: npcSpeech1032009,
  },
  {
    id: "npc-speech-1032100",
    name: "妖精 艾溫(浮動對話)",
    definition: npcSpeech1032100,
  },
  {
    id: "npc-speech-1032101",
    name: "妖精 羅雯(浮動對話)",
    definition: npcSpeech1032101,
  },
  {
    id: "npc-speech-1032102",
    name: "妖精 瑪麗(浮動對話)",
    definition: npcSpeech1032102,
  },
  {
    id: "npc-speech-1032104",
    name: "蓓蒂(浮動對話)",
    definition: npcSpeech1032104,
  },
  {
    id: "npc-speech-1032106",
    name: "妖精維英(浮動對話)",
    definition: npcSpeech1032106,
  },
  {
    id: "npc-speech-1051000",
    name: "曼斯塔(浮動對話)",
    definition: npcSpeech1051000,
  },
  {
    id: "npc-speech-1051001",
    name: "瑪帕(浮動對話)",
    definition: npcSpeech1051001,
  },
  {
    id: "npc-speech-1051002",
    name: "銘仁(浮動對話)",
    definition: npcSpeech1051002,
  },
  {
    id: "npc-speech-1052000",
    name: "阿勒斯(浮動對話)",
    definition: npcSpeech1052000,
  },
  {
    id: "npc-speech-1052001",
    name: "達克魯(浮動對話)",
    definition: npcSpeech1052001,
  },
  {
    id: "npc-speech-1052002",
    name: "後街吉姆(浮動對話)",
    definition: npcSpeech1052002,
  },
  {
    id: "npc-speech-1052003",
    name: "克利思(浮動對話)",
    definition: npcSpeech1052003,
  },
  {
    id: "npc-speech-1052004",
    name: "黛瑪院長(浮動對話)",
    definition: npcSpeech1052004,
  },
  {
    id: "npc-speech-1052005",
    name: "差不多醫生(浮動對話)",
    definition: npcSpeech1052005,
  },
  {
    id: "npc-speech-1052006",
    name: "地鐵站 服務員(浮動對話)",
    definition: npcSpeech1052006,
  },
  {
    id: "npc-speech-1052017",
    name: "倉庫洪老闆(浮動對話)",
    definition: npcSpeech1052017,
  },
  {
    id: "npc-speech-1052100",
    name: "錢老闆(浮動對話)",
    definition: npcSpeech1052100,
  },
  {
    id: "npc-speech-1052101",
    name: "安德里亞(浮動對話)",
    definition: npcSpeech1052101,
  },
  {
    id: "npc-speech-1052102",
    name: "休咪(浮動對話)",
    definition: npcSpeech1052102,
  },
  {
    id: "npc-speech-1052103",
    name: "內拉(浮動對話)",
    definition: npcSpeech1052103,
  },
  {
    id: "npc-speech-1052105",
    name: "神秘的女孩(浮動對話)",
    definition: npcSpeech1052105,
  },
  {
    id: "npc-speech-1052106",
    name: "伊卡路斯(浮動對話)",
    definition: npcSpeech1052106,
  },
  {
    id: "npc-speech-1100007",
    name: "奇里盧(浮動對話)",
    definition: npcSpeech1100007,
  },
  {
    id: "npc-speech-1103001",
    name: "羅卡(浮動對話)",
    definition: npcSpeech1103001,
  },
  {
    id: "npc-speech-1103002",
    name: "馬提厄斯(浮動對話)",
    definition: npcSpeech1103002,
  },
  {
    id: "npc-speech-1103003",
    name: "亥勒夏(浮動對話)",
    definition: npcSpeech1103003,
  },
  {
    id: "npc-speech-1103004",
    name: "十隻魔精靈(浮動對話)",
    definition: npcSpeech1103004,
  },
  {
    id: "npc-speech-1200004",
    name: "噗洛(浮動對話)",
    definition: npcSpeech1200004,
  },
  {
    id: "npc-speech-2041017",
    name: "飯輪‧鐵男(浮動對話)",
    definition: npcSpeech2041017,
  },
  {
    id: "npc-speech-2042002",
    name: "休菲凱曼(浮動對話)",
    definition: npcSpeech2042002,
  },
  {
    id: "npc-speech-9000001",
    name: "江(浮動對話)",
    definition: npcSpeech9000001,
  },
  {
    id: "npc-speech-9000008",
    name: "權達開(浮動對話)",
    definition: npcSpeech9000008,
  },
  {
    id: "npc-speech-9000009",
    name: "百京(浮動對話)",
    definition: npcSpeech9000009,
  },
  {
    id: "npc-speech-9000017",
    name: "可可(浮動對話)",
    definition: npcSpeech9000017,
  },
  {
    id: "npc-speech-9000020",
    name: "史匹奈爾(浮動對話)",
    definition: npcSpeech9000020,
  },
  {
    id: "npc-speech-9000021",
    name: "加加(浮動對話)",
    definition: npcSpeech9000021,
  },
  {
    id: "npc-speech-9000036",
    name: "幹員 E(浮動對話)",
    definition: npcSpeech9000036,
  },
  {
    id: "npc-speech-9000040",
    name: "達利額(浮動對話)",
    definition: npcSpeech9000040,
  },
  {
    id: "npc-speech-9000069",
    name: "必魯(浮動對話)",
    definition: npcSpeech9000069,
  },
  {
    id: "npc-speech-9010000",
    name: "楓之谷GM(浮動對話)",
    definition: npcSpeech9010000,
  },
  {
    id: "npc-speech-9010001",
    name: "提亞(浮動對話)",
    definition: npcSpeech9010001,
  },
  {
    id: "npc-speech-9010002",
    name: "羅亞(浮動對話)",
    definition: npcSpeech9010002,
  },
  {
    id: "npc-speech-9010003",
    name: "莉亞(浮動對話)",
    definition: npcSpeech9010003,
  },
  {
    id: "npc-speech-9010009",
    name: "篤伊(浮動對話)",
    definition: npcSpeech9010009,
  },
  {
    id: "npc-speech-9010010",
    name: "微微安(浮動對話)",
    definition: npcSpeech9010010,
  },
  {
    id: "npc-speech-9010014",
    name: "阿勒米(浮動對話)",
    definition: npcSpeech9010014,
  },
  {
    id: "npc-speech-9020000",
    name: "拉克里斯(浮動對話)",
    definition: npcSpeech9020000,
  },
  {
    id: "npc-speech-9200000",
    name: "科迪(浮動對話)",
    definition: npcSpeech9200000,
  },
  {
    id: "npc-speech-9201022",
    name: "湯瑪斯(浮動對話)",
    definition: npcSpeech9201022,
  },
  {
    id: "npc-speech-9201023",
    name: "慧菈(浮動對話)",
    definition: npcSpeech9201023,
  },
  {
    id: "npc-speech-9201057",
    name: "貝爾(浮動對話)",
    definition: npcSpeech9201057,
  },
  {
    id: "npc-speech-9209000",
    name: "亞都蘭(浮動對話)",
    definition: npcSpeech9209000,
  },
  {
    id: "npc-speech-9209001",
    name: "美美(浮動對話)",
    definition: npcSpeech9209001,
  },
  {
    id: "npc-speech-9209008",
    name: "珍麻花(浮動對話)",
    definition: npcSpeech9209008,
  },
  {
    id: "npc-speech-9250052",
    name: "報紙販售台(浮動對話)",
    definition: npcSpeech9250052,
  },
  {
    id: "npc-speech-9270041",
    name: "艾琳(浮動對話)",
    definition: npcSpeech9270041,
  },
];
