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

// batch — 全區掃描 — 台版 v113 String.wz speak verbatim
import npcSpeech2103 from "./npc-speech-2103.js";
import npcSpeech10000 from "./npc-speech-10000.js";
import npcSpeech10200 from "./npc-speech-10200.js";
import npcSpeech10201 from "./npc-speech-10201.js";
import npcSpeech10202 from "./npc-speech-10202.js";
import npcSpeech10203 from "./npc-speech-10203.js";
import npcSpeech10204 from "./npc-speech-10204.js";
import npcSpeech11000 from "./npc-speech-11000.js";
import npcSpeech11100 from "./npc-speech-11100.js";
import npcSpeech12000 from "./npc-speech-12000.js";
import npcSpeech12100 from "./npc-speech-12100.js";
import npcSpeech12101 from "./npc-speech-12101.js";
import npcSpeech20001 from "./npc-speech-20001.js";
import npcSpeech20002 from "./npc-speech-20002.js";
import npcSpeech20100 from "./npc-speech-20100.js";
import npcSpeech21000 from "./npc-speech-21000.js";
import npcSpeech22000 from "./npc-speech-22000.js";
import npcSpeech1012107 from "./npc-speech-1012107.js";
import npcSpeech1012110 from "./npc-speech-1012110.js";
import npcSpeech1022006 from "./npc-speech-1022006.js";
import npcSpeech1032103 from "./npc-speech-1032103.js";
import npcSpeech1032105 from "./npc-speech-1032105.js";
import npcSpeech1032112 from "./npc-speech-1032112.js";
import npcSpeech1040000 from "./npc-speech-1040000.js";
import npcSpeech1040001 from "./npc-speech-1040001.js";
import npcSpeech1040002 from "./npc-speech-1040002.js";
import npcSpeech1052104 from "./npc-speech-1052104.js";
import npcSpeech1061000 from "./npc-speech-1061000.js";
import npcSpeech1061001 from "./npc-speech-1061001.js";
import npcSpeech1061002 from "./npc-speech-1061002.js";
import npcSpeech1061003 from "./npc-speech-1061003.js";
import npcSpeech1061004 from "./npc-speech-1061004.js";
import npcSpeech1061005 from "./npc-speech-1061005.js";
import npcSpeech1061008 from "./npc-speech-1061008.js";
import npcSpeech1061011 from "./npc-speech-1061011.js";
import npcSpeech1061012 from "./npc-speech-1061012.js";
import npcSpeech1061013 from "./npc-speech-1061013.js";
import npcSpeech1061014 from "./npc-speech-1061014.js";
import npcSpeech1061016 from "./npc-speech-1061016.js";
import npcSpeech1061019 from "./npc-speech-1061019.js";
import npcSpeech1061100 from "./npc-speech-1061100.js";
import npcSpeech1072000 from "./npc-speech-1072000.js";
import npcSpeech1072001 from "./npc-speech-1072001.js";
import npcSpeech1072002 from "./npc-speech-1072002.js";
import npcSpeech1072003 from "./npc-speech-1072003.js";
import npcSpeech1072004 from "./npc-speech-1072004.js";
import npcSpeech1072005 from "./npc-speech-1072005.js";
import npcSpeech1072006 from "./npc-speech-1072006.js";
import npcSpeech1072007 from "./npc-speech-1072007.js";
import npcSpeech1072008 from "./npc-speech-1072008.js";
import npcSpeech1081000 from "./npc-speech-1081000.js";
import npcSpeech1081001 from "./npc-speech-1081001.js";
import npcSpeech1081100 from "./npc-speech-1081100.js";
import npcSpeech1081102 from "./npc-speech-1081102.js";
import npcSpeech1090000 from "./npc-speech-1090000.js";
import npcSpeech1091000 from "./npc-speech-1091000.js";
import npcSpeech1091001 from "./npc-speech-1091001.js";
import npcSpeech1091002 from "./npc-speech-1091002.js";
import npcSpeech1091003 from "./npc-speech-1091003.js";
import npcSpeech1091004 from "./npc-speech-1091004.js";
import npcSpeech1092000 from "./npc-speech-1092000.js";
import npcSpeech1092001 from "./npc-speech-1092001.js";
import npcSpeech1092002 from "./npc-speech-1092002.js";
import npcSpeech1092004 from "./npc-speech-1092004.js";
import npcSpeech1092006 from "./npc-speech-1092006.js";
import npcSpeech1092007 from "./npc-speech-1092007.js";
import npcSpeech1092008 from "./npc-speech-1092008.js";
import npcSpeech1092009 from "./npc-speech-1092009.js";
import npcSpeech1092010 from "./npc-speech-1092010.js";
import npcSpeech1092011 from "./npc-speech-1092011.js";
import npcSpeech1092012 from "./npc-speech-1092012.js";
import npcSpeech1092013 from "./npc-speech-1092013.js";
import npcSpeech1092015 from "./npc-speech-1092015.js";
import npcSpeech1092019 from "./npc-speech-1092019.js";
import npcSpeech1093000 from "./npc-speech-1093000.js";
import npcSpeech1094000 from "./npc-speech-1094000.js";
import npcSpeech1094001 from "./npc-speech-1094001.js";
import npcSpeech1095000 from "./npc-speech-1095000.js";
import npcSpeech1100008 from "./npc-speech-1100008.js";
import npcSpeech1103000 from "./npc-speech-1103000.js";
import npcSpeech1300000 from "./npc-speech-1300000.js";
import npcSpeech1300003 from "./npc-speech-1300003.js";
import npcSpeech1300005 from "./npc-speech-1300005.js";
import npcSpeech1300007 from "./npc-speech-1300007.js";
import npcSpeech1301000 from "./npc-speech-1301000.js";
import npcSpeech2001000 from "./npc-speech-2001000.js";
import npcSpeech2001001 from "./npc-speech-2001001.js";
import npcSpeech2001002 from "./npc-speech-2001002.js";
import npcSpeech2001003 from "./npc-speech-2001003.js";
import npcSpeech2001004 from "./npc-speech-2001004.js";
import npcSpeech2002000 from "./npc-speech-2002000.js";
import npcSpeech2002001 from "./npc-speech-2002001.js";
import npcSpeech2002002 from "./npc-speech-2002002.js";
import npcSpeech2010000 from "./npc-speech-2010000.js";
import npcSpeech2010001 from "./npc-speech-2010001.js";
import npcSpeech2010002 from "./npc-speech-2010002.js";
import npcSpeech2010003 from "./npc-speech-2010003.js";
import npcSpeech2010004 from "./npc-speech-2010004.js";
import npcSpeech2010005 from "./npc-speech-2010005.js";
import npcSpeech2010006 from "./npc-speech-2010006.js";
import npcSpeech2010007 from "./npc-speech-2010007.js";
import npcSpeech2010008 from "./npc-speech-2010008.js";
import npcSpeech2010009 from "./npc-speech-2010009.js";
import npcSpeech2012000 from "./npc-speech-2012000.js";
import npcSpeech2012001 from "./npc-speech-2012001.js";
import npcSpeech2012002 from "./npc-speech-2012002.js";
import npcSpeech2012003 from "./npc-speech-2012003.js";
import npcSpeech2012004 from "./npc-speech-2012004.js";
import npcSpeech2012005 from "./npc-speech-2012005.js";
import npcSpeech2012006 from "./npc-speech-2012006.js";
import npcSpeech2012007 from "./npc-speech-2012007.js";
import npcSpeech2012008 from "./npc-speech-2012008.js";
import npcSpeech2012009 from "./npc-speech-2012009.js";
import npcSpeech2012010 from "./npc-speech-2012010.js";
import npcSpeech2012011 from "./npc-speech-2012011.js";
import npcSpeech2012012 from "./npc-speech-2012012.js";
import npcSpeech2012013 from "./npc-speech-2012013.js";
import npcSpeech2012017 from "./npc-speech-2012017.js";
import npcSpeech2012018 from "./npc-speech-2012018.js";
import npcSpeech2012019 from "./npc-speech-2012019.js";
import npcSpeech2012020 from "./npc-speech-2012020.js";
import npcSpeech2012021 from "./npc-speech-2012021.js";
import npcSpeech2012024 from "./npc-speech-2012024.js";
import npcSpeech2012025 from "./npc-speech-2012025.js";
import npcSpeech2012026 from "./npc-speech-2012026.js";
import npcSpeech2013000 from "./npc-speech-2013000.js";
import npcSpeech2020000 from "./npc-speech-2020000.js";
import npcSpeech2020001 from "./npc-speech-2020001.js";
import npcSpeech2020002 from "./npc-speech-2020002.js";
import npcSpeech2020003 from "./npc-speech-2020003.js";
import npcSpeech2020004 from "./npc-speech-2020004.js";
import npcSpeech2020005 from "./npc-speech-2020005.js";
import npcSpeech2020006 from "./npc-speech-2020006.js";
import npcSpeech2020007 from "./npc-speech-2020007.js";
import npcSpeech2020008 from "./npc-speech-2020008.js";
import npcSpeech2020009 from "./npc-speech-2020009.js";
import npcSpeech2020010 from "./npc-speech-2020010.js";
import npcSpeech2020011 from "./npc-speech-2020011.js";
import npcSpeech2020013 from "./npc-speech-2020013.js";
import npcSpeech2022000 from "./npc-speech-2022000.js";
import npcSpeech2022001 from "./npc-speech-2022001.js";
import npcSpeech2022002 from "./npc-speech-2022002.js";
import npcSpeech2022003 from "./npc-speech-2022003.js";
import npcSpeech2030000 from "./npc-speech-2030000.js";
import npcSpeech2030001 from "./npc-speech-2030001.js";
import npcSpeech2030002 from "./npc-speech-2030002.js";
import npcSpeech2030008 from "./npc-speech-2030008.js";
import npcSpeech2030009 from "./npc-speech-2030009.js";
import npcSpeech2030012 from "./npc-speech-2030012.js";
import npcSpeech2030013 from "./npc-speech-2030013.js";
import npcSpeech2032000 from "./npc-speech-2032000.js";
import npcSpeech2032001 from "./npc-speech-2032001.js";
import npcSpeech2040000 from "./npc-speech-2040000.js";
import npcSpeech2040001 from "./npc-speech-2040001.js";
import npcSpeech2040002 from "./npc-speech-2040002.js";
import npcSpeech2040003 from "./npc-speech-2040003.js";
import npcSpeech2040004 from "./npc-speech-2040004.js";
import npcSpeech2040005 from "./npc-speech-2040005.js";
import npcSpeech2040006 from "./npc-speech-2040006.js";
import npcSpeech2040007 from "./npc-speech-2040007.js";
import npcSpeech2040008 from "./npc-speech-2040008.js";
import npcSpeech2040009 from "./npc-speech-2040009.js";
import npcSpeech2040010 from "./npc-speech-2040010.js";
import npcSpeech2040011 from "./npc-speech-2040011.js";
import npcSpeech2040012 from "./npc-speech-2040012.js";
import npcSpeech2040013 from "./npc-speech-2040013.js";
import npcSpeech2040014 from "./npc-speech-2040014.js";
import npcSpeech2040015 from "./npc-speech-2040015.js";
import npcSpeech2040016 from "./npc-speech-2040016.js";
import npcSpeech2040017 from "./npc-speech-2040017.js";
import npcSpeech2040018 from "./npc-speech-2040018.js";
import npcSpeech2040019 from "./npc-speech-2040019.js";
import npcSpeech2040020 from "./npc-speech-2040020.js";
import npcSpeech2040021 from "./npc-speech-2040021.js";
import npcSpeech2040022 from "./npc-speech-2040022.js";
import npcSpeech2040023 from "./npc-speech-2040023.js";
import npcSpeech2040029 from "./npc-speech-2040029.js";
import npcSpeech2040030 from "./npc-speech-2040030.js";
import npcSpeech2040032 from "./npc-speech-2040032.js";
import npcSpeech2040033 from "./npc-speech-2040033.js";
import npcSpeech2040034 from "./npc-speech-2040034.js";
import npcSpeech2040046 from "./npc-speech-2040046.js";
import npcSpeech2040048 from "./npc-speech-2040048.js";
import npcSpeech2040050 from "./npc-speech-2040050.js";
import npcSpeech2040051 from "./npc-speech-2040051.js";
import npcSpeech2040052 from "./npc-speech-2040052.js";
import npcSpeech2041000 from "./npc-speech-2041000.js";
import npcSpeech2041001 from "./npc-speech-2041001.js";
import npcSpeech2041002 from "./npc-speech-2041002.js";
import npcSpeech2041003 from "./npc-speech-2041003.js";
import npcSpeech2041004 from "./npc-speech-2041004.js";
import npcSpeech2041005 from "./npc-speech-2041005.js";
import npcSpeech2041006 from "./npc-speech-2041006.js";
import npcSpeech2041007 from "./npc-speech-2041007.js";
import npcSpeech2041008 from "./npc-speech-2041008.js";
import npcSpeech2041009 from "./npc-speech-2041009.js";
import npcSpeech2041010 from "./npc-speech-2041010.js";
import npcSpeech2041011 from "./npc-speech-2041011.js";
import npcSpeech2041012 from "./npc-speech-2041012.js";
import npcSpeech2041013 from "./npc-speech-2041013.js";
import npcSpeech2041014 from "./npc-speech-2041014.js";
import npcSpeech2041015 from "./npc-speech-2041015.js";
import npcSpeech2041016 from "./npc-speech-2041016.js";
import npcSpeech2041018 from "./npc-speech-2041018.js";
import npcSpeech2041019 from "./npc-speech-2041019.js";
import npcSpeech2041020 from "./npc-speech-2041020.js";
import npcSpeech2041021 from "./npc-speech-2041021.js";
import npcSpeech2041022 from "./npc-speech-2041022.js";
import npcSpeech2041023 from "./npc-speech-2041023.js";
import npcSpeech2041026 from "./npc-speech-2041026.js";
import npcSpeech2041027 from "./npc-speech-2041027.js";
import npcSpeech2041029 from "./npc-speech-2041029.js";
import npcSpeech2042000 from "./npc-speech-2042000.js";
import npcSpeech2042005 from "./npc-speech-2042005.js";
import npcSpeech2043000 from "./npc-speech-2043000.js";
import npcSpeech2050000 from "./npc-speech-2050000.js";
import npcSpeech2050001 from "./npc-speech-2050001.js";
import npcSpeech2050002 from "./npc-speech-2050002.js";
import npcSpeech2050003 from "./npc-speech-2050003.js";
import npcSpeech2050004 from "./npc-speech-2050004.js";
import npcSpeech2050005 from "./npc-speech-2050005.js";
import npcSpeech2050006 from "./npc-speech-2050006.js";
import npcSpeech2050007 from "./npc-speech-2050007.js";
import npcSpeech2050008 from "./npc-speech-2050008.js";
import npcSpeech2050009 from "./npc-speech-2050009.js";
import npcSpeech2050010 from "./npc-speech-2050010.js";
import npcSpeech2050011 from "./npc-speech-2050011.js";
import npcSpeech2050012 from "./npc-speech-2050012.js";
import npcSpeech2050013 from "./npc-speech-2050013.js";
import npcSpeech2051000 from "./npc-speech-2051000.js";
import npcSpeech2051001 from "./npc-speech-2051001.js";
import npcSpeech2060002 from "./npc-speech-2060002.js";
import npcSpeech2060003 from "./npc-speech-2060003.js";
import npcSpeech2060004 from "./npc-speech-2060004.js";
import npcSpeech2060005 from "./npc-speech-2060005.js";
import npcSpeech2060006 from "./npc-speech-2060006.js";
import npcSpeech2060007 from "./npc-speech-2060007.js";
import npcSpeech2060008 from "./npc-speech-2060008.js";
import npcSpeech2060009 from "./npc-speech-2060009.js";
import npcSpeech2060100 from "./npc-speech-2060100.js";
import npcSpeech2060101 from "./npc-speech-2060101.js";
import npcSpeech2070000 from "./npc-speech-2070000.js";
import npcSpeech2070001 from "./npc-speech-2070001.js";
import npcSpeech2070002 from "./npc-speech-2070002.js";
import npcSpeech2070003 from "./npc-speech-2070003.js";
import npcSpeech2071000 from "./npc-speech-2071000.js";
import npcSpeech2071001 from "./npc-speech-2071001.js";
import npcSpeech2071002 from "./npc-speech-2071002.js";
import npcSpeech2071003 from "./npc-speech-2071003.js";
import npcSpeech2071004 from "./npc-speech-2071004.js";
import npcSpeech2071005 from "./npc-speech-2071005.js";
import npcSpeech2071006 from "./npc-speech-2071006.js";
import npcSpeech2071007 from "./npc-speech-2071007.js";
import npcSpeech2071008 from "./npc-speech-2071008.js";
import npcSpeech2071009 from "./npc-speech-2071009.js";
import npcSpeech2071010 from "./npc-speech-2071010.js";
import npcSpeech2071011 from "./npc-speech-2071011.js";
import npcSpeech2071012 from "./npc-speech-2071012.js";
import npcSpeech2071013 from "./npc-speech-2071013.js";
import npcSpeech2071014 from "./npc-speech-2071014.js";
import npcSpeech2071015 from "./npc-speech-2071015.js";
import npcSpeech2080000 from "./npc-speech-2080000.js";
import npcSpeech2080001 from "./npc-speech-2080001.js";
import npcSpeech2080002 from "./npc-speech-2080002.js";
import npcSpeech2080003 from "./npc-speech-2080003.js";
import npcSpeech2080004 from "./npc-speech-2080004.js";
import npcSpeech2080005 from "./npc-speech-2080005.js";
import npcSpeech2081000 from "./npc-speech-2081000.js";
import npcSpeech2081001 from "./npc-speech-2081001.js";
import npcSpeech2081002 from "./npc-speech-2081002.js";
import npcSpeech2081003 from "./npc-speech-2081003.js";
import npcSpeech2081004 from "./npc-speech-2081004.js";
import npcSpeech2081005 from "./npc-speech-2081005.js";
import npcSpeech2081006 from "./npc-speech-2081006.js";
import npcSpeech2081009 from "./npc-speech-2081009.js";
import npcSpeech2081012 from "./npc-speech-2081012.js";
import npcSpeech2081100 from "./npc-speech-2081100.js";
import npcSpeech2081200 from "./npc-speech-2081200.js";
import npcSpeech2081300 from "./npc-speech-2081300.js";
import npcSpeech2081400 from "./npc-speech-2081400.js";
import npcSpeech2081500 from "./npc-speech-2081500.js";
import npcSpeech2082003 from "./npc-speech-2082003.js";
import npcSpeech2090000 from "./npc-speech-2090000.js";
import npcSpeech2090001 from "./npc-speech-2090001.js";
import npcSpeech2090002 from "./npc-speech-2090002.js";
import npcSpeech2090003 from "./npc-speech-2090003.js";
import npcSpeech2090004 from "./npc-speech-2090004.js";
import npcSpeech2090005 from "./npc-speech-2090005.js";
import npcSpeech2090006 from "./npc-speech-2090006.js";
import npcSpeech2090100 from "./npc-speech-2090100.js";
import npcSpeech2090101 from "./npc-speech-2090101.js";
import npcSpeech2090102 from "./npc-speech-2090102.js";
import npcSpeech2090103 from "./npc-speech-2090103.js";
import npcSpeech2090104 from "./npc-speech-2090104.js";
import npcSpeech2091000 from "./npc-speech-2091000.js";
import npcSpeech2091001 from "./npc-speech-2091001.js";
import npcSpeech2091002 from "./npc-speech-2091002.js";
import npcSpeech2091003 from "./npc-speech-2091003.js";
import npcSpeech2091004 from "./npc-speech-2091004.js";
import npcSpeech2092000 from "./npc-speech-2092000.js";
import npcSpeech2092001 from "./npc-speech-2092001.js";
import npcSpeech2093000 from "./npc-speech-2093000.js";
import npcSpeech2093001 from "./npc-speech-2093001.js";
import npcSpeech2093002 from "./npc-speech-2093002.js";
import npcSpeech2093003 from "./npc-speech-2093003.js";
import npcSpeech2094000 from "./npc-speech-2094000.js";
import npcSpeech2095000 from "./npc-speech-2095000.js";
import npcSpeech2100000 from "./npc-speech-2100000.js";
import npcSpeech2100001 from "./npc-speech-2100001.js";
import npcSpeech2100002 from "./npc-speech-2100002.js";
import npcSpeech2100003 from "./npc-speech-2100003.js";
import npcSpeech2100004 from "./npc-speech-2100004.js";
import npcSpeech2100005 from "./npc-speech-2100005.js";
import npcSpeech2100006 from "./npc-speech-2100006.js";
import npcSpeech2100007 from "./npc-speech-2100007.js";
import npcSpeech2100008 from "./npc-speech-2100008.js";
import npcSpeech2100009 from "./npc-speech-2100009.js";
import npcSpeech2101000 from "./npc-speech-2101000.js";
import npcSpeech2101001 from "./npc-speech-2101001.js";
import npcSpeech2101002 from "./npc-speech-2101002.js";
import npcSpeech2101003 from "./npc-speech-2101003.js";
import npcSpeech2101004 from "./npc-speech-2101004.js";
import npcSpeech2101005 from "./npc-speech-2101005.js";
import npcSpeech2101006 from "./npc-speech-2101006.js";
import npcSpeech2101010 from "./npc-speech-2101010.js";
import npcSpeech2101011 from "./npc-speech-2101011.js";
import npcSpeech2101012 from "./npc-speech-2101012.js";
import npcSpeech2101013 from "./npc-speech-2101013.js";
import npcSpeech2102000 from "./npc-speech-2102000.js";
import npcSpeech2102001 from "./npc-speech-2102001.js";
import npcSpeech2102002 from "./npc-speech-2102002.js";
import npcSpeech2110000 from "./npc-speech-2110000.js";
import npcSpeech2110001 from "./npc-speech-2110001.js";
import npcSpeech2110002 from "./npc-speech-2110002.js";
import npcSpeech2110003 from "./npc-speech-2110003.js";
import npcSpeech2110004 from "./npc-speech-2110004.js";
import npcSpeech2111000 from "./npc-speech-2111000.js";
import npcSpeech2111001 from "./npc-speech-2111001.js";
import npcSpeech2111002 from "./npc-speech-2111002.js";
import npcSpeech2111003 from "./npc-speech-2111003.js";
import npcSpeech2111004 from "./npc-speech-2111004.js";
import npcSpeech2111005 from "./npc-speech-2111005.js";
import npcSpeech2111007 from "./npc-speech-2111007.js";
import npcSpeech2111008 from "./npc-speech-2111008.js";
import npcSpeech2111009 from "./npc-speech-2111009.js";
import npcSpeech2112003 from "./npc-speech-2112003.js";
import npcSpeech2112004 from "./npc-speech-2112004.js";
import npcSpeech2120003 from "./npc-speech-2120003.js";
import npcSpeech2130000 from "./npc-speech-2130000.js";
import npcSpeech2131000 from "./npc-speech-2131000.js";
import npcSpeech2131001 from "./npc-speech-2131001.js";
import npcSpeech2131002 from "./npc-speech-2131002.js";
import npcSpeech2131003 from "./npc-speech-2131003.js";
import npcSpeech2131004 from "./npc-speech-2131004.js";
import npcSpeech2131005 from "./npc-speech-2131005.js";
import npcSpeech2131006 from "./npc-speech-2131006.js";
import npcSpeech2131007 from "./npc-speech-2131007.js";
import npcSpeech2132000 from "./npc-speech-2132000.js";
import npcSpeech2132001 from "./npc-speech-2132001.js";
import npcSpeech2132003 from "./npc-speech-2132003.js";
import npcSpeech2133000 from "./npc-speech-2133000.js";
import npcSpeech2140000 from "./npc-speech-2140000.js";
import npcSpeech9000000 from "./npc-speech-9000000.js";
import npcSpeech9000007 from "./npc-speech-9000007.js";
import npcSpeech9000011 from "./npc-speech-9000011.js";
import npcSpeech9000013 from "./npc-speech-9000013.js";
import npcSpeech9000014 from "./npc-speech-9000014.js";
import npcSpeech9000034 from "./npc-speech-9000034.js";
import npcSpeech9000037 from "./npc-speech-9000037.js";
import npcSpeech9000038 from "./npc-speech-9000038.js";
import npcSpeech9030000 from "./npc-speech-9030000.js";
import npcSpeech9030100 from "./npc-speech-9030100.js";
import npcSpeech9040000 from "./npc-speech-9040000.js";
import npcSpeech9103001 from "./npc-speech-9103001.js";
import npcSpeech9110002 from "./npc-speech-9110002.js";
import npcSpeech9110003 from "./npc-speech-9110003.js";
import npcSpeech9110004 from "./npc-speech-9110004.js";
import npcSpeech9110005 from "./npc-speech-9110005.js";
import npcSpeech9110006 from "./npc-speech-9110006.js";
import npcSpeech9110007 from "./npc-speech-9110007.js";
import npcSpeech9120000 from "./npc-speech-9120000.js";
import npcSpeech9120001 from "./npc-speech-9120001.js";
import npcSpeech9120002 from "./npc-speech-9120002.js";
import npcSpeech9120003 from "./npc-speech-9120003.js";
import npcSpeech9120005 from "./npc-speech-9120005.js";
import npcSpeech9120006 from "./npc-speech-9120006.js";
import npcSpeech9120007 from "./npc-speech-9120007.js";
import npcSpeech9120008 from "./npc-speech-9120008.js";
import npcSpeech9120009 from "./npc-speech-9120009.js";
import npcSpeech9120010 from "./npc-speech-9120010.js";
import npcSpeech9120011 from "./npc-speech-9120011.js";
import npcSpeech9120012 from "./npc-speech-9120012.js";
import npcSpeech9120013 from "./npc-speech-9120013.js";
import npcSpeech9120014 from "./npc-speech-9120014.js";
import npcSpeech9120015 from "./npc-speech-9120015.js";
import npcSpeech9120016 from "./npc-speech-9120016.js";
import npcSpeech9120017 from "./npc-speech-9120017.js";
import npcSpeech9120018 from "./npc-speech-9120018.js";
import npcSpeech9120023 from "./npc-speech-9120023.js";
import npcSpeech9120100 from "./npc-speech-9120100.js";
import npcSpeech9120101 from "./npc-speech-9120101.js";
import npcSpeech9120102 from "./npc-speech-9120102.js";
import npcSpeech9120103 from "./npc-speech-9120103.js";
import npcSpeech9120200 from "./npc-speech-9120200.js";
import npcSpeech9120201 from "./npc-speech-9120201.js";
import npcSpeech9201000 from "./npc-speech-9201000.js";
import npcSpeech9201002 from "./npc-speech-9201002.js";
import npcSpeech9201004 from "./npc-speech-9201004.js";
import npcSpeech9201005 from "./npc-speech-9201005.js";
import npcSpeech9201013 from "./npc-speech-9201013.js";
import npcSpeech9201014 from "./npc-speech-9201014.js";
import npcSpeech9201015 from "./npc-speech-9201015.js";
import npcSpeech9201016 from "./npc-speech-9201016.js";
import npcSpeech9201017 from "./npc-speech-9201017.js";
import npcSpeech9201018 from "./npc-speech-9201018.js";
import npcSpeech9201019 from "./npc-speech-9201019.js";
import npcSpeech9201020 from "./npc-speech-9201020.js";
import npcSpeech9201035 from "./npc-speech-9201035.js";
import npcSpeech9201036 from "./npc-speech-9201036.js";
import npcSpeech9201037 from "./npc-speech-9201037.js";
import npcSpeech9201043 from "./npc-speech-9201043.js";
import npcSpeech9201048 from "./npc-speech-9201048.js";
import npcSpeech9201050 from "./npc-speech-9201050.js";
import npcSpeech9201051 from "./npc-speech-9201051.js";
import npcSpeech9201052 from "./npc-speech-9201052.js";
import npcSpeech9201053 from "./npc-speech-9201053.js";
import npcSpeech9201054 from "./npc-speech-9201054.js";
import npcSpeech9201055 from "./npc-speech-9201055.js";
import npcSpeech9201058 from "./npc-speech-9201058.js";
import npcSpeech9201059 from "./npc-speech-9201059.js";
import npcSpeech9201060 from "./npc-speech-9201060.js";
import npcSpeech9201061 from "./npc-speech-9201061.js";
import npcSpeech9201062 from "./npc-speech-9201062.js";
import npcSpeech9201063 from "./npc-speech-9201063.js";
import npcSpeech9201064 from "./npc-speech-9201064.js";
import npcSpeech9201065 from "./npc-speech-9201065.js";
import npcSpeech9201068 from "./npc-speech-9201068.js";
import npcSpeech9201069 from "./npc-speech-9201069.js";
import npcSpeech9201070 from "./npc-speech-9201070.js";
import npcSpeech9201081 from "./npc-speech-9201081.js";
import npcSpeech9220004 from "./npc-speech-9220004.js";
import npcSpeech9220005 from "./npc-speech-9220005.js";
import npcSpeech9220006 from "./npc-speech-9220006.js";
import npcSpeech9220016 from "./npc-speech-9220016.js";
import npcSpeech9220018 from "./npc-speech-9220018.js";
import npcSpeech9220019 from "./npc-speech-9220019.js";
import npcSpeech9270017 from "./npc-speech-9270017.js";
import npcSpeech9270018 from "./npc-speech-9270018.js";
import npcSpeech9270019 from "./npc-speech-9270019.js";
import npcSpeech9270020 from "./npc-speech-9270020.js";
import npcSpeech9270021 from "./npc-speech-9270021.js";
import npcSpeech9270022 from "./npc-speech-9270022.js";
import npcSpeech9270023 from "./npc-speech-9270023.js";
import npcSpeech9270024 from "./npc-speech-9270024.js";
import npcSpeech9270025 from "./npc-speech-9270025.js";
import npcSpeech9270026 from "./npc-speech-9270026.js";
import npcSpeech9270027 from "./npc-speech-9270027.js";
import npcSpeech9270028 from "./npc-speech-9270028.js";
import npcSpeech9270029 from "./npc-speech-9270029.js";
import npcSpeech9270030 from "./npc-speech-9270030.js";
import npcSpeech9270031 from "./npc-speech-9270031.js";
import npcSpeech9270032 from "./npc-speech-9270032.js";
import npcSpeech9270034 from "./npc-speech-9270034.js";
import npcSpeech9270036 from "./npc-speech-9270036.js";
import npcSpeech9270037 from "./npc-speech-9270037.js";
import npcSpeech9270038 from "./npc-speech-9270038.js";
import npcSpeech9270039 from "./npc-speech-9270039.js";
import npcSpeech9270042 from "./npc-speech-9270042.js";
import npcSpeech9270047 from "./npc-speech-9270047.js";
import npcSpeech9270054 from "./npc-speech-9270054.js";
import npcSpeech9270055 from "./npc-speech-9270055.js";
import npcSpeech9270056 from "./npc-speech-9270056.js";
import npcSpeech9270057 from "./npc-speech-9270057.js";
import npcSpeech9270058 from "./npc-speech-9270058.js";
import npcSpeech9270059 from "./npc-speech-9270059.js";
import npcSpeech9270060 from "./npc-speech-9270060.js";
import npcSpeech9270061 from "./npc-speech-9270061.js";
import npcSpeech9270062 from "./npc-speech-9270062.js";
import npcSpeech9270065 from "./npc-speech-9270065.js";

// batch — 自譯氣泡 — 新葉城演藝廣場(台版無源)
import npcSpeech1052116 from "./npc-speech-1052116.js";
import npcSpeech1052117 from "./npc-speech-1052117.js";
import npcSpeech1052119 from "./npc-speech-1052119.js";
import npcSpeech1052120 from "./npc-speech-1052120.js";
import npcSpeech1052121 from "./npc-speech-1052121.js";
import npcSpeech1052122 from "./npc-speech-1052122.js";
import npcSpeech1052123 from "./npc-speech-1052123.js";
import npcSpeech1052124 from "./npc-speech-1052124.js";
import npcSpeech1052125 from "./npc-speech-1052125.js";

// batch — 自譯氣泡 — 小區混合(騎士團/武陵/寵物科學家,台版無源)
import npcSpeech2081007 from "./npc-speech-2081007.js";
import npcSpeech2091005 from "./npc-speech-2091005.js";
import npcSpeech9102001 from "./npc-speech-9102001.js";

// batch — 自譯氣泡 — 瞳孔變色醫生(台版無源)
import npcSpeech9200100 from "./npc-speech-9200100.js";
import npcSpeech9200101 from "./npc-speech-9200101.js";
import npcSpeech9200102 from "./npc-speech-9200102.js";

// batch — 自譯氣泡 — 婚禮/節慶活動(台版無源)
import npcSpeech9201001 from "./npc-speech-9201001.js";
import npcSpeech9201003 from "./npc-speech-9201003.js";
import npcSpeech9201008 from "./npc-speech-9201008.js";
import npcSpeech9201012 from "./npc-speech-9201012.js";
import npcSpeech9201024 from "./npc-speech-9201024.js";
import npcSpeech9201025 from "./npc-speech-9201025.js";
import npcSpeech9201026 from "./npc-speech-9201026.js";
import npcSpeech9201027 from "./npc-speech-9201027.js";
import npcSpeech9201030 from "./npc-speech-9201030.js";
import npcSpeech9201031 from "./npc-speech-9201031.js";
import npcSpeech9201033 from "./npc-speech-9201033.js";
import npcSpeech9201034 from "./npc-speech-9201034.js";
import npcSpeech9201038 from "./npc-speech-9201038.js";
import npcSpeech9201039 from "./npc-speech-9201039.js";
import npcSpeech9201042 from "./npc-speech-9201042.js";

// batch — 自譯氣泡 — 活動/TCG/怪盜(台版無源)
import npcSpeech9201082 from "./npc-speech-9201082.js";
import npcSpeech9201083 from "./npc-speech-9201083.js";
import npcSpeech9201085 from "./npc-speech-9201085.js";
import npcSpeech9201087 from "./npc-speech-9201087.js";
import npcSpeech9201088 from "./npc-speech-9201088.js";
import npcSpeech9201089 from "./npc-speech-9201089.js";
import npcSpeech9201093 from "./npc-speech-9201093.js";
import npcSpeech9201094 from "./npc-speech-9201094.js";
import npcSpeech9201095 from "./npc-speech-9201095.js";
import npcSpeech9201097 from "./npc-speech-9201097.js";
import npcSpeech9201098 from "./npc-speech-9201098.js";
import npcSpeech9201099 from "./npc-speech-9201099.js";
import npcSpeech9201100 from "./npc-speech-9201100.js";
import npcSpeech9201101 from "./npc-speech-9201101.js";
import npcSpeech9201102 from "./npc-speech-9201102.js";

// batch — 自譯氣泡 — 雕像/傳送門/劇情(台版無源)
import npcSpeech9201118 from "./npc-speech-9201118.js";
import npcSpeech9201119 from "./npc-speech-9201119.js";
import npcSpeech9201120 from "./npc-speech-9201120.js";
import npcSpeech9201121 from "./npc-speech-9201121.js";
import npcSpeech9201122 from "./npc-speech-9201122.js";
import npcSpeech9201123 from "./npc-speech-9201123.js";
import npcSpeech9201124 from "./npc-speech-9201124.js";
import npcSpeech9201125 from "./npc-speech-9201125.js";
import npcSpeech9201126 from "./npc-speech-9201126.js";
import npcSpeech9201127 from "./npc-speech-9201127.js";
import npcSpeech9201128 from "./npc-speech-9201128.js";
import npcSpeech9201129 from "./npc-speech-9201129.js";
import npcSpeech9201130 from "./npc-speech-9201130.js";
import npcSpeech9201131 from "./npc-speech-9201131.js";
import npcSpeech9201132 from "./npc-speech-9201132.js";
import npcSpeech9201133 from "./npc-speech-9201133.js";
import npcSpeech9201135 from "./npc-speech-9201135.js";
import npcSpeech9201136 from "./npc-speech-9201136.js";
import npcSpeech9201137 from "./npc-speech-9201137.js";
import npcSpeech9201138 from "./npc-speech-9201138.js";
import npcSpeech9201142 from "./npc-speech-9201142.js";
import npcSpeech9201143 from "./npc-speech-9201143.js";

// batch — 自譯氣泡 — 聖誕活動(台版無源)
import npcSpeech9250051 from "./npc-speech-9250051.js";
import npcSpeech9250053 from "./npc-speech-9250053.js";
import npcSpeech9250054 from "./npc-speech-9250054.js";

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
  }, // batch — 全區掃描 — 台版 v113 String.wz speak verbatim
  {
    id: "npc-speech-2103",
    name: "瑪麗亞(浮動對話)",
    definition: npcSpeech2103,
  },
  {
    id: "npc-speech-10000",
    name: "皮奧(浮動對話)",
    definition: npcSpeech10000,
  },
  {
    id: "npc-speech-10200",
    name: "赫麗娜(浮動對話)",
    definition: npcSpeech10200,
  },
  {
    id: "npc-speech-10201",
    name: "漢斯(浮動對話)",
    definition: npcSpeech10201,
  },
  {
    id: "npc-speech-10202",
    name: "武術教練(浮動對話)",
    definition: npcSpeech10202,
  },
  {
    id: "npc-speech-10203",
    name: "達克魯(浮動對話)",
    definition: npcSpeech10203,
  },
  {
    id: "npc-speech-10204",
    name: "卡伊琳(浮動對話)",
    definition: npcSpeech10204,
  },
  {
    id: "npc-speech-11000",
    name: "賽德(浮動對話)",
    definition: npcSpeech11000,
  },
  {
    id: "npc-speech-11100",
    name: "露茜(浮動對話)",
    definition: npcSpeech11100,
  },
  {
    id: "npc-speech-12000",
    name: "路卡斯(浮動對話)",
    definition: npcSpeech12000,
  },
  {
    id: "npc-speech-12100",
    name: "麥加(浮動對話)",
    definition: npcSpeech12100,
  },
  {
    id: "npc-speech-12101",
    name: "瑞恩(浮動對話)",
    definition: npcSpeech12101,
  },
  {
    id: "npc-speech-20001",
    name: "白瑞德(浮動對話)",
    definition: npcSpeech20001,
  },
  {
    id: "npc-speech-20002",
    name: "比格斯(浮動對話)",
    definition: npcSpeech20002,
  },
  {
    id: "npc-speech-20100",
    name: "尤娜(浮動對話)",
    definition: npcSpeech20100,
  },
  { id: "npc-speech-21000", name: "潘(浮動對話)", definition: npcSpeech21000 },
  {
    id: "npc-speech-22000",
    name: "桑克斯(浮動對話)",
    definition: npcSpeech22000,
  },
  {
    id: "npc-speech-1012107",
    name: "猶塔(浮動對話)",
    definition: npcSpeech1012107,
  },
  {
    id: "npc-speech-1012110",
    name: "小安(浮動對話)",
    definition: npcSpeech1012110,
  },
  {
    id: "npc-speech-1022006",
    name: "溫斯頓　(浮動對話)",
    definition: npcSpeech1022006,
  },
  {
    id: "npc-speech-1032103",
    name: "艾摩斯(浮動對話)",
    definition: npcSpeech1032103,
  },
  {
    id: "npc-speech-1032105",
    name: "艾斯達(浮動對話)",
    definition: npcSpeech1032105,
  },
  {
    id: "npc-speech-1032112",
    name: "說話的樹(浮動對話)",
    definition: npcSpeech1032112,
  },
  {
    id: "npc-speech-1040000",
    name: "魯克(浮動對話)",
    definition: npcSpeech1040000,
  },
  {
    id: "npc-speech-1040001",
    name: "麥克(浮動對話)",
    definition: npcSpeech1040001,
  },
  {
    id: "npc-speech-1040002",
    name: "潘喜(浮動對話)",
    definition: npcSpeech1040002,
  },
  {
    id: "npc-speech-1052104",
    name: "杜卡斯(浮動對話)",
    definition: npcSpeech1052104,
  },
  {
    id: "npc-speech-1061000",
    name: "克利斯拉瑪(浮動對話)",
    definition: npcSpeech1061000,
  },
  {
    id: "npc-speech-1061001",
    name: "24小時 排擋(浮動對話)",
    definition: npcSpeech1061001,
  },
  {
    id: "npc-speech-1061002",
    name: "豪素夫(浮動對話)",
    definition: npcSpeech1061002,
  },
  {
    id: "npc-speech-1061003",
    name: "泰實夫(浮動對話)",
    definition: npcSpeech1061003,
  },
  {
    id: "npc-speech-1061004",
    name: "洛尼(浮動對話)",
    definition: npcSpeech1061004,
  },
  {
    id: "npc-speech-1061005",
    name: "薩比特拉瑪(浮動對話)",
    definition: npcSpeech1061005,
  },
  {
    id: "npc-speech-1061008",
    name: "倉庫吳老闆(浮動對話)",
    definition: npcSpeech1061008,
  },
  {
    id: "npc-speech-1061011",
    name: "記憶者(浮動對話)",
    definition: npcSpeech1061011,
  },
  {
    id: "npc-speech-1061012",
    name: "無意義存在者(浮動對話)",
    definition: npcSpeech1061012,
  },
  {
    id: "npc-speech-1061013",
    name: "葛溫(浮動對話)",
    definition: npcSpeech1061013,
  },
  {
    id: "npc-speech-1061014",
    name: "武英(浮動對話)",
    definition: npcSpeech1061014,
  },
  {
    id: "npc-speech-1061016",
    name: "可疑男子(浮動對話)",
    definition: npcSpeech1061016,
  },
  {
    id: "npc-speech-1061019",
    name: "日誌(浮動對話)",
    definition: npcSpeech1061019,
  },
  {
    id: "npc-speech-1061100",
    name: "旅館服務員(浮動對話)",
    definition: npcSpeech1061100,
  },
  {
    id: "npc-speech-1072000",
    name: "劍士轉職教官(浮動對話)",
    definition: npcSpeech1072000,
  },
  {
    id: "npc-speech-1072001",
    name: "法師轉職教官(浮動對話)",
    definition: npcSpeech1072001,
  },
  {
    id: "npc-speech-1072002",
    name: "弓箭手轉職教官(浮動對話)",
    definition: npcSpeech1072002,
  },
  {
    id: "npc-speech-1072003",
    name: "盜賊轉職教官(浮動對話)",
    definition: npcSpeech1072003,
  },
  {
    id: "npc-speech-1072004",
    name: "劍士轉職教官(浮動對話)",
    definition: npcSpeech1072004,
  },
  {
    id: "npc-speech-1072005",
    name: "法師轉職教官(浮動對話)",
    definition: npcSpeech1072005,
  },
  {
    id: "npc-speech-1072006",
    name: "弓箭手轉職教官(浮動對話)",
    definition: npcSpeech1072006,
  },
  {
    id: "npc-speech-1072007",
    name: "盜賊轉職教官(浮動對話)",
    definition: npcSpeech1072007,
  },
  {
    id: "npc-speech-1072008",
    name: "卡伊琳(浮動對話)",
    definition: npcSpeech1072008,
  },
  {
    id: "npc-speech-1081000",
    name: "拜倫(浮動對話)",
    definition: npcSpeech1081000,
  },
  {
    id: "npc-speech-1081001",
    name: "派申(浮動對話)",
    definition: npcSpeech1081001,
  },
  {
    id: "npc-speech-1081100",
    name: "麗爾(浮動對話)",
    definition: npcSpeech1081100,
  },
  {
    id: "npc-speech-1081102",
    name: "拉爾(浮動對話)",
    definition: npcSpeech1081102,
  },
  {
    id: "npc-speech-1090000",
    name: "卡伊琳(浮動對話)",
    definition: npcSpeech1090000,
  },
  {
    id: "npc-speech-1091000",
    name: "摩根(浮動對話)",
    definition: npcSpeech1091000,
  },
  {
    id: "npc-speech-1091001",
    name: "羅德斯(浮動對話)",
    definition: npcSpeech1091001,
  },
  {
    id: "npc-speech-1091002",
    name: "蓋利(浮動對話)",
    definition: npcSpeech1091002,
  },
  {
    id: "npc-speech-1091003",
    name: "謝米歐(浮動對話)",
    definition: npcSpeech1091003,
  },
  {
    id: "npc-speech-1091004",
    name: "守財奴(浮動對話)",
    definition: npcSpeech1091004,
  },
  {
    id: "npc-speech-1092000",
    name: "湯寶寶(浮動對話)",
    definition: npcSpeech1092000,
  },
  {
    id: "npc-speech-1092001",
    name: "寶妮(浮動對話)",
    definition: npcSpeech1092001,
  },
  {
    id: "npc-speech-1092002",
    name: "貝恩(浮動對話)",
    definition: npcSpeech1092002,
  },
  {
    id: "npc-speech-1092004",
    name: "瞌睡蟲(浮動對話)",
    definition: npcSpeech1092004,
  },
  {
    id: "npc-speech-1092006",
    name: "黑巴克(浮動對話)",
    definition: npcSpeech1092006,
  },
  {
    id: "npc-speech-1092007",
    name: "盲俠(浮動對話)",
    definition: npcSpeech1092007,
  },
  {
    id: "npc-speech-1092008",
    name: "萬人迷(浮動對話)",
    definition: npcSpeech1092008,
  },
  {
    id: "npc-speech-1092009",
    name: "麗德(浮動對話)",
    definition: npcSpeech1092009,
  },
  {
    id: "npc-speech-1092010",
    name: "傑克(浮動對話)",
    definition: npcSpeech1092010,
  },
  {
    id: "npc-speech-1092011",
    name: "巴勒圖(浮動對話)",
    definition: npcSpeech1092011,
  },
  {
    id: "npc-speech-1092012",
    name: "老學者(浮動對話)",
    definition: npcSpeech1092012,
  },
  {
    id: "npc-speech-1092013",
    name: "布希(浮動對話)",
    definition: npcSpeech1092013,
  },
  {
    id: "npc-speech-1092015",
    name: "淨水器(浮動對話)",
    definition: npcSpeech1092015,
  },
  {
    id: "npc-speech-1092019",
    name: "喬納森(浮動對話)",
    definition: npcSpeech1092019,
  },
  {
    id: "npc-speech-1093000",
    name: "娃娃(浮動對話)",
    definition: npcSpeech1093000,
  },
  {
    id: "npc-speech-1094000",
    name: "巴爾特(浮動對話)",
    definition: npcSpeech1094000,
  },
  {
    id: "npc-speech-1094001",
    name: "安培爾(浮動對話)",
    definition: npcSpeech1094001,
  },
  {
    id: "npc-speech-1095000",
    name: "萬人迷(浮動對話)",
    definition: npcSpeech1095000,
  },
  {
    id: "npc-speech-1100008",
    name: "奇盧(浮動對話)",
    definition: npcSpeech1100008,
  },
  {
    id: "npc-speech-1103000",
    name: "優納米斯(浮動對話)",
    definition: npcSpeech1103000,
  },
  {
    id: "npc-speech-1300000",
    name: "菇菇國王(浮動對話)",
    definition: npcSpeech1300000,
  },
  {
    id: "npc-speech-1300003",
    name: "樹木大臣(浮動對話)",
    definition: npcSpeech1300003,
  },
  {
    id: "npc-speech-1300005",
    name: "警衛隊長(浮動對話)",
    definition: npcSpeech1300005,
  },
  {
    id: "npc-speech-1300007",
    name: "思卡斯(浮動對話)",
    definition: npcSpeech1300007,
  },
  {
    id: "npc-speech-1301000",
    name: "道勒(浮動對話)",
    definition: npcSpeech1301000,
  },
  {
    id: "npc-speech-2001000",
    name: "克里夫(浮動對話)",
    definition: npcSpeech2001000,
  },
  {
    id: "npc-speech-2001001",
    name: "樹枝雪人(浮動對話)",
    definition: npcSpeech2001001,
  },
  {
    id: "npc-speech-2001002",
    name: "罐頭雪人(浮動對話)",
    definition: npcSpeech2001002,
  },
  {
    id: "npc-speech-2001003",
    name: "草帽雪人(浮動對話)",
    definition: npcSpeech2001003,
  },
  {
    id: "npc-speech-2001004",
    name: "圍巾雪人(浮動對話)",
    definition: npcSpeech2001004,
  },
  {
    id: "npc-speech-2002000",
    name: "魯皮(浮動對話)",
    definition: npcSpeech2002000,
  },
  {
    id: "npc-speech-2002001",
    name: "魯迪(浮動對話)",
    definition: npcSpeech2002001,
  },
  {
    id: "npc-speech-2002002",
    name: "托勒(浮動對話)",
    definition: npcSpeech2002002,
  },
  {
    id: "npc-speech-2010000",
    name: "查里中士(浮動對話)",
    definition: npcSpeech2010000,
  },
  {
    id: "npc-speech-2010001",
    name: "美髮師米努(浮動對話)",
    definition: npcSpeech2010001,
  },
  {
    id: "npc-speech-2010002",
    name: "院長佛蘭斯(浮動對話)",
    definition: npcSpeech2010002,
  },
  {
    id: "npc-speech-2010003",
    name: "奈夫(浮動對話)",
    definition: npcSpeech2010003,
  },
  {
    id: "npc-speech-2010004",
    name: "未散 中等兵(浮動對話)",
    definition: npcSpeech2010004,
  },
  {
    id: "npc-speech-2010005",
    name: "導遊修莉(浮動對話)",
    definition: npcSpeech2010005,
  },
  {
    id: "npc-speech-2010006",
    name: "倉庫老闆丁妮(浮動對話)",
    definition: npcSpeech2010006,
  },
  {
    id: "npc-speech-2010007",
    name: "海拉格(浮動對話)",
    definition: npcSpeech2010007,
  },
  {
    id: "npc-speech-2010008",
    name: "蕾雅(浮動對話)",
    definition: npcSpeech2010008,
  },
  {
    id: "npc-speech-2010009",
    name: "雷娜里歐(浮動對話)",
    definition: npcSpeech2010009,
  },
  {
    id: "npc-speech-2012000",
    name: "售票員(浮動對話)",
    definition: npcSpeech2012000,
  },
  {
    id: "npc-speech-2012001",
    name: "售票員(浮動對話)",
    definition: npcSpeech2012001,
  },
  {
    id: "npc-speech-2012002",
    name: "船員 阿霖(浮動對話)",
    definition: npcSpeech2012002,
  },
  {
    id: "npc-speech-2012003",
    name: "妖精 娜麗(浮動對話)",
    definition: npcSpeech2012003,
  },
  {
    id: "npc-speech-2012004",
    name: "妖精 諾麗(浮動對話)",
    definition: npcSpeech2012004,
  },
  {
    id: "npc-speech-2012005",
    name: "妖精 易多(浮動對話)",
    definition: npcSpeech2012005,
  },
  {
    id: "npc-speech-2012006",
    name: "站台服務員(浮動對話)",
    definition: npcSpeech2012006,
  },
  {
    id: "npc-speech-2012007",
    name: "利納斯(浮動對話)",
    definition: npcSpeech2012007,
  },
  {
    id: "npc-speech-2012008",
    name: "羅米(浮動對話)",
    definition: npcSpeech2012008,
  },
  {
    id: "npc-speech-2012009",
    name: "助手 莉茲(浮動對話)",
    definition: npcSpeech2012009,
  },
  {
    id: "npc-speech-2012010",
    name: "管家 艾瑪(浮動對話)",
    definition: npcSpeech2012010,
  },
  {
    id: "npc-speech-2012011",
    name: "妖精 克莉爾(浮動對話)",
    definition: npcSpeech2012011,
  },
  {
    id: "npc-speech-2012012",
    name: "麗莎(浮動對話)",
    definition: npcSpeech2012012,
  },
  {
    id: "npc-speech-2012013",
    name: "剪票員(浮動對話)",
    definition: npcSpeech2012013,
  },
  {
    id: "npc-speech-2012017",
    name: "秀茲(浮動對話)",
    definition: npcSpeech2012017,
  },
  {
    id: "npc-speech-2012018",
    name: "艾利遜(浮動對話)",
    definition: npcSpeech2012018,
  },
  {
    id: "npc-speech-2012019",
    name: "波達(浮動對話)",
    definition: npcSpeech2012019,
  },
  {
    id: "npc-speech-2012020",
    name: "阿爾馮絲小綠(浮動對話)",
    definition: npcSpeech2012020,
  },
  {
    id: "npc-speech-2012021",
    name: "拉米奇(浮動對話)",
    definition: npcSpeech2012021,
  },
  {
    id: "npc-speech-2012024",
    name: "依葛內特(浮動對話)",
    definition: npcSpeech2012024,
  },
  {
    id: "npc-speech-2012025",
    name: "杰拉斯(浮動對話)",
    definition: npcSpeech2012025,
  },
  {
    id: "npc-speech-2012026",
    name: "艾利傑(浮動對話)",
    definition: npcSpeech2012026,
  },
  {
    id: "npc-speech-2013000",
    name: "溫莉(浮動對話)",
    definition: npcSpeech2013000,
  },
  {
    id: "npc-speech-2020000",
    name: "伯堅(浮動對話)",
    definition: npcSpeech2020000,
  },
  {
    id: "npc-speech-2020001",
    name: "斯考特(浮動對話)",
    definition: npcSpeech2020001,
  },
  {
    id: "npc-speech-2020002",
    name: "高登(浮動對話)",
    definition: npcSpeech2020002,
  },
  {
    id: "npc-speech-2020003",
    name: "珀斯上尉(浮動對話)",
    definition: npcSpeech2020003,
  },
  {
    id: "npc-speech-2020004",
    name: "倉庫武老闆(浮動對話)",
    definition: npcSpeech2020004,
  },
  {
    id: "npc-speech-2020005",
    name: "亞凱斯特(浮動對話)",
    definition: npcSpeech2020005,
  },
  {
    id: "npc-speech-2020006",
    name: "杰德(浮動對話)",
    definition: npcSpeech2020006,
  },
  {
    id: "npc-speech-2020007",
    name: "史卡圖勒(浮動對話)",
    definition: npcSpeech2020007,
  },
  {
    id: "npc-speech-2020008",
    name: "泰勒斯(浮動對話)",
    definition: npcSpeech2020008,
  },
  {
    id: "npc-speech-2020009",
    name: "羅貝亞(浮動對話)",
    definition: npcSpeech2020009,
  },
  {
    id: "npc-speech-2020010",
    name: "蕾妮(浮動對話)",
    definition: npcSpeech2020010,
  },
  {
    id: "npc-speech-2020011",
    name: "阿里可(浮動對話)",
    definition: npcSpeech2020011,
  },
  {
    id: "npc-speech-2020013",
    name: "佩特勞(浮動對話)",
    definition: npcSpeech2020013,
  },
  {
    id: "npc-speech-2022000",
    name: "盧米(浮動對話)",
    definition: npcSpeech2022000,
  },
  {
    id: "npc-speech-2022001",
    name: "哈娜(浮動對話)",
    definition: npcSpeech2022001,
  },
  {
    id: "npc-speech-2022002",
    name: "巴倫(浮動對話)",
    definition: npcSpeech2022002,
  },
  {
    id: "npc-speech-2022003",
    name: "邪摩斯(浮動對話)",
    definition: npcSpeech2022003,
  },
  {
    id: "npc-speech-2030000",
    name: "傑夫(浮動對話)",
    definition: npcSpeech2030000,
  },
  {
    id: "npc-speech-2030001",
    name: "巴伯下士(浮動對話)",
    definition: npcSpeech2030001,
  },
  {
    id: "npc-speech-2030002",
    name: "伊吉上等兵(浮動對話)",
    definition: npcSpeech2030002,
  },
  {
    id: "npc-speech-2030008",
    name: "阿杜比斯(浮動對話)",
    definition: npcSpeech2030008,
  },
  {
    id: "npc-speech-2030009",
    name: "格里巴(浮動對話)",
    definition: npcSpeech2030009,
  },
  {
    id: "npc-speech-2030012",
    name: "豪克(浮動對話)",
    definition: npcSpeech2030012,
  },
  {
    id: "npc-speech-2030013",
    name: "阿杜比斯(浮動對話)",
    definition: npcSpeech2030013,
  },
  {
    id: "npc-speech-2032000",
    name: "助手(浮動對話)",
    definition: npcSpeech2032000,
  },
  {
    id: "npc-speech-2032001",
    name: "史菲魯納(浮動對話)",
    definition: npcSpeech2032001,
  },
  {
    id: "npc-speech-2040000",
    name: "車掌(浮動對話)",
    definition: npcSpeech2040000,
  },
  {
    id: "npc-speech-2040001",
    name: "玩具士兵-迪布(浮動對話)",
    definition: npcSpeech2040001,
  },
  {
    id: "npc-speech-2040002",
    name: "玩具士兵-果伸(浮動對話)",
    definition: npcSpeech2040002,
  },
  {
    id: "npc-speech-2040003",
    name: "曾助教(浮動對話)",
    definition: npcSpeech2040003,
  },
  {
    id: "npc-speech-2040004",
    name: "不倒翁能手1(浮動對話)",
    definition: npcSpeech2040004,
  },
  {
    id: "npc-speech-2040005",
    name: "不倒翁能手2(浮動對話)",
    definition: npcSpeech2040005,
  },
  {
    id: "npc-speech-2040006",
    name: "不倒翁能手3(浮動對話)",
    definition: npcSpeech2040006,
  },
  {
    id: "npc-speech-2040007",
    name: "不倒翁能手4(浮動對話)",
    definition: npcSpeech2040007,
  },
  {
    id: "npc-speech-2040008",
    name: "不倒翁能手5(浮動對話)",
    definition: npcSpeech2040008,
  },
  {
    id: "npc-speech-2040009",
    name: "不倒翁能手6(浮動對話)",
    definition: npcSpeech2040009,
  },
  {
    id: "npc-speech-2040010",
    name: "不倒翁能手7(浮動對話)",
    definition: npcSpeech2040010,
  },
  {
    id: "npc-speech-2040011",
    name: "不倒翁能手8(浮動對話)",
    definition: npcSpeech2040011,
  },
  {
    id: "npc-speech-2040012",
    name: "不倒翁能手9(浮動對話)",
    definition: npcSpeech2040012,
  },
  {
    id: "npc-speech-2040013",
    name: "不倒翁能手10(浮動對話)",
    definition: npcSpeech2040013,
  },
  {
    id: "npc-speech-2040014",
    name: "琪高(浮動對話)",
    definition: npcSpeech2040014,
  },
  {
    id: "npc-speech-2040015",
    name: "廠長卡霍(浮動對話)",
    definition: npcSpeech2040015,
  },
  {
    id: "npc-speech-2040016",
    name: "派伊(浮動對話)",
    definition: npcSpeech2040016,
  },
  {
    id: "npc-speech-2040017",
    name: "綠虎戰士－格林(浮動對話)",
    definition: npcSpeech2040017,
  },
  {
    id: "npc-speech-2040018",
    name: "黑豹戰士－布拉克(浮動對話)",
    definition: npcSpeech2040018,
  },
  {
    id: "npc-speech-2040019",
    name: "艾伯(浮動對話)",
    definition: npcSpeech2040019,
  },
  {
    id: "npc-speech-2040020",
    name: "吉羅根(浮動對話)",
    definition: npcSpeech2040020,
  },
  {
    id: "npc-speech-2040021",
    name: "蓓依(浮動對話)",
    definition: npcSpeech2040021,
  },
  {
    id: "npc-speech-2040022",
    name: "萊多(浮動對話)",
    definition: npcSpeech2040022,
  },
  {
    id: "npc-speech-2040023",
    name: "迷路的士兵(浮動對話)",
    definition: npcSpeech2040023,
  },
  {
    id: "npc-speech-2040029",
    name: "掛鐘(浮動對話)",
    definition: npcSpeech2040029,
  },
  {
    id: "npc-speech-2040030",
    name: "小精靈(浮動對話)",
    definition: npcSpeech2040030,
  },
  {
    id: "npc-speech-2040032",
    name: "寵物訓練師羽波(浮動對話)",
    definition: npcSpeech2040032,
  },
  {
    id: "npc-speech-2040033",
    name: "寵物訓練師尼爾(浮動對話)",
    definition: npcSpeech2040033,
  },
  {
    id: "npc-speech-2040034",
    name: "標示牌(浮動對話)",
    definition: npcSpeech2040034,
  },
  {
    id: "npc-speech-2040046",
    name: "哈利(浮動對話)",
    definition: npcSpeech2040046,
  },
  {
    id: "npc-speech-2040048",
    name: "旅遊嚮導娜娜(浮動對話)",
    definition: npcSpeech2040048,
  },
  {
    id: "npc-speech-2040050",
    name: "流浪煉金術師(浮動對話)",
    definition: npcSpeech2040050,
  },
  {
    id: "npc-speech-2040051",
    name: "托利(浮動對話)",
    definition: npcSpeech2040051,
  },
  {
    id: "npc-speech-2040052",
    name: "圖書館員 懷玆(浮動對話)",
    definition: npcSpeech2040052,
  },
  {
    id: "npc-speech-2041000",
    name: "剪票員(浮動對話)",
    definition: npcSpeech2041000,
  },
  {
    id: "npc-speech-2041001",
    name: "船員 阿霖(浮動對話)",
    definition: npcSpeech2041001,
  },
  {
    id: "npc-speech-2041002",
    name: "海德(浮動對話)",
    definition: npcSpeech2041002,
  },
  {
    id: "npc-speech-2041003",
    name: "咪魯(浮動對話)",
    definition: npcSpeech2041003,
  },
  {
    id: "npc-speech-2041004",
    name: "馬賽爾(浮動對話)",
    definition: npcSpeech2041004,
  },
  {
    id: "npc-speech-2041005",
    name: "奈咪(浮動對話)",
    definition: npcSpeech2041005,
  },
  {
    id: "npc-speech-2041006",
    name: "米斯級(浮動對話)",
    definition: npcSpeech2041006,
  },
  {
    id: "npc-speech-2041007",
    name: "米努(浮動對話)",
    definition: npcSpeech2041007,
  },
  {
    id: "npc-speech-2041008",
    name: "倉庫之地 賽飛(浮動對話)",
    definition: npcSpeech2041008,
  },
  {
    id: "npc-speech-2041009",
    name: "咪尼(浮動對話)",
    definition: npcSpeech2041009,
  },
  {
    id: "npc-speech-2041010",
    name: "艾兒(浮動對話)",
    definition: npcSpeech2041010,
  },
  {
    id: "npc-speech-2041011",
    name: "黃熊戰士－依愛羅(浮動對話)",
    definition: npcSpeech2041011,
  },
  {
    id: "npc-speech-2041012",
    name: "粉狼戰士－濱琪(浮動對話)",
    definition: npcSpeech2041012,
  },
  {
    id: "npc-speech-2041013",
    name: "吉納(浮動對話)",
    definition: npcSpeech2041013,
  },
  {
    id: "npc-speech-2041014",
    name: "菲特利沙(浮動對話)",
    definition: npcSpeech2041014,
  },
  {
    id: "npc-speech-2041015",
    name: "柯林(浮動對話)",
    definition: npcSpeech2041015,
  },
  {
    id: "npc-speech-2041016",
    name: "彌爾格(浮動對話)",
    definition: npcSpeech2041016,
  },
  {
    id: "npc-speech-2041018",
    name: "組裝工 漢斯(浮動對話)",
    definition: npcSpeech2041018,
  },
  {
    id: "npc-speech-2041019",
    name: "修理工 洛基(浮動對話)",
    definition: npcSpeech2041019,
  },
  {
    id: "npc-speech-2041020",
    name: "機械工 麥克(浮動對話)",
    definition: npcSpeech2041020,
  },
  {
    id: "npc-speech-2041021",
    name: "皮耶魯先生(浮動對話)",
    definition: npcSpeech2041021,
  },
  {
    id: "npc-speech-2041022",
    name: "輔助官 提根(浮動對話)",
    definition: npcSpeech2041022,
  },
  {
    id: "npc-speech-2041023",
    name: "福樂(浮動對話)",
    definition: npcSpeech2041023,
  },
  {
    id: "npc-speech-2041026",
    name: "幽靈獵人 巴柏(浮動對話)",
    definition: npcSpeech2041026,
  },
  {
    id: "npc-speech-2041027",
    name: "蒐集狂麥森(浮動對話)",
    definition: npcSpeech2041027,
  },
  {
    id: "npc-speech-2041029",
    name: "可玲(浮動對話)",
    definition: npcSpeech2041029,
  },
  {
    id: "npc-speech-2042000",
    name: "休菲凱曼(浮動對話)",
    definition: npcSpeech2042000,
  },
  {
    id: "npc-speech-2042005",
    name: "休菲凱曼(浮動對話)",
    definition: npcSpeech2042005,
  },
  {
    id: "npc-speech-2043000",
    name: "拉圖斯(浮動對話)",
    definition: npcSpeech2043000,
  },
  {
    id: "npc-speech-2050000",
    name: "馬溫廷(浮動對話)",
    definition: npcSpeech2050000,
  },
  {
    id: "npc-speech-2050001",
    name: "金博士(浮動對話)",
    definition: npcSpeech2050001,
  },
  {
    id: "npc-speech-2050002",
    name: "外星人葛雷(浮動對話)",
    definition: npcSpeech2050002,
  },
  {
    id: "npc-speech-2050003",
    name: "史貝森(浮動對話)",
    definition: npcSpeech2050003,
  },
  {
    id: "npc-speech-2050004",
    name: "倉庫之地 庫保(浮動對話)",
    definition: npcSpeech2050004,
  },
  {
    id: "npc-speech-2050005",
    name: "鐵子(浮動對話)",
    definition: npcSpeech2050005,
  },
  {
    id: "npc-speech-2050006",
    name: "勳兒(浮動對話)",
    definition: npcSpeech2050006,
  },
  {
    id: "npc-speech-2050007",
    name: "健兒(浮動對話)",
    definition: npcSpeech2050007,
  },
  {
    id: "npc-speech-2050008",
    name: "麥斯特將軍(浮動對話)",
    definition: npcSpeech2050008,
  },
  {
    id: "npc-speech-2050009",
    name: "副士官-麥丁(浮動對話)",
    definition: npcSpeech2050009,
  },
  {
    id: "npc-speech-2050010",
    name: "醫務兵-萊斯(浮動對話)",
    definition: npcSpeech2050010,
  },
  {
    id: "npc-speech-2050011",
    name: "士兵克賓(浮動對話)",
    definition: npcSpeech2050011,
  },
  {
    id: "npc-speech-2050012",
    name: "祕密幹員(浮動對話)",
    definition: npcSpeech2050012,
  },
  {
    id: "npc-speech-2050013",
    name: "波特(浮動對話)",
    definition: npcSpeech2050013,
  },
  {
    id: "npc-speech-2051000",
    name: "派特(浮動對話)",
    definition: npcSpeech2051000,
  },
  {
    id: "npc-speech-2051001",
    name: "凱(浮動對話)",
    definition: npcSpeech2051001,
  },
  {
    id: "npc-speech-2060002",
    name: "太公(浮動對話)",
    definition: npcSpeech2060002,
  },
  {
    id: "npc-speech-2060003",
    name: "艾里亞斯(浮動對話)",
    definition: npcSpeech2060003,
  },
  {
    id: "npc-speech-2060004",
    name: "安納斯(浮動對話)",
    definition: npcSpeech2060004,
  },
  {
    id: "npc-speech-2060005",
    name: "坎特(浮動對話)",
    definition: npcSpeech2060005,
  },
  {
    id: "npc-speech-2060006",
    name: "妙斯(浮動對話)",
    definition: npcSpeech2060006,
  },
  {
    id: "npc-speech-2060007",
    name: "卡利(浮動對話)",
    definition: npcSpeech2060007,
  },
  {
    id: "npc-speech-2060008",
    name: "倉庫管理員傑拉德(浮動對話)",
    definition: npcSpeech2060008,
  },
  {
    id: "npc-speech-2060009",
    name: "海豚 計程車(浮動對話)",
    definition: npcSpeech2060009,
  },
  {
    id: "npc-speech-2060100",
    name: "卡勒塔(浮動對話)",
    definition: npcSpeech2060100,
  },
  {
    id: "npc-speech-2060101",
    name: "探險隊長 坦克(浮動對話)",
    definition: npcSpeech2060101,
  },
  {
    id: "npc-speech-2070000",
    name: "倉庫 魯老闆(浮動對話)",
    definition: npcSpeech2070000,
  },
  {
    id: "npc-speech-2070001",
    name: "雜貨商人 芭德阿姨(浮動對話)",
    definition: npcSpeech2070001,
  },
  {
    id: "npc-speech-2070002",
    name: "武器商人 墨鐵(浮動對話)",
    definition: npcSpeech2070002,
  },
  {
    id: "npc-speech-2070003",
    name: "防具商人 石鐵(浮動對話)",
    definition: npcSpeech2070003,
  },
  {
    id: "npc-speech-2071000",
    name: "朴大爺(浮動對話)",
    definition: npcSpeech2071000,
  },
  {
    id: "npc-speech-2071001",
    name: "興夫(浮動對話)",
    definition: npcSpeech2071001,
  },
  {
    id: "npc-speech-2071002",
    name: "樂夫(浮動對話)",
    definition: npcSpeech2071002,
  },
  {
    id: "npc-speech-2071003",
    name: "七南(浮動對話)",
    definition: npcSpeech2071003,
  },
  {
    id: "npc-speech-2071004",
    name: "小荳(浮動對話)",
    definition: npcSpeech2071004,
  },
  {
    id: "npc-speech-2071005",
    name: "七誠(浮動對話)",
    definition: npcSpeech2071005,
  },
  {
    id: "npc-speech-2071006",
    name: "燕子(浮動對話)",
    definition: npcSpeech2071006,
  },
  {
    id: "npc-speech-2071007",
    name: "蓮婆婆(浮動對話)",
    definition: npcSpeech2071007,
  },
  {
    id: "npc-speech-2071008",
    name: "小日(浮動對話)",
    definition: npcSpeech2071008,
  },
  {
    id: "npc-speech-2071009",
    name: "沈師銘(浮動對話)",
    definition: npcSpeech2071009,
  },
  {
    id: "npc-speech-2071010",
    name: "山神(浮動對話)",
    definition: npcSpeech2071010,
  },
  {
    id: "npc-speech-2071011",
    name: "樵夫(浮動對話)",
    definition: npcSpeech2071011,
  },
  {
    id: "npc-speech-2071012",
    name: "似曾相識的女子(浮動對話)",
    definition: npcSpeech2071012,
  },
  {
    id: "npc-speech-2071013",
    name: "黃色鬼怪(浮動對話)",
    definition: npcSpeech2071013,
  },
  {
    id: "npc-speech-2071014",
    name: "藍色鬼怪(浮動對話)",
    definition: npcSpeech2071014,
  },
  {
    id: "npc-speech-2071015",
    name: "綠色鬼怪(浮動對話)",
    definition: npcSpeech2071015,
  },
  {
    id: "npc-speech-2080000",
    name: "摩斯(浮動對話)",
    definition: npcSpeech2080000,
  },
  {
    id: "npc-speech-2080001",
    name: "史萊(浮動對話)",
    definition: npcSpeech2080001,
  },
  {
    id: "npc-speech-2080002",
    name: "馬克斯(浮動對話)",
    definition: npcSpeech2080002,
  },
  {
    id: "npc-speech-2080003",
    name: "諾蔓(浮動對話)",
    definition: npcSpeech2080003,
  },
  {
    id: "npc-speech-2080004",
    name: "馬蒂(浮動對話)",
    definition: npcSpeech2080004,
  },
  {
    id: "npc-speech-2080005",
    name: "寇斯庫(浮動對話)",
    definition: npcSpeech2080005,
  },
  {
    id: "npc-speech-2081000",
    name: "村長塔塔曼(浮動對話)",
    definition: npcSpeech2081000,
  },
  {
    id: "npc-speech-2081001",
    name: "庫摩(浮動對話)",
    definition: npcSpeech2081001,
  },
  {
    id: "npc-speech-2081002",
    name: "依托(浮動對話)",
    definition: npcSpeech2081002,
  },
  {
    id: "npc-speech-2081003",
    name: "亞可(浮動對話)",
    definition: npcSpeech2081003,
  },
  {
    id: "npc-speech-2081004",
    name: "潘姆(浮動對話)",
    definition: npcSpeech2081004,
  },
  {
    id: "npc-speech-2081005",
    name: "卡羅賓(浮動對話)",
    definition: npcSpeech2081005,
  },
  {
    id: "npc-speech-2081006",
    name: "摩伊拉(浮動對話)",
    definition: npcSpeech2081006,
  },
  {
    id: "npc-speech-2081009",
    name: "穆斯(浮動對話)",
    definition: npcSpeech2081009,
  },
  {
    id: "npc-speech-2081012",
    name: "尼克斯(浮動對話)",
    definition: npcSpeech2081012,
  },
  {
    id: "npc-speech-2081100",
    name: "漢摩尼亞(浮動對話)",
    definition: npcSpeech2081100,
  },
  {
    id: "npc-speech-2081200",
    name: "葛雷托(浮動對話)",
    definition: npcSpeech2081200,
  },
  {
    id: "npc-speech-2081300",
    name: "瑞吉爾(浮動對話)",
    definition: npcSpeech2081300,
  },
  {
    id: "npc-speech-2081400",
    name: "海倫(浮動對話)",
    definition: npcSpeech2081400,
  },
  {
    id: "npc-speech-2081500",
    name: "薩穆埃爾(浮動對話)",
    definition: npcSpeech2081500,
  },
  {
    id: "npc-speech-2082003",
    name: "克隆(浮動對話)",
    definition: npcSpeech2082003,
  },
  {
    id: "npc-speech-2090000",
    name: "潘大爺(浮動對話)",
    definition: npcSpeech2090000,
  },
  {
    id: "npc-speech-2090001",
    name: "空公(浮動對話)",
    definition: npcSpeech2090001,
  },
  {
    id: "npc-speech-2090002",
    name: "比德元(浮動對話)",
    definition: npcSpeech2090002,
  },
  {
    id: "npc-speech-2090003",
    name: "達淑(浮動對話)",
    definition: npcSpeech2090003,
  },
  {
    id: "npc-speech-2090004",
    name: "桃醫仙(浮動對話)",
    definition: npcSpeech2090004,
  },
  {
    id: "npc-speech-2090005",
    name: "鶴(浮動對話)",
    definition: npcSpeech2090005,
  },
  {
    id: "npc-speech-2090006",
    name: "拉雅(浮動對話)",
    definition: npcSpeech2090006,
  },
  {
    id: "npc-speech-2090100",
    name: "路歐老伯(浮動對話)",
    definition: npcSpeech2090100,
  },
  {
    id: "npc-speech-2090101",
    name: "莉莉秀秀(浮動對話)",
    definition: npcSpeech2090101,
  },
  {
    id: "npc-speech-2090102",
    name: "納蘭(浮動對話)",
    definition: npcSpeech2090102,
  },
  {
    id: "npc-speech-2090103",
    name: "巴雅達(浮動對話)",
    definition: npcSpeech2090103,
  },
  {
    id: "npc-speech-2090104",
    name: "努瑪(浮動對話)",
    definition: npcSpeech2090104,
  },
  {
    id: "npc-speech-2091000",
    name: "盧公(浮動對話)",
    definition: npcSpeech2091000,
  },
  {
    id: "npc-speech-2091001",
    name: "道公(浮動對話)",
    definition: npcSpeech2091001,
  },
  {
    id: "npc-speech-2091002",
    name: "太常(浮動對話)",
    definition: npcSpeech2091002,
  },
  {
    id: "npc-speech-2091003",
    name: "韓泰秀(浮動對話)",
    definition: npcSpeech2091003,
  },
  {
    id: "npc-speech-2091004",
    name: "喵怪仙人(浮動對話)",
    definition: npcSpeech2091004,
  },
  {
    id: "npc-speech-2092000",
    name: "裘老頭(浮動對話)",
    definition: npcSpeech2092000,
  },
  {
    id: "npc-speech-2092001",
    name: "黃船長(浮動對話)",
    definition: npcSpeech2092001,
  },
  {
    id: "npc-speech-2093000",
    name: "無憚(浮動對話)",
    definition: npcSpeech2093000,
  },
  {
    id: "npc-speech-2093001",
    name: "蕭元期(浮動對話)",
    definition: npcSpeech2093001,
  },
  {
    id: "npc-speech-2093002",
    name: "藍明(浮動對話)",
    definition: npcSpeech2093002,
  },
  {
    id: "npc-speech-2093003",
    name: "公大爺(浮動對話)",
    definition: npcSpeech2093003,
  },
  {
    id: "npc-speech-2094000",
    name: "邱翁(浮動對話)",
    definition: npcSpeech2094000,
  },
  {
    id: "npc-speech-2095000",
    name: "戴利(浮動對話)",
    definition: npcSpeech2095000,
  },
  {
    id: "npc-speech-2100000",
    name: "阿赫瑪德(浮動對話)",
    definition: npcSpeech2100000,
  },
  {
    id: "npc-speech-2100001",
    name: "莫哈默德(浮動對話)",
    definition: npcSpeech2100001,
  },
  {
    id: "npc-speech-2100002",
    name: "渣伊德(浮動對話)",
    definition: npcSpeech2100002,
  },
  {
    id: "npc-speech-2100003",
    name: "雅斯敏(浮動對話)",
    definition: npcSpeech2100003,
  },
  {
    id: "npc-speech-2100004",
    name: "沙吉達(浮動對話)",
    definition: npcSpeech2100004,
  },
  {
    id: "npc-speech-2100005",
    name: "莎堤(浮動對話)",
    definition: npcSpeech2100005,
  },
  {
    id: "npc-speech-2100006",
    name: "馬茲拉(浮動對話)",
    definition: npcSpeech2100006,
  },
  {
    id: "npc-speech-2100007",
    name: "拉伊拉(浮動對話)",
    definition: npcSpeech2100007,
  },
  {
    id: "npc-speech-2100008",
    name: "巴德魯(浮動對話)",
    definition: npcSpeech2100008,
  },
  {
    id: "npc-speech-2100009",
    name: "亞丁(浮動對話)",
    definition: npcSpeech2100009,
  },
  {
    id: "npc-speech-2101000",
    name: "西琳(浮動對話)",
    definition: npcSpeech2101000,
  },
  {
    id: "npc-speech-2101001",
    name: "吉優勒(浮動對話)",
    definition: npcSpeech2101001,
  },
  {
    id: "npc-speech-2101002",
    name: "艾里斯卡(浮動對話)",
    definition: npcSpeech2101002,
  },
  {
    id: "npc-speech-2101003",
    name: "亞廷(浮動對話)",
    definition: npcSpeech2101003,
  },
  {
    id: "npc-speech-2101004",
    name: "提肯(浮動對話)",
    definition: npcSpeech2101004,
  },
  {
    id: "npc-speech-2101005",
    name: "巴伊倫(浮動對話)",
    definition: npcSpeech2101005,
  },
  {
    id: "npc-speech-2101006",
    name: "小王子(浮動對話)",
    definition: npcSpeech2101006,
  },
  {
    id: "npc-speech-2101010",
    name: "傑諾(浮動對話)",
    definition: npcSpeech2101010,
  },
  {
    id: "npc-speech-2101011",
    name: "米奇里(浮動對話)",
    definition: npcSpeech2101011,
  },
  {
    id: "npc-speech-2101012",
    name: "可疑男子(浮動對話)",
    definition: npcSpeech2101012,
  },
  {
    id: "npc-speech-2101013",
    name: "卡勒奇沙(浮動對話)",
    definition: npcSpeech2101013,
  },
  {
    id: "npc-speech-2102000",
    name: "亞歲(浮動對話)",
    definition: npcSpeech2102000,
  },
  {
    id: "npc-speech-2102001",
    name: "速林(浮動對話)",
    definition: npcSpeech2102001,
  },
  {
    id: "npc-speech-2102002",
    name: "西拉斯(浮動對話)",
    definition: npcSpeech2102002,
  },
  {
    id: "npc-speech-2110000",
    name: "羅森(浮動對話)",
    definition: npcSpeech2110000,
  },
  {
    id: "npc-speech-2110001",
    name: "哲利(浮動對話)",
    definition: npcSpeech2110001,
  },
  {
    id: "npc-speech-2110002",
    name: "路易(浮動對話)",
    definition: npcSpeech2110002,
  },
  {
    id: "npc-speech-2110003",
    name: "班利(浮動對話)",
    definition: npcSpeech2110003,
  },
  {
    id: "npc-speech-2110004",
    name: "史丹(浮動對話)",
    definition: npcSpeech2110004,
  },
  {
    id: "npc-speech-2111000",
    name: "卡森(浮動對話)",
    definition: npcSpeech2111000,
  },
  {
    id: "npc-speech-2111001",
    name: "麥德(浮動對話)",
    definition: npcSpeech2111001,
  },
  {
    id: "npc-speech-2111002",
    name: "特力(浮動對話)",
    definition: npcSpeech2111002,
  },
  {
    id: "npc-speech-2111003",
    name: "休曼諾伊德A(浮動對話)",
    definition: npcSpeech2111003,
  },
  {
    id: "npc-speech-2111004",
    name: "菲莉亞(浮動對話)",
    definition: npcSpeech2111004,
  },
  {
    id: "npc-speech-2111005",
    name: "琪妮(浮動對話)",
    definition: npcSpeech2111005,
  },
  {
    id: "npc-speech-2111007",
    name: "仲介商(浮動對話)",
    definition: npcSpeech2111007,
  },
  {
    id: "npc-speech-2111008",
    name: "派登(浮動對話)",
    definition: npcSpeech2111008,
  },
  {
    id: "npc-speech-2111009",
    name: "勒塞倫(浮動對話)",
    definition: npcSpeech2111009,
  },
  {
    id: "npc-speech-2112003",
    name: "茱麗葉(浮動對話)",
    definition: npcSpeech2112003,
  },
  {
    id: "npc-speech-2112004",
    name: "羅密歐(浮動對話)",
    definition: npcSpeech2112004,
  },
  {
    id: "npc-speech-2120003",
    name: "美伊德(浮動對話)",
    definition: npcSpeech2120003,
  },
  {
    id: "npc-speech-2130000",
    name: "瑪依侖(浮動對話)",
    definition: npcSpeech2130000,
  },
  {
    id: "npc-speech-2131000",
    name: "赫麗娜(浮動對話)",
    definition: npcSpeech2131000,
  },
  {
    id: "npc-speech-2131001",
    name: "弗勒提(浮動對話)",
    definition: npcSpeech2131001,
  },
  {
    id: "npc-speech-2131002",
    name: "優莉絲(浮動對話)",
    definition: npcSpeech2131002,
  },
  {
    id: "npc-speech-2131003",
    name: "洛哈(浮動對話)",
    definition: npcSpeech2131003,
  },
  {
    id: "npc-speech-2131004",
    name: "好睡小子(浮動對話)",
    definition: npcSpeech2131004,
  },
  {
    id: "npc-speech-2131005",
    name: "西恩(浮動對話)",
    definition: npcSpeech2131005,
  },
  {
    id: "npc-speech-2131006",
    name: "圖勒(浮動對話)",
    definition: npcSpeech2131006,
  },
  {
    id: "npc-speech-2131007",
    name: "德斯(浮動對話)",
    definition: npcSpeech2131007,
  },
  {
    id: "npc-speech-2132000",
    name: "卡德倫(浮動對話)",
    definition: npcSpeech2132000,
  },
  {
    id: "npc-speech-2132001",
    name: "克魯(浮動對話)",
    definition: npcSpeech2132001,
  },
  {
    id: "npc-speech-2132003",
    name: "希德里恩(浮動對話)",
    definition: npcSpeech2132003,
  },
  {
    id: "npc-speech-2133000",
    name: "艾靈(浮動對話)",
    definition: npcSpeech2133000,
  },
  {
    id: "npc-speech-2140000",
    name: "神殿管理人(浮動對話)",
    definition: npcSpeech2140000,
  },
  {
    id: "npc-speech-9000000",
    name: "珀爾(浮動對話)",
    definition: npcSpeech9000000,
  },
  {
    id: "npc-speech-9000007",
    name: "千吉(浮動對話)",
    definition: npcSpeech9000007,
  },
  {
    id: "npc-speech-9000011",
    name: "馬提呢(浮動對話)",
    definition: npcSpeech9000011,
  },
  {
    id: "npc-speech-9000013",
    name: "東尼(浮動對話)",
    definition: npcSpeech9000013,
  },
  {
    id: "npc-speech-9000014",
    name: "吉妮(浮動對話)",
    definition: npcSpeech9000014,
  },
  {
    id: "npc-speech-9000034",
    name: "幹員 O(浮動對話)",
    definition: npcSpeech9000034,
  },
  {
    id: "npc-speech-9000037",
    name: "幹員 奈翁(浮動對話)",
    definition: npcSpeech9000037,
  },
  {
    id: "npc-speech-9000038",
    name: "幹員 昂(浮動對話)",
    definition: npcSpeech9000038,
  },
  {
    id: "npc-speech-9030000",
    name: "富蘭德里(浮動對話)",
    definition: npcSpeech9030000,
  },
  {
    id: "npc-speech-9030100",
    name: "史庫魯基(浮動對話)",
    definition: npcSpeech9030100,
  },
  {
    id: "npc-speech-9040000",
    name: "修安(浮動對話)",
    definition: npcSpeech9040000,
  },
  {
    id: "npc-speech-9103001",
    name: "旅遊嚮導毛毛(浮動對話)",
    definition: npcSpeech9103001,
  },
  {
    id: "npc-speech-9110002",
    name: "亞希子(浮動對話)",
    definition: npcSpeech9110002,
  },
  {
    id: "npc-speech-9110003",
    name: "服部平刺(浮動對話)",
    definition: npcSpeech9110003,
  },
  {
    id: "npc-speech-9110004",
    name: "基得(浮動對話)",
    definition: npcSpeech9110004,
  },
  {
    id: "npc-speech-9110005",
    name: "健二(浮動對話)",
    definition: npcSpeech9110005,
  },
  {
    id: "npc-speech-9110006",
    name: "愛子(浮動對話)",
    definition: npcSpeech9110006,
  },
  {
    id: "npc-speech-9110007",
    name: "元泰(浮動對話)",
    definition: npcSpeech9110007,
  },
  {
    id: "npc-speech-9120000",
    name: "阿利博士(浮動對話)",
    definition: npcSpeech9120000,
  },
  {
    id: "npc-speech-9120001",
    name: "花子(浮動對話)",
    definition: npcSpeech9120001,
  },
  {
    id: "npc-speech-9120002",
    name: "小優(浮動對話)",
    definition: npcSpeech9120002,
  },
  {
    id: "npc-speech-9120003",
    name: "光夫人(浮動對話)",
    definition: npcSpeech9120003,
  },
  {
    id: "npc-speech-9120005",
    name: "由美(浮動對話)",
    definition: npcSpeech9120005,
  },
  {
    id: "npc-speech-9120006",
    name: "繪里香(浮動對話)",
    definition: npcSpeech9120006,
  },
  {
    id: "npc-speech-9120007",
    name: "黑澤(浮動對話)",
    definition: npcSpeech9120007,
  },
  {
    id: "npc-speech-9120008",
    name: "勇助(浮動對話)",
    definition: npcSpeech9120008,
  },
  {
    id: "npc-speech-9120009",
    name: "良太(浮動對話)",
    definition: npcSpeech9120009,
  },
  {
    id: "npc-speech-9120010",
    name: "伏特加(浮動對話)",
    definition: npcSpeech9120010,
  },
  {
    id: "npc-speech-9120011",
    name: "美代子(浮動對話)",
    definition: npcSpeech9120011,
  },
  {
    id: "npc-speech-9120012",
    name: "受傷的貓(浮動對話)",
    definition: npcSpeech9120012,
  },
  {
    id: "npc-speech-9120013",
    name: "波斯貓(浮動對話)",
    definition: npcSpeech9120013,
  },
  {
    id: "npc-speech-9120014",
    name: "目幕警官(浮動對話)",
    definition: npcSpeech9120014,
  },
  {
    id: "npc-speech-9120015",
    name: "鈴木(浮動對話)",
    definition: npcSpeech9120015,
  },
  {
    id: "npc-speech-9120016",
    name: "小嵐(浮動對話)",
    definition: npcSpeech9120016,
  },
  {
    id: "npc-speech-9120017",
    name: "嘉美(浮動對話)",
    definition: npcSpeech9120017,
  },
  {
    id: "npc-speech-9120018",
    name: "陽子(浮動對話)",
    definition: npcSpeech9120018,
  },
  {
    id: "npc-speech-9120023",
    name: "光晏(浮動對話)",
    definition: npcSpeech9120023,
  },
  {
    id: "npc-speech-9120100",
    name: "本田(浮動對話)",
    definition: npcSpeech9120100,
  },
  {
    id: "npc-speech-9120101",
    name: "布美(浮動對話)",
    definition: npcSpeech9120101,
  },
  {
    id: "npc-speech-9120102",
    name: "小武郎(浮動對話)",
    definition: npcSpeech9120102,
  },
  {
    id: "npc-speech-9120103",
    name: "沙也加(浮動對話)",
    definition: npcSpeech9120103,
  },
  {
    id: "npc-speech-9120200",
    name: "鈴木(浮動對話)",
    definition: npcSpeech9120200,
  },
  {
    id: "npc-speech-9120201",
    name: "鈴木(浮動對話)",
    definition: npcSpeech9120201,
  },
  {
    id: "npc-speech-9201000",
    name: "慕尼(浮動對話)",
    definition: npcSpeech9201000,
  },
  {
    id: "npc-speech-9201002",
    name: "羅貝特四世(浮動對話)",
    definition: npcSpeech9201002,
  },
  {
    id: "npc-speech-9201004",
    name: "文森(浮動對話)",
    definition: npcSpeech9201004,
  },
  {
    id: "npc-speech-9201005",
    name: "克蘿倫斯修女(浮動對話)",
    definition: npcSpeech9201005,
  },
  {
    id: "npc-speech-9201013",
    name: "瑪格麗特修女(浮動對話)",
    definition: npcSpeech9201013,
  },
  {
    id: "npc-speech-9201014",
    name: "菲拉(浮動對話)",
    definition: npcSpeech9201014,
  },
  {
    id: "npc-speech-9201015",
    name: "撒勒曼(浮動對話)",
    definition: npcSpeech9201015,
  },
  {
    id: "npc-speech-9201016",
    name: "席摩士(浮動對話)",
    definition: npcSpeech9201016,
  },
  {
    id: "npc-speech-9201017",
    name: "羅柏特(浮動對話)",
    definition: npcSpeech9201017,
  },
  {
    id: "npc-speech-9201018",
    name: "圖特拉(浮動對話)",
    definition: npcSpeech9201018,
  },
  {
    id: "npc-speech-9201019",
    name: "莎卡哈(浮動對話)",
    definition: npcSpeech9201019,
  },
  {
    id: "npc-speech-9201020",
    name: "珮莉斯(浮動對話)",
    definition: npcSpeech9201020,
  },
  {
    id: "npc-speech-9201035",
    name: "傑伊克(浮動對話)",
    definition: npcSpeech9201035,
  },
  {
    id: "npc-speech-9201036",
    name: "安傑力克(浮動對話)",
    definition: npcSpeech9201036,
  },
  {
    id: "npc-speech-9201037",
    name: "蓋瑞和莎緹(浮動對話)",
    definition: npcSpeech9201037,
  },
  {
    id: "npc-speech-9201043",
    name: "勇者亞邁斯(浮動對話)",
    definition: npcSpeech9201043,
  },
  {
    id: "npc-speech-9201048",
    name: "勇者亞邁斯(浮動對話)",
    definition: npcSpeech9201048,
  },
  {
    id: "npc-speech-9201050",
    name: "艾斯比亞德 史林姆(浮動對話)",
    definition: npcSpeech9201050,
  },
  {
    id: "npc-speech-9201051",
    name: "強 貝瑞加德(浮動對話)",
    definition: npcSpeech9201051,
  },
  {
    id: "npc-speech-9201052",
    name: "福斯魏德 教授(浮動對話)",
    definition: npcSpeech9201052,
  },
  {
    id: "npc-speech-9201053",
    name: "蒙面 傑克(浮動對話)",
    definition: npcSpeech9201053,
  },
  {
    id: "npc-speech-9201054",
    name: "莉塔 羅莉絲(浮動對話)",
    definition: npcSpeech9201054,
  },
  {
    id: "npc-speech-9201055",
    name: "艾爾潘 葛拉博(浮動對話)",
    definition: npcSpeech9201055,
  },
  {
    id: "npc-speech-9201058",
    name: "戴爾菲(浮動對話)",
    definition: npcSpeech9201058,
  },
  {
    id: "npc-speech-9201059",
    name: "凱爾(浮動對話)",
    definition: npcSpeech9201059,
  },
  {
    id: "npc-speech-9201060",
    name: "米琪(浮動對話)",
    definition: npcSpeech9201060,
  },
  {
    id: "npc-speech-9201061",
    name: "波馬克(浮動對話)",
    definition: npcSpeech9201061,
  },
  {
    id: "npc-speech-9201062",
    name: "J.J.(浮動對話)",
    definition: npcSpeech9201062,
  },
  {
    id: "npc-speech-9201063",
    name: "艾瑞(浮動對話)",
    definition: npcSpeech9201063,
  },
  {
    id: "npc-speech-9201064",
    name: "曼妮(浮動對話)",
    definition: npcSpeech9201064,
  },
  {
    id: "npc-speech-9201065",
    name: "米蘭達(浮動對話)",
    definition: npcSpeech9201065,
  },
  {
    id: "npc-speech-9201068",
    name: "剪票口(浮動對話)",
    definition: npcSpeech9201068,
  },
  {
    id: "npc-speech-9201069",
    name: "蘭斯(浮動對話)",
    definition: npcSpeech9201069,
  },
  {
    id: "npc-speech-9201070",
    name: "杰克(浮動對話)",
    definition: npcSpeech9201070,
  },
  {
    id: "npc-speech-9201081",
    name: "R.J(浮動對話)",
    definition: npcSpeech9201081,
  },
  {
    id: "npc-speech-9220004",
    name: "灑雪小矮人(浮動對話)",
    definition: npcSpeech9220004,
  },
  {
    id: "npc-speech-9220005",
    name: "麋鹿 諾古(浮動對話)",
    definition: npcSpeech9220005,
  },
  {
    id: "npc-speech-9220006",
    name: "巴迪(浮動對話)",
    definition: npcSpeech9220006,
  },
  {
    id: "npc-speech-9220016",
    name: "拉拉(浮動對話)",
    definition: npcSpeech9220016,
  },
  {
    id: "npc-speech-9220018",
    name: "查理斯(浮動對話)",
    definition: npcSpeech9220018,
  },
  {
    id: "npc-speech-9220019",
    name: "蜜拉(浮動對話)",
    definition: npcSpeech9220019,
  },
  {
    id: "npc-speech-9270017",
    name: "辛格(浮動對話)",
    definition: npcSpeech9270017,
  },
  {
    id: "npc-speech-9270018",
    name: "柯尼(浮動對話)",
    definition: npcSpeech9270018,
  },
  {
    id: "npc-speech-9270019",
    name: "阿詹(浮動對話)",
    definition: npcSpeech9270019,
  },
  {
    id: "npc-speech-9270020",
    name: "輝庭(浮動對話)",
    definition: npcSpeech9270020,
  },
  {
    id: "npc-speech-9270021",
    name: "溫蒂(浮動對話)",
    definition: npcSpeech9270021,
  },
  {
    id: "npc-speech-9270022",
    name: "肯迪(浮動對話)",
    definition: npcSpeech9270022,
  },
  {
    id: "npc-speech-9270023",
    name: "諾爾(浮動對話)",
    definition: npcSpeech9270023,
  },
  {
    id: "npc-speech-9270024",
    name: "凱爾文(浮動對話)",
    definition: npcSpeech9270024,
  },
  {
    id: "npc-speech-9270025",
    name: "珊(浮動對話)",
    definition: npcSpeech9270025,
  },
  {
    id: "npc-speech-9270026",
    name: "希絲(浮動對話)",
    definition: npcSpeech9270026,
  },
  {
    id: "npc-speech-9270027",
    name: "艾爾文(浮動對話)",
    definition: npcSpeech9270027,
  },
  {
    id: "npc-speech-9270028",
    name: "亞德里恩(浮動對話)",
    definition: npcSpeech9270028,
  },
  {
    id: "npc-speech-9270029",
    name: "詹森(浮動對話)",
    definition: npcSpeech9270029,
  },
  {
    id: "npc-speech-9270030",
    name: "漫遊者拉爾夫(浮動對話)",
    definition: npcSpeech9270030,
  },
  {
    id: "npc-speech-9270031",
    name: "大衛&艾瑞絲(浮動對話)",
    definition: npcSpeech9270031,
  },
  {
    id: "npc-speech-9270032",
    name: "安琪兒(浮動對話)",
    definition: npcSpeech9270032,
  },
  {
    id: "npc-speech-9270034",
    name: "愛茹(浮動對話)",
    definition: npcSpeech9270034,
  },
  {
    id: "npc-speech-9270036",
    name: "艾力克(浮動對話)",
    definition: npcSpeech9270036,
  },
  {
    id: "npc-speech-9270037",
    name: "吉米(浮動對話)",
    definition: npcSpeech9270037,
  },
  {
    id: "npc-speech-9270038",
    name: "莎蘿(浮動對話)",
    definition: npcSpeech9270038,
  },
  {
    id: "npc-speech-9270039",
    name: "蘇琳(浮動對話)",
    definition: npcSpeech9270039,
  },
  {
    id: "npc-speech-9270042",
    name: "倉庫黃老闆(浮動對話)",
    definition: npcSpeech9270042,
  },
  {
    id: "npc-speech-9270047",
    name: "艾爾多魯(浮動對話)",
    definition: npcSpeech9270047,
  },
  {
    id: "npc-speech-9270054",
    name: "艾尼克(浮動對話)",
    definition: npcSpeech9270054,
  },
  {
    id: "npc-speech-9270055",
    name: "小薑(浮動對話)",
    definition: npcSpeech9270055,
  },
  {
    id: "npc-speech-9270056",
    name: "里督安(浮動對話)",
    definition: npcSpeech9270056,
  },
  {
    id: "npc-speech-9270057",
    name: "國酷安(浮動對話)",
    definition: npcSpeech9270057,
  },
  {
    id: "npc-speech-9270058",
    name: "胡莉茲(浮動對話)",
    definition: npcSpeech9270058,
  },
  {
    id: "npc-speech-9270059",
    name: "諾麗(浮動對話)",
    definition: npcSpeech9270059,
  },
  {
    id: "npc-speech-9270060",
    name: "千威(浮動對話)",
    definition: npcSpeech9270060,
  },
  {
    id: "npc-speech-9270061",
    name: "村長米列克(浮動對話)",
    definition: npcSpeech9270061,
  },
  {
    id: "npc-speech-9270062",
    name: "萊姆(浮動對話)",
    definition: npcSpeech9270062,
  },
  {
    id: "npc-speech-9270065",
    name: "阿里　(浮動對話)",
    definition: npcSpeech9270065,
  }, // batch — 自譯氣泡 — 新葉城演藝廣場(台版無源)
  {
    id: "npc-speech-1052116",
    name: "Thompson(浮動對話)",
    definition: npcSpeech1052116,
  },
  {
    id: "npc-speech-1052117",
    name: "Blake(浮動對話)",
    definition: npcSpeech1052117,
  },
  {
    id: "npc-speech-1052119",
    name: "Lala(浮動對話)",
    definition: npcSpeech1052119,
  },
  {
    id: "npc-speech-1052120",
    name: "Maestro Rho(浮動對話)",
    definition: npcSpeech1052120,
  },
  {
    id: "npc-speech-1052121",
    name: "Lana(浮動對話)",
    definition: npcSpeech1052121,
  },
  {
    id: "npc-speech-1052122",
    name: "Tina(浮動對話)",
    definition: npcSpeech1052122,
  },
  {
    id: "npc-speech-1052123",
    name: "Robby Fray(浮動對話)",
    definition: npcSpeech1052123,
  },
  {
    id: "npc-speech-1052124",
    name: "Marshall(浮動對話)",
    definition: npcSpeech1052124,
  },
  {
    id: "npc-speech-1052125",
    name: "June(浮動對話)",
    definition: npcSpeech1052125,
  }, // batch — 自譯氣泡 — 小區混合(騎士團/武陵/寵物科學家,台版無源)
  {
    id: "npc-speech-2081007",
    name: "騎士拉烏爾(浮動對話)",
    definition: npcSpeech2081007,
  },
  {
    id: "npc-speech-2091005",
    name: "蕭公(浮動對話)",
    definition: npcSpeech2091005,
  },
  {
    id: "npc-speech-9102001",
    name: "迦爾努斯(浮動對話)",
    definition: npcSpeech9102001,
  }, // batch — 自譯氣泡 — 瞳孔變色醫生(台版無源)
  {
    id: "npc-speech-9200100",
    name: "Dr. Lenu(浮動對話)",
    definition: npcSpeech9200100,
  },
  {
    id: "npc-speech-9200101",
    name: "Dr. Rhomes(浮動對話)",
    definition: npcSpeech9200101,
  },
  {
    id: "npc-speech-9200102",
    name: "Dr. Bosch(浮動對話)",
    definition: npcSpeech9200102,
  }, // batch — 自譯氣泡 — 婚禮/節慶活動(台版無源)
  {
    id: "npc-speech-9201001",
    name: "Nana(H)(浮動對話)",
    definition: npcSpeech9201001,
  },
  {
    id: "npc-speech-9201003",
    name: "Mom and Dad(浮動對話)",
    definition: npcSpeech9201003,
  },
  {
    id: "npc-speech-9201008",
    name: "Assistant Bonnie(浮動對話)",
    definition: npcSpeech9201008,
  },
  {
    id: "npc-speech-9201012",
    name: "Wayne(浮動對話)",
    definition: npcSpeech9201012,
  },
  {
    id: "npc-speech-9201024",
    name: "Nana(E)(浮動對話)",
    definition: npcSpeech9201024,
  },
  {
    id: "npc-speech-9201025",
    name: "Nana(O)(浮動對話)",
    definition: npcSpeech9201025,
  },
  {
    id: "npc-speech-9201026",
    name: "Nana(L)(浮動對話)",
    definition: npcSpeech9201026,
  },
  {
    id: "npc-speech-9201027",
    name: "Nana(P)(浮動對話)",
    definition: npcSpeech9201027,
  },
  {
    id: "npc-speech-9201030",
    name: "聖誕貓咪(浮動對話)",
    definition: npcSpeech9201030,
  },
  {
    id: "npc-speech-9201031",
    name: "Hannah(浮動對話)",
    definition: npcSpeech9201031,
  },
  {
    id: "npc-speech-9201033",
    name: "Simon(浮動對話)",
    definition: npcSpeech9201033,
  },
  {
    id: "npc-speech-9201034",
    name: "班(浮動對話)",
    definition: npcSpeech9201034,
  },
  {
    id: "npc-speech-9201038",
    name: "Richard the Sailor(浮動對話)",
    definition: npcSpeech9201038,
  },
  {
    id: "npc-speech-9201039",
    name: "Claudia(浮動對話)",
    definition: npcSpeech9201039,
  },
  {
    id: "npc-speech-9201042",
    name: "修曼(浮動對話)",
    definition: npcSpeech9201042,
  }, // batch — 自譯氣泡 — 活動/TCG/怪盜(台版無源)
  {
    id: "npc-speech-9201082",
    name: "Spindle(浮動對話)",
    definition: npcSpeech9201082,
  },
  {
    id: "npc-speech-9201083",
    name: "The Glimmer Man(浮動對話)",
    definition: npcSpeech9201083,
  },
  {
    id: "npc-speech-9201085",
    name: "Nicholas(浮動對話)",
    definition: npcSpeech9201085,
  },
  {
    id: "npc-speech-9201087",
    name: "Kate(浮動對話)",
    definition: npcSpeech9201087,
  },
  {
    id: "npc-speech-9201088",
    name: "Barry(浮動對話)",
    definition: npcSpeech9201088,
  },
  {
    id: "npc-speech-9201089",
    name: "Alex(浮動對話)",
    definition: npcSpeech9201089,
  },
  {
    id: "npc-speech-9201093",
    name: "Little Suzy(浮動對話)",
    definition: npcSpeech9201093,
  },
  {
    id: "npc-speech-9201094",
    name: "Corine(浮動對話)",
    definition: npcSpeech9201094,
  },
  {
    id: "npc-speech-9201095",
    name: "Fiona(浮動對話)",
    definition: npcSpeech9201095,
  },
  {
    id: "npc-speech-9201097",
    name: "Joko(浮動對話)",
    definition: npcSpeech9201097,
  },
  {
    id: "npc-speech-9201098",
    name: "Lukan(浮動對話)",
    definition: npcSpeech9201098,
  },
  {
    id: "npc-speech-9201099",
    name: "Mo(浮動對話)",
    definition: npcSpeech9201099,
  },
  {
    id: "npc-speech-9201100",
    name: "Taggrin(浮動對話)",
    definition: npcSpeech9201100,
  },
  {
    id: "npc-speech-9201101",
    name: "T-1337(浮動對話)",
    definition: npcSpeech9201101,
  },
  {
    id: "npc-speech-9201102",
    name: "Stirgeman(浮動對話)",
    definition: npcSpeech9201102,
  }, // batch — 自譯氣泡 — 雕像/傳送門/劇情(台版無源)
  {
    id: "npc-speech-9201118",
    name: "Hill(浮動對話)",
    definition: npcSpeech9201118,
  },
  {
    id: "npc-speech-9201119",
    name: "Silence of the Wolf(浮動對話)",
    definition: npcSpeech9201119,
  },
  {
    id: "npc-speech-9201120",
    name: "Ervine(浮動對話)",
    definition: npcSpeech9201120,
  },
  {
    id: "npc-speech-9201121",
    name: "Lucci(浮動對話)",
    definition: npcSpeech9201121,
  },
  {
    id: "npc-speech-9201122",
    name: "Old Bow(浮動對話)",
    definition: npcSpeech9201122,
  },
  {
    id: "npc-speech-9201123",
    name: "Warrior Statue(浮動對話)",
    definition: npcSpeech9201123,
  },
  {
    id: "npc-speech-9201124",
    name: "Bowman Statue(浮動對話)",
    definition: npcSpeech9201124,
  },
  {
    id: "npc-speech-9201125",
    name: "Magician Statue(浮動對話)",
    definition: npcSpeech9201125,
  },
  {
    id: "npc-speech-9201126",
    name: "Thief Statue(浮動對話)",
    definition: npcSpeech9201126,
  },
  {
    id: "npc-speech-9201127",
    name: "Pirate Statue(浮動對話)",
    definition: npcSpeech9201127,
  },
  {
    id: "npc-speech-9201128",
    name: "Demon's Doorway(浮動對話)",
    definition: npcSpeech9201128,
  },
  {
    id: "npc-speech-9201129",
    name: "Demon's Doorway(浮動對話)",
    definition: npcSpeech9201129,
  },
  {
    id: "npc-speech-9201130",
    name: "Demon's Doorway(浮動對話)",
    definition: npcSpeech9201130,
  },
  {
    id: "npc-speech-9201131",
    name: "Demon's Doorway(浮動對話)",
    definition: npcSpeech9201131,
  },
  {
    id: "npc-speech-9201132",
    name: "Demon's Doorway(浮動對話)",
    definition: npcSpeech9201132,
  },
  {
    id: "npc-speech-9201133",
    name: "Astaroth's Doorway(浮動對話)",
    definition: npcSpeech9201133,
  },
  {
    id: "npc-speech-9201135",
    name: "Audrey(浮動對話)",
    definition: npcSpeech9201135,
  },
  {
    id: "npc-speech-9201136",
    name: "Olivia(浮動對話)",
    definition: npcSpeech9201136,
  },
  {
    id: "npc-speech-9201137",
    name: "Joe(浮動對話)",
    definition: npcSpeech9201137,
  },
  {
    id: "npc-speech-9201138",
    name: "Jonas(浮動對話)",
    definition: npcSpeech9201138,
  },
  {
    id: "npc-speech-9201142",
    name: "Witch Malady(浮動對話)",
    definition: npcSpeech9201142,
  },
  {
    id: "npc-speech-9201143",
    name: "Steward(浮動對話)",
    definition: npcSpeech9201143,
  }, // batch — 自譯氣泡 — 聖誕活動(台版無源)
  {
    id: "npc-speech-9250051",
    name: "Mrs. Claus(浮動對話)",
    definition: npcSpeech9250051,
  },
  {
    id: "npc-speech-9250053",
    name: "Christmas Tree(浮動對話)",
    definition: npcSpeech9250053,
  },
  {
    id: "npc-speech-9250054",
    name: "Bicho(浮動對話)",
    definition: npcSpeech9250054,
  },
];
