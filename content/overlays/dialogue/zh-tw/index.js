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

// batch — 2026-12-11 全區無腳本點擊對話(台版 v113 d-keys verbatim)
import npc1040001 from "./npc-1040001.js";
import npc1040002 from "./npc-1040002.js";
import npc1052000 from "./npc-1052000.js";
import npc1052102 from "./npc-1052102.js";
import npc1052105 from "./npc-1052105.js";
import npc1052106 from "./npc-1052106.js";
import npc1052108 from "./npc-1052108.js";
import npc1061003 from "./npc-1061003.js";
import npc1061004 from "./npc-1061004.js";
import npc1061005 from "./npc-1061005.js";
import npc1061011 from "./npc-1061011.js";
import npc1061013 from "./npc-1061013.js";
import npc1061015 from "./npc-1061015.js";
import npc1061017 from "./npc-1061017.js";
import npc1061019 from "./npc-1061019.js";
import npc1081100 from "./npc-1081100.js";
import npc1092001 from "./npc-1092001.js";
import npc1092002 from "./npc-1092002.js";
import npc1092003 from "./npc-1092003.js";
import npc1092006 from "./npc-1092006.js";
import npc1092009 from "./npc-1092009.js";
import npc1092011 from "./npc-1092011.js";
import npc1092012 from "./npc-1092012.js";
import npc1092013 from "./npc-1092013.js";
import npc1094001 from "./npc-1094001.js";
import npc1101000 from "./npc-1101000.js";
import npc1101002 from "./npc-1101002.js";
import npc1101003 from "./npc-1101003.js";
import npc1101004 from "./npc-1101004.js";
import npc1101005 from "./npc-1101005.js";
import npc1101006 from "./npc-1101006.js";
import npc1101007 from "./npc-1101007.js";
import npc1102000 from "./npc-1102000.js";
import npc1102004 from "./npc-1102004.js";
import npc1102005 from "./npc-1102005.js";
import npc1102006 from "./npc-1102006.js";
import npc1102007 from "./npc-1102007.js";
import npc1102008 from "./npc-1102008.js";
import npc1103001 from "./npc-1103001.js";
import npc1103002 from "./npc-1103002.js";
import npc1103003 from "./npc-1103003.js";
import npc1103004 from "./npc-1103004.js";
import npc1104001 from "./npc-1104001.js";
import npc1104208 from "./npc-1104208.js";
import npc1201000 from "./npc-1201000.js";
import npc1201001 from "./npc-1201001.js";
import npc1201002 from "./npc-1201002.js";
import npc1202001 from "./npc-1202001.js";
import npc1202002 from "./npc-1202002.js";
import npc1202003 from "./npc-1202003.js";
import npc1202004 from "./npc-1202004.js";
import npc1202005 from "./npc-1202005.js";
import npc1202006 from "./npc-1202006.js";
import npc1202007 from "./npc-1202007.js";
import npc1202008 from "./npc-1202008.js";
import npc1203000 from "./npc-1203000.js";
import npc1203001 from "./npc-1203001.js";
import npc1204033 from "./npc-1204033.js";
import npc1209006 from "./npc-1209006.js";
import npc1209007 from "./npc-1209007.js";
import npc1300000 from "./npc-1300000.js";
import npc1300002 from "./npc-1300002.js";
import npc1300003 from "./npc-1300003.js";
import npc1300004 from "./npc-1300004.js";
import npc1300005 from "./npc-1300005.js";
import npc1300007 from "./npc-1300007.js";
import npc1300008 from "./npc-1300008.js";
import npc2012010 from "./npc-2012010.js";
import npc2012011 from "./npc-2012011.js";
import npc2012019 from "./npc-2012019.js";
import npc2012026 from "./npc-2012026.js";
import npc2020003 from "./npc-2020003.js";
import npc2020006 from "./npc-2020006.js";
import npc2020007 from "./npc-2020007.js";
import npc2020012 from "./npc-2020012.js";
import npc2022003 from "./npc-2022003.js";
import npc2030001 from "./npc-2030001.js";
import npc2030002 from "./npc-2030002.js";
import npc2030012 from "./npc-2030012.js";
import npc2032000 from "./npc-2032000.js";
import npc2040001 from "./npc-2040001.js";
import npc2040004 from "./npc-2040004.js";
import npc2040005 from "./npc-2040005.js";
import npc2040006 from "./npc-2040006.js";
import npc2040007 from "./npc-2040007.js";
import npc2040008 from "./npc-2040008.js";
import npc2040009 from "./npc-2040009.js";
import npc2040010 from "./npc-2040010.js";
import npc2040011 from "./npc-2040011.js";
import npc2040012 from "./npc-2040012.js";
import npc2040013 from "./npc-2040013.js";
import npc2040015 from "./npc-2040015.js";
import npc2040017 from "./npc-2040017.js";
import npc2040018 from "./npc-2040018.js";
import npc2040023 from "./npc-2040023.js";
import npc2040029 from "./npc-2040029.js";
import npc2041004 from "./npc-2041004.js";
import npc2041005 from "./npc-2041005.js";
import npc2041011 from "./npc-2041011.js";
import npc2041012 from "./npc-2041012.js";
import npc2041015 from "./npc-2041015.js";
import npc2041018 from "./npc-2041018.js";
import npc2041019 from "./npc-2041019.js";
import npc2041020 from "./npc-2041020.js";
import npc2041021 from "./npc-2041021.js";
import npc2041027 from "./npc-2041027.js";
import npc2041028 from "./npc-2041028.js";
import npc2050001 from "./npc-2050001.js";
import npc2050002 from "./npc-2050002.js";
import npc2050005 from "./npc-2050005.js";
import npc2050006 from "./npc-2050006.js";
import npc2050007 from "./npc-2050007.js";
import npc2050008 from "./npc-2050008.js";
import npc2050010 from "./npc-2050010.js";
import npc2050011 from "./npc-2050011.js";
import npc2050012 from "./npc-2050012.js";
import npc2050013 from "./npc-2050013.js";
import npc2051001 from "./npc-2051001.js";
import npc2060001 from "./npc-2060001.js";
import npc2060101 from "./npc-2060101.js";
import npc2071000 from "./npc-2071000.js";
import npc2071001 from "./npc-2071001.js";
import npc2071002 from "./npc-2071002.js";
import npc2071003 from "./npc-2071003.js";
import npc2071004 from "./npc-2071004.js";
import npc2071005 from "./npc-2071005.js";
import npc2071006 from "./npc-2071006.js";
import npc2071007 from "./npc-2071007.js";
import npc2071008 from "./npc-2071008.js";
import npc2071009 from "./npc-2071009.js";
import npc2071010 from "./npc-2071010.js";
import npc2071011 from "./npc-2071011.js";
import npc2071013 from "./npc-2071013.js";
import npc2071014 from "./npc-2071014.js";
import npc2071015 from "./npc-2071015.js";
import npc2072000 from "./npc-2072000.js";
import npc2072001 from "./npc-2072001.js";
import npc2081001 from "./npc-2081001.js";
import npc2081002 from "./npc-2081002.js";
import npc2081003 from "./npc-2081003.js";
import npc2081004 from "./npc-2081004.js";
import npc2081006 from "./npc-2081006.js";
import npc2081011 from "./npc-2081011.js";
import npc2081012 from "./npc-2081012.js";
import npc2081013 from "./npc-2081013.js";
import npc2084001 from "./npc-2084001.js";
import npc2084002 from "./npc-2084002.js";
import npc2091000 from "./npc-2091000.js";
import npc2091001 from "./npc-2091001.js";
import npc2091002 from "./npc-2091002.js";
import npc2091003 from "./npc-2091003.js";
import npc2091004 from "./npc-2091004.js";
import npc2091007 from "./npc-2091007.js";
import npc2091008 from "./npc-2091008.js";
import npc2092000 from "./npc-2092000.js";
import npc2101012 from "./npc-2101012.js";
import npc2110003 from "./npc-2110003.js";
import npc2110004 from "./npc-2110004.js";
import npc2111002 from "./npc-2111002.js";
import npc2112014 from "./npc-2112014.js";
import npc2120000 from "./npc-2120000.js";
import npc2120002 from "./npc-2120002.js";
import npc2120004 from "./npc-2120004.js";
import npc2120005 from "./npc-2120005.js";
import npc2120006 from "./npc-2120006.js";
import npc2120007 from "./npc-2120007.js";
import npc2120008 from "./npc-2120008.js";
import npc2121000 from "./npc-2121000.js";
import npc2140000 from "./npc-2140000.js";
import npc2140001 from "./npc-2140001.js";
import npc2140002 from "./npc-2140002.js";
import npc2140003 from "./npc-2140003.js";
import npc9000014 from "./npc-9000014.js";
import npc9000032 from "./npc-9000032.js";
import npc9000033 from "./npc-9000033.js";
import npc9000034 from "./npc-9000034.js";
import npc9000042 from "./npc-9000042.js";
import npc9000043 from "./npc-9000043.js";
import npc9000055 from "./npc-9000055.js";
import npc9000059 from "./npc-9000059.js";
import npc9000061 from "./npc-9000061.js";
import npc9000062 from "./npc-9000062.js";
import npc9000063 from "./npc-9000063.js";
import npc9000064 from "./npc-9000064.js";
import npc9000065 from "./npc-9000065.js";
import npc9000066 from "./npc-9000066.js";
import npc9000067 from "./npc-9000067.js";
import npc9000068 from "./npc-9000068.js";
import npc9001006 from "./npc-9001006.js";
import npc9001101 from "./npc-9001101.js";
import npc9001103 from "./npc-9001103.js";
import npc9001104 from "./npc-9001104.js";
import npc9010000 from "./npc-9010000.js";
import npc9010008 from "./npc-9010008.js";
import npc9010010 from "./npc-9010010.js";
import npc9010011 from "./npc-9010011.js";
import npc9010012 from "./npc-9010012.js";
import npc9010013 from "./npc-9010013.js";
import npc9010014 from "./npc-9010014.js";
import npc9120005 from "./npc-9120005.js";
import npc9120008 from "./npc-9120008.js";
import npc9120011 from "./npc-9120011.js";
import npc9120012 from "./npc-9120012.js";
import npc9120014 from "./npc-9120014.js";
import npc9120016 from "./npc-9120016.js";
import npc9120017 from "./npc-9120017.js";
import npc9120018 from "./npc-9120018.js";
import npc9201030 from "./npc-9201030.js";
import npc9201053 from "./npc-9201053.js";
import npc9201055 from "./npc-9201055.js";
import npc9201075 from "./npc-9201075.js";
import npc9201076 from "./npc-9201076.js";
import npc9201077 from "./npc-9201077.js";
import npc9201078 from "./npc-9201078.js";
import npc9201080 from "./npc-9201080.js";
import npc9209007 from "./npc-9209007.js";
import npc9209008 from "./npc-9209008.js";
import npc9220016 from "./npc-9220016.js";
import npc9250000 from "./npc-9250000.js";
import npc9250001 from "./npc-9250001.js";
import npc9250003 from "./npc-9250003.js";
import npc9250004 from "./npc-9250004.js";
import npc9250005 from "./npc-9250005.js";
import npc9250006 from "./npc-9250006.js";
import npc9250012 from "./npc-9250012.js";
import npc9250013 from "./npc-9250013.js";
import npc9250014 from "./npc-9250014.js";
import npc9250052 from "./npc-9250052.js";
import npc9270028 from "./npc-9270028.js";
import npc9270029 from "./npc-9270029.js";
import npc9270030 from "./npc-9270030.js";
import npc9270032 from "./npc-9270032.js";
import npc9270034 from "./npc-9270034.js";
import npc9270039 from "./npc-9270039.js";
import npc9270058 from "./npc-9270058.js";
import npc9270059 from "./npc-9270059.js";
import npc9270060 from "./npc-9270060.js";
import npc9270061 from "./npc-9270061.js";
import npc9270062 from "./npc-9270062.js";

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
  { id: "npc-9101003", name: "彼特(菇菇村訓練營)", definition: npc9101003 },  // batch — 2026-12-11 全區無腳本點擊對話(台版 v113 d-keys verbatim)
  { id: "npc-1040001", name: "麥克", definition: npc1040001 },
  { id: "npc-1040002", name: "潘喜", definition: npc1040002 },
  { id: "npc-1052000", name: "阿勒斯", definition: npc1052000 },
  { id: "npc-1052102", name: "休咪", definition: npc1052102 },
  { id: "npc-1052105", name: "神秘的女孩", definition: npc1052105 },
  { id: "npc-1052106", name: "伊卡路斯", definition: npc1052106 },
  { id: "npc-1052108", name: "倒下的垃圾桶", definition: npc1052108 },
  { id: "npc-1061003", name: "泰實夫", definition: npc1061003 },
  { id: "npc-1061004", name: "洛尼", definition: npc1061004 },
  { id: "npc-1061005", name: "薩比特拉瑪", definition: npc1061005 },
  { id: "npc-1061011", name: "記憶者", definition: npc1061011 },
  { id: "npc-1061013", name: "葛溫", definition: npc1061013 },
  { id: "npc-1061015", name: "崔斯坦的靈魂", definition: npc1061015 },
  { id: "npc-1061017", name: "崔斯坦的靈魂", definition: npc1061017 },
  { id: "npc-1061019", name: "日誌", definition: npc1061019 },
  { id: "npc-1081100", name: "麗爾", definition: npc1081100 },
  { id: "npc-1092001", name: "寶妮", definition: npc1092001 },
  { id: "npc-1092002", name: "貝恩", definition: npc1092002 },
  { id: "npc-1092003", name: "查理斯", definition: npc1092003 },
  { id: "npc-1092006", name: "黑巴克", definition: npc1092006 },
  { id: "npc-1092009", name: "麗德", definition: npc1092009 },
  { id: "npc-1092011", name: "巴勒圖", definition: npc1092011 },
  { id: "npc-1092012", name: "老學者", definition: npc1092012 },
  { id: "npc-1092013", name: "布希", definition: npc1092013 },
  { id: "npc-1094001", name: "安培爾", definition: npc1094001 },
  { id: "npc-1101000", name: "西格諾斯", definition: npc1101000 },
  { id: "npc-1101002", name: "那因哈特", definition: npc1101002 },
  { id: "npc-1101003", name: "米哈逸", definition: npc1101003 },
  { id: "npc-1101004", name: "奧茲", definition: npc1101004 },
  { id: "npc-1101005", name: "伊麗娜", definition: npc1101005 },
  { id: "npc-1101006", name: "伊卡勒特", definition: npc1101006 },
  { id: "npc-1101007", name: "鷹眼", definition: npc1101007 },
  { id: "npc-1102000", name: "奇酷", definition: npc1102000 },
  { id: "npc-1102004", name: "奇慕", definition: npc1102004 },
  { id: "npc-1102005", name: "奇加", definition: npc1102005 },
  { id: "npc-1102006", name: "奇努", definition: npc1102006 },
  { id: "npc-1102007", name: "奇亞", definition: npc1102007 },
  { id: "npc-1102008", name: "奇夏", definition: npc1102008 },
  { id: "npc-1103001", name: "羅卡", definition: npc1103001 },
  { id: "npc-1103002", name: "馬提厄斯", definition: npc1103002 },
  { id: "npc-1103003", name: "亥勒夏", definition: npc1103003 },
  { id: "npc-1103004", name: "十隻魔精靈", definition: npc1103004 },
  { id: "npc-1104001", name: "巴洛克", definition: npc1104001 },
  { id: "npc-1104208", name: "神獸", definition: npc1104208 },
  { id: "npc-1201000", name: "莉琳", definition: npc1201000 },
  { id: "npc-1201001", name: "巨大的矛", definition: npc1201001 },
  { id: "npc-1201002", name: "瑪哈", definition: npc1201002 },
  { id: "npc-1202001", name: "噗卡", definition: npc1202001 },
  { id: "npc-1202002", name: "噗安", definition: npc1202002 },
  { id: "npc-1202003", name: "噗伊樂", definition: npc1202003 },
  { id: "npc-1202004", name: "噗倫", definition: npc1202004 },
  { id: "npc-1202005", name: "噗滋奇", definition: npc1202005 },
  { id: "npc-1202006", name: "普歐", definition: npc1202006 },
  { id: "npc-1202007", name: "噗尼", definition: npc1202007 },
  { id: "npc-1202008", name: "狼首領", definition: npc1202008 },
  { id: "npc-1203000", name: "大長翁", definition: npc1203000 },
  { id: "npc-1203001", name: "提提提", definition: npc1203001 },
  { id: "npc-1204033", name: "約翰的箱子", definition: npc1204033 },
  { id: "npc-1209006", name: "迷路的小孩", definition: npc1209006 },
  { id: "npc-1209007", name: "赫麗娜", definition: npc1209007 },
  { id: "npc-1300000", name: "菇菇國王", definition: npc1300000 },
  { id: "npc-1300002", name: "菲歐娜", definition: npc1300002 },
  { id: "npc-1300003", name: "樹木大臣", definition: npc1300003 },
  { id: "npc-1300004", name: "魔法大臣", definition: npc1300004 },
  { id: "npc-1300005", name: "警衛隊長", definition: npc1300005 },
  { id: "npc-1300007", name: "思卡斯", definition: npc1300007 },
  { id: "npc-1300008", name: "詹姆士", definition: npc1300008 },
  { id: "npc-2012010", name: "管家 艾瑪", definition: npc2012010 },
  { id: "npc-2012011", name: "妖精 克莉爾", definition: npc2012011 },
  { id: "npc-2012019", name: "波達", definition: npc2012019 },
  { id: "npc-2012026", name: "艾利傑", definition: npc2012026 },
  { id: "npc-2020003", name: "珀斯上尉", definition: npc2020003 },
  { id: "npc-2020006", name: "杰德", definition: npc2020006 },
  { id: "npc-2020007", name: "史卡圖勒", definition: npc2020007 },
  { id: "npc-2020012", name: "雪精靈雕像", definition: npc2020012 },
  { id: "npc-2022003", name: "邪摩斯", definition: npc2022003 },
  { id: "npc-2030001", name: "巴伯下士", definition: npc2030001 },
  { id: "npc-2030002", name: "伊吉上等兵", definition: npc2030002 },
  { id: "npc-2030012", name: "豪克", definition: npc2030012 },
  { id: "npc-2032000", name: "助手", definition: npc2032000 },
  { id: "npc-2040001", name: "玩具士兵-迪布", definition: npc2040001 },
  { id: "npc-2040004", name: "不倒翁能手1", definition: npc2040004 },
  { id: "npc-2040005", name: "不倒翁能手2", definition: npc2040005 },
  { id: "npc-2040006", name: "不倒翁能手3", definition: npc2040006 },
  { id: "npc-2040007", name: "不倒翁能手4", definition: npc2040007 },
  { id: "npc-2040008", name: "不倒翁能手5", definition: npc2040008 },
  { id: "npc-2040009", name: "不倒翁能手6", definition: npc2040009 },
  { id: "npc-2040010", name: "不倒翁能手7", definition: npc2040010 },
  { id: "npc-2040011", name: "不倒翁能手8", definition: npc2040011 },
  { id: "npc-2040012", name: "不倒翁能手9", definition: npc2040012 },
  { id: "npc-2040013", name: "不倒翁能手10", definition: npc2040013 },
  { id: "npc-2040015", name: "廠長卡霍", definition: npc2040015 },
  { id: "npc-2040017", name: "綠虎戰士－格林", definition: npc2040017 },
  { id: "npc-2040018", name: "黑豹戰士－布拉克", definition: npc2040018 },
  { id: "npc-2040023", name: "迷路的士兵", definition: npc2040023 },
  { id: "npc-2040029", name: "掛鐘", definition: npc2040029 },
  { id: "npc-2041004", name: "馬賽爾", definition: npc2041004 },
  { id: "npc-2041005", name: "奈咪", definition: npc2041005 },
  { id: "npc-2041011", name: "黃熊戰士－依愛羅", definition: npc2041011 },
  { id: "npc-2041012", name: "粉狼戰士－濱琪", definition: npc2041012 },
  { id: "npc-2041015", name: "柯林", definition: npc2041015 },
  { id: "npc-2041018", name: "組裝工 漢斯", definition: npc2041018 },
  { id: "npc-2041019", name: "修理工 洛基", definition: npc2041019 },
  { id: "npc-2041020", name: "機械工 麥克", definition: npc2041020 },
  { id: "npc-2041021", name: "皮耶魯先生", definition: npc2041021 },
  { id: "npc-2041027", name: "蒐集狂麥森", definition: npc2041027 },
  { id: "npc-2041028", name: "身分不明的盜賊", definition: npc2041028 },
  { id: "npc-2050001", name: "金博士", definition: npc2050001 },
  { id: "npc-2050002", name: "外星人葛雷", definition: npc2050002 },
  { id: "npc-2050005", name: "鐵子", definition: npc2050005 },
  { id: "npc-2050006", name: "勳兒", definition: npc2050006 },
  { id: "npc-2050007", name: "健兒", definition: npc2050007 },
  { id: "npc-2050008", name: "麥斯特將軍", definition: npc2050008 },
  { id: "npc-2050010", name: "醫務兵-萊斯", definition: npc2050010 },
  { id: "npc-2050011", name: "士兵克賓", definition: npc2050011 },
  { id: "npc-2050012", name: "祕密幹員", definition: npc2050012 },
  { id: "npc-2050013", name: "波特", definition: npc2050013 },
  { id: "npc-2051001", name: "凱", definition: npc2051001 },
  { id: "npc-2060001", name: "魯賓遜", definition: npc2060001 },
  { id: "npc-2060101", name: "探險隊長 坦克", definition: npc2060101 },
  { id: "npc-2071000", name: "朴大爺", definition: npc2071000 },
  { id: "npc-2071001", name: "興夫", definition: npc2071001 },
  { id: "npc-2071002", name: "樂夫", definition: npc2071002 },
  { id: "npc-2071003", name: "七南", definition: npc2071003 },
  { id: "npc-2071004", name: "小荳", definition: npc2071004 },
  { id: "npc-2071005", name: "七誠", definition: npc2071005 },
  { id: "npc-2071006", name: "燕子", definition: npc2071006 },
  { id: "npc-2071007", name: "蓮婆婆", definition: npc2071007 },
  { id: "npc-2071008", name: "小日", definition: npc2071008 },
  { id: "npc-2071009", name: "沈師銘", definition: npc2071009 },
  { id: "npc-2071010", name: "山神", definition: npc2071010 },
  { id: "npc-2071011", name: "樵夫", definition: npc2071011 },
  { id: "npc-2071013", name: "黃色鬼怪", definition: npc2071013 },
  { id: "npc-2071014", name: "藍色鬼怪", definition: npc2071014 },
  { id: "npc-2071015", name: "綠色鬼怪", definition: npc2071015 },
  { id: "npc-2072000", name: "七誠家的稻穗", definition: npc2072000 },
  { id: "npc-2072001", name: "七南家的稻穗", definition: npc2072001 },
  { id: "npc-2081001", name: "庫摩", definition: npc2081001 },
  { id: "npc-2081002", name: "依托", definition: npc2081002 },
  { id: "npc-2081003", name: "亞可", definition: npc2081003 },
  { id: "npc-2081004", name: "潘姆", definition: npc2081004 },
  { id: "npc-2081006", name: "摩伊拉", definition: npc2081006 },
  { id: "npc-2081011", name: "九靈龍寶寶", definition: npc2081011 },
  { id: "npc-2081012", name: "尼克斯", definition: npc2081012 },
  { id: "npc-2081013", name: "驚悚的珠子", definition: npc2081013 },
  { id: "npc-2084001", name: "里諾赫 ", definition: npc2084001 },
  { id: "npc-2084002", name: "黃金厄運死神", definition: npc2084002 },
  { id: "npc-2091000", name: "盧公", definition: npc2091000 },
  { id: "npc-2091001", name: "道公", definition: npc2091001 },
  { id: "npc-2091002", name: "太常", definition: npc2091002 },
  { id: "npc-2091003", name: "韓泰秀", definition: npc2091003 },
  { id: "npc-2091004", name: "喵怪仙人", definition: npc2091004 },
  { id: "npc-2091007", name: "武公", definition: npc2091007 },
  { id: "npc-2091008", name: "真真", definition: npc2091008 },
  { id: "npc-2092000", name: "裘老頭", definition: npc2092000 },
  { id: "npc-2101012", name: "可疑男子", definition: npc2101012 },
  { id: "npc-2110003", name: "班利", definition: npc2110003 },
  { id: "npc-2110004", name: "史丹", definition: npc2110004 },
  { id: "npc-2111002", name: "特力", definition: npc2111002 },
  { id: "npc-2112014", name: "猶利塔", definition: npc2112014 },
  { id: "npc-2120000", name: "假面紳士", definition: npc2120000 },
  { id: "npc-2120002", name: "管家艾德蒙", definition: npc2120002 },
  { id: "npc-2120004", name: "約拿斯", definition: npc2120004 },
  { id: "npc-2120005", name: "蘇菲莉亞", definition: npc2120005 },
  { id: "npc-2120006", name: "露迪米拉", definition: npc2120006 },
  { id: "npc-2120007", name: "喬伊", definition: npc2120007 },
  { id: "npc-2120008", name: "幽靈T", definition: npc2120008 },
  { id: "npc-2121000", name: "流浪貓", definition: npc2121000 },
  { id: "npc-2140000", name: "神殿管理人", definition: npc2140000 },
  { id: "npc-2140001", name: "凝視者", definition: npc2140001 },
  { id: "npc-2140002", name: "魔法提煉師", definition: npc2140002 },
  { id: "npc-2140003", name: "記錄者", definition: npc2140003 },
  { id: "npc-9000014", name: "吉妮", definition: npc9000014 },
  { id: "npc-9000032", name: "幹員W", definition: npc9000032 },
  { id: "npc-9000033", name: "幹員C", definition: npc9000033 },
  { id: "npc-9000034", name: "幹員 O", definition: npc9000034 },
  { id: "npc-9000042", name: "加加", definition: npc9000042 },
  { id: "npc-9000043", name: "迷路的鷸", definition: npc9000043 },
  { id: "npc-9000055", name: "阿勒米", definition: npc9000055 },
  { id: "npc-9000059", name: "薑餅人", definition: npc9000059 },
  { id: "npc-9000061", name: "秘密幹員Ｍ", definition: npc9000061 },
  { id: "npc-9000062", name: "秘密幹員Ｃ", definition: npc9000062 },
  { id: "npc-9000063", name: "秘密幹員Ｅ", definition: npc9000063 },
  { id: "npc-9000064", name: "秘密幹員Ｓ", definition: npc9000064 },
  { id: "npc-9000065", name: "秘密幹員Ｏ", definition: npc9000065 },
  { id: "npc-9000066", name: "達利額", definition: npc9000066 },
  { id: "npc-9000067", name: "等待主人的狼", definition: npc9000067 },
  { id: "npc-9000068", name: "冰塊", definition: npc9000068 },
  { id: "npc-9001006", name: "北極熊傅奇", definition: npc9001006 },
  { id: "npc-9001101", name: "糕點達人月妙", definition: npc9001101 },
  { id: "npc-9001103", name: "商人月妙", definition: npc9001103 },
  { id: "npc-9001104", name: "聰明的月妙", definition: npc9001104 },
  { id: "npc-9010000", name: "楓之谷GM", definition: npc9010000 },
  { id: "npc-9010008", name: "潘迪", definition: npc9010008 },
  { id: "npc-9010010", name: "微微安", definition: npc9010010 },
  { id: "npc-9010011", name: "菇菇寶貝", definition: npc9010011 },
  { id: "npc-9010012", name: "星光精靈", definition: npc9010012 },
  { id: "npc-9010013", name: "變種侏儒怪", definition: npc9010013 },
  { id: "npc-9010014", name: "阿勒米", definition: npc9010014 },
  { id: "npc-9120005", name: "由美", definition: npc9120005 },
  { id: "npc-9120008", name: "勇助", definition: npc9120008 },
  { id: "npc-9120011", name: "美代子", definition: npc9120011 },
  { id: "npc-9120012", name: "受傷的貓", definition: npc9120012 },
  { id: "npc-9120014", name: "目幕警官", definition: npc9120014 },
  { id: "npc-9120016", name: "小嵐", definition: npc9120016 },
  { id: "npc-9120017", name: "嘉美", definition: npc9120017 },
  { id: "npc-9120018", name: "陽子", definition: npc9120018 },
  { id: "npc-9201030", name: "聖誕貓咪", definition: npc9201030 },
  { id: "npc-9201053", name: "蒙面 傑克", definition: npc9201053 },
  { id: "npc-9201055", name: "艾爾潘 葛拉博", definition: npc9201055 },
  { id: "npc-9201075", name: "探員法肯", definition: npc9201075 },
  { id: "npc-9201076", name: "露迪米拉", definition: npc9201076 },
  { id: "npc-9201077", name: "約拿斯 普蘭登蓋斯特", definition: npc9201077 },
  { id: "npc-9201078", name: "蘇菲莉亞", definition: npc9201078 },
  { id: "npc-9201080", name: "艾德蒙", definition: npc9201080 },
  { id: "npc-9209007", name: "珍麻花", definition: npc9209007 },
  { id: "npc-9209008", name: "珍麻花", definition: npc9209008 },
  { id: "npc-9220016", name: "拉拉", definition: npc9220016 },
  { id: "npc-9250000", name: "娜娜", definition: npc9250000 },
  { id: "npc-9250001", name: "蛇蓮娜", definition: npc9250001 },
  { id: "npc-9250003", name: "米拉", definition: npc9250003 },
  { id: "npc-9250004", name: "史巴特", definition: npc9250004 },
  { id: "npc-9250005", name: "波恩", definition: npc9250005 },
  { id: "npc-9250006", name: "沙美", definition: npc9250006 },
  { id: "npc-9250012", name: "恰吉", definition: npc9250012 },
  { id: "npc-9250013", name: "普魯托", definition: npc9250013 },
  { id: "npc-9250014", name: "伊里亞德", definition: npc9250014 },
  { id: "npc-9250052", name: "報紙販售台", definition: npc9250052 },
  { id: "npc-9270028", name: "亞德里恩", definition: npc9270028 },
  { id: "npc-9270029", name: "詹森", definition: npc9270029 },
  { id: "npc-9270030", name: "漫遊者拉爾夫", definition: npc9270030 },
  { id: "npc-9270032", name: "安琪兒", definition: npc9270032 },
  { id: "npc-9270034", name: "愛茹", definition: npc9270034 },
  { id: "npc-9270039", name: "蘇琳", definition: npc9270039 },
  { id: "npc-9270058", name: "胡莉茲", definition: npc9270058 },
  { id: "npc-9270059", name: "諾麗", definition: npc9270059 },
  { id: "npc-9270060", name: "千威", definition: npc9270060 },
  { id: "npc-9270061", name: "村長米列克", definition: npc9270061 },
  { id: "npc-9270062", name: "萊姆", definition: npc9270062 },
];
