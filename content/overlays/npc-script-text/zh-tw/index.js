/**
 * zh-TW script-text overlay catalogue.
 *
 * Each record localizes the display strings a compiled numeric NPC script
 * produces, without replacing the script (server/src/interaction-npc.js
 * localizeScriptText). Consumed by server/tools/activate-dialogue-overlay.js
 * under kind "npc-script-text"; the definition's `target.id` selects the NPC
 * whose rendered dialogue text is overlaid. Add a new NPC by dropping a
 * `npc-<id>.js` module beside this file and appending it here.
 *
 * Unlike the authored-dialogue overlay (which replaces the whole script and so
 * carries no effect but warp), this seam keeps every gameplay effect — shop,
 * quest, job, grant, storage — because the original script still runs.
 */
import npc9201099 from "./npc-9201099.js";

export const PROJECT_ID = "zh-tw-npc-script-text";

// batch — 2026-12-12 訓練中心/船夫 batch 1
import npc2100 from "./npc-2100.js";
import npc22000 from "./npc-22000.js";
import npc9101001 from "./npc-9101001.js";

// batch — 2026-12-12 弓箭手村 region batch 2
import npc1012000 from "./npc-1012000.js";
import npc1012002 from "./npc-1012002.js";
import npc1012005 from "./npc-1012005.js";
import npc1012006 from "./npc-1012006.js";
import npc1012007 from "./npc-1012007.js";
import npc1012008 from "./npc-1012008.js";
import npc1012100 from "./npc-1012100.js";
import npc1012103 from "./npc-1012103.js";
import npc1012104 from "./npc-1012104.js";
import npc1012105 from "./npc-1012105.js";
import npc1012112 from "./npc-1012112.js";
import npc1012115 from "./npc-1012115.js";
import npc1012117 from "./npc-1012117.js";
import npc1012119 from "./npc-1012119.js";
import npc1022101 from "./npc-1022101.js";
import npc1032114 from "./npc-1032114.js";
import npc1052004 from "./npc-1052004.js";
import npc1052005 from "./npc-1052005.js";
import npc1061009 from "./npc-1061009.js";
import npc9000020 from "./npc-9000020.js";
import npc9000021 from "./npc-9000021.js";
import npc9102100 from "./npc-9102100.js";
import npc9102101 from "./npc-9102101.js";
import npc9200100 from "./npc-9200100.js";
import npc9201001 from "./npc-9201001.js";
import npc9201022 from "./npc-9201022.js";
import npc9201132 from "./npc-9201132.js";
import npc9209001 from "./npc-9209001.js";

// batch — 2026-12-12 魔法森林 region batch 3
import npc1022105 from "./npc-1022105.js";
import npc1032000 from "./npc-1032000.js";
import npc1032001 from "./npc-1032001.js";
import npc1032002 from "./npc-1032002.js";
import npc1032003 from "./npc-1032003.js";
import npc1032005 from "./npc-1032005.js";
import npc1032007 from "./npc-1032007.js";
import npc1032008 from "./npc-1032008.js";
import npc1032009 from "./npc-1032009.js";
import npc1032100 from "./npc-1032100.js";
import npc1032102 from "./npc-1032102.js";
import npc1032111 from "./npc-1032111.js";
import npc1072001 from "./npc-1072001.js";
import npc1100007 from "./npc-1100007.js";
import npc9040000 from "./npc-9040000.js";
import npc9201024 from "./npc-9201024.js";
import npc9201129 from "./npc-9201129.js";

// batch — 2026-12-12 勇士之村 region batch 4
import npc1022000 from "./npc-1022000.js";
import npc1022001 from "./npc-1022001.js";
import npc1022003 from "./npc-1022003.js";
import npc1022004 from "./npc-1022004.js";
import npc1072000 from "./npc-1072000.js";
import npc1072003 from "./npc-1072003.js";
import npc9201027 from "./npc-9201027.js";
import npc9201128 from "./npc-9201128.js";

// batch — 2026-12-12 維多利亞港 region batch 5
import npc1002000 from "./npc-1002000.js";
import npc1002002 from "./npc-1002002.js";
import npc1002003 from "./npc-1002003.js";
import npc1002004 from "./npc-1002004.js";
import npc1002007 from "./npc-1002007.js";
import npc1002100 from "./npc-1002100.js";
import npc1200004 from "./npc-1200004.js";
import npc9000001 from "./npc-9000001.js";
import npc9201123 from "./npc-9201123.js";
import npc9201124 from "./npc-9201124.js";
import npc9201125 from "./npc-9201125.js";
import npc9201126 from "./npc-9201126.js";
import npc9201127 from "./npc-9201127.js";
import npc9201131 from "./npc-9201131.js";

// batch — 2026-12-12 睡夢森林 region batch 6
import npc1061000 from "./npc-1061000.js";
import npc1061006 from "./npc-1061006.js";
import npc1061007 from "./npc-1061007.js";
import npc1061012 from "./npc-1061012.js";
import npc1061014 from "./npc-1061014.js";
import npc1061016 from "./npc-1061016.js";
import npc1061100 from "./npc-1061100.js";
import npc1063000 from "./npc-1063000.js";
import npc1063001 from "./npc-1063001.js";
import npc1063002 from "./npc-1063002.js";
import npc1063012 from "./npc-1063012.js";
import npc1063013 from "./npc-1063013.js";
import npc2040050 from "./npc-2040050.js";
import npc9201133 from "./npc-9201133.js";

// batch — 2026-12-12 楓葉島/測驗通道 region batch 7
import npc10200 from "./npc-10200.js";
import npc10201 from "./npc-10201.js";
import npc10202 from "./npc-10202.js";
import npc10203 from "./npc-10203.js";
import npc10204 from "./npc-10204.js";
import npc1040000 from "./npc-1040000.js";
import npc1072002 from "./npc-1072002.js";
import npc1072004 from "./npc-1072004.js";
import npc1072005 from "./npc-1072005.js";
import npc1072006 from "./npc-1072006.js";
import npc1072007 from "./npc-1072007.js";
import npc1072008 from "./npc-1072008.js";

// batch — 2026-12-12 墮落城市 region batch 8
import npc1052001 from "./npc-1052001.js";
import npc1052002 from "./npc-1052002.js";
import npc1052003 from "./npc-1052003.js";
import npc1052006 from "./npc-1052006.js";
import npc1052007 from "./npc-1052007.js";
import npc1052011 from "./npc-1052011.js";
import npc1052016 from "./npc-1052016.js";
import npc1052100 from "./npc-1052100.js";
import npc1052101 from "./npc-1052101.js";
import npc1052107 from "./npc-1052107.js";
import npc1052111 from "./npc-1052111.js";
import npc1052114 from "./npc-1052114.js";
import npc1052125 from "./npc-1052125.js";
import npc2042002 from "./npc-2042002.js";
import npc9020000 from "./npc-9020000.js";
import npc9201023 from "./npc-9201023.js";
import npc9201057 from "./npc-9201057.js";
import npc9201130 from "./npc-9201130.js";
import npc9270041 from "./npc-9270041.js";

// batch — 2026-12-12 鯨魚號碼頭 region batch 9
import npc1090000 from "./npc-1090000.js";
import npc1091003 from "./npc-1091003.js";
import npc1092000 from "./npc-1092000.js";
import npc1092007 from "./npc-1092007.js";
import npc1092008 from "./npc-1092008.js";
import npc1092010 from "./npc-1092010.js";
import npc1092014 from "./npc-1092014.js";
import npc1092016 from "./npc-1092016.js";
import npc1092018 from "./npc-1092018.js";
import npc1092019 from "./npc-1092019.js";
import npc1094002 from "./npc-1094002.js";
import npc1094003 from "./npc-1094003.js";
import npc1094004 from "./npc-1094004.js";
import npc1094005 from "./npc-1094005.js";
import npc1094006 from "./npc-1094006.js";
import npc1095002 from "./npc-1095002.js";

// batch — 2026-12-12 天空之城 region batch 10
import npc1100008 from "./npc-1100008.js";
import npc2010000 from "./npc-2010000.js";
import npc2010001 from "./npc-2010001.js";
import npc2010002 from "./npc-2010002.js";
import npc2010003 from "./npc-2010003.js";
import npc2010005 from "./npc-2010005.js";
import npc2010007 from "./npc-2010007.js";
import npc2010008 from "./npc-2010008.js";
import npc2010009 from "./npc-2010009.js";
import npc2012001 from "./npc-2012001.js";
import npc2012002 from "./npc-2012002.js";
import npc2012007 from "./npc-2012007.js";
import npc2012008 from "./npc-2012008.js";
import npc2012009 from "./npc-2012009.js";
import npc2012013 from "./npc-2012013.js";
import npc2012014 from "./npc-2012014.js";
import npc2012015 from "./npc-2012015.js";
import npc2012021 from "./npc-2012021.js";
import npc2012022 from "./npc-2012022.js";
import npc2012024 from "./npc-2012024.js";
import npc2012025 from "./npc-2012025.js";
import npc2013000 from "./npc-2013000.js";
import npc2032001 from "./npc-2032001.js";
import npc2041001 from "./npc-2041001.js";
import npc2042000 from "./npc-2042000.js";
import npc2090005 from "./npc-2090005.js";
import npc9000011 from "./npc-9000011.js";
import npc9200101 from "./npc-9200101.js";
import npc9201025 from "./npc-9201025.js";

// batch — 2026-12-12 幸福村 region batch 11
import npc2001001 from "./npc-2001001.js";
import npc2001002 from "./npc-2001002.js";
import npc2001003 from "./npc-2001003.js";
import npc2001004 from "./npc-2001004.js";
import npc2002000 from "./npc-2002000.js";
import npc9201033 from "./npc-9201033.js";
import npc9209100 from "./npc-9209100.js";
import npc9220004 from "./npc-9220004.js";
import npc9220005 from "./npc-9220005.js";

// batch — 2026-12-12 冰原雪域 region batch 12
import npc2020000 from "./npc-2020000.js";
import npc2020002 from "./npc-2020002.js";
import npc2020005 from "./npc-2020005.js";
import npc2020008 from "./npc-2020008.js";
import npc2020009 from "./npc-2020009.js";
import npc2020010 from "./npc-2020010.js";
import npc2020011 from "./npc-2020011.js";
import npc2020013 from "./npc-2020013.js";
import npc2023000 from "./npc-2023000.js";
import npc2030000 from "./npc-2030000.js";
import npc2030006 from "./npc-2030006.js";
import npc2030008 from "./npc-2030008.js";
import npc2030013 from "./npc-2030013.js";

// batch — 2026-12-12 玩具城 region batch 13
import npc2040000 from "./npc-2040000.js";
import npc2040003 from "./npc-2040003.js";
import npc2040014 from "./npc-2040014.js";
import npc2040016 from "./npc-2040016.js";
import npc2040019 from "./npc-2040019.js";
import npc2040020 from "./npc-2040020.js";
import npc2040021 from "./npc-2040021.js";
import npc2040022 from "./npc-2040022.js";
import npc2040032 from "./npc-2040032.js";
import npc2040033 from "./npc-2040033.js";
import npc2040046 from "./npc-2040046.js";
import npc2040048 from "./npc-2040048.js";
import npc2041000 from "./npc-2041000.js";
import npc2041007 from "./npc-2041007.js";
import npc2041009 from "./npc-2041009.js";
import npc2041010 from "./npc-2041010.js";
import npc2041013 from "./npc-2041013.js";
import npc2041023 from "./npc-2041023.js";
import npc2041026 from "./npc-2041026.js";
import npc9103001 from "./npc-9103001.js";
import npc9200102 from "./npc-9200102.js";
import npc9201026 from "./npc-9201026.js";

// batch — 2026-12-12 外部區域 region batch 14
import npc2040002 from "./npc-2040002.js";
import npc2040024 from "./npc-2040024.js";
import npc2040025 from "./npc-2040025.js";
import npc2040026 from "./npc-2040026.js";
import npc2040027 from "./npc-2040027.js";
import npc2040034 from "./npc-2040034.js";

// batch — 2026-12-12 童話村 region batch 15
import npc2040052 from "./npc-2040052.js";

// batch — 2026-12-12 水之都 region batch 16
import npc2060005 from "./npc-2060005.js";
import npc2060009 from "./npc-2060009.js";
import npc2060100 from "./npc-2060100.js";

// batch — 2026-12-12 神木村 region batch 17
import npc2080000 from "./npc-2080000.js";
import npc2081000 from "./npc-2081000.js";
import npc2081005 from "./npc-2081005.js";
import npc2081009 from "./npc-2081009.js";
import npc2081100 from "./npc-2081100.js";
import npc2081200 from "./npc-2081200.js";
import npc2081300 from "./npc-2081300.js";
import npc2081400 from "./npc-2081400.js";
import npc2081500 from "./npc-2081500.js";
import npc2082000 from "./npc-2082000.js";
import npc2082001 from "./npc-2082001.js";
import npc2082002 from "./npc-2082002.js";
import npc2082003 from "./npc-2082003.js";
import npc2083006 from "./npc-2083006.js";

// batch — 2026-12-12 桃花仙境 region batch 18
import npc2090004 from "./npc-2090004.js";
import npc2090100 from "./npc-2090100.js";
import npc2090101 from "./npc-2090101.js";
import npc2090102 from "./npc-2090102.js";
import npc2090103 from "./npc-2090103.js";
import npc2090104 from "./npc-2090104.js";
import npc2091006 from "./npc-2091006.js";
import npc2091009 from "./npc-2091009.js";

// batch — 2026-12-12 靈藥幻境 region batch 19
import npc2094000 from "./npc-2094000.js";

// batch — 2026-12-12 喵怪仙人領域 region batch 20
import npc1095000 from "./npc-1095000.js";
import npc2091005 from "./npc-2091005.js";
import npc2095000 from "./npc-2095000.js";

// batch — 2026-12-12 納希綠洲城 region batch 21
import npc2100001 from "./npc-2100001.js";
import npc2100005 from "./npc-2100005.js";
import npc2100006 from "./npc-2100006.js";
import npc2100007 from "./npc-2100007.js";
import npc2100008 from "./npc-2100008.js";
import npc2100009 from "./npc-2100009.js";
import npc2101013 from "./npc-2101013.js";
import npc2102000 from "./npc-2102000.js";
import npc2102002 from "./npc-2102002.js";
import npc2103000 from "./npc-2103000.js";
import npc2103001 from "./npc-2103001.js";
import npc2110005 from "./npc-2110005.js";

// batch — 2026-12-12 瑪迦提亞城 region batch 22
import npc2111000 from "./npc-2111000.js";
import npc2111003 from "./npc-2111003.js";
import npc2111006 from "./npc-2111006.js";
import npc2111011 from "./npc-2111011.js";
import npc2111013 from "./npc-2111013.js";
import npc2111014 from "./npc-2111014.js";
import npc2111015 from "./npc-2111015.js";
import npc2111017 from "./npc-2111017.js";
import npc2111018 from "./npc-2111018.js";
import npc2111019 from "./npc-2111019.js";
import npc2111025 from "./npc-2111025.js";
import npc2111026 from "./npc-2111026.js";
import npc2112003 from "./npc-2112003.js";
import npc2112004 from "./npc-2112004.js";

// batch — 2026-12-12 亞泰爾營地 region batch 23
import npc2131001 from "./npc-2131001.js";
import npc2131003 from "./npc-2131003.js";
import npc2131005 from "./npc-2131005.js";
import npc2131006 from "./npc-2131006.js";
import npc2131007 from "./npc-2131007.js";
import npc2133000 from "./npc-2133000.js";

// batch — 2026-12-12 中心商務區 region batch 24
import npc9201135 from "./npc-9201135.js";
import npc9270018 from "./npc-9270018.js";
import npc9270023 from "./npc-9270023.js";
import npc9270024 from "./npc-9270024.js";
import npc9270025 from "./npc-9270025.js";
import npc9270026 from "./npc-9270026.js";
import npc9270036 from "./npc-9270036.js";
import npc9270037 from "./npc-9270037.js";
import npc9270038 from "./npc-9270038.js";

// batch — 2026-12-12 鄉村鎮 region batch 25
import npc9270047 from "./npc-9270047.js";

// batch — 2026-12-12 新葉城 region batch 26
import npc9201050 from "./npc-9201050.js";
import npc9201056 from "./npc-9201056.js";
import npc9201061 from "./npc-9201061.js";
import npc9201062 from "./npc-9201062.js";
import npc9201063 from "./npc-9201063.js";
import npc9201064 from "./npc-9201064.js";
import npc9201065 from "./npc-9201065.js";
import npc9201068 from "./npc-9201068.js";
import npc9201069 from "./npc-9201069.js";
import npc9201070 from "./npc-9201070.js";

// batch — 2026-12-12 約爾 region batch 27
import npc9201095 from "./npc-9201095.js";
import npc9201097 from "./npc-9201097.js";
import npc9201098 from "./npc-9201098.js";
import npc9201100 from "./npc-9201100.js";

// batch — 2026-12-12 阿摩利亞 region batch 28
import npc9201043 from "./npc-9201043.js";
import npc9201048 from "./npc-9201048.js";

// batch — 2026-12-12 MV巢穴 region batch 28b
import npc9220018 from "./npc-9220018.js";
import npc9220019 from "./npc-9220019.js";

// batch — 2026-12-12 古代神社 region batch 29
import npc9110002 from "./npc-9110002.js";

// batch — 2026-12-12 昭和村 region batch 30
import npc9120003 from "./npc-9120003.js";
import npc9120010 from "./npc-9120010.js";
import npc9120013 from "./npc-9120013.js";
import npc9120100 from "./npc-9120100.js";
import npc9120101 from "./npc-9120101.js";
import npc9120102 from "./npc-9120102.js";
import npc9120103 from "./npc-9120103.js";
import npc9120200 from "./npc-9120200.js";
import npc9120201 from "./npc-9120201.js";

// batch — 2026-12-12 小區混合 region batch 30
import npc1063016 from "./npc-1063016.js";
import npc1063017 from "./npc-1063017.js";
import npc1092090 from "./npc-1092090.js";
import npc1092091 from "./npc-1092091.js";
import npc1092094 from "./npc-1092094.js";
import npc1092095 from "./npc-1092095.js";
import npc1104200 from "./npc-1104200.js";
import npc2042005 from "./npc-2042005.js";
import npc2071012 from "./npc-2071012.js";
import npc9000037 from "./npc-9000037.js";
import npc9030000 from "./npc-9030000.js";

// batch — unplaced batch A: Victoria/Ossyria 腳本 NPC 自譯
import npc1012113 from "./npc-1012113.js";
import npc1012114 from "./npc-1012114.js";
import npc1012118 from "./npc-1012118.js";
import npc1013001 from "./npc-1013001.js";
import npc1013104 from "./npc-1013104.js";
import npc1013200 from "./npc-1013200.js";
import npc1022104 from "./npc-1022104.js";
import npc1032109 from "./npc-1032109.js";
import npc1032113 from "./npc-1032113.js";
import npc1052012 from "./npc-1052012.js";
import npc1052013 from "./npc-1052013.js";
import npc1052014 from "./npc-1052014.js";
import npc1052113 from "./npc-1052113.js";
import npc1052115 from "./npc-1052115.js";
import npc1061010 from "./npc-1061010.js";
import npc1061018 from "./npc-1061018.js";
import npc1095001 from "./npc-1095001.js";
import npc1096003 from "./npc-1096003.js";
import npc1096005 from "./npc-1096005.js";
import npc1100003 from "./npc-1100003.js";
import npc1100004 from "./npc-1100004.js";
import npc1101001 from "./npc-1101001.js";
import npc1101008 from "./npc-1101008.js";
import npc1102001 from "./npc-1102001.js";
import npc1102003 from "./npc-1102003.js";
import npc1103005 from "./npc-1103005.js";
import npc1104000 from "./npc-1104000.js";
import npc1104002 from "./npc-1104002.js";
import npc1104100 from "./npc-1104100.js";
import npc1104101 from "./npc-1104101.js";
import npc1104102 from "./npc-1104102.js";
import npc1104103 from "./npc-1104103.js";
import npc1104104 from "./npc-1104104.js";
import npc1104201 from "./npc-1104201.js";
import npc1200003 from "./npc-1200003.js";
import npc1202000 from "./npc-1202000.js";
import npc1202009 from "./npc-1202009.js";
import npc1202010 from "./npc-1202010.js";
import npc1204001 from "./npc-1204001.js";
import npc1209000 from "./npc-1209000.js";
import npc1300013 from "./npc-1300013.js";
import npc2013001 from "./npc-2013001.js";
import npc2013002 from "./npc-2013002.js";
import npc2030010 from "./npc-2030010.js";
import npc2030011 from "./npc-2030011.js";
import npc2032002 from "./npc-2032002.js";
import npc2032003 from "./npc-2032003.js";
import npc2040035 from "./npc-2040035.js";
import npc2040036 from "./npc-2040036.js";
import npc2040037 from "./npc-2040037.js";
import npc2040038 from "./npc-2040038.js";
import npc2040039 from "./npc-2040039.js";
import npc2040040 from "./npc-2040040.js";
import npc2040042 from "./npc-2040042.js";
import npc2040043 from "./npc-2040043.js";
import npc2040044 from "./npc-2040044.js";
import npc2040045 from "./npc-2040045.js";
import npc2040047 from "./npc-2040047.js";
import npc2041025 from "./npc-2041025.js";
import npc2042001 from "./npc-2042001.js";
import npc2042007 from "./npc-2042007.js";
import npc2081010 from "./npc-2081010.js";
import npc2082014 from "./npc-2082014.js";
import npc2083000 from "./npc-2083000.js";
import npc2083001 from "./npc-2083001.js";
import npc2083002 from "./npc-2083002.js";
import npc2083004 from "./npc-2083004.js";
import npc2083005 from "./npc-2083005.js";
import npc2093004 from "./npc-2093004.js";
import npc2094001 from "./npc-2094001.js";
import npc2094002 from "./npc-2094002.js";
import npc2101014 from "./npc-2101014.js";
import npc2101015 from "./npc-2101015.js";
import npc2101016 from "./npc-2101016.js";
import npc2101017 from "./npc-2101017.js";
import npc2101018 from "./npc-2101018.js";
import npc2103002 from "./npc-2103002.js";
import npc2103013 from "./npc-2103013.js";
import npc2111010 from "./npc-2111010.js";
import npc2111023 from "./npc-2111023.js";
import npc2112000 from "./npc-2112000.js";
import npc2112001 from "./npc-2112001.js";
import npc2112005 from "./npc-2112005.js";
import npc2112006 from "./npc-2112006.js";
import npc2112007 from "./npc-2112007.js";
import npc2112010 from "./npc-2112010.js";
import npc2112011 from "./npc-2112011.js";
import npc2112013 from "./npc-2112013.js";
import npc2112016 from "./npc-2112016.js";
import npc2112018 from "./npc-2112018.js";
import npc2133001 from "./npc-2133001.js";
import npc2133002 from "./npc-2133002.js";
import npc2133004 from "./npc-2133004.js";
import npc2141000 from "./npc-2141000.js";
import npc2141001 from "./npc-2141001.js";
import npc2141002 from "./npc-2141002.js";

// batch — unplaced batch B: 婚禮/緋紅森林要塞/活動 腳本 NPC 自譯
import npc9000002 from "./npc-9000002.js";
import npc9000004 from "./npc-9000004.js";
import npc9000010 from "./npc-9000010.js";
import npc9000012 from "./npc-9000012.js";
import npc9000019 from "./npc-9000019.js";
import npc9000049 from "./npc-9000049.js";
import npc9001102 from "./npc-9001102.js";
import npc9001105 from "./npc-9001105.js";
import npc9020001 from "./npc-9020001.js";
import npc9020002 from "./npc-9020002.js";
import npc9040001 from "./npc-9040001.js";
import npc9040003 from "./npc-9040003.js";
import npc9040005 from "./npc-9040005.js";
import npc9040006 from "./npc-9040006.js";
import npc9040009 from "./npc-9040009.js";
import npc9040010 from "./npc-9040010.js";
import npc9060000 from "./npc-9060000.js";
import npc9103000 from "./npc-9103000.js";
import npc9103002 from "./npc-9103002.js";
import npc9103003 from "./npc-9103003.js";
import npc9105004 from "./npc-9105004.js";
import npc9105005 from "./npc-9105005.js";
import npc9120202 from "./npc-9120202.js";
import npc9120203 from "./npc-9120203.js";
import npc9201000 from "./npc-9201000.js";
import npc9201002 from "./npc-9201002.js";
import npc9201003 from "./npc-9201003.js";
import npc9201004 from "./npc-9201004.js";
import npc9201005 from "./npc-9201005.js";
import npc9201006 from "./npc-9201006.js";
import npc9201007 from "./npc-9201007.js";
import npc9201008 from "./npc-9201008.js";
import npc9201009 from "./npc-9201009.js";
import npc9201010 from "./npc-9201010.js";
import npc9201011 from "./npc-9201011.js";
import npc9201012 from "./npc-9201012.js";
import npc9201014 from "./npc-9201014.js";
import npc9201015 from "./npc-9201015.js";
import npc9201016 from "./npc-9201016.js";
import npc9201017 from "./npc-9201017.js";
import npc9201018 from "./npc-9201018.js";
import npc9201019 from "./npc-9201019.js";
import npc9201021 from "./npc-9201021.js";
import npc9201039 from "./npc-9201039.js";
import npc9201042 from "./npc-9201042.js";
import npc9201044 from "./npc-9201044.js";
import npc9201045 from "./npc-9201045.js";
import npc9201046 from "./npc-9201046.js";
import npc9201047 from "./npc-9201047.js";
import npc9201049 from "./npc-9201049.js";
import npc9201096 from "./npc-9201096.js";
import npc9201103 from "./npc-9201103.js";
import npc9201104 from "./npc-9201104.js";
import npc9201105 from "./npc-9201105.js";
import npc9201107 from "./npc-9201107.js";
import npc9201108 from "./npc-9201108.js";
import npc9201109 from "./npc-9201109.js";
import npc9201110 from "./npc-9201110.js";
import npc9201112 from "./npc-9201112.js";
import npc9201113 from "./npc-9201113.js";
import npc9201115 from "./npc-9201115.js";
import npc9201134 from "./npc-9201134.js";
import npc9220020 from "./npc-9220020.js";
import npc9270033 from "./npc-9270033.js";
import npc9270043 from "./npc-9270043.js";
import npc9900000 from "./npc-9900000.js";
import npc9900001 from "./npc-9900001.js";

export const NPC_SCRIPT_TEXT_OVERLAYS = [
  // scripted shop NPC self-translation proof (無台版源,自譯) 2026-12-12
  {
    id: "npc-script-text-9201099",
    name: "Mo(新葉城商店)",
    definition: npc9201099,
  }, // batch — 2026-12-12 訓練中心/船夫 batch 1
  { id: "npc-script-text-2100", name: "Se(新手訓練中心)", definition: npc2100 },
  {
    id: "npc-script-text-22000",
    name: "夏克斯(前往維多利亞島的船夫)",
    definition: npc22000,
  },
  {
    id: "npc-script-text-9101001",
    name: "Pete(訓練場)",
    definition: npc9101001,
  }, // batch — 2026-12-12 弓箭手村 region batch 2
  {
    id: "npc-script-text-1012000",
    name: "一般計程車司機(弓箭手村)",
    definition: npc1012000,
  },
  {
    id: "npc-script-text-1012002",
    name: "製作道具 NPC(弓箭手村)",
    definition: npc1012002,
  },
  {
    id: "npc-script-text-1012005",
    name: "柯伊 Cloy(寵物大師,弓箭手村公園)",
    definition: npc1012005,
  },
  {
    id: "npc-script-text-1012006",
    name: "寵物障礙訓練師(弓箭手村)",
    definition: npc1012006,
  },
  {
    id: "npc-script-text-1012007",
    name: "弗羅德 Frod(寵物障礙訓練師)",
    definition: npc1012007,
  },
  {
    id: "npc-script-text-1012008",
    name: "小遊戲道具 NPC(弓箭手村)",
    definition: npc1012008,
  },
  {
    id: "npc-script-text-1012100",
    name: "弓箭手轉職官(弓箭手村)",
    definition: npc1012100,
  },
  {
    id: "npc-script-text-1012103",
    name: "美髮院院長(弓箭手村)",
    definition: npc1012103,
  },
  {
    id: "npc-script-text-1012104",
    name: "布蘭妮 Brittany(美髮助理)",
    definition: npc1012104,
  },
  {
    id: "npc-script-text-1012105",
    name: "皮膚管理中心(弓箭手村)",
    definition: npc1012105,
  },
  {
    id: "npc-script-text-1012112",
    name: "托莉 Tory(弓箭手村組隊任務)",
    definition: npc1012112,
  },
  {
    id: "npc-script-text-1012115",
    name: "影子偵察 NPC(弓箭手村)",
    definition: npc1012115,
  },
  {
    id: "npc-script-text-1012117",
    name: "造型師(弓箭手村)",
    definition: npc1012117,
  },
  {
    id: "npc-script-text-1012119",
    name: "特別訓練中心(弓箭手村)",
    definition: npc1012119,
  },
  {
    id: "npc-script-text-1022101",
    name: "魯尼 Rooney(前往快樂村)",
    definition: npc1022101,
  },
  {
    id: "npc-script-text-1032114",
    name: "特別訓練中心",
    definition: npc1032114,
  },
  {
    id: "npc-script-text-1052004",
    name: "整形醫院(弓箭手村)",
    definition: npc1052004,
  },
  {
    id: "npc-script-text-1052005",
    name: "整形醫院 隨機券(弓箭手村)",
    definition: npc1052005,
  },
  {
    id: "npc-script-text-1061009",
    name: "分身挑戰看守",
    definition: npc1061009,
  },
  {
    id: "npc-script-text-9000020",
    name: "日本旅行返回 NPC",
    definition: npc9000020,
  },
  {
    id: "npc-script-text-9000021",
    name: "實力比賽招募員",
    definition: npc9000021,
  },
  {
    id: "npc-script-text-9102100",
    name: "草叢隱藏道具(寵物任務)",
    definition: npc9102100,
  },
  {
    id: "npc-script-text-9102101",
    name: "草叢隱藏道具(寵物任務)",
    definition: npc9102101,
  },
  {
    id: "npc-script-text-9200100",
    name: "蕾努博士 Dr. Lenu(瞳孔變色片)",
    definition: npc9200100,
  },
  {
    id: "npc-script-text-9201001",
    name: "愛情妖精娜娜 Nana",
    definition: npc9201001,
  },
  {
    id: "npc-script-text-9201022",
    name: "前往愛情村/弓箭手村",
    definition: npc9201022,
  },
  {
    id: "npc-script-text-9201132",
    name: "紋章入口看守",
    definition: npc9201132,
  },
  {
    id: "npc-script-text-9209001",
    name: "楓之谷第七日市集管理員",
    definition: npc9209001,
  }, // batch — 2026-12-12 魔法森林 region batch 3
  {
    id: "npc-script-text-1022105",
    name: "特別訓練中心(魔法森林)",
    definition: npc1022105,
  },
  {
    id: "npc-script-text-1032000",
    name: "一般計程車司機(魔法森林)",
    definition: npc1032000,
  },
  {
    id: "npc-script-text-1032001",
    name: "魔法師轉職官(魔法森林)",
    definition: npc1032001,
  },
  {
    id: "npc-script-text-1032002",
    name: "製作道具 NPC(魔法森林)",
    definition: npc1032002,
  },
  {
    id: "npc-script-text-1032003",
    name: "謝恩 Shane(忍耐的森林入口)",
    definition: npc1032003,
  },
  {
    id: "npc-script-text-1032005",
    name: "VIP 計程車(魔法森林→螞蟻洞)",
    definition: npc1032005,
  },
  {
    id: "npc-script-text-1032007",
    name: "魔法森林 NPC",
    definition: npc1032007,
  },
  {
    id: "npc-script-text-1032008",
    name: "前往奧爾比斯的船員",
    definition: npc1032008,
  },
  {
    id: "npc-script-text-1032009",
    name: "奧爾比斯船上船員",
    definition: npc1032009,
  },
  {
    id: "npc-script-text-1032100",
    name: "妖精鍊金術師(魔法森林)",
    definition: npc1032100,
  },
  {
    id: "npc-script-text-1032102",
    name: "妖精瑪爾 Mar(龍進化)",
    definition: npc1032102,
  },
  {
    id: "npc-script-text-1032111",
    name: "樹液採集(魔法森林)",
    definition: npc1032111,
  },
  {
    id: "npc-script-text-1072001",
    name: "魔法師第二轉職測驗官",
    definition: npc1072001,
  },
  {
    id: "npc-script-text-1100007",
    name: "收費搭乘 NPC",
    definition: npc1100007,
  },
  {
    id: "npc-script-text-9040000",
    name: "公會任務管理員",
    definition: npc9040000,
  },
  {
    id: "npc-script-text-9201024",
    name: "愛情妖精娜娜 Nana(魔法森林)",
    definition: npc9201024,
  },
  {
    id: "npc-script-text-9201129",
    name: "紋章入口看守(魔法森林)",
    definition: npc9201129,
  }, // batch — 2026-12-12 勇士之村 region batch 4
  {
    id: "npc-script-text-1022000",
    name: "劍士轉職官(勇士之村)",
    definition: npc1022000,
  },
  {
    id: "npc-script-text-1022001",
    name: "一般計程車司機(勇士之村)",
    definition: npc1022001,
  },
  {
    id: "npc-script-text-1022003",
    name: "製作道具 NPC(勇士之村)",
    definition: npc1022003,
  },
  {
    id: "npc-script-text-1022004",
    name: "製作道具學徒(勇士之村)",
    definition: npc1022004,
  },
  {
    id: "npc-script-text-1072000",
    name: "劍士第二轉職測驗官",
    definition: npc1072000,
  },
  {
    id: "npc-script-text-1072003",
    name: "盜賊第二轉職測驗官",
    definition: npc1072003,
  },
  {
    id: "npc-script-text-9201027",
    name: "愛情妖精娜娜 Nana(勇士之村)",
    definition: npc9201027,
  },
  {
    id: "npc-script-text-9201128",
    name: "紋章入口看守(勇士之村)",
    definition: npc9201128,
  }, // batch — 2026-12-12 維多利亞港 region batch 5
  {
    id: "npc-script-text-1002000",
    name: "計程車/城鎮導覽(維多利亞港)",
    definition: npc1002000,
  },
  {
    id: "npc-script-text-1002002",
    name: "佛羅里娜海灘船夫(維多利亞港)",
    definition: npc1002002,
  },
  {
    id: "npc-script-text-1002003",
    name: "好友名單擴充 NPC(維多利亞港)",
    definition: npc1002003,
  },
  {
    id: "npc-script-text-1002004",
    name: "VIP 計程車(維多利亞港→螞蟻洞)",
    definition: npc1002004,
  },
  {
    id: "npc-script-text-1002007",
    name: "一般計程車司機(維多利亞港)",
    definition: npc1002007,
  },
  {
    id: "npc-script-text-1002100",
    name: "製作道具 NPC(維多利亞港)",
    definition: npc1002100,
  },
  {
    id: "npc-script-text-1200004",
    name: "收費搭乘 NPC(維多利亞港)",
    definition: npc1200004,
  },
  {
    id: "npc-script-text-9000001",
    name: "活動嚮導 珍 Jean(週年活動)",
    definition: npc9000001,
  },
  {
    id: "npc-script-text-9201123",
    name: "特別訓練官(維多利亞港)",
    definition: npc9201123,
  },
  {
    id: "npc-script-text-9201124",
    name: "特別訓練官(維多利亞港)",
    definition: npc9201124,
  },
  {
    id: "npc-script-text-9201125",
    name: "特別訓練官(維多利亞港)",
    definition: npc9201125,
  },
  {
    id: "npc-script-text-9201126",
    name: "特別訓練官(維多利亞港)",
    definition: npc9201126,
  },
  {
    id: "npc-script-text-9201127",
    name: "特別訓練官(維多利亞港)",
    definition: npc9201127,
  },
  {
    id: "npc-script-text-9201131",
    name: "紋章入口看守(維多利亞港)",
    definition: npc9201131,
  }, // batch — 2026-12-12 睡夢森林 region batch 6
  {
    id: "npc-script-text-1061000",
    name: "製鞋 NPC(睡夢森林)",
    definition: npc1061000,
  },
  {
    id: "npc-script-text-1061006",
    name: "神祕雕像(睡夢森林)",
    definition: npc1061006,
  },
  {
    id: "npc-script-text-1061007",
    name: "離開確認 NPC(睡夢森林)",
    definition: npc1061007,
  },
  {
    id: "npc-script-text-1061012",
    name: "巴洛古Jr. 組隊任務入口",
    definition: npc1061012,
  },
  {
    id: "npc-script-text-1061014",
    name: "神殿守護者 武永 Mu Young(遠征)",
    definition: npc1061014,
  },
  {
    id: "npc-script-text-1061016",
    name: "巴洛古皮革兌換 NPC",
    definition: npc1061016,
  },
  {
    id: "npc-script-text-1061100",
    name: "睡夢森林飯店(三溫暖)",
    definition: npc1061100,
  },
  {
    id: "npc-script-text-1063000",
    name: "採集 NPC(睡夢森林)",
    definition: npc1063000,
  },
  {
    id: "npc-script-text-1063001",
    name: "採集 NPC(睡夢森林)",
    definition: npc1063001,
  },
  {
    id: "npc-script-text-1063002",
    name: "採集 NPC(睡夢森林)",
    definition: npc1063002,
  },
  {
    id: "npc-script-text-1063012",
    name: "封印石(睡夢森林)",
    definition: npc1063012,
  },
  {
    id: "npc-script-text-1063013",
    name: "封印石(睡夢森林)",
    definition: npc1063013,
  },
  {
    id: "npc-script-text-2040050",
    name: "雲遊鍊金術師(魔法/召喚岩石)",
    definition: npc2040050,
  },
  {
    id: "npc-script-text-9201133",
    name: "毒氣通道看守(睡夢森林)",
    definition: npc9201133,
  }, // batch — 2026-12-12 楓葉島/測驗通道 region batch 7
  {
    id: "npc-script-text-10200",
    name: "弓箭手職業體驗官(楓葉島)",
    definition: npc10200,
  },
  {
    id: "npc-script-text-10201",
    name: "魔法師職業體驗官(楓葉島)",
    definition: npc10201,
  },
  {
    id: "npc-script-text-10202",
    name: "劍士職業體驗官(楓葉島)",
    definition: npc10202,
  },
  {
    id: "npc-script-text-10203",
    name: "盜賊職業體驗官(楓葉島)",
    definition: npc10203,
  },
  {
    id: "npc-script-text-10204",
    name: "海盜職業體驗官(楓葉島)",
    definition: npc10204,
  },
  {
    id: "npc-script-text-1040000",
    name: "沉睡的嫌犯(史丹隊長任務)",
    definition: npc1040000,
  },
  {
    id: "npc-script-text-1072002",
    name: "弓箭手第二轉職測驗官",
    definition: npc1072002,
  },
  {
    id: "npc-script-text-1072004",
    name: "第二轉職測驗官(勇士之村)",
    definition: npc1072004,
  },
  {
    id: "npc-script-text-1072005",
    name: "第二轉職測驗官(魔法森林)",
    definition: npc1072005,
  },
  {
    id: "npc-script-text-1072006",
    name: "第二轉職測驗官(雅典娜)",
    definition: npc1072006,
  },
  {
    id: "npc-script-text-1072007",
    name: "第二轉職測驗官(黑暗之主)",
    definition: npc1072007,
  },
  {
    id: "npc-script-text-1072008",
    name: "結晶兌換測驗官",
    definition: npc1072008,
  }, // batch — 2026-12-12 墮落城市 region batch 8
  {
    id: "npc-script-text-1052001",
    name: "盜賊轉職官(墮落城市)",
    definition: npc1052001,
  },
  {
    id: "npc-script-text-1052002",
    name: "製作道具 NPC(墮落城市)",
    definition: npc1052002,
  },
  {
    id: "npc-script-text-1052003",
    name: "製作道具 NPC(墮落城市)",
    definition: npc1052003,
  },
  {
    id: "npc-script-text-1052006",
    name: "售票員(墮落城市地鐵)",
    definition: npc1052006,
  },
  {
    id: "npc-script-text-1052007",
    name: "地鐵站務員(墮落城市)",
    definition: npc1052007,
  },
  {
    id: "npc-script-text-1052011",
    name: "對外裝置/放棄離開 NPC",
    definition: npc1052011,
  },
  {
    id: "npc-script-text-1052016",
    name: "一般計程車司機(墮落城市)",
    definition: npc1052016,
  },
  {
    id: "npc-script-text-1052100",
    name: "美容院院長 唐·喬凡尼",
    definition: npc1052100,
  },
  {
    id: "npc-script-text-1052101",
    name: "美容院助理 安德魯",
    definition: npc1052101,
  },
  {
    id: "npc-script-text-1052107",
    name: "小燈開關 NPC",
    definition: npc1052107,
  },
  {
    id: "npc-script-text-1052111",
    name: "垃圾桶(墮落城市)",
    definition: npc1052111,
  },
  {
    id: "npc-script-text-1052114",
    name: "特別訓練中心(墮落城市)",
    definition: npc1052114,
  },
  {
    id: "npc-script-text-1052125",
    name: "購物中心 VIP 區看守",
    definition: npc1052125,
  },
  {
    id: "npc-script-text-2042002",
    name: "怪物嘉年華 史比蓋爾曼",
    definition: npc2042002,
  },
  {
    id: "npc-script-text-9020000",
    name: "墮落城市組隊任務(KPQ)入口",
    definition: npc9020000,
  },
  {
    id: "npc-script-text-9201023",
    name: "愛情妖精娜娜 Nana(墮落城市)",
    definition: npc9201023,
  },
  {
    id: "npc-script-text-9201057",
    name: "列車售票/離開 NPC",
    definition: npc9201057,
  },
  {
    id: "npc-script-text-9201130",
    name: "紋章入口看守(墮落城市)",
    definition: npc9201130,
  },
  {
    id: "npc-script-text-9270041",
    name: "新加坡機場 艾琳 Irene",
    definition: npc9270041,
  }, // batch — 2026-12-12 鯨魚號碼頭 region batch 9
  {
    id: "npc-script-text-1090000",
    name: "海盜轉職官(鯨魚號)",
    definition: npc1090000,
  },
  {
    id: "npc-script-text-1091003",
    name: "製作道具 NPC(鯨魚號)",
    definition: npc1091003,
  },
  {
    id: "npc-script-text-1092000",
    name: "擠牛奶任務 NPC(鯨魚號)",
    definition: npc1092000,
  },
  {
    id: "npc-script-text-1092007",
    name: "凱林的提示 NPC(鯨魚號)",
    definition: npc1092007,
  },
  {
    id: "npc-script-text-1092008",
    name: "鯨魚號船員(救援)",
    definition: npc1092008,
  },
  {
    id: "npc-script-text-1092010",
    name: "藏寶圖船員(鯨魚號)",
    definition: npc1092010,
  },
  {
    id: "npc-script-text-1092014",
    name: "中型計程車司機(鯨魚號)",
    definition: npc1092014,
  },
  {
    id: "npc-script-text-1092016",
    name: "閃亮的石頭(鯨魚號)",
    definition: npc1092016,
  },
  {
    id: "npc-script-text-1092018",
    name: "皺巴巴的紙/垃圾桶(鯨魚號)",
    definition: npc1092018,
  },
  {
    id: "npc-script-text-1092019",
    name: "海鷗測驗 NPC(空中打擊)",
    definition: npc1092019,
  },
  {
    id: "npc-script-text-1094002",
    name: "箱子/眼鏡(鯨魚號)",
    definition: npc1094002,
  },
  {
    id: "npc-script-text-1094003",
    name: "箱子/眼鏡(鯨魚號)",
    definition: npc1094003,
  },
  {
    id: "npc-script-text-1094004",
    name: "箱子/眼鏡(鯨魚號)",
    definition: npc1094004,
  },
  {
    id: "npc-script-text-1094005",
    name: "箱子/眼鏡(鯨魚號)",
    definition: npc1094005,
  },
  {
    id: "npc-script-text-1094006",
    name: "箱子/眼鏡(鯨魚號)",
    definition: npc1094006,
  },
  {
    id: "npc-script-text-1095002",
    name: "特別訓練中心(鯨魚號)",
    definition: npc1095002,
  }, // batch — 2026-12-12 天空之城 region batch 10
  {
    id: "npc-script-text-1100008",
    name: "收費搭乘 NPC(天空之城)",
    definition: npc1100008,
  },
  {
    id: "npc-script-text-2010000",
    name: "以物易物商人(天空之城)",
    definition: npc2010000,
  },
  {
    id: "npc-script-text-2010001",
    name: "美髮師 米諾(天空之城)",
    definition: npc2010001,
  },
  {
    id: "npc-script-text-2010002",
    name: "整形外科(天空之城)",
    definition: npc2010002,
  },
  {
    id: "npc-script-text-2010003",
    name: "製作道具 NPC(天空之城)",
    definition: npc2010003,
  },
  {
    id: "npc-script-text-2010005",
    name: "佛羅里娜海灘船夫(天空之城)",
    definition: npc2010005,
  },
  {
    id: "npc-script-text-2010007",
    name: "公會管理員(天空之城)",
    definition: npc2010007,
  },
  {
    id: "npc-script-text-2010008",
    name: "公會標誌管理員(天空之城)",
    definition: npc2010008,
  },
  {
    id: "npc-script-text-2010009",
    name: "公會聯盟 雷納里歐(天空之城)",
    definition: npc2010009,
  },
  {
    id: "npc-script-text-2012001",
    name: "前往魔法森林的船員",
    definition: npc2012001,
  },
  {
    id: "npc-script-text-2012002",
    name: "魔法森林船上船員",
    definition: npc2012002,
  },
  {
    id: "npc-script-text-2012007",
    name: "美髮助理 林茲(天空之城)",
    definition: npc2012007,
  },
  {
    id: "npc-script-text-2012008",
    name: "皮膚科(天空之城)",
    definition: npc2012008,
  },
  {
    id: "npc-script-text-2012009",
    name: "隨機整形(天空之城)",
    definition: npc2012009,
  },
  {
    id: "npc-script-text-2012013",
    name: "前往玩具城的列車員",
    definition: npc2012013,
  },
  {
    id: "npc-script-text-2012014",
    name: "傳送石 NPC(天空之城)",
    definition: npc2012014,
  },
  {
    id: "npc-script-text-2012015",
    name: "傳送石 NPC(天空之城)",
    definition: npc2012015,
  },
  {
    id: "npc-script-text-2012021",
    name: "前往神木村的航班員",
    definition: npc2012021,
  },
  {
    id: "npc-script-text-2012022",
    name: "神木村航班員",
    definition: npc2012022,
  },
  {
    id: "npc-script-text-2012024",
    name: "燈神下船員(天空之城)",
    definition: npc2012024,
  },
  {
    id: "npc-script-text-2012025",
    name: "前往納希的燈神員",
    definition: npc2012025,
  },
  {
    id: "npc-script-text-2013000",
    name: "天空之城組隊任務入口",
    definition: npc2013000,
  },
  {
    id: "npc-script-text-2032001",
    name: "黑暗水晶精煉師(天空之城)",
    definition: npc2032001,
  },
  {
    id: "npc-script-text-2041001",
    name: "列車下車員(天空之城)",
    definition: npc2041001,
  },
  {
    id: "npc-script-text-2042000",
    name: "怪物嘉年華 史比蓋爾曼(天空之城)",
    definition: npc2042000,
  },
  {
    id: "npc-script-text-2090005",
    name: "委託受理 NPC(天空之城)",
    definition: npc2090005,
  },
  {
    id: "npc-script-text-9000011",
    name: "活動嚮導(天空之城,週年活動)",
    definition: npc9000011,
  },
  {
    id: "npc-script-text-9200101",
    name: "瞳孔放大片 羅姆斯博士(天空之城)",
    definition: npc9200101,
  },
  {
    id: "npc-script-text-9201025",
    name: "愛情妖精娜娜 Nana(天空之城)",
    definition: npc9201025,
  }, // batch — 2026-12-12 幸福村 region batch 11
  {
    id: "npc-script-text-2001001",
    name: "聖誕樹 (幸福村)",
    definition: npc2001001,
  },
  {
    id: "npc-script-text-2001002",
    name: "聖誕樹 (幸福村)",
    definition: npc2001002,
  },
  {
    id: "npc-script-text-2001003",
    name: "聖誕樹 (幸福村)",
    definition: npc2001003,
  },
  { id: "npc-script-text-2001004", name: "離開幸福村", definition: npc2001004 },
  { id: "npc-script-text-2002000", name: "離開幸福村", definition: npc2002000 },
  {
    id: "npc-script-text-9201033",
    name: "夏隆神殿傳送員",
    definition: npc9201033,
  },
  { id: "npc-script-text-9209100", name: "聖誕老人", definition: npc9209100 },
  {
    id: "npc-script-text-9220004",
    name: "突襲任務 NPC (幸福村)",
    definition: npc9220004,
  },
  {
    id: "npc-script-text-9220005",
    name: "飄雪器傳送員",
    definition: npc9220005,
  }, // batch — 2026-12-12 冰原雪域 region batch 12
  {
    id: "npc-script-text-2020000",
    name: "武器精煉師 (冰原雪域)",
    definition: npc2020000,
  },
  {
    id: "npc-script-text-2020002",
    name: "製鞋師 (冰原雪域)",
    definition: npc2020002,
  },
  {
    id: "npc-script-text-2020005",
    name: "道具商 (冰原雪域)",
    definition: npc2020005,
  },
  {
    id: "npc-script-text-2020008",
    name: "戰士長老 (三轉)",
    definition: npc2020008,
  },
  {
    id: "npc-script-text-2020009",
    name: "魔法師長老 (三轉)",
    definition: npc2020009,
  },
  {
    id: "npc-script-text-2020010",
    name: "弓箭手長老 (三轉)",
    definition: npc2020010,
  },
  {
    id: "npc-script-text-2020011",
    name: "盜賊長老 (三轉)",
    definition: npc2020011,
  },
  {
    id: "npc-script-text-2020013",
    name: "海盜長老 (三轉)",
    definition: npc2020013,
  },
  {
    id: "npc-script-text-2023000",
    name: "頂級服務 NPC (冰原雪域)",
    definition: npc2023000,
  },
  {
    id: "npc-script-text-2030000",
    name: "守衛 (冰原雪域深處)",
    definition: npc2030000,
  },
  {
    id: "npc-script-text-2030006",
    name: "聖石試煉 NPC",
    definition: npc2030006,
  },
  {
    id: "npc-script-text-2030008",
    name: "札昆組隊任務 NPC",
    definition: npc2030008,
  },
  {
    id: "npc-script-text-2030013",
    name: "遠征入口 NPC",
    definition: npc2030013,
  }, // batch — 2026-12-12 玩具城 region batch 13
  {
    id: "npc-script-text-2040000",
    name: "入口管理員 (玩具城)",
    definition: npc2040000,
  },
  {
    id: "npc-script-text-2040003",
    name: "時間神殿入口 NPC",
    definition: npc2040003,
  },
  {
    id: "npc-script-text-2040014",
    name: "遊戲組製作師",
    definition: npc2040014,
  },
  {
    id: "npc-script-text-2040016",
    name: "武器精煉師 (玩具城)",
    definition: npc2040016,
  },
  {
    id: "npc-script-text-2040019",
    name: "整形外科 (隨機)",
    definition: npc2040019,
  },
  { id: "npc-script-text-2040020", name: "手套製作師", definition: npc2040020 },
  { id: "npc-script-text-2040021", name: "鞋子製作師", definition: npc2040021 },
  {
    id: "npc-script-text-2040022",
    name: "道具製作師 (玩具城)",
    definition: npc2040022,
  },
  { id: "npc-script-text-2040032", name: "寵物訓練師", definition: npc2040032 },
  {
    id: "npc-script-text-2040033",
    name: "訓練師 佛洛德",
    definition: npc2040033,
  },
  {
    id: "npc-script-text-2040046",
    name: "好友名單擴充 NPC",
    definition: npc2040046,
  },
  {
    id: "npc-script-text-2040048",
    name: "道具商 (玩具城)",
    definition: npc2040048,
  },
  {
    id: "npc-script-text-2041000",
    name: "天空之城列車售票員",
    definition: npc2041000,
  },
  {
    id: "npc-script-text-2041007",
    name: "玩具城美髮沙龍",
    definition: npc2041007,
  },
  {
    id: "npc-script-text-2041009",
    name: "美髮沙龍助理",
    definition: npc2041009,
  },
  {
    id: "npc-script-text-2041010",
    name: "玩具城整形外科",
    definition: npc2041010,
  },
  {
    id: "npc-script-text-2041013",
    name: "玩具城皮膚護理",
    definition: npc2041013,
  },
  {
    id: "npc-script-text-2041023",
    name: "屬性塔納托斯組隊任務 NPC",
    definition: npc2041023,
  },
  {
    id: "npc-script-text-2041026",
    name: "超自然監視員",
    definition: npc2041026,
  },
  {
    id: "npc-script-text-9103001",
    name: "玩具城迷宮組隊任務 NPC",
    definition: npc9103001,
  },
  {
    id: "npc-script-text-9200102",
    name: "鮑許博士 (瞳孔放大片)",
    definition: npc9200102,
  },
  {
    id: "npc-script-text-9201026",
    name: "愛的精靈 娜娜",
    definition: npc9201026,
  }, // batch — 2026-12-12 外部區域 region batch 14
  {
    id: "npc-script-text-2040002",
    name: "娃娃屋入口 NPC",
    definition: npc2040002,
  },
  {
    id: "npc-script-text-2040024",
    name: "第一伊奧斯之石",
    definition: npc2040024,
  },
  {
    id: "npc-script-text-2040025",
    name: "第二伊奧斯之石",
    definition: npc2040025,
  },
  {
    id: "npc-script-text-2040026",
    name: "第三伊奧斯之石",
    definition: npc2040026,
  },
  {
    id: "npc-script-text-2040027",
    name: "第四伊奧斯之石",
    definition: npc2040027,
  },
  {
    id: "npc-script-text-2040034",
    name: "次元裂縫組隊任務 NPC",
    definition: npc2040034,
  }, // batch — 2026-12-12 童話村 region batch 15
  {
    id: "npc-script-text-2040052",
    name: "圖書館管理員 (童話村)",
    definition: npc2040052,
  }, // batch — 2026-12-12 水之都 region batch 16
  {
    id: "npc-script-text-2060005",
    name: "守護豬任務 NPC (水之都)",
    definition: npc2060005,
  },
  {
    id: "npc-script-text-2060009",
    name: "商人 (水之都)",
    definition: npc2060009,
  },
  {
    id: "npc-script-text-2060100",
    name: "海女巫 卡爾塔",
    definition: npc2060100,
  }, // batch — 2026-12-12 神木村 region batch 17
  {
    id: "npc-script-text-2080000",
    name: "龍之精髓武器師 (神木村)",
    definition: npc2080000,
  },
  {
    id: "npc-script-text-2081000",
    name: "魔法種子商人",
    definition: npc2081000,
  },
  {
    id: "npc-script-text-2081005",
    name: "生命的洞穴入口 (黑龍王)",
    definition: npc2081005,
  },
  {
    id: "npc-script-text-2081009",
    name: "訓練場入口 NPC",
    definition: npc2081009,
  },
  {
    id: "npc-script-text-2081100",
    name: "第四次轉職大師",
    definition: npc2081100,
  },
  {
    id: "npc-script-text-2081200",
    name: "第四次轉職大師",
    definition: npc2081200,
  },
  {
    id: "npc-script-text-2081300",
    name: "第四次轉職大師",
    definition: npc2081300,
  },
  {
    id: "npc-script-text-2081400",
    name: "第四次轉職大師",
    definition: npc2081400,
  },
  {
    id: "npc-script-text-2081500",
    name: "第四次轉職大師",
    definition: npc2081500,
  },
  {
    id: "npc-script-text-2082000",
    name: "入口管理員 (神木村)",
    definition: npc2082000,
  },
  {
    id: "npc-script-text-2082001",
    name: "飛行船售票員 (往天空之城)",
    definition: npc2082001,
  },
  {
    id: "npc-script-text-2082002",
    name: "飛行船下船 NPC",
    definition: npc2082002,
  },
  {
    id: "npc-script-text-2082003",
    name: "半龍人 (變身為龍)",
    definition: npc2082003,
  },
  {
    id: "npc-script-text-2083006",
    name: "時光機 NPC (新葉城)",
    definition: npc2083006,
  }, // batch — 2026-12-12 桃花仙境 region batch 18
  {
    id: "npc-script-text-2090004",
    name: "藥草師 (桃花仙境)",
    definition: npc2090004,
  },
  {
    id: "npc-script-text-2090100",
    name: "桃花仙境美髮店",
    definition: npc2090100,
  },
  {
    id: "npc-script-text-2090101",
    name: "美髮店助理 (桃花仙境)",
    definition: npc2090101,
  },
  {
    id: "npc-script-text-2090102",
    name: "桃花仙境皮膚護理",
    definition: npc2090102,
  },
  {
    id: "npc-script-text-2090103",
    name: "整形醫師 帕塔",
    definition: npc2090103,
  },
  {
    id: "npc-script-text-2090104",
    name: "實習生 諾瑪",
    definition: npc2090104,
  },
  {
    id: "npc-script-text-2091006",
    name: "太常的公告板",
    definition: npc2091006,
  },
  {
    id: "npc-script-text-2091009",
    name: "封印寺院 NPC",
    definition: npc2091009,
  }, // batch — 2026-12-12 靈藥幻境 region batch 19
  {
    id: "npc-script-text-2094000",
    name: "海盜船組隊任務 NPC",
    definition: npc2094000,
  }, // batch — 2026-12-12 喵怪仙人領域 region batch 20
  {
    id: "npc-script-text-1095000",
    name: "懸崖指引 NPC (喵怪仙人領域)",
    definition: npc1095000,
  },
  {
    id: "npc-script-text-2091005",
    name: "桃花仙境道場守門人",
    definition: npc2091005,
  },
  {
    id: "npc-script-text-2095000",
    name: "拯救戴莉組隊任務 NPC",
    definition: npc2095000,
  }, // batch — 2026-12-12 納希綠洲城 region batch 21
  {
    id: "npc-script-text-2100001",
    name: "寶石精煉師 瑪茲拉",
    definition: npc2100001,
  },
  {
    id: "npc-script-text-2100005",
    name: "美髮助理 夏蒂 (一般)",
    definition: npc2100005,
  },
  {
    id: "npc-script-text-2100006",
    name: "美髮師 (VIP)",
    definition: npc2100006,
  },
  {
    id: "npc-script-text-2100007",
    name: "納希皮膚護理",
    definition: npc2100007,
  },
  {
    id: "npc-script-text-2100008",
    name: "納希整形外科",
    definition: npc2100008,
  },
  {
    id: "npc-script-text-2100009",
    name: "整臉助理醫師",
    definition: npc2100009,
  },
  {
    id: "npc-script-text-2101013",
    name: "海外直達飛行船 (往維多利亞島)",
    definition: npc2101013,
  },
  {
    id: "npc-script-text-2102000",
    name: "精靈飛毯售票員",
    definition: npc2102000,
  },
  {
    id: "npc-script-text-2102002",
    name: "入口管理員 (納希)",
    definition: npc2102002,
  },
  {
    id: "npc-script-text-2103000",
    name: "綠洲之水任務 NPC",
    definition: npc2103000,
  },
  {
    id: "npc-script-text-2103001",
    name: "鐵匠 (納希)",
    definition: npc2103001,
  },
  {
    id: "npc-script-text-2110005",
    name: "搭乘服務 NPC (納希)",
    definition: npc2110005,
  }, // batch — 2026-12-12 瑪迦提亞城 region batch 22
  {
    id: "npc-script-text-2111000",
    name: "瑪迦提亞長老",
    definition: npc2111000,
  },
  { id: "npc-script-text-2111003", name: "機械人偶", definition: npc2111003 },
  {
    id: "npc-script-text-2111006",
    name: "幽靈 NPC (瑪迦提亞)",
    definition: npc2111006,
  },
  { id: "npc-script-text-2111011", name: "蜘蛛網之牆", definition: npc2111011 },
  { id: "npc-script-text-2111013", name: "畫框機關", definition: npc2111013 },
  {
    id: "npc-script-text-2111014",
    name: "迪蘭博士的日記",
    definition: npc2111014,
  },
  {
    id: "npc-script-text-2111015",
    name: "羅素隆的藥丸",
    definition: npc2111015,
  },
  {
    id: "npc-script-text-2111017",
    name: "謎題 NPC (瑪迦提亞)",
    definition: npc2111017,
  },
  {
    id: "npc-script-text-2111018",
    name: "謎題 NPC (瑪迦提亞)",
    definition: npc2111018,
  },
  {
    id: "npc-script-text-2111019",
    name: "謎題 NPC (瑪迦提亞)",
    definition: npc2111019,
  },
  {
    id: "npc-script-text-2111025",
    name: "自動保全系統控制裝置",
    definition: npc2111025,
  },
  { id: "npc-script-text-2111026", name: "魔法五芒星", definition: npc2111026 },
  {
    id: "npc-script-text-2112003",
    name: "羅密歐與茱麗葉PQ (艾爾卡帝諾)",
    definition: npc2112003,
  },
  {
    id: "npc-script-text-2112004",
    name: "羅密歐與茱麗葉PQ (傑努美斯)",
    definition: npc2112004,
  }, // batch — 2026-12-12 亞泰爾營地 region batch 23
  {
    id: "npc-script-text-2131001",
    name: "營地魔法師 (碎石)",
    definition: npc2131001,
  },
  {
    id: "npc-script-text-2131003",
    name: "營地醫護 (黑色孢子)",
    definition: npc2131003,
  },
  {
    id: "npc-script-text-2131005",
    name: "營地取水 (蝸牛殼)",
    definition: npc2131005,
  },
  {
    id: "npc-script-text-2131006",
    name: "營地傷兵 (野豬皮)",
    definition: npc2131006,
  },
  {
    id: "npc-script-text-2131007",
    name: "營地劍士 (樹幹)",
    definition: npc2131007,
  },
  {
    id: "npc-script-text-2133000",
    name: "艾琳森林PQ (毒霧森林)",
    definition: npc2133000,
  }, // batch — 2026-12-12 中心商務區 region batch 24
  {
    id: "npc-script-text-9201135",
    name: "返程搭車 NPC (CBD/馬來西亞)",
    definition: npc9201135,
  },
  {
    id: "npc-script-text-9270018",
    name: "機上廣播員 (新加坡↔墮落城市)",
    definition: npc9270018,
  },
  {
    id: "npc-script-text-9270023",
    name: "整形外科 (隨機,CBD)",
    definition: npc9270023,
  },
  {
    id: "npc-script-text-9270024",
    name: "整形外科 (選臉,CBD)",
    definition: npc9270024,
  },
  {
    id: "npc-script-text-9270025",
    name: "蓮花花皮膚護理",
    definition: npc9270025,
  },
  {
    id: "npc-script-text-9270026",
    name: "大眼睛放大片店 希克斯",
    definition: npc9270026,
  },
  {
    id: "npc-script-text-9270036",
    name: "快手美髮沙龍",
    definition: npc9270036,
  },
  {
    id: "npc-script-text-9270037",
    name: "美髮沙龍助理 (CBD)",
    definition: npc9270037,
  },
  {
    id: "npc-script-text-9270038",
    name: "新加坡機場 夏隆",
    definition: npc9270038,
  }, // batch — 2026-12-12 鄉村鎮 region batch 25
  {
    id: "npc-script-text-9270047",
    name: "遠征入口 NPC (鄉村鎮)",
    definition: npc9270047,
  }, // batch — 2026-12-12 新葉城 region batch 26
  {
    id: "npc-script-text-9201050",
    name: "新葉城市長 (測驗/導覽)",
    definition: npc9201050,
  },
  {
    id: "npc-script-text-9201056",
    name: "收費 NPC (新葉城)",
    definition: npc9201056,
  },
  {
    id: "npc-script-text-9201061",
    name: "瞳孔放大片 波馬克",
    definition: npc9201061,
  },
  {
    id: "npc-script-text-9201062",
    name: "瞳孔放大片 J.J.",
    definition: npc9201062,
  },
  {
    id: "npc-script-text-9201063",
    name: "美髮助理 艾莉 (新葉城)",
    definition: npc9201063,
  },
  {
    id: "npc-script-text-9201064",
    name: "美髮店長 馬尼",
    definition: npc9201064,
  },
  {
    id: "npc-script-text-9201065",
    name: "新葉城皮膚護理",
    definition: npc9201065,
  },
  {
    id: "npc-script-text-9201068",
    name: "地鐵乘車 NPC (新葉城)",
    definition: npc9201068,
  },
  {
    id: "npc-script-text-9201069",
    name: "新葉城整形外科",
    definition: npc9201069,
  },
  {
    id: "npc-script-text-9201070",
    name: "整形外科 (隨機,新葉城)",
    definition: npc9201070,
  }, // batch — 2026-12-12 約爾 region batch 27
  {
    id: "npc-script-text-9201095",
    name: "製作商人 (約爾)",
    definition: npc9201095,
  },
  {
    id: "npc-script-text-9201097",
    name: "收購商人 (約爾)",
    definition: npc9201097,
  },
  {
    id: "npc-script-text-9201098",
    name: "暴風術士 (守衛約爾)",
    definition: npc9201098,
  },
  {
    id: "npc-script-text-9201100",
    name: "鴉爪傭兵團首領",
    definition: npc9201100,
  }, // batch — 2026-12-12 阿摩利亞 region batch 28
  {
    id: "npc-script-text-9201043",
    name: "大力士阿摩斯 (阿摩利亞挑戰)",
    definition: npc9201043,
  },
  {
    id: "npc-script-text-9201048",
    name: "阿摩利亞挑戰組隊任務 NPC",
    definition: npc9201048,
  }, // batch — 2026-12-12 MV巢穴 region batch 28b
  {
    id: "npc-script-text-9220018",
    name: "MV 的巢穴組隊任務 NPC",
    definition: npc9220018,
  },
  {
    id: "npc-script-text-9220019",
    name: "MV 寶藏室 NPC",
    definition: npc9220019,
  }, // batch — 2026-12-12 古代神社 region batch 29
  {
    id: "npc-script-text-9110002",
    name: "香菇神社 (古代神社)",
    definition: npc9110002,
  }, // batch — 2026-12-12 昭和村 region batch 30
  {
    id: "npc-script-text-9120003",
    name: "店員 (昭和村)",
    definition: npc9120003,
  },
  {
    id: "npc-script-text-9120010",
    name: "道具鑑定師 (昭和村)",
    definition: npc9120010,
  },
  {
    id: "npc-script-text-9120013",
    name: "貓咪 NPC (炸雞/橘色彈珠)",
    definition: npc9120013,
  },
  {
    id: "npc-script-text-9120100",
    name: "昭和村美髮店",
    definition: npc9120100,
  },
  {
    id: "npc-script-text-9120101",
    name: "美髮店助理 (昭和村)",
    definition: npc9120101,
  },
  {
    id: "npc-script-text-9120102",
    name: "昭和村整形外科",
    definition: npc9120102,
  },
  {
    id: "npc-script-text-9120103",
    name: "整形外科 (隨機,昭和村)",
    definition: npc9120103,
  },
  {
    id: "npc-script-text-9120200",
    name: "藏身處出入口 NPC",
    definition: npc9120200,
  },
  {
    id: "npc-script-text-9120201",
    name: "遠征入口 NPC (昭和村)",
    definition: npc9120201,
  }, // batch — 2026-12-12 小區混合 region batch 30
  {
    id: "npc-script-text-1063016",
    name: "試煉出口 NPC (弓箭手修煉場)",
    definition: npc1063016,
  },
  {
    id: "npc-script-text-1063017",
    name: "大師試煉入口 (弓箭手修煉場)",
    definition: npc1063017,
  },
  {
    id: "npc-script-text-1092090",
    name: "擠奶乳牛 (秘密場所)",
    definition: npc1092090,
  },
  {
    id: "npc-script-text-1092091",
    name: "擠奶乳牛 (秘密場所)",
    definition: npc1092091,
  },
  {
    id: "npc-script-text-1092094",
    name: "飢餓的小牛 (秘密場所)",
    definition: npc1092094,
  },
  {
    id: "npc-script-text-1092095",
    name: "飢餓的小牛 (秘密場所)",
    definition: npc1092095,
  },
  {
    id: "npc-script-text-1104200",
    name: "騎士同袍 (前往修煉場的路)",
    definition: npc1104200,
  },
  {
    id: "npc-script-text-2042005",
    name: "怪物嘉年華2 (休菲凱曼的辦公室)",
    definition: npc2042005,
  },
  {
    id: "npc-script-text-2071012",
    name: "害羞 NPC (野豬的領土)",
    definition: npc2071012,
  },
  {
    id: "npc-script-text-9000037",
    name: "頭目接力組隊任務 NPC (攝影區入口)",
    definition: npc9000037,
  },
  {
    id: "npc-script-text-9030000",
    name: "商人取回 NPC (自由市場入口)",
    definition: npc9030000,
  }, // batch — unplaced batch A: Victoria/Ossyria 腳本 NPC 自譯
  {
    id: "npc-script-text-1012113",
    name: "湯米 (豬豬鎮PQ)",
    definition: npc1012113,
  },
  {
    id: "npc-script-text-1012114",
    name: "守護犬 (月兔PQ)",
    definition: npc1012114,
  },
  {
    id: "npc-script-text-1012118",
    name: "特別訓練中心入口",
    definition: npc1012118,
  },
  {
    id: "npc-script-text-1013001",
    name: "龍之大師引導 NPC",
    definition: npc1013001,
  },
  { id: "npc-script-text-1013104", name: "蛋任務 NPC", definition: npc1013104 },
  {
    id: "npc-script-text-1013200",
    name: "小豬提示 NPC",
    definition: npc1013200,
  },
  {
    id: "npc-script-text-1022104",
    name: "訓練場入口 (勇士之村)",
    definition: npc1022104,
  },
  {
    id: "npc-script-text-1032109",
    name: "黑影事件 NPC",
    definition: npc1032109,
  },
  {
    id: "npc-script-text-1032113",
    name: "訓練場入口 (魔法森林)",
    definition: npc1032113,
  },
  { id: "npc-script-text-1052012", name: "網咖管理員", definition: npc1052012 },
  {
    id: "npc-script-text-1052013",
    name: "頂級大道PQ NPC",
    definition: npc1052013,
  },
  {
    id: "npc-script-text-1052014",
    name: "橡皮擦機器 NPC",
    definition: npc1052014,
  },
  {
    id: "npc-script-text-1052113",
    name: "訓練場入口 (墮落城市)",
    definition: npc1052113,
  },
  {
    id: "npc-script-text-1052115",
    name: "林先生 (999號列車)",
    definition: npc1052115,
  },
  {
    id: "npc-script-text-1061010",
    name: "離開 NPC (睡夢森林)",
    definition: npc1061010,
  },
  {
    id: "npc-script-text-1061018",
    name: "巴洛古戰場 NPC",
    definition: npc1061018,
  },
  { id: "npc-script-text-1095001", name: "訓練場入口", definition: npc1095001 },
  { id: "npc-script-text-1096003", name: "猴子 NPC", definition: npc1096003 },
  { id: "npc-script-text-1096005", name: "同行 NPC", definition: npc1096005 },
  {
    id: "npc-script-text-1100003",
    name: "搭乘收費 NPC",
    definition: npc1100003,
  },
  {
    id: "npc-script-text-1100004",
    name: "搭乘收費 NPC",
    definition: npc1100004,
  },
  {
    id: "npc-script-text-1101001",
    name: "祝福 NPC (艾蕾普)",
    definition: npc1101001,
  },
  {
    id: "npc-script-text-1101008",
    name: "皇家騎士團引導員",
    definition: npc1101008,
  },
  {
    id: "npc-script-text-1102001",
    name: "訓練大廳 NPC",
    definition: npc1102001,
  },
  {
    id: "npc-script-text-1102003",
    name: "騎士會議廳 NPC",
    definition: npc1102003,
  },
  {
    id: "npc-script-text-1103005",
    name: "轉職官 (皇家騎士團)",
    definition: npc1103005,
  },
  {
    id: "npc-script-text-1104000",
    name: "黑翼軍團 NPC",
    definition: npc1104000,
  },
  {
    id: "npc-script-text-1104002",
    name: "黑女巫 (黑翼軍團)",
    definition: npc1104002,
  },
  {
    id: "npc-script-text-1104100",
    name: "黑翼軍團搜索兵",
    definition: npc1104100,
  },
  {
    id: "npc-script-text-1104101",
    name: "黑翼軍團搜索兵",
    definition: npc1104101,
  },
  {
    id: "npc-script-text-1104102",
    name: "黑翼軍團搜索兵",
    definition: npc1104102,
  },
  {
    id: "npc-script-text-1104103",
    name: "黑翼軍團搜索兵",
    definition: npc1104103,
  },
  {
    id: "npc-script-text-1104104",
    name: "黑翼軍團搜索兵",
    definition: npc1104104,
  },
  {
    id: "npc-script-text-1104201",
    name: "女皇 (前往修煉場的路)",
    definition: npc1104201,
  },
  {
    id: "npc-script-text-1200003",
    name: "搭乘收費 NPC (鯨魚號)",
    definition: npc1200003,
  },
  {
    id: "npc-script-text-1202000",
    name: "莉琳 (阿蘭序章)",
    definition: npc1202000,
  },
  {
    id: "npc-script-text-1202009",
    name: "脾氣差 NPC (艾蓮島)",
    definition: npc1202009,
  },
  {
    id: "npc-script-text-1202010",
    name: "名人堂 NPC (艾蓮島)",
    definition: npc1202010,
  },
  {
    id: "npc-script-text-1204001",
    name: "傀儡師 法蘭西斯",
    definition: npc1204001,
  },
  {
    id: "npc-script-text-1209000",
    name: "阿蘭序章 NPC",
    definition: npc1209000,
  },
  {
    id: "npc-script-text-1300013",
    name: "沛沛王/首相頭目入口",
    definition: npc1300013,
  },
  {
    id: "npc-script-text-2013001",
    name: "侍從長 伊克 (密涅瓦PQ)",
    definition: npc2013001,
  },
  {
    id: "npc-script-text-2013002",
    name: "密涅瓦 (出口)",
    definition: npc2013002,
  },
  {
    id: "npc-script-text-2030010",
    name: "札昆出口 NPC",
    definition: npc2030010,
  },
  {
    id: "npc-script-text-2030011",
    name: "離開 NPC (札昆)",
    definition: npc2030011,
  },
  {
    id: "npc-script-text-2032002",
    name: "札昆礦坑試煉 NPC",
    definition: npc2032002,
  },
  {
    id: "npc-script-text-2032003",
    name: "火焰的吐息 NPC",
    definition: npc2032003,
  },
  {
    id: "npc-script-text-2040035",
    name: "次元裂縫封印獎勵 NPC",
    definition: npc2040035,
  },
  {
    id: "npc-script-text-2040036",
    name: "蒐集關卡 NPC",
    definition: npc2040036,
  },
  {
    id: "npc-script-text-2040037",
    name: "蒐集關卡 NPC",
    definition: npc2040037,
  },
  {
    id: "npc-script-text-2040038",
    name: "蒐集關卡 NPC",
    definition: npc2040038,
  },
  {
    id: "npc-script-text-2040039",
    name: "蒐集關卡 NPC",
    definition: npc2040039,
  },
  {
    id: "npc-script-text-2040040",
    name: "蒐集關卡 NPC",
    definition: npc2040040,
  },
  {
    id: "npc-script-text-2040042",
    name: "蒐集關卡 NPC",
    definition: npc2040042,
  },
  {
    id: "npc-script-text-2040043",
    name: "箱子謎題關卡 NPC",
    definition: npc2040043,
  },
  {
    id: "npc-script-text-2040044",
    name: "愛麗沙頭目關卡 NPC",
    definition: npc2040044,
  },
  {
    id: "npc-script-text-2040045",
    name: "獎勵關卡 NPC",
    definition: npc2040045,
  },
  {
    id: "npc-script-text-2040047",
    name: "招募地圖引導 NPC",
    definition: npc2040047,
  },
  {
    id: "npc-script-text-2041025",
    name: "逃生傳送 NPC",
    definition: npc2041025,
  },
  {
    id: "npc-script-text-2042001",
    name: "施皮格曼 (怪物嘉年華)",
    definition: npc2042001,
  },
  {
    id: "npc-script-text-2042007",
    name: "怪物嘉年華離場 NPC",
    definition: npc2042007,
  },
  {
    id: "npc-script-text-2081010",
    name: "離開區域 NPC (神木村)",
    definition: npc2081010,
  },
  {
    id: "npc-script-text-2082014",
    name: "任務指引 NPC (船首)",
    definition: npc2082014,
  },
  {
    id: "npc-script-text-2083000",
    name: "黑龍王之穴入口",
    definition: npc2083000,
  },
  {
    id: "npc-script-text-2083001",
    name: "黑龍王組隊任務 NPC",
    definition: npc2083001,
  },
  {
    id: "npc-script-text-2083002",
    name: "離開 NPC (神木村)",
    definition: npc2083002,
  },
  {
    id: "npc-script-text-2083004",
    name: "黑龍王遠征 NPC",
    definition: npc2083004,
  },
  {
    id: "npc-script-text-2083005",
    name: "噴泉舀水 NPC",
    definition: npc2083005,
  },
  {
    id: "npc-script-text-2093004",
    name: "搭乘服務 NPC",
    definition: npc2093004,
  },
  {
    id: "npc-script-text-2094001",
    name: "獲救 NPC (海盜船)",
    definition: npc2094001,
  },
  {
    id: "npc-script-text-2094002",
    name: "海盜船進攻指揮 NPC",
    definition: npc2094002,
  },
  {
    id: "npc-script-text-2101014",
    name: "戰鬥競技場管理 NPC",
    definition: npc2101014,
  },
  {
    id: "npc-script-text-2101015",
    name: "競技場兌換 NPC",
    definition: npc2101015,
  },
  {
    id: "npc-script-text-2101016",
    name: "競技場兌換 NPC",
    definition: npc2101016,
  },
  {
    id: "npc-script-text-2101017",
    name: "競技場主持 NPC",
    definition: npc2101017,
  },
  {
    id: "npc-script-text-2101018",
    name: "納希競技場挑戰 NPC",
    definition: npc2101018,
  },
  {
    id: "npc-script-text-2103002",
    name: "偷戒指事件 NPC",
    definition: npc2103002,
  },
  {
    id: "npc-script-text-2103013",
    name: "金字塔組隊任務 NPC (奈特)",
    definition: npc2103013,
  },
  {
    id: "npc-script-text-2111010",
    name: "機密文件 NPC",
    definition: npc2111010,
  },
  {
    id: "npc-script-text-2111023",
    name: "法陣碎片 NPC",
    definition: npc2111023,
  },
  {
    id: "npc-script-text-2112000",
    name: "反派 (法蘭克洛伊德)",
    definition: npc2112000,
  },
  {
    id: "npc-script-text-2112001",
    name: "尤勒特 (戰敗)",
    definition: npc2112001,
  },
  {
    id: "npc-script-text-2112005",
    name: "救羅密歐 NPC",
    definition: npc2112005,
  },
  {
    id: "npc-script-text-2112006",
    name: "救茱麗葉 NPC",
    definition: npc2112006,
  },
  {
    id: "npc-script-text-2112007",
    name: "信件機關 NPC",
    definition: npc2112007,
  },
  {
    id: "npc-script-text-2112010",
    name: "反派 (法蘭克洛伊德)",
    definition: npc2112010,
  },
  {
    id: "npc-script-text-2112011",
    name: "尤勒特 (戰敗)",
    definition: npc2112011,
  },
  {
    id: "npc-script-text-2112013",
    name: "信件機關 NPC",
    definition: npc2112013,
  },
  {
    id: "npc-script-text-2112016",
    name: "檔案整理 NPC",
    definition: npc2112016,
  },
  {
    id: "npc-script-text-2112018",
    name: "結局 NPC (瑪迦提亞)",
    definition: npc2112018,
  },
  {
    id: "npc-script-text-2133001",
    name: "艾琳森林PQ 捕捉 NPC",
    definition: npc2133001,
  },
  {
    id: "npc-script-text-2133002",
    name: "離開關卡 NPC",
    definition: npc2133002,
  },
  {
    id: "npc-script-text-2133004",
    name: "石之祭壇引導 NPC",
    definition: npc2133004,
  },
  {
    id: "npc-script-text-2141000",
    name: "克里斯頓 (粉紅豆序章)",
    definition: npc2141000,
  },
  {
    id: "npc-script-text-2141001",
    name: "粉紅豆遠征 NPC",
    definition: npc2141001,
  },
  {
    id: "npc-script-text-2141002",
    name: "粉紅豆結算 NPC",
    definition: npc2141002,
  }, // batch — unplaced batch B: 婚禮/緋紅森林要塞/活動 腳本 NPC 自譯
  {
    id: "npc-script-text-9000002",
    name: "活動獲勝 NPC (祕密卷軸)",
    definition: npc9000002,
  },
  {
    id: "npc-script-text-9000004",
    name: "活動關卡 NPC",
    definition: npc9000004,
  },
  {
    id: "npc-script-text-9000010",
    name: "活動落敗 NPC",
    definition: npc9000010,
  },
  {
    id: "npc-script-text-9000012",
    name: "夏日活動武器商",
    definition: npc9000012,
  },
  {
    id: "npc-script-text-9000019",
    name: "活動道具欄檢查 NPC",
    definition: npc9000019,
  },
  {
    id: "npc-script-text-9000049",
    name: "高塔解鎖 NPC",
    definition: npc9000049,
  },
  {
    id: "npc-script-text-9001102",
    name: "小月兔 (嘎嘎事件)",
    definition: npc9001102,
  },
  {
    id: "npc-script-text-9001105",
    name: "月亮老爺爺 (救嘎嘎)",
    definition: npc9001105,
  },
  {
    id: "npc-script-text-9020001",
    name: "活動關卡主持 NPC",
    definition: npc9020001,
  },
  {
    id: "npc-script-text-9020002",
    name: "返回城市 NPC",
    definition: npc9020002,
  },
  {
    id: "npc-script-text-9040001",
    name: "道具欄檢查 NPC",
    definition: npc9040001,
  },
  {
    id: "npc-script-text-9040003",
    name: "沙蓮尼安公會任務 老者",
    definition: npc9040003,
  },
  {
    id: "npc-script-text-9040005",
    name: "離開公會任務 NPC",
    definition: npc9040005,
  },
  {
    id: "npc-script-text-9040006",
    name: "家臣噴泉試煉 NPC",
    definition: npc9040006,
  },
  {
    id: "npc-script-text-9040009",
    name: "雕像圖樣試煉 NPC",
    definition: npc9040009,
  },
  {
    id: "npc-script-text-9040010",
    name: "魯比安最終試煉 NPC",
    definition: npc9040010,
  },
  {
    id: "npc-script-text-9060000",
    name: "動物園傳送 NPC",
    definition: npc9060000,
  },
  {
    id: "npc-script-text-9103000",
    name: "折價券PQ NPC",
    definition: npc9103000,
  },
  {
    id: "npc-script-text-9103002",
    name: "折價券PQ 獎勵 NPC",
    definition: npc9103002,
  },
  {
    id: "npc-script-text-9103003",
    name: "返回路迪 NPC",
    definition: npc9103003,
  },
  {
    id: "npc-script-text-9105004",
    name: "假期PQ (幸福村)",
    definition: npc9105004,
  },
  {
    id: "npc-script-text-9105005",
    name: "離開幸福村 NPC",
    definition: npc9105005,
  },
  {
    id: "npc-script-text-9120202",
    name: "城市解放 NPC",
    definition: npc9120202,
  },
  {
    id: "npc-script-text-9120203",
    name: "頭目戰結束 NPC",
    definition: npc9120203,
  },
  { id: "npc-script-text-9201000", name: "結婚珠寶師", definition: npc9201000 },
  {
    id: "npc-script-text-9201002",
    name: "約翰主教 (證婚)",
    definition: npc9201002,
  },
  {
    id: "npc-script-text-9201003",
    name: "爸爸媽媽 (祝福前置)",
    definition: npc9201003,
  },
  {
    id: "npc-script-text-9201004",
    name: "婚禮助理 (離婚)",
    definition: npc9201004,
  },
  {
    id: "npc-script-text-9201005",
    name: "聖堂婚禮預約 NPC",
    definition: npc9201005,
  },
  {
    id: "npc-script-text-9201006",
    name: "聖堂慶功引導 NPC",
    definition: npc9201006,
  },
  { id: "npc-script-text-9201007", name: "聖堂引座員", definition: npc9201007 },
  {
    id: "npc-script-text-9201008",
    name: "禮拜堂婚禮預約 NPC",
    definition: npc9201008,
  },
  {
    id: "npc-script-text-9201009",
    name: "禮拜堂引座員",
    definition: npc9201009,
  },
  {
    id: "npc-script-text-9201010",
    name: "禮拜堂慶功引導 NPC",
    definition: npc9201010,
  },
  {
    id: "npc-script-text-9201011",
    name: "貓王 (證婚)",
    definition: npc9201011,
  },
  {
    id: "npc-script-text-9201012",
    name: "禮拜堂婚禮助理",
    definition: npc9201012,
  },
  {
    id: "npc-script-text-9201014",
    name: "婚禮禮品登記處 NPC",
    definition: npc9201014,
  },
  {
    id: "npc-script-text-9201015",
    name: "阿摩利亞美髮店",
    definition: npc9201015,
  },
  {
    id: "npc-script-text-9201016",
    name: "美髮師西莫斯",
    definition: npc9201016,
  },
  {
    id: "npc-script-text-9201017",
    name: "羅伯茲醫生 (瞳孔放大片)",
    definition: npc9201017,
  },
  {
    id: "npc-script-text-9201018",
    name: "阿摩利亞整形外科",
    definition: npc9201018,
  },
  {
    id: "npc-script-text-9201019",
    name: "整形外科 (隨機)",
    definition: npc9201019,
  },
  {
    id: "npc-script-text-9201021",
    name: "未馴之心傳送 NPC",
    definition: npc9201021,
  },
  {
    id: "npc-script-text-9201039",
    name: "慶功宴美髮師",
    definition: npc9201039,
  },
  {
    id: "npc-script-text-9201042",
    name: "阿摩利亞挑戰兌換 NPC",
    definition: npc9201042,
  },
  {
    id: "npc-script-text-9201044",
    name: "阿摩利亞挑戰試煉 NPC",
    definition: npc9201044,
  },
  {
    id: "npc-script-text-9201045",
    name: "阿摩利亞挑戰頭目關 NPC",
    definition: npc9201045,
  },
  {
    id: "npc-script-text-9201046",
    name: "阿摩利亞挑戰獎勵 NPC",
    definition: npc9201046,
  },
  {
    id: "npc-script-text-9201047",
    name: "阿摩利亞挑戰魔法鏡 NPC",
    definition: npc9201047,
  },
  {
    id: "npc-script-text-9201049",
    name: "婚禮返回 NPC",
    definition: npc9201049,
  },
  {
    id: "npc-script-text-9201096",
    name: "打造道具 NPC",
    definition: npc9201096,
  },
  {
    id: "npc-script-text-9201103",
    name: "緋紅森林要塞 嚮導",
    definition: npc9201103,
  },
  {
    id: "npc-script-text-9201104",
    name: "要塞試煉守衛",
    definition: npc9201104,
  },
  {
    id: "npc-script-text-9201105",
    name: "要塞入口守衛",
    definition: npc9201105,
  },
  {
    id: "npc-script-text-9201107",
    name: "戰士殿堂 NPC",
    definition: npc9201107,
  },
  {
    id: "npc-script-text-9201108",
    name: "弓箭手殿堂 NPC",
    definition: npc9201108,
  },
  {
    id: "npc-script-text-9201109",
    name: "法師殿堂 NPC",
    definition: npc9201109,
  },
  {
    id: "npc-script-text-9201110",
    name: "盜賊殿堂 NPC",
    definition: npc9201110,
  },
  {
    id: "npc-script-text-9201112",
    name: "要塞內部嚮導",
    definition: npc9201112,
  },
  {
    id: "npc-script-text-9201113",
    name: "緋紅森林要塞PQ NPC",
    definition: npc9201113,
  },
  {
    id: "npc-script-text-9201115",
    name: "扭曲主宰 主持",
    definition: npc9201115,
  },
  {
    id: "npc-script-text-9201134",
    name: "斯卡利恩/塔卡 NPC",
    definition: npc9201134,
  },
  {
    id: "npc-script-text-9220020",
    name: "MV巢穴關卡 NPC",
    definition: npc9220020,
  },
  {
    id: "npc-script-text-9270033",
    name: "拉塔尼卡船長關 NPC",
    definition: npc9270033,
  },
  { id: "npc-script-text-9270043", name: "轉蛋機 NPC", definition: npc9270043 },
  { id: "npc-script-text-9900000", name: "測試 NPC", definition: npc9900000 },
  { id: "npc-script-text-9900001", name: "測試 NPC", definition: npc9900001 },
];
