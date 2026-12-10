/* =====================================================================
 * 晨露森旅 — data.js（純資料層）
 * 載入順序：index.html → <script src="data.js"> → <script src="game.js">
 * 本檔只放「資料與數值」，不含任何遊戲邏輯；game.js 一律讀 window.GAME_DATA。
 * 所有圖片位於 ./assets/，缺圖時 game.js 應改用各項目的 fallback（色塊＋字）。
 *
 * 單位約定
 *   時間：秒（s）　速度：格／秒　距離：格（戰場 3 列 × 5 欄）
 *   百分比欄位一律以「整數 %」表示（例：20 = 20%），倍率欄位以小數表示（例：1.6 = ×1.6）
 * ===================================================================== */
(function (root) {
  'use strict';

  /* ---------------------------------------------------------------
   * 0. 版本與存檔
   * --------------------------------------------------------------- */
  const META = {
    title: '晨露森旅',
    dataVersion: '2.0.0',
    build: '第 29 版・12/10',          // 畫面上顯示的版本，用來確認手機是否已更新
    whatsNew: {                      // 改版後第一次打開時跳出一次（新玩家不跳）
      id: 'v22',
      pets: ['pet_18', 'pet_19', 'pet_20', 'pet_21', 'pet_22', 'pet_23'],
      enemies: ['enemy_10', 'enemy_11', 'enemy_12', 'enemy_13', 'enemy_14', 'enemy_15'],
      notes: [
        '營地成員：挑 6 隻喜歡的夥伴住在營地（營地左下角）',
        '營地會跟著季節換上春、夏、秋、冬的景色',
        '第 2–5 章有自己的地圖，無盡模式換成晨霧戰場',
        '第 4、5 章換上新的關底 Boss',
        '第一次遇到新怪物時，會跳出一行打法說明',
        '第 3、4、5 章首次通關各送一隻新夥伴（已通關的會自動補發）',
        '鍛造工坊新增 3 件裝備，需要第 3–5 章掉落的新素材',
        '夥伴連攜：指定的夥伴同時在場上會觸發加成，共 11 組（夥伴詳細頁看得到）',
        '夥伴遠征：探索 › 夥伴遠征，派沒上場的夥伴出去走走，回來帶素材和明信片'
      ]
    },
    saveKey: 'morningdew_save_v1',   // localStorage key；改結構時升版並在 game.js 做遷移
    dailyResetHour: 4                // 每日任務／每日步數於本地時間 04:00 重置（避開 23:00 前後仍在玩的時段）
  };

  /* ---------------------------------------------------------------
   * 1. ASSETS — 圖片路徑（全部在 ./assets/）
   * --------------------------------------------------------------- */
  const ASSET_DIR = './assets/';
  const ASSETS = {
    pets: {
      pet_01: ASSET_DIR + 'pet_01.webp',
      pet_02: ASSET_DIR + 'pet_02.webp',
      pet_03: ASSET_DIR + 'pet_03.webp',
      pet_04: ASSET_DIR + 'pet_04.webp',
      pet_05: ASSET_DIR + 'pet_05.webp',
      pet_06: ASSET_DIR + 'pet_06.webp',
      pet_07: ASSET_DIR + 'pet_07.webp',
      pet_08: ASSET_DIR + 'pet_08.webp',
      pet_09: ASSET_DIR + 'pet_09.webp',
      pet_10: ASSET_DIR + 'pet_10.webp',
      pet_11: ASSET_DIR + 'pet_lord_01.webp',
      pet_12: ASSET_DIR + 'pet_lord_02.webp',
      pet_13: ASSET_DIR + 'pet_lord_03.webp',
      pet_14: ASSET_DIR + 'pet_season_01.webp',
      pet_15: ASSET_DIR + 'pet_season_02.webp',
      pet_16: ASSET_DIR + 'pet_season_03.webp',
      pet_17: ASSET_DIR + 'pet_season_04.webp',
      pet_18: ASSET_DIR + 'pet_18.webp',
      pet_19: ASSET_DIR + 'pet_19.webp',
      pet_20: ASSET_DIR + 'pet_20.webp',
      pet_21: ASSET_DIR + 'pet_21.webp',
      pet_22: ASSET_DIR + 'pet_22.webp',
      pet_23: ASSET_DIR + 'pet_23.webp'
    },
    // 進化立繪：[一階 Lv.10, 二階 Lv.30]
    petEvo: {
      pet_01: [ASSET_DIR + 'pet_01_evo1.webp', ASSET_DIR + 'pet_01_evo2.webp'],
      pet_02: [ASSET_DIR + 'pet_02_evo1.webp', ASSET_DIR + 'pet_02_evo2.webp'],
      pet_03: [ASSET_DIR + 'pet_03_evo1.webp', ASSET_DIR + 'pet_03_evo2.webp'],
      pet_04: [ASSET_DIR + 'pet_04_evo1.webp', ASSET_DIR + 'pet_04_evo2.webp'],
      pet_05: [ASSET_DIR + 'pet_05_evo1.webp', ASSET_DIR + 'pet_05_evo2.webp'],
      pet_06: [ASSET_DIR + 'pet_06_evo1.webp', ASSET_DIR + 'pet_06_evo2.webp'],
      pet_07: [ASSET_DIR + 'pet_07_evo1.webp', ASSET_DIR + 'pet_07_evo2.webp'],
      pet_08: [ASSET_DIR + 'pet_08_evo1.webp', ASSET_DIR + 'pet_08_evo2.webp'],
      pet_09: [ASSET_DIR + 'pet_09_evo1.webp', ASSET_DIR + 'pet_09_evo2.webp'],
      pet_10: [ASSET_DIR + 'pet_10_evo1.webp', ASSET_DIR + 'pet_10_evo2.webp'],
      pet_18: [ASSET_DIR + 'pet_18_evo1.webp', ASSET_DIR + 'pet_18_evo2.webp'],
      pet_19: [ASSET_DIR + 'pet_19_evo1.webp', ASSET_DIR + 'pet_19_evo2.webp'],
      pet_20: [ASSET_DIR + 'pet_20_evo1.webp', ASSET_DIR + 'pet_20_evo2.webp'],
      pet_21: [ASSET_DIR + 'pet_21_evo1.webp', ASSET_DIR + 'pet_21_evo2.webp'],
      pet_22: [ASSET_DIR + 'pet_22_evo1.webp', ASSET_DIR + 'pet_22_evo2.webp'],
      pet_23: [ASSET_DIR + 'pet_23_evo1.webp', ASSET_DIR + 'pet_23_evo2.webp']
    },
    enemies: {
      enemy_01: ASSET_DIR + 'enemy_01.webp',
      enemy_02: ASSET_DIR + 'enemy_02.webp',
      enemy_03: ASSET_DIR + 'enemy_03.webp',
      enemy_04: ASSET_DIR + 'enemy_04.webp',
      enemy_05: ASSET_DIR + 'enemy_05.webp',
      enemy_06: ASSET_DIR + 'enemy_06.webp',
      enemy_07: ASSET_DIR + 'enemy_07.webp',
      enemy_08: ASSET_DIR + 'enemy_08.webp',
      enemy_09: ASSET_DIR + 'enemy_09.webp',
      enemy_10: ASSET_DIR + 'enemy_10.webp',
      enemy_11: ASSET_DIR + 'enemy_11.webp',
      enemy_12: ASSET_DIR + 'enemy_12.webp',
      enemy_13: ASSET_DIR + 'enemy_13.webp',
      enemy_14: ASSET_DIR + 'enemy_14.webp',
      enemy_15: ASSET_DIR + 'enemy_15.webp'
    },
    materials: {
      mat_01: ASSET_DIR + 'mat_01.webp',
      mat_02: ASSET_DIR + 'mat_02.webp',
      mat_03: ASSET_DIR + 'mat_03.webp',
      mat_04: ASSET_DIR + 'mat_04.webp',
      mat_05: ASSET_DIR + 'mat_05.webp'
    },
    items: {
      item_exp_berry:   ASSET_DIR + 'item_exp_berry.webp',
      item_evo_stone:   ASSET_DIR + 'item_evo_stone.webp',
      item_shiny_charm: ASSET_DIR + 'item_shiny_charm.webp'
    },
    equipment: {
      eq_01: ASSET_DIR + 'eq_01.webp',
      eq_02: ASSET_DIR + 'eq_02.webp',
      eq_03: ASSET_DIR + 'eq_03.webp',
      eq_04: ASSET_DIR + 'eq_04.webp',
      eq_05: ASSET_DIR + 'eq_05.webp',
      eq_06: ASSET_DIR + 'eq_06.webp'
    },
    props: {
      trailChest: ASSET_DIR + 'trail_chest.webp',
      campBottle: ASSET_DIR + 'camp_bottle.webp',
      campBasket: ASSET_DIR + 'camp_basket.webp'
    },
    backgrounds: {
      camp:       ASSET_DIR + 'bg_camp.webp',
      map:        ASSET_DIR + 'bg_map.webp',
      trail:      ASSET_DIR + 'bg_trail.webp',
      battle:     ASSET_DIR + 'bg_battle.webp',
      battle_ch2: ASSET_DIR + 'bg_battle_ch2.webp',
      battle_ch3: ASSET_DIR + 'bg_battle_ch3.webp',
      battle_ch4: ASSET_DIR + 'bg_battle_ch4.webp',
      battle_ch5: ASSET_DIR + 'bg_battle_ch5.webp',
      battle_mist: ASSET_DIR + 'bg_battle_mist.webp',
      map_ch2: ASSET_DIR + 'bg_map_ch2.webp',
      map_ch3: ASSET_DIR + 'bg_map_ch3.webp',
      map_ch4: ASSET_DIR + 'bg_map_ch4.webp',
      map_ch5: ASSET_DIR + 'bg_map_ch5.webp'
    }
  };

  /* ---------------------------------------------------------------
   * 2. 基礎系統定義：屬性、職業、稀有度、貨幣、素材
   * --------------------------------------------------------------- */
  // 屬性相剋：草 → 水 → 光 → 草（箭頭左方剋右方）
  const ELEMENTS = {
    grass: { name: '草', color: '#8FA876', strongVs: 'water', weakVs: 'light' },
    water: { name: '水', color: '#7FA6B8', strongVs: 'light', weakVs: 'grass' },
    light: { name: '光', color: '#E2C27A', strongVs: 'grass', weakVs: 'water' }
  };
  const ELEMENT_MULTIPLIER = { strong: 1.2, neutral: 1.0, weak: 0.9 };   // 微克制：剋制 +20%、被剋 −10%

  const ROLES = {
    guardian: { name: '守護', desc: '站在路線上阻擋怪物，承受傷害。', canBlock: true,  targeting: 'blocked' },
    ranged:   { name: '遠程', desc: '不阻擋，站在路旁草地上攻擊射程範圍內最接近營地的怪物。', canBlock: false, targeting: 'nearestToGoal' },
    healer:   { name: '療癒', desc: '不阻擋，治療範圍內血量比例最低的夥伴。', canBlock: false, targeting: 'lowestHpAlly' }
  };

  const RARITIES = {
    R:   { name: 'R',   color: '#A9B5A0', dupExpAfterMaxStar: 300 },
    SR:  { name: 'SR',  color: '#8DB3C7', dupExpAfterMaxStar: 600 },
    SSR: { name: 'SSR', color: '#E0B866', dupExpAfterMaxStar: 1500 },
    UR:  { name: 'UR',  label: '傳說', color: '#C9A8E8', dupExpAfterMaxStar: 3000 }
  };

  const CURRENCIES = {
    dew:          { name: '森林露水', desc: '由步數轉換，用於召喚與餵養。' },
    coins:        { name: '星塵',     desc: '戰鬥與任務取得，用於升級建築與合成。（程式內部 key 為 coins）' },
    summonTicket: { name: '召喚葉籤', desc: '可免費召喚 1 次（不消耗露水）。' }
  };

  // 道具（存檔 key：items）
  const ITEMS = {
    item_exp_berry:   { name: '元氣森果',     desc: '直接餵給精靈，EXP +300。', expGain: 300, fallback: { color: '#E59A8C', glyph: '果' } },
    item_evo_stone:   { name: '森之進化晶石', desc: 'Lv.10 一階進化需要 1 顆，Lv.30 二階進化需要 3 顆。', fallback: { color: '#8FC2A0', glyph: '晶' } },
    item_shiny_charm: { name: '星願幸運草',   desc: '使用後，下一次召喚每顆蛋的閃光機率提高到 20%。', fallback: { color: '#F2CF6E', glyph: '草' } }
  };

  const MATERIALS = {
    mat_01: { name: '柔軟苔絨', desc: '青苔岩與小栗球身上掉落的柔軟苔絨。', rarity: 'R', fallback: { color: '#9DB68A', glyph: '苔' } },
    mat_02: { name: '清澈露珠石', desc: '迷霧雲凝結而成的透明小石。',       rarity: 'R', fallback: { color: '#9CC3D2', glyph: '露' } },
    mat_03: { name: '晨曦花粉',   desc: '在晨光下會微微發亮的花粉。',       rarity: 'SR', fallback: { color: '#EBD08F', glyph: '粉' } },
    mat_04: { name: '雷雲絨毛', desc: '靜電毛球和雷雲身上掉下來的絨毛，摸起來會微微發麻。第 3、5 章取得。', rarity: 'SR', fallback: { color: '#EFD97A', glyph: '絨' } },
    mat_05: { name: '螢光孢子瓶', desc: '裝著夜林螢光孢子的小玻璃瓶，晚上會發出淡淡的光。第 4 章取得。', rarity: 'SR', fallback: { color: '#B6A6DC', glyph: '孢' } }
  };

  /* ---------------------------------------------------------------
   * 3. 經濟與成長規則
   * --------------------------------------------------------------- */
  const ECONOMY = {
    stepsPerDew: 100,          // 100 步 = 1 森林露水
    dailyStepCap: 12000,       // 每日最多記錄 12,000 步
    stepFullCap: 8000,         // 8,000 步內全額換露水；8,000～12,000 步只算一半（紓壓優先，不鼓勵走過頭）
    stepOverRate: 0.5,
    dewToExp: 30,              // 餵養：1 露水 = 30 經驗（只能餵給已擁有的精靈）
    retreatRefundPct: 50,      // 戰鬥中撤退返還 50% 部署費用
    equipSalvageReturnPct: 40, // 分解裝備返還 40% 素材（無條件捨去）
    offlineMaxHours: 12,       // 離線露水最多累積 12 小時（每小時產量見營火 offlineDewPerHour）
    newPlayer: { dew: 20, pets: ['pet_01'] }   // 新手禮：20 露水＋苔芽球，避免空營地
  };

  const SUMMON = {
    costDew: 10,               // 單抽 10 露水（孵化巢可降低，見 CAMP_BUILDINGS）
    multiCount: 10,            // 十連
    multiCostDew: 95,          // 十連 95 露水（約 95 折）
    rates: { R: 55, SR: 36, SSR: 7, UR: 2 },      // 基礎機率 %，加總 100（UR＝傳說）
    poolByRarity: {
      R:   ['pet_01', 'pet_02', 'pet_08', 'pet_19', 'pet_21'],
      SR:  ['pet_03', 'pet_04', 'pet_05', 'pet_07', 'pet_09', 'pet_23'],
      SSR: ['pet_06', 'pet_18', 'pet_20'],
      UR:  ['pet_10', 'pet_22']
    },
    pitySSR: 40,               // 連續 40 抽未出 SSR 以上，第 40 抽必定 SSR 或 UR（依 7:2 權重）
    multiGuaranteeSR: true     // 十連保底至少 1 隻 SR 以上
  };

  // 閃光異色：每顆蛋獨立判定；用星願幸運草後「下一次召喚」整批提升機率
  const SHINY = {
    name: '晨光閃光',
    ratePct: 5,
    charmRatePct: 20,
    statBonusPct: 10,          // 全屬性 +10%
    dupUpgrades: true          // 已有一般版時抽到閃光版：升級為閃光並照常得到 1 碎片
  };

  // 進化（與轉職合併）：Lv.10 消耗晶石一階進化並同時選擇轉職路線；Lv.30 二階進化為最終形態
  const EVOLUTION = {
    stages: [
      { stage: 1, lv: 10, cost: { items: { item_evo_stone: 1 } }, statMul: 1.10, chooseBranch: true,
        desc: '一階進化：消耗 1 顆進化晶石，同時選擇轉職路線（另需該精靈的轉職素材）' },
      { stage: 2, lv: 30, cost: { coins: 6000, items: { item_evo_stone: 3 }, mats: { mat_01: 15, mat_02: 15, mat_03: 15 } }, statMul: 1.25,
        desc: '二階進化：消耗 3 顆進化晶石，成為最終形態（全屬性共 +25%）' }
    ],
    forms: {
      pet_01: ['花園城堡龜', '櫻花古堡龜'],
      pet_02: ['橡葉騎士', '黃金橡果聖騎'],
      pet_03: ['晨光啾啾', '曙光天鵝'],
      pet_04: ['冰晶水滴精', '霜晶水靈'],
      pet_05: ['花環鈴鐺羊', '花冠鈴音羊'],
      pet_06: ['金燈菇菇', '星夜魔菇'],
      pet_07: ['冰晶狐寶', '九尾星霜狐'],
      pet_08: ['茶壺松鼠', '秋楓茶會松鼠'],
      pet_09: ['雛菊刺蝟', '日冕花刺蝟'],
      pet_10: ['月輝鹿靈', '星虹月鹿'],
      pet_18: ['蜂巢守衛熊', '金蜜聖盾熊'],
      pet_19: ['星羽貓頭鷹', '月冠夜梟'],
      pet_20: ['荷葉水獺', '泉語水獺王'],
      pet_21: ['鐵盾礦工鼴鼠', '金燈寶石鼴鼠'],
      pet_22: ['貝殼盔雲鯨', '珊瑚冠天空鯨'],
      pet_23: ['雙燈小熊貓', '祭典燈籠熊貓']
    }
  };

  // 重複精靈 → 星級突破（★1 為初次取得，最高 ★5）
  const STAR_RULES = {
    maxStar: 5,
    dupNeededForStar: { 2: 1, 3: 2, 4: 3, 5: 4 },  // 升到該星需要的重複數（累計 10 隻達 ★5）
    statBonusPctPerStar: 6                          // 每升 1 星：HP/ATK/DEF +6%（★5 合計 +24%）
  };

  // 等級：上限 30；EXP_TO_NEXT[i] = 從 Lv(i+1) 升到 Lv(i+2) 所需經驗
  const LEVEL_RULES = {
    maxLevel: 30,
    classChangeLevel: 10,        // ＝ 一階進化等級（見 EVOLUTION）
    expToNext: [80, 130, 210, 290, 390, 490, 610, 730, 860, 1000,
                1140, 1300, 1460, 1620, 1790, 1970, 2150, 2340, 2530, 2730,
                2940, 3150, 3360, 3580, 3800, 4030, 4260, 4490, 4740]
    // 累計：Lv10 需 3,790；Lv20 需 21,890；Lv30 需 58,170
  };

  /* ---------------------------------------------------------------
   * 4. 戰鬥規則（輕塔防）
   * --------------------------------------------------------------- */
  const BATTLE_RULES = {
    /* 戰場地形依章節而異：見 BATTLEFIELDS（座標皆為背景圖百分比） */
    // 距離換算（以戰場「寬度」的百分比為 1 單位）
    rangeUnitPct: { ranged: 13, healer: 22, guardian: 12 },  // 射程 3 的遠程 ≈ 39% 寬；療癒半徑 1.5 ≈ 33% 寬
    speedUnitPct: 20,                    // 怪物 speed 1.0 = 每秒走戰場寬度的 20%（整條路約 2.4 個寬度）
    laneOffsetPct: 2.5,                  // 關卡出怪表的 lane 0/1/2 轉為路徑左右微偏移，避免怪物完全重疊
    shockRadiusPct: 30,                  // 雷雲王震盪半徑（1.5）換算後 ≈ 戰場寬 30%
    knockbackPct: 10,                    // 擊退 1 格 ≈ 沿路徑後退戰場寬 10%
    teamSize: 8,                         // 出戰前最多挑 8 隻（同時上場數依章節，見 CHAPTERS.deployCap）
    guardSnapPct: 4,                     // 守護點距離某條路徑 ≤ 戰場寬 4% 時，視為能阻擋該路徑
    autoSkill: { defaultOn: false },     // 右上角 AUTO：能量滿自動施放主動技
    lives: 5,                            // 泉水之心；一般怪漏 1 隻扣 1，Boss 扣 3
    energy: { start: 10, regenPerSec: 1, max: 60 },
    maxDeployed: 4,                      // 沒有設定章節上限時的預設；無盡晨霧為 endlessDeployCap
    endlessDeployCap: 6,
    redeployCooldown: 12,                // 撤退後再部署冷卻（秒）
    downedRedeployCooldown: 18,          // 被打倒後再部署冷卻（秒）
    damage: {
      formula: 'max(atk × minRatio, atk − def) × 屬性倍率 × 暴擊倍率',
      minRatio: 0.15,
      baseCritRate: 5,                   // %
      baseCritDmg: 150                   // %
    },
    speedOptions: [1, 2],
    failurePenalty: 'none',              // 失敗不扣任何資源，可直接重試
    starRules: [
      { star: 1, cond: 'clear',       desc: '守住泉水通關' },
      { star: 2, cond: 'noLifeLost',  desc: '泉水之心未損失' },
      { star: 3, cond: 'costWithinCap', desc: '部署費用總和不超過關卡上限' }
    ]
  };

  /* ---------------------------------------------------------------
   * 4-1. BATTLEFIELDS — 各章節戰場地形
   * paths：可有多條（lane 0 走第 1 條、lane 2 走第 2 條、lane 1 輪流）；最後一點為終點
   * guardianSpots：守護型部署點（在路徑上，會阻擋經過的怪物）
   * supportSpots：遠程／療癒部署點；springSpots：任何職業可站，每秒回復 HP
   * paintedTiles：背景圖是否已畫好草地方塊（否則顯示柔和草墊標記）
   * --------------------------------------------------------------- */
  const BATTLEFIELDS = {
    ch1: {
      name: '晨露草原', bg: 'battle', paintedTiles: true, weather: null,
      paths: [
        [[50, 2], [49, 10], [54, 20], [53, 30], [34, 38], [22, 46], [46, 54], [74, 62], [68, 70], [52, 78], [49, 86], [49, 94]]
      ],
      guardianSpots: [{ id: 'g1', x: 54, y: 20 }, { id: 'g2', x: 53, y: 30 }, { id: 'g3', x: 22, y: 46 }, { id: 'g4', x: 74, y: 62 }, { id: 'g5', x: 52, y: 78 }],
      supportSpots: [
        { id: 's1', x: 25, y: 16 }, { id: 's2', x: 76, y: 17 }, { id: 's3', x: 75, y: 44 },
        { id: 's4', x: 24, y: 64 }, { id: 's5', x: 24, y: 81 }, { id: 's6', x: 75, y: 83 }
      ],
      springSpots: []
    },
    ch2: {
      name: '迷霧苔原', bg: 'battle_ch2', paintedTiles: false, weather: null,
      // 左上、右上兩條小徑在草地中央合流，再一起走向下方出口
      paths: [
        [[31, 31], [35, 36], [39, 40], [33, 45], [25, 49], [23, 53], [26, 60], [37, 68], [50, 75], [50, 86], [50, 97]],
        [[64, 28], [61, 34], [65, 39], [71, 42], [78, 46], [81, 51], [77, 56], [70, 61], [60, 69], [50, 75], [50, 86], [50, 97]]
      ],
      guardianSpots: [{ id: 'g1', x: 39, y: 40 }, { id: 'g2', x: 24, y: 52 }, { id: 'g3', x: 80, y: 50 }, { id: 'g4', x: 50, y: 76 }, { id: 'g5', x: 50, y: 88 }],
      supportSpots: [
        { id: 's1', x: 50, y: 44 }, { id: 's2', x: 49, y: 59 }, { id: 's3', x: 22, y: 73 },
        { id: 's4', x: 77, y: 72 }, { id: 's5', x: 34, y: 83 }, { id: 's6', x: 66, y: 83 }
      ],
      // 左側合流處的微光泉水格：任何職業可站，站上去每秒回復 3% 最大 HP（守護站這裡也能阻擋左路）
      springSpots: [{ id: 'w1', x: 27, y: 61, name: '微光泉水', healPctPerSec: 3 }]
    },
    ch3: {
      name: '雷雲山谷', bg: 'battle_ch3', paintedTiles: false,
      weather: { id: 'static', name: '靜電天氣', desc: '空氣劈啪作響，水屬性精靈攻速 +15%', element: 'water', aspdPct: 15 },
      // 短直衝路：比前兩章更短，怪物更快抵達營地
      paths: [
        [[57, 29], [44, 34], [45, 37], [53, 39], [60, 42], [62, 46], [60, 49], [55, 52], [50, 57], [49, 63], [49, 80], [48, 86], [50, 92], [50, 97]]
      ],
      guardianSpots: [{ id: 'g1', x: 44, y: 35 }, { id: 'g2', x: 62, y: 46 }, { id: 'g3', x: 50, y: 57 }, { id: 'g4', x: 49, y: 72 }, { id: 'g5', x: 49, y: 86 }],
      supportSpots: [
        { id: 's1', x: 30, y: 45 }, { id: 's2', x: 75, y: 56 }, { id: 's3', x: 28, y: 60 },
        { id: 's4', x: 72, y: 72 }, { id: 's5', x: 28, y: 75 }, { id: 's6', x: 75, y: 39 }
      ],
      springSpots: []
    },
    ch4: {
      name: '螢光夜林', bg: 'battle_ch4', paintedTiles: true, weather: null,
      // 路中央的泥沼：怪物（飛行除外）在泥沼裡移動速度 −35%，守護卡在這裡最划算
      terrain: { name: '泥沼', desc: '路中央的泥沼讓地面怪物減速 35%' },
      slowZones: [{ y0: 38, y1: 56, slowPct: 35 }],
      paths: [
        [[48, 2], [43, 10], [40, 17], [44, 23], [54, 28], [57, 32], [52, 37], [47, 41], [46, 47], [47, 52], [51, 57], [58, 62], [62, 66], [57, 71], [52, 76], [50, 82], [49, 89], [50, 97]]
      ],
      guardianSpots: [{ id: 'g1', x: 40, y: 17 }, { id: 'g2', x: 54, y: 28 }, { id: 'g3', x: 47, y: 44 }, { id: 'g4', x: 58, y: 62 }, { id: 'g5', x: 51, y: 78 }],
      supportSpots: [
        { id: 's1', x: 67, y: 22 }, { id: 's2', x: 78, y: 33 }, { id: 's3', x: 78, y: 44 }, { id: 's4', x: 21, y: 44 },
        { id: 's5', x: 25, y: 64 }, { id: 's6', x: 24, y: 80 }, { id: 's7', x: 76, y: 81 }
      ],
      springSpots: []
    },
    ch5: {
      name: '雲海花原', bg: 'battle_ch5', paintedTiles: true,
      weather: { id: 'pollen', name: '花粉微風', desc: '暖暖的微風，光屬性精靈攻速 +15%', element: 'light', aspdPct: 15 },
      // 左右兩條小徑在畫面中段合流，之後同走一條路到出口
      paths: [
        [[14, 22], [24, 25], [31, 28], [37, 32], [38, 37], [36, 42], [36, 47], [36, 51], [33, 55], [35, 59], [44, 62], [57, 65], [63, 68], [62, 71], [58, 75], [52, 78], [49, 83], [49, 89], [50, 97]],
        [[97, 19], [85, 21], [77, 23], [70, 26], [68, 30], [69, 35], [68, 39], [62, 43], [52, 46], [42, 49], [37, 51], [33, 55], [35, 59], [44, 62], [57, 65], [63, 68], [62, 71], [58, 75], [52, 78], [49, 83], [49, 89], [50, 97]]
      ],
      guardianSpots: [{ id: 'g1', x: 38, y: 35 }, { id: 'g2', x: 69, y: 34 }, { id: 'g3', x: 36, y: 51 }, { id: 'g4', x: 62, y: 70 }, { id: 'g5', x: 50, y: 86 }],
      supportSpots: [
        { id: 's1', x: 23, y: 34 }, { id: 's2', x: 54, y: 33 }, { id: 's3', x: 78, y: 45 }, { id: 's4', x: 29, y: 80 }, { id: 's5', x: 71, y: 82 }
      ],
      springSpots: []
    },
    endless: {
      name: '無盡晨霧', bg: 'battle_mist', paintedTiles: true, weather: null,
      paths: [
        [[50, 2], [49, 10], [54, 20], [53, 30], [34, 38], [22, 46], [46, 54], [74, 62], [68, 70], [52, 78], [49, 86], [49, 94]]
      ],
      guardianSpots: [{ id: 'g1', x: 54, y: 20 }, { id: 'g2', x: 53, y: 30 }, { id: 'g3', x: 22, y: 46 }, { id: 'g4', x: 74, y: 62 }, { id: 'g5', x: 52, y: 78 }],
      supportSpots: [
        { id: 's1', x: 25, y: 16 }, { id: 's2', x: 76, y: 17 }, { id: 's3', x: 75, y: 44 },
        { id: 's4', x: 24, y: 64 }, { id: 's5', x: 24, y: 81 }, { id: 's6', x: 75, y: 83 }
      ],
      springSpots: []
    }
  };

  /* ---------------------------------------------------------------
   * 5. PETS — 10 隻主線精靈＋3 隻領主＋4 隻季節精靈（領主與季節精靈無進化立繪：noEvolve）
   * 數值為 Lv.1、★1；每級增加 growth；進化乘上 EVOLUTION.statMul，轉職分支再乘 statMul，閃光再 +10%。
   * trait：天生特性（不需轉職）— onHitSlow / onHitDefDown / energyRegen。
   * range：射程單位，實際半徑 = range × BATTLE_RULES.rangeUnitPct[職業]（% 戰場寬）；守護優先攻擊自己阻擋的怪物。
   * aspd：攻擊／治療間隔（秒），越小越快。
   * 技能 effects 型別（game.js 需實作）：
   *   buff{stat,pct} / block{add} / heal{atkPct} / hot{maxHpPct,tick} / damage{atkPct}
   *   stun{sec} / knockback{cells} / slow{pct,sec} / dmgReduce{pct} / energy{add} / aspd{mul} / defDown{pct,sec}
   * --------------------------------------------------------------- */
  const PETS = [
    {
      id: 'pet_01', name: '苔蘚龜龜', role: 'guardian', element: 'grass', rarity: 'R',
      lore: '背上長滿軟軟的青苔，頭頂冒著一株小新芽，總是慢慢走到大家前面擋著。',
      base: { hp: 950, atk: 62, def: 85, aspd: 1.3, range: 1, block: 2, critRate: 5 },
      growth: { hp: 48, atk: 4.0, def: 4.5 },
      cost: 10,
      skill: {
        id: 'sk_moss_shield', name: '苔絨護盾', cd: 18, initialCd: 6, duration: 6, target: 'self',
        desc: '6 秒內防禦 +60%，阻擋數 +1。',
        effects: [{ type: 'buff', stat: 'def', pct: 60 }, { type: 'block', add: 1 }]
      },
      classChange: {
        cost: { coins: 1500, mats: { mat_01: 12, mat_02: 4 } },
        branches: [
          {
            id: 'pet_01_a', name: '森苔壁壘', desc: '更硬的牆：HP、防禦提升，被阻擋的怪物移速 −20%。',
            statMul: { hp: 1.20, def: 1.15 },
            skillMod: { duration: 8 },
            passive: { type: 'slowBlocked', pct: 20 }
          },
          {
            id: 'pet_01_b', name: '荊棘苔衛', desc: '會反擊的牆：攻擊提升，反彈 15% 承受的近戰傷害。',
            statMul: { atk: 1.25 },
            skillMod: { addEffects: [{ type: 'damage', atkPct: 120 }] },
            passive: { type: 'reflect', pct: 15 }
          }
        ]
      },
      fallback: { color: '#8FA876', glyph: '龜' }
    },
    {
      id: 'pet_02', name: '橡果盾寶', role: 'healer', element: 'water', rarity: 'R',
      lore: '戴著橡果帽、揹著木頭小圓盾，會先替受傷的夥伴擋住風，再輕輕拍拍他們。',
      base: { hp: 520, atk: 75, def: 35, aspd: 2.2, range: 1.5, block: 0, critRate: 5 },
      growth: { hp: 24, atk: 4.2, def: 1.8 },
      cost: 9,
      skill: {
        id: 'sk_dew_chime', name: '清露鈴音', cd: 20, initialCd: 8, duration: 0, target: 'alliesInRange',
        desc: '立即治療範圍內所有夥伴，治療量為攻擊力 180%。',
        effects: [{ type: 'heal', atkPct: 180 }]
      },
      classChange: {
        cost: { coins: 1500, mats: { mat_02: 12, mat_01: 4 } },
        branches: [
          {
            id: 'pet_02_a', name: '泉音祭司', desc: '專精治療：治療量 +20%，技能額外附加 6 秒持續回復。',
            statMul: { atk: 1.20 },
            skillMod: { addEffects: [{ type: 'hot', maxHpPct: 2, tick: 1, sec: 6 }] },
            passive: { type: 'none' }
          },
          {
            id: 'pet_02_b', name: '霧雨鈴使', desc: '控場輔助：技能同時使範圍內怪物緩速 30%（5 秒），治療範圍 +0.5 格。',
            statMul: { hp: 1.10 },
            skillMod: { addEffects: [{ type: 'slow', pct: 30, sec: 5, target: 'enemiesInRange' }] },
            passive: { type: 'rangeAdd', add: 0.5 }
          }
        ]
      },
      fallback: { color: '#7FA6B8', glyph: '橡' }
    },
    {
      id: 'pet_03', name: '蒲公英啾啾', role: 'ranged', element: 'light', rarity: 'SR',
      lore: '頭頂長著一撮蒲公英絨毛的小雛鳥，拍拍翅膀就會射出閃亮的小光箭。',
      base: { hp: 480, atk: 128, def: 32, aspd: 1.1, range: 3, block: 0, critRate: 10 },
      growth: { hp: 22, atk: 6.5, def: 1.6 },
      cost: 12,
      skill: {
        id: 'sk_dawn_volley', name: '曙光連射', cd: 15, initialCd: 5, duration: 5, target: 'self',
        desc: '5 秒內攻擊速度 ×1.8。',
        effects: [{ type: 'aspd', mul: 1.8 }]
      },
      classChange: {
        cost: { coins: 2500, mats: { mat_03: 10, mat_02: 6 } },
        branches: [
          {
            id: 'pet_03_a', name: '破曉射手', desc: '單體爆發：射程 +1，暴擊率 +15%。',
            statMul: { atk: 1.10 },
            skillMod: { duration: 6 },
            passive: { type: 'rangeAdd', add: 1, critRateAdd: 15 }
          },
          {
            id: 'pet_03_b', name: '光環羽使', desc: '群體清場：普攻同時命中射程內 3 個目標，每個 65% 傷害。',
            statMul: { hp: 1.10 },
            skillMod: {},
            passive: { type: 'multiTarget', targets: 3, dmgPct: 65 }
          }
        ]
      },
      fallback: { color: '#E2C27A', glyph: '啾' }
    },
    {
      id: 'pet_04', name: '泡泡水滴精', role: 'guardian', element: 'water', rarity: 'SR',
      lore: '一顆會走路的水滴，懷裡抱著亮晶晶的泡泡，碰到的人都會覺得清涼起來。',
      base: { hp: 1150, atk: 70, def: 110, aspd: 1.5, range: 1, block: 3, critRate: 5 },
      growth: { hp: 60, atk: 4.0, def: 5.5 },
      cost: 14,
      skill: {
        id: 'sk_lotus_surge', name: '蓮葉潮湧', cd: 22, initialCd: 8, duration: 0, target: 'blocked',
        desc: '對被阻擋的怪物造成攻擊力 150% 傷害，擊退 1 格並暈眩 1.5 秒。',
        effects: [{ type: 'damage', atkPct: 150 }, { type: 'knockback', cells: 1 }, { type: 'stun', sec: 1.5 }]
      },
      classChange: {
        cost: { coins: 2500, mats: { mat_02: 10, mat_01: 8 } },
        branches: [
          {
            id: 'pet_04_a', name: '古蓮守者', desc: '終極坦克：阻擋數 +1，HP +25%。',
            statMul: { hp: 1.25 },
            skillMod: {},
            passive: { type: 'blockAdd', add: 1 }
          },
          {
            id: 'pet_04_b', name: '潮汐巡守', desc: '節奏控場：技能冷卻 −6 秒，施放時回復自身 20% 最大 HP。',
            statMul: { def: 1.10 },
            skillMod: { cdAdd: -6, addEffects: [{ type: 'heal', maxHpPct: 20, target: 'self' }] },
            passive: { type: 'none' }
          }
        ]
      },
      fallback: { color: '#7FA6B8', glyph: '泡' }
    },
    {
      id: 'pet_05', name: '洋甘菊羊咩', role: 'healer', element: 'light', rarity: 'SR',
      lore: '捲捲羊毛裡開著幾朵洋甘菊，靠近時會聞到淡淡花香，讓人慢慢放鬆下來。',
      base: { hp: 600, atk: 88, def: 42, aspd: 2.0, range: 2, block: 0, critRate: 5 },
      growth: { hp: 28, atk: 4.8, def: 2.0 },
      cost: 13,
      skill: {
        id: 'sk_firefly_ward', name: '螢火庇護', cd: 25, initialCd: 10, duration: 8, target: 'allAllies',
        desc: '8 秒內全場夥伴每秒回復 3% 最大 HP，承受傷害 −20%。',
        effects: [{ type: 'hot', maxHpPct: 3, tick: 1 }, { type: 'dmgReduce', pct: 20 }]
      },
      classChange: {
        cost: { coins: 2500, mats: { mat_03: 10, mat_01: 6 } },
        branches: [
          {
            id: 'pet_05_a', name: '聖螢牧者', desc: '全隊守護：在場時全場夥伴防禦 +10%。',
            statMul: { hp: 1.10, atk: 1.10 },
            skillMod: {},
            passive: { type: 'auraBuff', stat: 'def', pct: 10, target: 'allAllies' }
          },
          {
            id: 'pet_05_b', name: '夜螢引路者', desc: '資源運營：在場時露珠能量回復 +0.2／秒，技能冷卻 −5 秒。',
            statMul: {},
            skillMod: { cdAdd: -5 },
            passive: { type: 'energyRegen', add: 0.2 }
          }
        ]
      },
      fallback: { color: '#E2C27A', glyph: '羊' }
    },
    {
      id: 'pet_06', name: '微光菇菇', role: 'ranged', element: 'grass', rarity: 'SSR',
      lore: '頂著暖黃色的大菇傘、提著小燈籠，在昏暗的森林裡也能替大家照亮方向。',
      base: { hp: 540, atk: 150, def: 36, aspd: 1.25, range: 4, block: 0, critRate: 8 },
      growth: { hp: 25, atk: 7.5, def: 1.8 },
      cost: 16,
      skill: {
        id: 'sk_fluff_storm', name: '絨絮風暴', cd: 24, initialCd: 10, duration: 0, target: 'enemiesInRange3Lanes',
        desc: '對射程內（範圍 ×1.25）所有怪物造成攻擊力 220% 傷害，並緩速 25%（4 秒）。',
        effects: [{ type: 'damage', atkPct: 220 }, { type: 'slow', pct: 25, sec: 4 }]
      },
      classChange: {
        cost: { coins: 4000, mats: { mat_03: 15, mat_01: 10 } },
        branches: [
          {
            id: 'pet_06_a', name: '風信狐仙', desc: '技能特化：技能傷害提升為 300%，冷卻 −4 秒。',
            statMul: { atk: 1.10 },
            skillMod: { cdAdd: -4, effectOverride: { damage: { atkPct: 300 } } },
            passive: { type: 'none' }
          },
          {
            id: 'pet_06_b', name: '種籽漫遊者', desc: '持續輸出：普攻同時命中射程內所有怪物（60% 傷害），每擊倒 1 隻回復 1 點能量。',
            statMul: { hp: 1.10 },
            skillMod: {},
            passive: { type: 'pierce', dmgPct: 60, energyOnKill: 1 }
          }
        ]
      },
      fallback: { color: '#8FA876', glyph: '菇' }
    },
    {
      id: 'pet_07', name: '星霜狐寶', role: 'ranged', element: 'water', rarity: 'SR',
      lore: '尾巴像一團結霜的雲，呼一口氣就會飄下細細的冰晶，讓怪物慢下腳步。',
      base: { hp: 470, atk: 112, def: 34, aspd: 1.2, range: 3, block: 0, critRate: 8 },
      growth: { hp: 21, atk: 5.8, def: 1.6 },
      cost: 12,
      trait: { type: 'onHitSlow', pct: 15, sec: 1.5, desc: '普攻使怪物緩速 15%（1.5 秒）' },
      skill: {
        id: 'sk_frost_breath', name: '霜晶吐息', cd: 20, initialCd: 7, duration: 0, target: 'enemiesInRange',
        desc: '對射程內所有怪物造成攻擊力 120% 傷害，緩速 45%（5 秒）並凍住 1 秒。',
        effects: [{ type: 'damage', atkPct: 120 }, { type: 'slow', pct: 45, sec: 5 }, { type: 'stun', sec: 1 }]
      },
      classChange: {
        cost: { coins: 2500, mats: { mat_02: 10, mat_03: 6 } },
        branches: [
          { id: 'pet_07_a', name: '冰封術士', desc: '控場特化：技能凍結延長為 2.5 秒，攻擊 +10%。',
            statMul: { atk: 1.10 }, skillMod: { effectOverride: { stun: { sec: 2.5 } } }, passive: { type: 'none' } },
          { id: 'pet_07_b', name: '霜雪巡風', desc: '大範圍緩速：射程 +1，技能緩速提高到 60%。',
            statMul: { hp: 1.10 }, skillMod: { effectOverride: { slow: { pct: 60 } } }, passive: { type: 'rangeAdd', add: 1 } }
        ]
      },
      fallback: { color: '#A9CFE0', glyph: '狐' }
    },
    {
      id: 'pet_08', name: '茶芽松鼠', role: 'guardian', element: 'grass', rarity: 'R',
      lore: '抱著熱茶杯到處泡茶的小松鼠，在場上時會慢慢替大家攢下部署能量。',
      base: { hp: 760, atk: 70, def: 60, aspd: 1.1, range: 1, block: 1, critRate: 5 },
      growth: { hp: 38, atk: 4.2, def: 3.2 },
      cost: 7,
      trait: { type: 'energyRegen', add: 0.4, desc: '先鋒：在場時露珠能量每秒 +0.4' },
      skill: {
        id: 'sk_warm_tea', name: '暖茶補給', cd: 16, initialCd: 4, duration: 6, target: 'self',
        desc: '立即回復 8 點部署能量，6 秒內自身防禦 +30%。',
        effects: [{ type: 'energy', add: 8 }, { type: 'buff', stat: 'def', pct: 30 }]
      },
      classChange: {
        cost: { coins: 1500, mats: { mat_01: 10, mat_02: 4 } },
        branches: [
          { id: 'pet_08_a', name: '森林茶師', desc: '產費特化：在場時能量每秒再 +0.3，HP +10%。',
            statMul: { hp: 1.10 }, skillMod: {}, passive: { type: 'energyRegen', add: 0.3 } },
          { id: 'pet_08_b', name: '先鋒松鼠', desc: '前線先鋒：阻擋數 +1，攻擊 +20%、防禦 +10%。',
            statMul: { atk: 1.20, def: 1.10 }, skillMod: {}, passive: { type: 'blockAdd', add: 1 } }
        ]
      },
      fallback: { color: '#B9875A', glyph: '鼠' }
    },
    {
      id: 'pet_09', name: '暖陽刺蝟', role: 'ranged', element: 'light', rarity: 'SR',
      lore: '背上的刺開滿了小雛菊，曬飽太陽後射出的暖光刺能讓怪物的硬殼鬆軟下來。',
      base: { hp: 520, atk: 104, def: 40, aspd: 1.4, range: 2.5, block: 0, critRate: 6 },
      growth: { hp: 24, atk: 5.2, def: 2.0 },
      cost: 11,
      trait: { type: 'onHitDefDown', pct: 15, sec: 3, desc: '普攻使怪物防禦 −15%（3 秒）' },
      skill: {
        id: 'sk_sun_spines', name: '暖陽刺光', cd: 22, initialCd: 8, duration: 0, target: 'enemiesInRange',
        desc: '對射程內所有怪物造成攻擊力 150% 傷害，並使其防禦 −40%（8 秒）。',
        effects: [{ type: 'damage', atkPct: 150 }, { type: 'defDown', pct: 40, sec: 8 }]
      },
      classChange: {
        cost: { coins: 2500, mats: { mat_03: 10, mat_01: 6 } },
        branches: [
          { id: 'pet_09_a', name: '日冕刺蝟', desc: '破甲特化：技能降防提高到 55%，攻擊 +10%。',
            statMul: { atk: 1.10 }, skillMod: { effectOverride: { defDown: { pct: 55 } } }, passive: { type: 'none' } },
          { id: 'pet_09_b', name: '花刺守望', desc: '群體輸出：普攻同時命中 2 個目標（每個 80% 傷害），HP +10%。',
            statMul: { hp: 1.10 }, skillMod: {}, passive: { type: 'multiTarget', targets: 2, dmgPct: 80 } }
        ]
      },
      fallback: { color: '#EDB98A', glyph: '蝟' }
    },
    {
      id: 'pet_10', name: '月光鹿靈', role: 'healer', element: 'light', rarity: 'UR',
      lore: '只在滿月的夜裡現身的傳說小鹿，鹿角的月光能同時灼退怪物、撫平夥伴的傷。',
      base: { hp: 680, atk: 120, def: 46, aspd: 1.8, range: 2, block: 0, critRate: 10 },
      growth: { hp: 30, atk: 6.5, def: 2.2 },
      cost: 17,
      skill: {
        id: 'sk_moon_flow', name: '月華流轉', cd: 26, initialCd: 10, duration: 0, target: 'enemiesInRange',
        desc: '對範圍內所有怪物造成攻擊力 200% 傷害，同時治療全場夥伴（攻擊力 150%）。',
        effects: [{ type: 'damage', atkPct: 200 }, { type: 'heal', atkPct: 150, target: 'allAllies' }]
      },
      classChange: {
        cost: { coins: 4000, mats: { mat_03: 15, mat_02: 10 } },
        branches: [
          { id: 'pet_10_a', name: '滿月祭司', desc: '頻率特化：技能冷卻 −5 秒，攻擊 +15%。',
            statMul: { atk: 1.15 }, skillMod: { cdAdd: -5 }, passive: { type: 'none' } },
          { id: 'pet_10_b', name: '星虹鹿神', desc: '全隊守護：在場時全場夥伴防禦 +10%，HP +15%。',
            statMul: { hp: 1.15 }, skillMod: {}, passive: { type: 'auraBuff', stat: 'def', pct: 10, target: 'allAllies' } }
        ]
      },
      fallback: { color: '#F0DDB0', glyph: '鹿' }
    },
    {
      id: 'pet_11', name: '翠紋獅虎', role: 'guardian', element: 'grass', rarity: 'UR', noEvolve: true,
      lore: '雷雲山谷的守護領主，身上的翠綠條紋會在夜裡發光。被你的耐心打動後，願意走在隊伍最前面。',
      base: { hp: 1500, atk: 95, def: 120, aspd: 1.4, range: 1, block: 3, critRate: 5 },
      growth: { hp: 72, atk: 5.2, def: 6 },
      cost: 15,
      skill: {
        id: 'sk_lord_roar', name: '森王低吼', cd: 20, initialCd: 8, duration: 8, target: 'self',
        desc: '8 秒內防禦 +50%，阻擋數 +1，並使被阻擋的怪物暈眩 1 秒。',
        effects: [{ type: 'buff', stat: 'def', pct: 50 }, { type: 'block', add: 1 }, { type: 'stun', sec: 1 }]
      },
      fallback: { color: '#BFD8A8', glyph: '獅' }
    },
    {
      id: 'pet_12', name: '霧湖水龍', role: 'ranged', element: 'water', rarity: 'UR', noEvolve: true,
      lore: '住在螢光夜林深處湖泊的小龍，吐出的水霧會讓闖入者慢下腳步。',
      base: { hp: 620, atk: 165, def: 42, aspd: 1.3, range: 3.5, block: 0, critRate: 10 },
      growth: { hp: 28, atk: 8, def: 2 },
      cost: 18,
      skill: {
        id: 'sk_lord_mist', name: '潮霧吐息', cd: 22, initialCd: 8, duration: 0, target: 'enemiesInRange',
        desc: '對射程內所有怪物造成攻擊力 170% 傷害，緩速 40%（5 秒）。',
        effects: [{ type: 'damage', atkPct: 170 }, { type: 'slow', pct: 40, sec: 5 }]
      },
      fallback: { color: '#B9CCEC', glyph: '龍' }
    },
    {
      id: 'pet_13', name: '曦光鳳凰', role: 'healer', element: 'light', rarity: 'UR', noEvolve: true,
      lore: '雲海花原的領主，羽翼拍動時落下溫暖的光粉，能一次撫平全隊的疲憊。',
      base: { hp: 720, atk: 130, def: 50, aspd: 1.7, range: 2.5, block: 0, critRate: 8 },
      growth: { hp: 32, atk: 6.8, def: 2.4 },
      cost: 18,
      skill: {
        id: 'sk_lord_dawn', name: '曦光重生', cd: 24, initialCd: 9, duration: 0, target: 'enemiesInRange',
        desc: '對範圍內怪物造成攻擊力 140% 傷害，同時治療全場夥伴（攻擊力 220%）。',
        effects: [{ type: 'damage', atkPct: 140 }, { type: 'heal', atkPct: 220, target: 'allAllies' }]
      },
      fallback: { color: '#F7DDA8', glyph: '鳳' }
    },
    {
      id: 'pet_14', name: '櫻花麻糬', role: 'healer', element: 'grass', rarity: 'SR', noEvolve: true,
      lore: '春天才會出現的三色麻糬精靈，軟軟甜甜，頭上的櫻花不會凋謝。',
      base: { hp: 620, atk: 90, def: 40, aspd: 1.9, range: 2, block: 0, critRate: 5 },
      growth: { hp: 28, atk: 4.8, def: 2 },
      cost: 12,
      skill: {
        id: 'sk_sakura_bless', name: '花瓣祝福', cd: 20, initialCd: 7, duration: 0, target: 'allAllies',
        desc: '治療全場夥伴（攻擊力 130%）。',
        effects: [{ type: 'heal', atkPct: 130, target: 'allAllies' }]
      },
      fallback: { color: '#F6C8D4', glyph: '櫻' }
    },
    {
      id: 'pet_15', name: '薄荷剉冰', role: 'ranged', element: 'water', rarity: 'SR', noEvolve: true,
      lore: '夏天限定的清涼小精靈，捧著一碗薄荷冰，連怪物靠近都會慢下來吹吹涼風。',
      base: { hp: 480, atk: 118, def: 34, aspd: 1.15, range: 3, block: 0, critRate: 8 },
      growth: { hp: 22, atk: 6, def: 1.6 },
      cost: 12,
      trait: { type: 'onHitSlow', pct: 20, sec: 1.5, desc: '普攻使怪物緩速 20%（1.5 秒）' },
      skill: {
        id: 'sk_mint_rain', name: '沁涼冰雨', cd: 20, initialCd: 7, duration: 0, target: 'enemiesInRange',
        desc: '對射程內所有怪物造成攻擊力 140% 傷害，緩速 35%（4 秒）。',
        effects: [{ type: 'damage', atkPct: 140 }, { type: 'slow', pct: 35, sec: 4 }]
      },
      fallback: { color: '#BDE6DC', glyph: '冰' }
    },
    {
      id: 'pet_16', name: '楓糖南瓜派紅貓', role: 'guardian', element: 'grass', rarity: 'SR', noEvolve: true,
      lore: '秋天才有的紅貓小熊貓，坐在熱呼呼的南瓜派裡，擋在前面也要慢慢享用。',
      base: { hp: 900, atk: 72, def: 85, aspd: 1.3, range: 1, block: 2, critRate: 5 },
      growth: { hp: 46, atk: 4.2, def: 4.4 },
      cost: 9,
      trait: { type: 'energyRegen', add: 0.3, desc: '秋收：在場時露珠能量每秒 +0.3' },
      skill: {
        id: 'sk_maple_soup', name: '楓糖濃湯', cd: 18, initialCd: 6, duration: 6, target: 'self',
        desc: '6 秒內防禦 +45%，並回復 5 點部署能量。',
        effects: [{ type: 'buff', stat: 'def', pct: 45 }, { type: 'energy', add: 5 }]
      },
      fallback: { color: '#E0A86C', glyph: '貓' }
    },
    {
      id: 'pet_17', name: '熱可可兔', role: 'healer', element: 'light', rarity: 'SR', noEvolve: true,
      lore: '冬天會泡在馬克杯裡的小白兔，一口熱可可，整隊都暖起來。',
      base: { hp: 640, atk: 85, def: 44, aspd: 2.0, range: 2, block: 0, critRate: 5 },
      growth: { hp: 29, atk: 4.6, def: 2.1 },
      cost: 11,
      skill: {
        id: 'sk_cocoa_warm', name: '暖心熱可可', cd: 18, initialCd: 6, duration: 0, target: 'allAllies',
        desc: '治療全場夥伴（攻擊力 120%），並回復 4 點部署能量。',
        effects: [{ type: 'heal', atkPct: 120, target: 'allAllies' }, { type: 'energy', add: 4 }]
      },
      fallback: { color: '#EAD2BC', glyph: '兔' }
    },
    {
      id: 'pet_18', name: '蜜光熊熊', role: 'guardian', element: 'light', rarity: 'SSR',
      lore: '抱著木頭蜂蜜蓋當盾牌的小熊，身邊總跟著一隻小蜜蜂，站在前面時大家都覺得安心。',
      base: { hp: 1250, atk: 76, def: 115, aspd: 1.4, range: 1, block: 3, critRate: 5 },
      growth: { hp: 62, atk: 4.3, def: 5.8 },
      cost: 15,
      trait: { type: 'dmgTaken', pct: 15, desc: '厚毛：自身受到的傷害 −15%' },
      skill: {
        id: 'sk_honey_wall', name: '金蜜護壁', cd: 22, initialCd: 8, duration: 8, target: 'allAllies',
        desc: '8 秒內全場夥伴受到的傷害 −25%，自身防禦 +40%。',
        effects: [{ type: 'dmgReduce', pct: 25 }, { type: 'buff', stat: 'def', pct: 40 }]
      },
      classChange: {
        cost: { coins: 4000, mats: { mat_01: 15, mat_03: 10 } },
        branches: [
          { id: 'pet_18_a', name: '蜂巢堡壘', desc: '更厚的牆：HP +20%，阻擋數 +1。',
            statMul: { hp: 1.20 }, skillMod: {}, passive: { type: 'blockAdd', add: 1 } },
          { id: 'pet_18_b', name: '金蜜庇護者', desc: '全隊守護：技能減傷提高到 35%，在場時全隊防禦 +10%。',
            statMul: { def: 1.05 }, skillMod: { effectOverride: { dmgReduce: { pct: 35 } } }, passive: { type: 'auraBuff', stat: 'def', pct: 10, target: 'allAllies' } }
        ]
      },
      fallback: { color: '#E8C27A', glyph: '熊' }
    },
    {
      id: 'pet_19', name: '橡帽貓頭鷹', role: 'ranged', element: 'grass', rarity: 'R',
      lore: '戴著橡實帽的貓頭鷹寶寶，眼睛在暗處特別亮，再遠的地方也看得清清楚楚。',
      base: { hp: 450, atk: 96, def: 30, aspd: 1.5, range: 4, block: 0, critRate: 12 },
      growth: { hp: 21, atk: 5, def: 1.5 },
      cost: 10,
      trait: { type: 'vsFlying', pct: 50, desc: '夜視：攻擊飛行怪物時傷害 +50%' },
      skill: {
        id: 'sk_moon_arrow', name: '月影羽箭', cd: 18, initialCd: 6, duration: 0, target: 'highestHp',
        desc: '對射程內 HP 最高的 1 隻怪物造成攻擊力 300% 傷害。',
        effects: [{ type: 'damage', atkPct: 300 }]
      },
      classChange: {
        cost: { coins: 1500, mats: { mat_01: 10, mat_03: 4 } },
        branches: [
          { id: 'pet_19_a', name: '月影狙手', desc: '打王特化：射程 +1，技能傷害提高到 400%。',
            statMul: {}, skillMod: { effectOverride: { damage: { atkPct: 400 } } }, passive: { type: 'rangeAdd', add: 1 } },
          { id: 'pet_19_b', name: '林梢連弩', desc: '連射：普攻同時打 2 隻（每隻 80%），HP +10%。',
            statMul: { hp: 1.10 }, skillMod: {}, passive: { type: 'multiTarget', targets: 2, dmgPct: 80 } }
        ]
      },
      fallback: { color: '#C9B98E', glyph: '鷹' }
    },
    {
      id: 'pet_20', name: '河石小水獺', role: 'healer', element: 'water', rarity: 'SSR',
      lore: '總是抱著一顆最喜歡的河石，會替累了的夥伴潑一點清涼的水花打氣。',
      base: { hp: 620, atk: 95, def: 40, aspd: 2, range: 2, block: 0, critRate: 5 },
      growth: { hp: 29, atk: 5, def: 2.1 },
      cost: 14,
      trait: { type: 'healAtkUp', pct: 15, sec: 4, desc: '打氣水花：被它治療的夥伴攻擊 +15%（4 秒）' },
      skill: {
        id: 'sk_bubble_spring', name: '泡泡泉湧', cd: 22, initialCd: 8, duration: 8, target: 'allAllies',
        desc: '治療全場夥伴（攻擊力 140%），8 秒內全場攻擊速度 ×1.3。',
        effects: [{ type: 'heal', atkPct: 140, target: 'allAllies' }, { type: 'aspd', mul: 1.3, target: 'allAllies' }]
      },
      classChange: {
        cost: { coins: 4000, mats: { mat_02: 15, mat_03: 10 } },
        branches: [
          { id: 'pet_20_a', name: '泉語祭司', desc: '治療特化：攻擊 +15%，技能附加 6 秒持續回復。',
            statMul: { atk: 1.15 }, skillMod: { addEffects: [{ type: 'hot', maxHpPct: 2, tick: 1, sec: 6 }] }, passive: { type: 'none' } },
          { id: 'pet_20_b', name: '泡泡鼓手', desc: '增益特化：技能攻速提高到 ×1.45，冷卻 −4 秒。',
            statMul: { hp: 1.05 }, skillMod: { cdAdd: -4, effectOverride: { aspd: { mul: 1.45 } } }, passive: { type: 'none' } }
        ]
      },
      fallback: { color: '#B8D4DE', glyph: '獺' }
    },
    {
      id: 'pet_21', name: '礦燈小鼴鼠', role: 'guardian', element: 'light', rarity: 'R',
      lore: '戴著頭燈的小鼴鼠，最喜歡在土裡挖亮晶晶的東西，挖到了就會開心地分給大家。',
      base: { hp: 900, atk: 64, def: 82, aspd: 1.4, range: 1, block: 2, critRate: 5 },
      growth: { hp: 45, atk: 3.6, def: 4.2 },
      cost: 10,
      trait: { type: 'coinOnKill', add: 1, desc: '掘寶：自己打倒的怪物多掉 1 枚金幣' },
      skill: {
        id: 'sk_drill', name: '鑽地突擊', cd: 16, initialCd: 6, duration: 0, target: 'blocked',
        desc: '從土裡鑽出來，對擋住的怪物造成攻擊力 140% 傷害並暈眩 2 秒。',
        effects: [{ type: 'damage', atkPct: 140 }, { type: 'stun', sec: 2 }]
      },
      classChange: {
        cost: { coins: 1500, mats: { mat_01: 12, mat_03: 4 } },
        branches: [
          { id: 'pet_21_a', name: '礦坑守衛', desc: '更耐打：HP +15%，阻擋數 +1。',
            statMul: { hp: 1.15 }, skillMod: {}, passive: { type: 'blockAdd', add: 1 } },
          { id: 'pet_21_b', name: '尋寶礦工', desc: '挖更多：掘寶改為多掉 3 枚金幣，技能冷卻 −4 秒。',
            statMul: {}, skillMod: { cdAdd: -4 }, passive: { type: 'coinOnKill', add: 2 } }
        ]
      },
      fallback: { color: '#B89870', glyph: '鼴' }
    },
    {
      id: 'pet_22', name: '雲鯨寶寶', role: 'guardian', element: 'water', rarity: 'UR',
      lore: '趴在雲朵上睡午覺的小鯨魚，牠一唱歌，大家的疲累就會慢慢散去。',
      base: { hp: 1500, atk: 88, def: 125, aspd: 1.6, range: 1, block: 3, critRate: 5 },
      growth: { hp: 72, atk: 4.8, def: 6.2 },
      cost: 17,
      trait: { type: 'teamRegen', pct: 0.8, desc: '鯨歌：在場時全隊每秒回復 0.8% 最大 HP' },
      skill: {
        id: 'sk_tide_song', name: '潮汐鯨歌', cd: 24, initialCd: 8, duration: 6, target: 'allEnemies',
        desc: '全場怪物緩速 40%（6 秒），自身回復 25% 最大 HP。',
        effects: [{ type: 'slow', pct: 40, sec: 6 }, { type: 'heal', maxHpPct: 25, target: 'self' }]
      },
      classChange: {
        cost: { coins: 4000, mats: { mat_02: 15, mat_01: 10 } },
        branches: [
          { id: 'pet_22_a', name: '深海守護', desc: '更穩的牆：HP +20%，技能緩速提高到 55%。',
            statMul: { hp: 1.20 }, skillMod: { effectOverride: { slow: { pct: 55 } } }, passive: { type: 'none' } },
          { id: 'pet_22_b', name: '雲海歌者', desc: '鯨歌加倍：全隊每秒回復 1.6%，技能冷卻 −4 秒。',
            statMul: {}, skillMod: { cdAdd: -4 }, passive: { type: 'teamRegen', add: 0.8 } }
        ]
      },
      fallback: { color: '#9FC2DE', glyph: '鯨' }
    },
    {
      id: 'pet_23', name: '燈籠小熊貓', role: 'ranged', element: 'light', rarity: 'SR',
      lore: '提著小紙燈籠到處散步的小熊貓，燈光照到的地方，連怪物都會停下來看一眼。',
      base: { hp: 470, atk: 118, def: 30, aspd: 1.2, range: 3, block: 0, critRate: 8 },
      growth: { hp: 22, atk: 6, def: 1.5 },
      cost: 12,
      trait: { type: 'splash', pct: 40, radiusPct: 12, desc: '燈火四濺：普攻會波及目標旁邊的怪物（40% 傷害）' },
      skill: {
        id: 'sk_lantern_fest', name: '燈籠祭', cd: 18, initialCd: 6, duration: 0, target: 'enemiesInRange',
        desc: '對射程內所有怪物造成攻擊力 160% 傷害，並緩速 20%（3 秒）。',
        effects: [{ type: 'damage', atkPct: 160 }, { type: 'slow', pct: 20, sec: 3 }]
      },
      classChange: {
        cost: { coins: 2500, mats: { mat_03: 10, mat_02: 6 } },
        branches: [
          { id: 'pet_23_a', name: '祭典燈火', desc: '更大的光：普攻波及傷害提高到 70%。',
            statMul: {}, skillMod: {}, passive: { type: 'splashAdd', add: 30 } },
          { id: 'pet_23_b', name: '長明燈', desc: '照得更遠：射程 +1，技能傷害提高到 220%。',
            statMul: {}, skillMod: { effectOverride: { damage: { atkPct: 220 } } }, passive: { type: 'rangeAdd', add: 1 } }
        ]
      },
      fallback: { color: '#D9895A', glyph: '貓' }
    }
  ];

  /* ---------------------------------------------------------------
   * 6. ENEMIES — 9 種怪物（數值為關卡倍率 1.0 時）
   * flying：無視地面阻擋，守護型的普攻打不到，只受遠程／療癒的攻擊與技能控場影響
   * speed：路徑速度單位（× BATTLE_RULES.speedUnitPct）；atkInterval：秒；leakDamage：漏怪扣的泉水之心
   * --------------------------------------------------------------- */
  const ENEMIES = [
    {
      id: 'enemy_01', name: '小迷霧雲', type: '平衡', element: 'water',
      desc: '軟綿綿的霧氣團，什麼都會一點。',
      stats: { hp: 320, atk: 40, def: 10, speed: 0.35, atkInterval: 1.5 },
      leakDamage: 1, isBoss: false,
      special: null,
      rewards: { coins: 5, drops: [{ id: 'mat_02', chance: 15, n: 1 }] },
      fallback: { color: '#C9D4D8', glyph: '霧' }
    },
    {
      id: 'enemy_02', name: '滾滾小栗球', type: '高速', element: 'grass',
      desc: '一路滾不停的小栗子，血少但跑得飛快。',
      stats: { hp: 200, atk: 30, def: 5, speed: 0.65, atkInterval: 1.0 },
      leakDamage: 1, isBoss: false,
      special: null,
      rewards: { coins: 4, drops: [{ id: 'mat_01', chance: 15, n: 1 }] },
      fallback: { color: '#B08A62', glyph: '栗' }
    },
    {
      id: 'enemy_03', name: '打盹青苔岩', type: '高防肉盾', element: 'water',
      desc: '邊走邊打瞌睡的大石頭，非常耐打。',
      stats: { hp: 1100, atk: 55, def: 45, speed: 0.2, atkInterval: 2.2 },
      leakDamage: 1, isBoss: false,
      special: null,
      rewards: { coins: 10, drops: [{ id: 'mat_01', chance: 30, n: 1 }, { id: 'mat_02', chance: 10, n: 1 }] },
      fallback: { color: '#7E8F72', glyph: '岩' }
    },
    {
      id: 'enemy_04', name: '噴嚏花粉團', type: '持續微傷', element: 'grass',
      desc: '一直打噴嚏的花粉球，阻擋牠的夥伴會被噴得受不了。',
      tip: '擋住牠的夥伴會一直受到小傷害，記得帶補血。',
      stats: { hp: 380, atk: 25, def: 15, speed: 0.3, atkInterval: 1.6 },
      leakDamage: 1, isBoss: false,
      // 被阻擋時，對「正在阻擋牠的所有夥伴」每秒造成 12 點真實傷害（無視防禦，隨關卡倍率成長）
      special: { type: 'blockerDot', dmgPerSec: 12, trueDamage: true, scalesWithStage: true },
      rewards: { coins: 7, drops: [{ id: 'mat_03', chance: 20, n: 1 }] },
      fallback: { color: '#E6D27E', glyph: '粉' }
    },
    {
      id: 'enemy_05', name: '氣噗噗雷雲王', type: 'Boss', element: 'light',
      desc: '氣到冒煙的大雷雲，每隔一陣子就重重踏地震盪四周。',
      tip: '每隔一陣子重踏地面，附近的夥伴會被震暈。',
      stats: { hp: 9000, atk: 120, def: 60, speed: 0.15, atkInterval: 2.0 },
      leakDamage: 3, isBoss: true,
      // 範圍震盪：每 9 秒對自身半徑 1.5 格內所有夥伴造成 180 傷害（無視 50% 防禦）並暈眩 1 秒
      // 狂怒：HP ≤ 30% 時震盪間隔縮短為 6 秒
      special: {
        type: 'shockwave', interval: 9, radius: 1.5, dmg: 180, defIgnorePct: 50, stunSec: 1,
        enrage: { hpPctBelow: 30, interval: 6 }
      },
      rewards: {
        coins: 200,
        drops: [{ id: 'mat_01', chance: 100, n: 3 }, { id: 'mat_02', chance: 100, n: 3 }, { id: 'mat_03', chance: 100, n: 3 }, { id: 'mat_04', chance: 100, n: 2 }]
      },
      fallback: { color: '#8C8FA8', glyph: '雷' }
    },
    {
      id: 'enemy_06', name: '飛行蒲公英', type: '飛行', element: 'grass',
      desc: '乘著風飄過來的絨毛球，守護型擋不住，只能靠遠程與控場。',
      tip: '會飛過守護型，要靠遠程把牠打下來。',
      stats: { hp: 260, atk: 0, def: 8, speed: 0.5, atkInterval: 9 },
      leakDamage: 1, isBoss: false, flying: true,
      special: null,
      rewards: { coins: 6, drops: [{ id: 'mat_03', chance: 15, n: 1 }] },
      fallback: { color: '#EFE6CF', glyph: '絨' }
    },
    {
      id: 'enemy_07', name: '分裂果凍怪', type: '分裂', element: 'water',
      desc: '彈呀彈的果凍，被擊敗時會啪一聲分成 2 隻小果凍。',
      tip: '被打倒會分成 2 隻小果凍。',
      stats: { hp: 420, atk: 32, def: 6, speed: 0.33, atkInterval: 1.4 },
      leakDamage: 1, isBoss: false,
      special: { type: 'split', count: 2, childHpPct: 35, childAtkPct: 60, childSize: 0.65, childCoins: 2 },
      rewards: { coins: 6, drops: [{ id: 'mat_02', chance: 15, n: 1 }] },
      fallback: { color: '#9FE0C2', glyph: '凍' }
    },
    {
      id: 'enemy_08', name: '護盾岩龜', type: '護盾', element: 'light',
      desc: '背著能量泡泡的岩石龜，護盾破掉前受到的傷害大幅降低。',
      tip: '泡泡護盾破掉前很難打痛，集中火力先打破。',
      stats: { hp: 900, atk: 50, def: 55, speed: 0.2, atkInterval: 2.0 },
      leakDamage: 1, isBoss: false,
      // 護盾值 = 最大 HP 的 50%；護盾存在時受到的傷害 −70%，打掉護盾值後消失
      special: { type: 'shield', shieldPct: 50, reducePct: 70 },
      rewards: { coins: 12, drops: [{ id: 'mat_01', chance: 25, n: 1 }, { id: 'mat_03', chance: 10, n: 1 }] },
      fallback: { color: '#A99F8B', glyph: '盾' }
    },
    {
      id: 'enemy_09', name: '古木樹樁', type: 'Boss', element: 'grass',
      desc: '頭頂長滿蘑菇的老樹樁，每隔一陣子就喚來一群小栗球。第 2 章關底 Boss。',
      tip: '會一直叫出小栗球，先擋住再慢慢打。',
      stats: { hp: 12000, atk: 110, def: 70, speed: 0.13, atkInterval: 2.2 },
      leakDamage: 3, isBoss: true,
      // 每 10 秒召喚 2 隻小栗球；HP ≤ 40% 時每 7 秒召喚 3 隻
      special: { type: 'summon', enemy: 'enemy_02', interval: 12, count: 1, enrage: { hpPctBelow: 40, interval: 9, count: 2 } },
      rewards: {
        coins: 220,
        drops: [{ id: 'mat_01', chance: 100, n: 4 }, { id: 'mat_02', chance: 100, n: 3 }, { id: 'mat_03', chance: 100, n: 3 }]
      },
      fallback: { color: '#9C8A62', glyph: '樁' }
    },
    {
      id: 'enemy_10', name: '靜電毛球', type: '高速・麻痺', element: 'light',
      desc: '全身毛都炸開的靜電球，跑得快，擋住牠的夥伴會被電得手腳發麻、攻擊變慢。',
      tip: '擋住牠的夥伴會被電到，攻擊變慢 3 秒。',
      stats: { hp: 240, atk: 32, def: 6, speed: 0.6, atkInterval: 1.1 },
      leakDamage: 1, isBoss: false,
      special: { type: 'shockBlocker', aspdMul: 0.7, sec: 3 },
      rewards: { coins: 5, drops: [{ id: 'mat_03', chance: 15, n: 1 }, { id: 'mat_04', chance: 20, n: 1 }] },
      fallback: { color: '#F1DE8C', glyph: '電' }
    },
    {
      id: 'enemy_11', name: '螢火迷光蟲', type: '飛行・隱身', element: 'light',
      desc: '提著小燈的飛蟲，每隔一陣子就把燈熄掉躲起來，躲起來時打不到。',
      tip: '會飛，還會每隔一陣子躲起來，躲起來時打不到。',
      stats: { hp: 280, atk: 0, def: 8, speed: 0.45, atkInterval: 9 },
      leakDamage: 1, isBoss: false, flying: true,
      special: { type: 'blink', interval: 5, sec: 1.5 },
      rewards: { coins: 7, drops: [{ id: 'mat_03', chance: 15, n: 1 }, { id: 'mat_05', chance: 20, n: 1 }] },
      fallback: { color: '#F3D99A', glyph: '螢' }
    },
    {
      id: 'enemy_12', name: '打呼蘑菇', type: '治療', element: 'grass',
      desc: '邊走邊打呼的蘑菇，呼出的孢子會替附近的怪物回血，最好先打掉牠。',
      tip: '會幫附近的怪物回血，優先打掉牠。',
      stats: { hp: 480, atk: 22, def: 14, speed: 0.26, atkInterval: 1.8 },
      leakDamage: 1, isBoss: false,
      special: { type: 'healAura', interval: 4, pct: 8, radiusPct: 30 },
      rewards: { coins: 9, drops: [{ id: 'mat_01', chance: 20, n: 1 }, { id: 'mat_05', chance: 25, n: 1 }] },
      fallback: { color: '#B9A8DC', glyph: '菇' }
    },
    {
      id: 'enemy_13', name: '棉花雲羊', type: '抗遠程', element: 'water',
      desc: '軟綿綿的雲朵羊毛會吸收遠方飛來的攻擊，要靠守護型近身才打得痛。',
      tip: '遠程打牠只有 6 成傷害，讓守護型來擋。',
      stats: { hp: 950, atk: 48, def: 40, speed: 0.22, atkInterval: 2 },
      leakDamage: 1, isBoss: false,
      special: { type: 'rangedResist', pct: 40 },
      rewards: { coins: 11, drops: [{ id: 'mat_02', chance: 25, n: 1 }, { id: 'mat_01', chance: 10, n: 1 }, { id: 'mat_04', chance: 25, n: 1 }] },
      fallback: { color: '#EDE9F3', glyph: '羊' }
    },
    {
      id: 'enemy_14', name: '蒲公英風暴女王', type: 'Boss', element: 'grass',
      desc: '戴著花冠的蒲公英女王，每隔一陣子就颳起大風，全場的夥伴都會被吹到。第 5 章關底 Boss。',
      tip: '每隔一陣子颳風，全場夥伴都會受傷，記得帶補血。',
      stats: { hp: 10000, atk: 115, def: 60, speed: 0.15, atkInterval: 2 },
      leakDamage: 3, isBoss: true,
      special: { type: 'windPulse', interval: 12, atkPct: 60, defIgnorePct: 50, enrage: { hpPctBelow: 30, interval: 8 } },
      rewards: { coins: 230, drops: [{ id: 'mat_01', chance: 100, n: 4 }, { id: 'mat_02', chance: 100, n: 4 }, { id: 'mat_03', chance: 100, n: 3 }, { id: 'mat_04', chance: 100, n: 3 }] },
      fallback: { color: '#F2EBD3', glyph: '后' }
    },
    {
      id: 'enemy_15', name: '沼澤青蛙王', type: 'Boss', element: 'water',
      desc: '坐在荷葉上打瞌睡的青蛙王，提燈一晃就會叫來螢火迷光蟲。第 4 章關底 Boss。',
      tip: '會叫出會躲起來的螢火迷光蟲，多帶幾隻遠程。',
      stats: { hp: 11500, atk: 105, def: 65, speed: 0.13, atkInterval: 2.2 },
      leakDamage: 3, isBoss: true,
      special: { type: 'summon', enemy: 'enemy_11', interval: 10, count: 2, enrage: { hpPctBelow: 40, interval: 7, count: 3 } },
      rewards: { coins: 220, drops: [{ id: 'mat_01', chance: 100, n: 4 }, { id: 'mat_02', chance: 100, n: 4 }, { id: 'mat_03', chance: 100, n: 3 }, { id: 'mat_05', chance: 100, n: 3 }] },
      fallback: { color: '#9CC08A', glyph: '蛙' }
    }
  ];

  // 菁英怪：spawn 帶 elite:true 時套用
  const ELITE_MODIFIER = { hpMul: 2.0, atkMul: 1.5, defMul: 1.2, coinsMul: 3, dropChanceMul: 2, scale: 1.3 };

  /* ---------------------------------------------------------------
   * 7. CHAPTERS — 3 章 15 關＋無盡模式（battlefield 指向 BATTLEFIELDS）
   * waves[].delay：第 1 波＝開戰後幾秒；之後＝前一波「最後一隻出場」後幾秒
   * spawns[]：{ e: 怪物 id, lane: 0~2（單一路徑上的左右微偏移）, n: 數量, gap: 間隔秒, at: 該波開始後幾秒開始出, elite?, hpMul? }
   * statMul：本關怪物 HP/ATK/DEF 共同倍率；困難模式再乘上 difficulty.hard
   * pos：關卡節點在 bg_map.png 上的百分比座標（沿著圖中小徑，三章共用同一張地圖）
   * rewards.clear：每次通關（可重複）；first：首通；threeStar：首次三星
   * exp 為每隻出戰精靈獲得的經驗
   * --------------------------------------------------------------- */
  const DIFFICULTY = {
    normal: { name: '普通', hpMul: 1.0, atkMul: 1.0,  defMul: 1.0,  speedMul: 1.0, rewardMul: 1.0, unlock: 'previousStageNormal' },
    hard:   { name: '困難', hpMul: 1.6, atkMul: 1.35, defMul: 1.15, speedMul: 1.1, rewardMul: 1.5, unlock: 'chapterNormalAllClear' }
  };

  const CHAPTERS = [
    {
      id: 'ch1',
      deployCap: 4, enemyCountMul: 1, enemyHpMul: 1,   // 同時上場上限；敵人數量與血量隨上限溫和增加
      name: '晨露草原',
      desc: '晨霧還沒散去的草原，小怪物們剛睡醒。',
      stages: [
        {
          id: '1-1',
          name: '露珠小徑',
          pos: { x: 70, y: 76 },
          statMul: 1,
          recommendLv: 1,
          costCap: 30,
          tip: '把守護型精靈放在怪物會經過的路線上擋住牠們。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 3, gap: 4, at: 0 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 4, gap: 3, at: 0 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_01', lane: 0, n: 2, gap: 3, at: 0 },
                { e: 'enemy_01', lane: 2, n: 2, gap: 3, at: 1.5 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 80, exp: 60 },
            first: { dew: 10, coins: 200, mats: { mat_02: 2 } },
            threeStar: { dew: 5, mats: { mat_01: 2 } }
          }
        },
        {
          id: '1-2',
          name: '蒲公英坡',
          pos: { x: 38, y: 64 },
          statMul: 1.05,
          recommendLv: 2,
          costCap: 34,
          tip: '小栗球跑很快，遠程精靈放在前段比較打得到。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 3, gap: 3.5, at: 0 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 3, gap: 2, at: 0 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 3, gap: 3, at: 0 },
                { e: 'enemy_02', lane: 2, n: 3, gap: 2, at: 2 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_02', lane: 1, n: 4, gap: 1.5, at: 0 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 90, exp: 65 },
            first: { dew: 10, coins: 200, mats: { mat_01: 3 } },
            threeStar: { dew: 5, mats: { mat_02: 2 } }
          }
        },
        {
          id: '1-3',
          name: '薄霧溪畔',
          pos: { x: 64, y: 48 },
          statMul: 1.1,
          recommendLv: 3,
          costCap: 38,
          tip: '霧氣一團接一團湧來，把守護分散在不同轉角層層攔截。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 0, n: 2, gap: 3, at: 0 },
                { e: 'enemy_01', lane: 2, n: 2, gap: 3, at: 0 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 4, gap: 2.5, at: 0 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 3, gap: 1.8, at: 0 },
                { e: 'enemy_01', lane: 1, n: 2, gap: 3, at: 1 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_01', lane: 0, n: 2, gap: 2.5, at: 0 },
                { e: 'enemy_01', lane: 1, n: 2, gap: 2.5, at: 0.5 },
                { e: 'enemy_01', lane: 2, n: 2, gap: 2.5, at: 1 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 100, exp: 70 },
            first: { dew: 10, coins: 250, mats: { mat_02: 3 } },
            threeStar: { dew: 5, mats: { mat_01: 3 } }
          }
        },
        {
          id: '1-4',
          name: '小栗樹叢',
          pos: { x: 45, y: 33 },
          statMul: 1.18,
          recommendLv: 5,
          costCap: 42,
          tip: '大量小栗球衝鋒！善用技能一口氣清場。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_02', lane: 1, n: 4, gap: 1.5, at: 0 }
              ]
            },
            {
              delay: 6,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 3, gap: 1.5, at: 0 },
                { e: 'enemy_02', lane: 2, n: 3, gap: 1.5, at: 0.8 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 3, gap: 3, at: 0 },
                { e: 'enemy_02', lane: 1, n: 3, gap: 1.5, at: 4 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 3, gap: 1.2, at: 0 },
                { e: 'enemy_02', lane: 1, n: 3, gap: 1.2, at: 0.4 },
                { e: 'enemy_02', lane: 2, n: 3, gap: 1.2, at: 0.8 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 120, exp: 85 },
            first: { dew: 10, coins: 300, mats: { mat_01: 4 } },
            threeStar: { dew: 5, mats: { mat_02: 3 } }
          }
        },
        {
          id: '1-5',
          name: '苔石守門',
          pos: { x: 72, y: 21 },
          statMul: 1.25,
          recommendLv: 7,
          costCap: 46,
          tip: '菁英青苔岩非常耐打，用草屬性精靈攻擊效果最好。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 3, gap: 3, at: 0 },
                { e: 'enemy_02', lane: 0, n: 2, gap: 2, at: 2 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 0 },
                { e: 'enemy_01', lane: 2, n: 3, gap: 3, at: 2 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 3, gap: 1.5, at: 0 },
                { e: 'enemy_02', lane: 2, n: 3, gap: 1.5, at: 0.5 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 0, elite: true },
                { e: 'enemy_01', lane: 0, n: 2, gap: 3, at: 3 },
                { e: 'enemy_01', lane: 2, n: 2, gap: 3, at: 3 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 160, exp: 100 },
            first: { dew: 15, coins: 400, summonTicket: 1, mats: { mat_01: 5, mat_02: 3 } },
            threeStar: { dew: 8, mats: { mat_03: 2 } }
          }
        }
      ],
      battlefield: 'ch1'
    },
    {
      id: 'ch2',
      deployCap: 5, enemyCountMul: 1.1, enemyHpMul: 1.02,   // 同時上場上限；敵人數量與血量隨上限溫和增加
      name: '迷霧苔原',
      desc: '兩條小徑在霧裡交會，合流處有一汪微光泉水。',
      stages: [
        {
          id: '2-1',
          name: '苔橋入口',
          pos: { x: 70, y: 76 },
          statMul: 1.35,
          recommendLv: 9,
          costCap: 57,
          tip: '分裂果凍被打倒會變成 2 隻小果凍，別讓牠們溜過去。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 0 },
                { e: 'enemy_02', lane: 1, n: 3, gap: 1.5, at: 4 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_01', lane: 0, n: 3, gap: 2.5, at: 0 },
                { e: 'enemy_07', lane: 2, n: 2, gap: 3, at: 1 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_03', lane: 0, n: 1, gap: 0, at: 0 },
                { e: 'enemy_03', lane: 2, n: 1, gap: 0, at: 3 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 3, gap: 1.2, at: 0 },
                { e: 'enemy_02', lane: 1, n: 3, gap: 1.2, at: 0.5 },
                { e: 'enemy_02', lane: 2, n: 3, gap: 1.2, at: 1 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 180, exp: 150 },
            first: { dew: 15, coins: 450, mats: { mat_01: 5 } },
            threeStar: { dew: 8, mats: { mat_02: 4 } }
          }
        },
        {
          id: '2-2',
          name: '打盹岩群',
          pos: { x: 38, y: 64 },
          statMul: 1.45,
          recommendLv: 11,
          costCap: 59,
          tip: '飛行蒲公英會飄過守護型頭頂，記得派遠程精靈。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_03', lane: 0, n: 2, gap: 5, at: 0 }
              ]
            },
            {
              delay: 6,
              spawns: [
                { e: 'enemy_03', lane: 2, n: 2, gap: 5, at: 0 },
                { e: 'enemy_01', lane: 1, n: 3, gap: 3, at: 2 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 2, gap: 4, at: 0 },
                { e: 'enemy_02', lane: 0, n: 3, gap: 1.5, at: 3 },
                { e: 'enemy_02', lane: 2, n: 3, gap: 1.5, at: 3 },
                { e: 'enemy_06', lane: 1, n: 3, gap: 2, at: 1 }
              ]
            },
            {
              delay: 9,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 0, elite: true },
                { e: 'enemy_03', lane: 0, n: 1, gap: 0, at: 4 },
                { e: 'enemy_03', lane: 2, n: 1, gap: 0, at: 4 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 200, exp: 170 },
            first: { dew: 15, coins: 500, mats: { mat_01: 6, mat_02: 2 } },
            threeStar: { dew: 8, mats: { mat_03: 2 } }
          }
        },
        {
          id: '2-3',
          name: '花粉風口',
          pos: { x: 64, y: 48 },
          statMul: 1.55,
          recommendLv: 13,
          costCap: 61,
          tip: '護盾岩龜的泡泡破掉前很難打痛，用技能集中火力；花粉團記得配療癒。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_04', lane: 1, n: 2, gap: 4, at: 0 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_04', lane: 0, n: 2, gap: 4, at: 0 },
                { e: 'enemy_01', lane: 2, n: 3, gap: 2.5, at: 1 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 0 },
                { e: 'enemy_04', lane: 1, n: 2, gap: 3, at: 3 },
                { e: 'enemy_08', lane: 0, n: 1, gap: 0, at: 1 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_04', lane: 0, n: 2, gap: 3, at: 0 },
                { e: 'enemy_04', lane: 2, n: 2, gap: 3, at: 1 },
                { e: 'enemy_02', lane: 1, n: 4, gap: 1.2, at: 2 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 220, exp: 190 },
            first: { dew: 15, coins: 550, mats: { mat_03: 4 } },
            threeStar: { dew: 8, mats: { mat_01: 4 } }
          }
        },
        {
          id: '2-4',
          name: '溪谷迴廊',
          pos: { x: 45, y: 33 },
          statMul: 1.65,
          recommendLv: 15,
          costCap: 64,
          tip: '四種怪物混合出現，五波連續進攻。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 0, n: 3, gap: 2.5, at: 0 },
                { e: 'enemy_02', lane: 2, n: 3, gap: 1.5, at: 1 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 0 },
                { e: 'enemy_04', lane: 1, n: 1, gap: 0, at: 3 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_04', lane: 0, n: 2, gap: 3, at: 0 },
                { e: 'enemy_04', lane: 2, n: 2, gap: 3, at: 0 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 4, gap: 1, at: 0 },
                { e: 'enemy_02', lane: 1, n: 4, gap: 1, at: 0.5 },
                { e: 'enemy_02', lane: 2, n: 4, gap: 1, at: 1 },
                { e: 'enemy_07', lane: 1, n: 2, gap: 2, at: 2 }
              ]
            },
            {
              delay: 9,
              spawns: [
                { e: 'enemy_03', lane: 0, n: 1, gap: 0, at: 0 },
                { e: 'enemy_03', lane: 2, n: 1, gap: 0, at: 0 },
                { e: 'enemy_04', lane: 1, n: 3, gap: 2.5, at: 2 },
                { e: 'enemy_06', lane: 2, n: 3, gap: 1.5, at: 1 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 240, exp: 215 },
            first: { dew: 15, coins: 600, mats: { mat_02: 5, mat_03: 2 } },
            threeStar: { dew: 8, mats: { mat_01: 5 } }
          }
        },
        {
          id: '2-5',
          name: '古木守門',
          pos: { x: 72, y: 21 },
          statMul: 1.75,
          recommendLv: 17,
          costCap: 68,
          tip: '古木樹樁會不斷喚來小栗球，先清小怪再集中火力；左側泉水格能幫守護回血。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 0, n: 3, gap: 2.5, at: 0 },
                { e: 'enemy_01', lane: 2, n: 3, gap: 2.5, at: 0 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_04', lane: 1, n: 2, gap: 3, at: 0 },
                { e: 'enemy_02', lane: 0, n: 3, gap: 1.2, at: 2 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_03', lane: 0, n: 1, gap: 0, at: 0 },
                { e: 'enemy_03', lane: 2, n: 1, gap: 0, at: 2 }
              ]
            },
            {
              delay: 10,
              spawns: [
                { e: 'enemy_09', lane: 1, n: 1, gap: 0, at: 0 },
                { e: 'enemy_02', lane: 0, n: 3, gap: 2, at: 6 },
                { e: 'enemy_02', lane: 2, n: 3, gap: 2, at: 6 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 300, exp: 250 },
            first: { dew: 20, coins: 800, summonTicket: 1, mats: { mat_01: 6, mat_02: 6, mat_03: 4 } },
            threeStar: { dew: 10, mats: { mat_03: 4 } }
          }
        }
      ],
      battlefield: 'ch2',
      mapBg: 'map_ch2'
    },
    {
      id: 'ch3',
      deployCap: 6, enemyCountMul: 1.1, enemyHpMul: 1.03,   // 同時上場上限；敵人數量與血量隨上限溫和增加
      name: '雷雲山谷',
      desc: '劈啪作響的靜電籠罩山谷，水屬性夥伴格外有精神。',
      stages: [
        {
          id: '3-1',
          name: '花海邊境',
          pos: { x: 70, y: 76 },
          statMul: 1.85,
          recommendLv: 19,
          costCap: 78,
          tip: '靜電天氣讓水屬性精靈攻速 +15%；飛行蒲公英要靠遠程處理。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_04', lane: 1, n: 2, gap: 3, at: 0 },
                { e: 'enemy_01', lane: 0, n: 3, gap: 2.5, at: 1 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_01', lane: 2, n: 4, gap: 2, at: 0 },
                { e: 'enemy_04', lane: 0, n: 2, gap: 3, at: 2 },
                { e: 'enemy_06', lane: 1, n: 3, gap: 1.8, at: 2 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 0, elite: true },
                { e: 'enemy_02', lane: 0, n: 3, gap: 1.2, at: 3 },
                { e: 'enemy_10', lane: 2, n: 3, gap: 1.2, at: 3 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_04', lane: 0, n: 2, gap: 2.5, at: 0 },
                { e: 'enemy_04', lane: 1, n: 2, gap: 2.5, at: 0.5 },
                { e: 'enemy_04', lane: 2, n: 2, gap: 2.5, at: 1 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 300, exp: 300 },
            first: { dew: 20, coins: 800, mats: { mat_03: 5 } },
            threeStar: { dew: 10, mats: { mat_02: 5 } }
          }
        },
        {
          id: '3-2',
          name: '噴嚏花田',
          pos: { x: 38, y: 64 },
          statMul: 1.95,
          recommendLv: 21,
          costCap: 81,
          tip: '整片花田都在打噴嚏！可以讓守護輪流上場分攤傷害。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_04', lane: 0, n: 3, gap: 2.5, at: 0 },
                { e: 'enemy_04', lane: 2, n: 3, gap: 2.5, at: 1 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_04', lane: 1, n: 4, gap: 2, at: 0 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_03', lane: 0, n: 1, gap: 0, at: 0 },
                { e: 'enemy_03', lane: 2, n: 1, gap: 0, at: 0 },
                { e: 'enemy_04', lane: 1, n: 3, gap: 2, at: 2 },
                { e: 'enemy_07', lane: 1, n: 2, gap: 2, at: 1 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_04', lane: 1, n: 1, gap: 0, at: 0, elite: true },
                { e: 'enemy_02', lane: 0, n: 4, gap: 1, at: 2 },
                { e: 'enemy_10', lane: 2, n: 4, gap: 1, at: 2 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 330, exp: 330 },
            first: { dew: 20, coins: 850, mats: { mat_03: 6 } },
            threeStar: { dew: 10, mats: { mat_01: 6 } }
          }
        },
        {
          id: '3-3',
          name: '螢光窪地',
          pos: { x: 64, y: 48 },
          statMul: 2.05,
          recommendLv: 23,
          costCap: 84,
          tip: '大量高速怪從窪地湧出，五波不間斷。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 4, gap: 1, at: 0 },
                { e: 'enemy_10', lane: 2, n: 4, gap: 1, at: 0.5 }
              ]
            },
            {
              delay: 6,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 4, gap: 2, at: 0 },
                { e: 'enemy_02', lane: 1, n: 3, gap: 1, at: 5 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 0 },
                { e: 'enemy_10', lane: 0, n: 4, gap: 1, at: 2 },
                { e: 'enemy_02', lane: 2, n: 4, gap: 1, at: 2 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_04', lane: 0, n: 2, gap: 2.5, at: 0 },
                { e: 'enemy_04', lane: 2, n: 2, gap: 2.5, at: 0 },
                { e: 'enemy_01', lane: 1, n: 3, gap: 2, at: 1 },
                { e: 'enemy_06', lane: 1, n: 4, gap: 1.2, at: 0 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_10', lane: 0, n: 5, gap: 0.8, at: 0 },
                { e: 'enemy_02', lane: 1, n: 5, gap: 0.8, at: 0.4 },
                { e: 'enemy_10', lane: 2, n: 5, gap: 0.8, at: 0.8 },
                { e: 'enemy_02', lane: 1, n: 1, gap: 0, at: 5, elite: true }
              ]
            }
          ],
          rewards: {
            clear: { coins: 360, exp: 360 },
            first: { dew: 20, coins: 900, mats: { mat_01: 6, mat_02: 6 } },
            threeStar: { dew: 10, mats: { mat_03: 5 } }
          }
        },
        {
          id: '3-4',
          name: '雷鳴高台',
          pos: { x: 45, y: 33 },
          statMul: 2.15,
          recommendLv: 25,
          costCap: 86,
          tip: '決戰前的最後防線，雙菁英青苔岩同時壓境。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_03', lane: 0, n: 1, gap: 0, at: 0 },
                { e: 'enemy_03', lane: 2, n: 1, gap: 0, at: 0 },
                { e: 'enemy_01', lane: 1, n: 3, gap: 2.5, at: 2 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_04', lane: 1, n: 3, gap: 2.5, at: 0 },
                { e: 'enemy_02', lane: 0, n: 3, gap: 1.2, at: 1 },
                { e: 'enemy_10', lane: 2, n: 3, gap: 1.2, at: 1 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_03', lane: 0, n: 1, gap: 0, at: 0, elite: true },
                { e: 'enemy_03', lane: 2, n: 1, gap: 0, at: 0, elite: true },
                { e: 'enemy_08', lane: 1, n: 2, gap: 3, at: 2 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_04', lane: 0, n: 2, gap: 2, at: 0 },
                { e: 'enemy_04', lane: 2, n: 2, gap: 2, at: 0 },
                { e: 'enemy_01', lane: 1, n: 4, gap: 1.8, at: 1 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 4, gap: 1, at: 0 },
                { e: 'enemy_10', lane: 1, n: 4, gap: 1, at: 0.3 },
                { e: 'enemy_02', lane: 2, n: 4, gap: 1, at: 0.6 },
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 5 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 390, exp: 400 },
            first: { dew: 20, coins: 1000, mats: { mat_01: 6, mat_03: 6 } },
            threeStar: { dew: 10, mats: { mat_02: 6 } }
          }
        },
        {
          id: '3-5',
          lord: 'pet_11', gift: 'pet_21',
          name: '氣噗噗雷雲王',
          pos: { x: 72, y: 21 },
          statMul: 2.25,
          recommendLv: 27,
          costCap: 94,
          tip: '最終戰！水屬性精靈對雷雲王特別有效；狂怒後震盪更頻繁。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 0, n: 3, gap: 2, at: 0 },
                { e: 'enemy_01', lane: 2, n: 3, gap: 2, at: 0 },
                { e: 'enemy_04', lane: 1, n: 2, gap: 3, at: 2 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 0 },
                { e: 'enemy_02', lane: 0, n: 4, gap: 1, at: 2 },
                { e: 'enemy_10', lane: 2, n: 4, gap: 1, at: 2 },
                { e: 'enemy_06', lane: 1, n: 3, gap: 1.5, at: 4 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_04', lane: 0, n: 2, gap: 2.5, at: 0 },
                { e: 'enemy_04', lane: 2, n: 2, gap: 2.5, at: 0 },
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 3, elite: true },
                { e: 'enemy_08', lane: 1, n: 1, gap: 0, at: 6 }
              ]
            },
            {
              delay: 12,
              spawns: [
                { e: 'enemy_05', lane: 1, n: 1, gap: 0, at: 0 },
                { e: 'enemy_01', lane: 0, n: 3, gap: 4, at: 8 },
                { e: 'enemy_01', lane: 2, n: 3, gap: 4, at: 8 },
                { e: 'enemy_02', lane: 0, n: 3, gap: 2, at: 20 },
                { e: 'enemy_10', lane: 2, n: 3, gap: 2, at: 20 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 450, exp: 450 },
            first: { dew: 30, coins: 1500, summonTicket: 2, mats: { mat_01: 10, mat_02: 10, mat_03: 8 } },
            threeStar: { dew: 15, summonTicket: 1, mats: { mat_03: 6 } }
          }
        }
      ],
      battlefield: 'ch3',
      mapBg: 'map_ch3'
    },
    {
      id: 'ch4',
      deployCap: 7, enemyCountMul: 1.15, enemyHpMul: 1.04,   // 同時上場上限；敵人數量與血量隨上限溫和增加
      name: '螢光夜林',
      desc: '螢火蟲點亮的夜林，路中央的泥沼會讓腳步慢下來。',
      stages: [
        {
          id: '4-1',
          name: '螢火小徑',
          pos: { x: 70, y: 76 },
          statMul: 2.3,
          recommendLv: 28,
          costCap: 108,
          tip: '夜林裡的泥沼會讓怪物慢下來，把守護放在泥沼上，遠程在旁邊輸出最划算。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 5, gap: 2, at: 0 },
                { e: 'enemy_02', lane: 1, n: 3, gap: 1.2, at: 6 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 4, gap: 2, at: 0 },
                { e: 'enemy_12', lane: 1, n: 2, gap: 3, at: 2 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_02', lane: 1, n: 6, gap: 1, at: 0 },
                { e: 'enemy_11', lane: 1, n: 3, gap: 1.8, at: 3 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 500, exp: 520 },
            first: { dew: 30, coins: 1800, summonTicket: 1, mats: { mat_01: 8, mat_02: 8 } },
            threeStar: { dew: 12, mats: { mat_03: 4 } }
          }
        },
        {
          id: '4-2',
          name: '靜謐池塘',
          pos: { x: 38, y: 64 },
          statMul: 2.38,
          recommendLv: 29,
          costCap: 111,
          tip: '分裂果凍很吵，把牠們攔在泥沼裡打，小果凍比較不容易溜過去。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 4, gap: 2, at: 0 },
                { e: 'enemy_07', lane: 1, n: 2, gap: 3, at: 2 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_02', lane: 1, n: 5, gap: 1, at: 0 },
                { e: 'enemy_12', lane: 1, n: 2, gap: 2.5, at: 3 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 0 },
                { e: 'enemy_07', lane: 1, n: 3, gap: 2.5, at: 3 },
                { e: 'enemy_11', lane: 1, n: 3, gap: 1.5, at: 5 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 520, exp: 540 },
            first: { dew: 30, coins: 1900, summonTicket: 1, mats: { mat_01: 8, mat_02: 8, mat_03: 3 } },
            threeStar: { dew: 12, mats: { mat_03: 4 } }
          }
        },
        {
          id: '4-3',
          name: '泥沼緩行',
          pos: { x: 64, y: 48 },
          statMul: 2.46,
          recommendLv: 30,
          costCap: 114,
          tip: '護盾岩龜的泡泡破掉前很難打痛，用技能集中火力；療癒要站在能照顧到守護的位置。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 5, gap: 1.8, at: 0 },
                { e: 'enemy_08', lane: 1, n: 1, gap: 0, at: 3 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_02', lane: 1, n: 6, gap: 0.9, at: 0 },
                { e: 'enemy_07', lane: 1, n: 2, gap: 3, at: 2 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_12', lane: 1, n: 2, gap: 2.5, at: 0 },
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 2 },
                { e: 'enemy_11', lane: 1, n: 4, gap: 1.3, at: 4 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_08', lane: 1, n: 2, gap: 4, at: 0 },
                { e: 'enemy_01', lane: 1, n: 4, gap: 2, at: 1 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 540, exp: 560 },
            first: { dew: 35, coins: 2000, summonTicket: 1, mats: { mat_01: 10, mat_02: 10, mat_03: 4 } },
            threeStar: { dew: 14, mats: { mat_03: 5 } }
          }
        },
        {
          id: '4-4',
          name: '發光樹洞',
          pos: { x: 45, y: 33 },
          statMul: 2.54,
          recommendLv: 30,
          costCap: 117,
          tip: '飛行怪會越過守護，記得留一隻遠程或療癒負責清空中的蒲公英。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_11', lane: 1, n: 4, gap: 1.4, at: 0 },
                { e: 'enemy_01', lane: 1, n: 4, gap: 2, at: 1 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_02', lane: 1, n: 7, gap: 0.8, at: 0 },
                { e: 'enemy_08', lane: 1, n: 1, gap: 0, at: 3 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_07', lane: 1, n: 3, gap: 2.2, at: 0 },
                { e: 'enemy_12', lane: 1, n: 2, gap: 2, at: 1 },
                { e: 'enemy_11', lane: 1, n: 4, gap: 1.2, at: 4 }
              ]
            },
            {
              delay: 9,
              spawns: [
                { e: 'enemy_03', lane: 1, n: 2, gap: 5, at: 0 },
                { e: 'enemy_02', lane: 1, n: 6, gap: 0.8, at: 3 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 560, exp: 580 },
            first: { dew: 35, coins: 2100, summonTicket: 1, mats: { mat_01: 10, mat_02: 10, mat_03: 5 } },
            threeStar: { dew: 14, mats: { mat_03: 5 } }
          }
        },
        {
          id: '4-5',
          name: '夜林守門',
          pos: { x: 72, y: 21 },
          statMul: 2.62,
          recommendLv: 30,
          costCap: 120,
          tip: '關底沼澤青蛙王會一直叫出會隱身的螢火迷光蟲，多帶遠程打飛行，草屬性對青蛙王特別有效；打倒領主後，霧湖水龍會加入你。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 1, n: 4, gap: 2, at: 0 },
                { e: 'enemy_11', lane: 1, n: 3, gap: 1.6, at: 2 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_02', lane: 1, n: 6, gap: 0.9, at: 0 },
                { e: 'enemy_08', lane: 1, n: 1, gap: 0, at: 3 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_07', lane: 1, n: 3, gap: 2.2, at: 0 },
                { e: 'enemy_12', lane: 1, n: 2, gap: 2, at: 1 },
                { e: 'enemy_03', lane: 1, n: 1, gap: 0, at: 4 }
              ]
            },
            {
              delay: 12,
              spawns: [
                { e: 'enemy_15', lane: 1, n: 1, gap: 0, at: 0 },
                { e: 'enemy_01', lane: 1, n: 3, gap: 4, at: 8 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 700, exp: 700 },
            first: { dew: 45, coins: 2600, summonTicket: 2, mats: { mat_01: 12, mat_02: 12, mat_03: 8 } },
            threeStar: { dew: 16, summonTicket: 1, mats: { mat_03: 6 } }
          },
          lord: 'pet_12', gift: 'pet_19'
        }
      ],
      battlefield: 'ch4',
      mapBg: 'map_ch4'
    },
    {
      id: 'ch5',
      deployCap: 7, enemyCountMul: 1.15, enemyHpMul: 1.04,   // 同時上場上限；敵人數量與血量隨上限溫和增加
      name: '雲海花原',
      desc: '雲海上的花原，兩條小徑在花圃間交會，微風帶著花粉。',
      stages: [
        {
          id: '5-1',
          name: '花粉微風',
          pos: { x: 70, y: 76 },
          statMul: 2.66,
          recommendLv: 30,
          costCap: 123,
          tip: '兩條路會在中段匯合；匯合處擺一隻守護，兩邊的怪都會被卡住。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 0, n: 3, gap: 2, at: 0 },
                { e: 'enemy_01', lane: 2, n: 3, gap: 2, at: 0.5 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 4, gap: 1, at: 0 },
                { e: 'enemy_10', lane: 2, n: 4, gap: 1, at: 0.5 },
                { e: 'enemy_04', lane: 1, n: 2, gap: 3, at: 3 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_11', lane: 1, n: 4, gap: 1.4, at: 0 },
                { e: 'enemy_01', lane: 0, n: 3, gap: 2, at: 2 },
                { e: 'enemy_01', lane: 2, n: 3, gap: 2, at: 2 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 560, exp: 600 },
            first: { dew: 35, coins: 2200, summonTicket: 1, mats: { mat_01: 10, mat_02: 10, mat_03: 4 } },
            threeStar: { dew: 14, mats: { mat_03: 5 } }
          }
        },
        {
          id: '5-2',
          name: '雲端花徑',
          pos: { x: 38, y: 64 },
          statMul: 2.72,
          recommendLv: 30,
          costCap: 126,
          tip: '左右兩路強度不同時，先顧人多的那一邊；光屬性精靈在花粉微風下攻速 +15%。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 5, gap: 0.9, at: 0 },
                { e: 'enemy_01', lane: 2, n: 4, gap: 1.8, at: 0 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_07', lane: 0, n: 2, gap: 3, at: 0 },
                { e: 'enemy_07', lane: 2, n: 2, gap: 3, at: 1 },
                { e: 'enemy_04', lane: 1, n: 2, gap: 2.5, at: 3 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_08', lane: 0, n: 1, gap: 0, at: 0 },
                { e: 'enemy_10', lane: 2, n: 6, gap: 0.8, at: 2 },
                { e: 'enemy_11', lane: 1, n: 3, gap: 1.5, at: 4 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 580, exp: 620 },
            first: { dew: 35, coins: 2300, summonTicket: 1, mats: { mat_01: 10, mat_02: 10, mat_03: 5 } },
            threeStar: { dew: 14, mats: { mat_03: 5 } }
          }
        },
        {
          id: '5-3',
          name: '蜜蜂午後',
          pos: { x: 64, y: 48 },
          statMul: 2.78,
          recommendLv: 30,
          costCap: 129,
          tip: '飛行蒲公英會從兩邊同時飄來，遠程要放在能照顧到匯合處的花圃上。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_11', lane: 0, n: 3, gap: 1.4, at: 0 },
                { e: 'enemy_06', lane: 2, n: 3, gap: 1.4, at: 0.5 },
                { e: 'enemy_01', lane: 1, n: 4, gap: 2, at: 1 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_13', lane: 0, n: 1, gap: 0, at: 0 },
                { e: 'enemy_02', lane: 2, n: 6, gap: 0.8, at: 1 },
                { e: 'enemy_04', lane: 1, n: 2, gap: 2.5, at: 3 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_07', lane: 0, n: 2, gap: 2.5, at: 0 },
                { e: 'enemy_07', lane: 2, n: 2, gap: 2.5, at: 0.5 },
                { e: 'enemy_08', lane: 1, n: 1, gap: 0, at: 3 }
              ]
            },
            {
              delay: 9,
              spawns: [
                { e: 'enemy_01', lane: 0, n: 4, gap: 1.8, at: 0 },
                { e: 'enemy_01', lane: 2, n: 4, gap: 1.8, at: 0.5 },
                { e: 'enemy_11', lane: 1, n: 4, gap: 1.2, at: 4 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 600, exp: 640 },
            first: { dew: 40, coins: 2400, summonTicket: 1, mats: { mat_01: 12, mat_02: 12, mat_03: 5 } },
            threeStar: { dew: 15, mats: { mat_03: 6 } }
          }
        },
        {
          id: '5-4',
          name: '彩雲交會',
          pos: { x: 45, y: 33 },
          statMul: 2.84,
          recommendLv: 30,
          costCap: 132,
          tip: '護盾與肉盾混在一起，用技能先破盾；療癒別離守護太遠。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_08', lane: 0, n: 1, gap: 0, at: 0 },
                { e: 'enemy_08', lane: 2, n: 1, gap: 0, at: 0.5 },
                { e: 'enemy_01', lane: 1, n: 4, gap: 2, at: 1 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 6, gap: 0.8, at: 0 },
                { e: 'enemy_10', lane: 2, n: 6, gap: 0.8, at: 0.4 },
                { e: 'enemy_04', lane: 1, n: 3, gap: 2, at: 2 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_13', lane: 0, n: 1, gap: 0, at: 0 },
                { e: 'enemy_13', lane: 2, n: 1, gap: 0, at: 1 },
                { e: 'enemy_07', lane: 1, n: 3, gap: 2.2, at: 2 },
                { e: 'enemy_11', lane: 1, n: 4, gap: 1.2, at: 5 }
              ]
            },
            {
              delay: 9,
              spawns: [
                { e: 'enemy_08', lane: 1, n: 2, gap: 4, at: 0 },
                { e: 'enemy_02', lane: 0, n: 5, gap: 0.9, at: 2 },
                { e: 'enemy_10', lane: 2, n: 5, gap: 0.9, at: 2 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 620, exp: 660 },
            first: { dew: 40, coins: 2500, summonTicket: 1, mats: { mat_01: 12, mat_02: 12, mat_03: 6 } },
            threeStar: { dew: 15, mats: { mat_03: 6 } }
          }
        },
        {
          id: '5-5',
          name: '曦光花原',
          pos: { x: 72, y: 21 },
          statMul: 2.9,
          recommendLv: 30,
          costCap: 135,
          tip: '最終戰：蒲公英風暴女王帶著小怪從兩路一起來，每隔一陣子就颳起全場的風。光屬性精靈對女王特別有效；打倒領主後，曦光鳳凰會加入你。',
          waves: [
            {
              delay: 5,
              spawns: [
                { e: 'enemy_01', lane: 0, n: 3, gap: 2, at: 0 },
                { e: 'enemy_01', lane: 2, n: 3, gap: 2, at: 0.5 },
                { e: 'enemy_11', lane: 1, n: 3, gap: 1.6, at: 2 }
              ]
            },
            {
              delay: 7,
              spawns: [
                { e: 'enemy_02', lane: 0, n: 5, gap: 0.9, at: 0 },
                { e: 'enemy_10', lane: 2, n: 5, gap: 0.9, at: 0.4 },
                { e: 'enemy_08', lane: 1, n: 1, gap: 0, at: 3 }
              ]
            },
            {
              delay: 8,
              spawns: [
                { e: 'enemy_07', lane: 0, n: 2, gap: 2.5, at: 0 },
                { e: 'enemy_07', lane: 2, n: 2, gap: 2.5, at: 0.5 },
                { e: 'enemy_04', lane: 1, n: 3, gap: 2, at: 2 },
                { e: 'enemy_13', lane: 1, n: 1, gap: 0, at: 5 }
              ]
            },
            {
              delay: 12,
              spawns: [
                { e: 'enemy_14', lane: 1, n: 1, gap: 0, at: 0 },
                { e: 'enemy_01', lane: 0, n: 3, gap: 4, at: 8 },
                { e: 'enemy_01', lane: 2, n: 3, gap: 4, at: 8.5 }
              ]
            }
          ],
          rewards: {
            clear: { coins: 800, exp: 800 },
            first: { dew: 50, coins: 3000, summonTicket: 2, mats: { mat_01: 14, mat_02: 14, mat_03: 10 } },
            threeStar: { dew: 18, summonTicket: 1, mats: { mat_03: 8 } }
          },
          lord: 'pet_13', gift: 'pet_23'
        }
      ],
      battlefield: 'ch5',
      mapBg: 'map_ch5'
    }
  ];

  // 無盡模式：通關 3-5（普通）後解鎖；漏到泉水之心歸零即結束（無懲罰）
  const ENDLESS_MODE = {
    id: 'endless', name: '無盡晨霧', unlock: { stageClear: '3-5', difficulty: 'normal' },
    battlefield: 'endless', lives: 5,
    waveInterval: 8,                     // 每波之間間隔（秒）
    scaling: {                           // 第 w 波（從 1 開始）的怪物倍率，線性成長避免後期暴衝
      hpPerWave: 0.12,                   // HP 倍率 = statBase × (1 + 0.12 × (w − 1))
      atkPerWave: 0.06,
      defPerWave: 0.03,
      statBase: 2.0
    },
    composition: {                       // 每波基礎數量 = base + floor(w / 3)，上限 cap；依權重抽怪
      base: 6, cap: 18,
      weights: [
        { e: 'enemy_01', weight: 30, fromWave: 1 },
        { e: 'enemy_02', weight: 30, fromWave: 1 },
        { e: 'enemy_03', weight: 15, fromWave: 3 },
        { e: 'enemy_04', weight: 20, fromWave: 4 },
        { e: 'enemy_07', weight: 14, fromWave: 5 },
        { e: 'enemy_06', weight: 12, fromWave: 6 },
        { e: 'enemy_08', weight: 10, fromWave: 8 },
        { e: 'enemy_10', weight: 12, fromWave: 7 },
        { e: 'enemy_12', weight: 6, fromWave: 9 },
        { e: 'enemy_11', weight: 8, fromWave: 10 },
        { e: 'enemy_13', weight: 8, fromWave: 11 }
      ]
    },
    eliteEvery: 5,                       // 每 5 波：加 1 隻菁英青苔岩
    eliteEnemy: 'enemy_03',
    bossEvery: 10,                       // 每 10 波：雷雲王，HP 倍率 = 0.5 + 0.1 × (第幾次 Boss − 1)，上限 1.5
    bossEnemies: ['enemy_09', 'enemy_05'],   // 第 10、30…波古木樹樁；第 20、40…波雷雲王
    bossHpMul: { start: 0.5, step: 0.1, max: 1.5 },
    rewards: {
      perWave: { coinsBase: 30, coinsPerWave: 5, exp: 40 },   // 第 w 波星塵 = 30 + 5w
      everyFiveWaves: { dew: 3, mats: { mat_01: 1, mat_02: 1, mat_03: 1 } },
      dailyRewardRuns: 3,                // 每日前 3 場可拿獎勵，之後只記錄成績
      bestRecordMilestones: [
        { wave: 10, rewards: { dew: 20, coins: 1000 } },
        { wave: 20, rewards: { dew: 30, summonTicket: 1, mats: { mat_03: 10 } } },
        { wave: 30, rewards: { dew: 50, summonTicket: 2 } },
        { wave: 50, rewards: { dew: 100, summonTicket: 3, title: '晨霧守望者' } }
      ]
    }
  };

  /* ---------------------------------------------------------------
   * 8. TRAIL — 森林奇遇步道（取代方格迷宮）
   * 每次出發消耗 5 露水，共 6 層；每層從左／右兩個節點擇一前進，走完 6 層後開啟終點寶箱
   * 獎勵中的 [最少, 最多] 會隨機取整數；mats.random 表示從 forageMatPool 隨機挑素材
   * --------------------------------------------------------------- */
  const TRAIL = {
    name: '森林奇遇步道', bg: 'trail', costDew: 5, layers: 6,
    unlock: { stageClear: '1-1' },
    revealPct: 60,                          // 每個節點有 60% 機率事先看得到事件類型，其餘顯示「？」（各路線可覆寫）
    // 左右兩條路：左邊安穩（獎勵穩定），右邊冒險（獎勵較多、偶爾空手）
    lanes: [
      { id: 'calm', name: '安穩小徑', revealPct: 70, weights: { forage: 30, rest: 20, blessing: 20, wish: 15, lost: 15 } },
      { id: 'wild', name: '冒險林道', revealPct: 35, weights: { chest: 26, skirmish: 24, traveler: 14, meet: 16, wish: 8, empty: 12 } }
    ],
    // 節點座標（bg_trail.png 百分比），由下往上：起點 → 第 1~6 層
    layout: { start: { x: 50, y: 93 }, layerY: [81, 70, 59, 48, 37, 26], leftX: 30, rightX: 70, jitterX: 5, final: { x: 50, y: 12 } },
    forageMatPool: ['mat_01', 'mat_02', 'mat_03'],
    events: [
      { type: 'skirmish', name: '小小遭遇戰', icon: 'swords', weight: 0, desc: '一群搗蛋的小怪擋住了去路，派隊伍把牠們趕走吧！',
        winReward: { mats: { random: [4, 7] }, items: { item_exp_berry: [1, 3], item_evo_stone: [0, 1] }, coins: [60, 110] },
        loseReward: { mats: { random: [1, 2] } }, avoidReward: { dew: [1, 2] } },
      { type: 'wish', name: '許願泉', icon: 'dew', weight: 0, desc: '清澈的泉水映著天空，丟一顆露珠，許一個願望（三選一）。',
        options: [
          { name: '露水', reward: { dew: [6, 10] } },
          { name: '元氣森果', reward: { items: { item_exp_berry: [2, 4] } } },
          { name: '素材', reward: { mats: { random: [5, 8] } } },
          { name: '星塵', reward: { coins: [120, 200] } },
          { name: '進化石', reward: { items: { item_evo_stone: 1 } } },
          { name: '閃光護符', reward: { items: { item_shiny_charm: 1 } } }
        ] },
      { type: 'lost', name: '繞了點路', icon: 'steps', weight: 0, desc: '一不小心走岔了，多繞了一圈，卻在樹根下撿到東西。',
        reward: { mats: { random: [2, 4] }, coins: [30, 60] } },
      { type: 'meet', name: '精靈相遇', icon: 'heart', weight: 0, desc: '一隻熟悉的精靈從草叢探出頭，留下了一片碎片。' },
      { type: 'empty', name: '靜悄悄的林道', icon: 'leaf', weight: 0, desc: '這段路什麼也沒有，只有風吹過樹葉的聲音。深呼吸一下也不錯。',
        reward: { dew: [1, 1] } },
      { type: 'forage', name: '森林拾穫', icon: 'mat', weight: 34, desc: '撿到一大把素材和元氣森果！',
        reward: { mats: { random: [3, 6] }, items: { item_exp_berry: [1, 2] } } },
      { type: 'chest', name: '步道寶箱', icon: 'chest', weight: 22, desc: '藤蔓下藏著一個小寶箱…',
        table: [
          { weight: 30, reward: { items: { item_evo_stone: 1 }, coins: 60 } },
          { weight: 15, reward: { items: { item_shiny_charm: 1 }, coins: 60 } },
          { weight: 55, reward: { items: { item_exp_berry: 2 }, coins: 90 } }
        ] },
      { type: 'traveler', name: '森林旅人', icon: 'traveler', weight: 20, desc: '背著大背包的旅人願意用精靈碎片交換一點星塵。',
        costCoins: 60, shards: 1, declineGift: { items: { item_exp_berry: 1 } } },
      { type: 'blessing', name: '林間祝福', icon: 'blessing', weight: 16, desc: '樹葉間灑下溫暖的光，下一場戰鬥會更順利。',
        options: [
          { id: 'atk',    name: '奮起祝福', desc: '下一場戰鬥全隊攻擊 +15%', atkPct: 15 },
          { id: 'energy', name: '露珠祝福', desc: '下一場戰鬥開場能量 +10', energy: 10 },
          { id: 'guard',  name: '守護祝福', desc: '下一場戰鬥全隊受到傷害 −15%', dmgDownPct: 15 }
        ] },
      { type: 'rest', name: '樹蔭小憩', icon: 'rest', weight: 8, desc: '在樹蔭下休息一下，撿到幾顆露珠。',
        reward: { dew: [2, 4], coins: [20, 40] } }
    ],
    finalChest: {
      name: '步道終點寶箱',
      table: [
        { weight: 40, reward: { items: { item_evo_stone: 1 }, coins: 120 } },
        { weight: 20, reward: { items: { item_shiny_charm: 1 }, coins: 120 } },
        { weight: 40, reward: { items: { item_exp_berry: 3 }, coins: 150, mats: { random: [2, 3] } } }
      ]
    }
  };

  // 三星關卡一鍵掃蕩：每次花 3 露水，直接取得通關獎勵、經驗與一次掉落判定（不含首通與三星獎勵）
  const SWEEP = { costDew: 3 };

  // 營地奇遇與上班族貼心功能
  /* 季節精靈：該季節（依手機月份）累積步數達標即可領取；錯過可等明年，重複領取轉為碎片 */
  const SEASONS = {
    targetSteps: 120000,        // 約 15 天各走 8,000 步
    list: [
      { id: 'spring', name: '春', months: [3, 4, 5],   pet: 'pet_14', line: '花瓣落了一地，春天的麻糬精靈來找你了。' },
      { id: 'summer', name: '夏', months: [6, 7, 8],   pet: 'pet_15', line: '一碗冰涼的薄荷，夏天的精靈來找你了。' },
      { id: 'autumn', name: '秋', months: [9, 10, 11], pet: 'pet_16', line: '楓糖的香味飄來，秋天的紅貓來找你了。' },
      { id: 'winter', name: '冬', months: [12, 1, 2],  pet: 'pet_17', line: '熱可可冒著煙，冬天的小兔來找你了。' }
    ]
  };

  /* 舒壓守則：睡前提示、每週回顧卡 */
  const WELLBEING = {
    sleep: {
      fromHour: 23, toHour: 4,     // 23:00～04:00 之間，每天（以 04:00 為界）只提示一次
      title: '今天夠了',
      lines: ['今天辛苦了，露水明天還會在這裡。', '精靈們都想睡了，明天再一起散步吧。', '營火慢慢暗下來，好好休息，晚安。'],
      later: '再玩一下', rest: '晚安，靜心'
    },
    weekly: {
      title: '上週的散步',
      same: '和前一週差不多，穩穩的就很好。',
      up: '比前一週多走了一些，身體會記得。',
      down: '這週休息得比較多，也是照顧自己。',
      none: '上週沒有記錄，沒關係，今天輕輕開始就好。',
      note: '不排名、不比較快慢，只是讓你看看自己的節奏。'
    }
  };

  const CAMP_EVENTS = {
    // 記步數兌換露水時，隨機一隻營地精靈冒泡回饋
    walkFeedback: {
      giftPct: 45, gift: { items: { item_exp_berry: 1 } },
      giftLines: ['散步時撿到一顆森果，送給你！', '我也跟著走了好多步，這個給你～', '路邊的森果紅通通的，分你一顆！'],
      lines: ['今天也走了好多路，辛苦了！', '腳痠痠的話記得伸展一下喔', '一起慢慢走，就會走很遠～', '有你在，營火都變暖了', '今天的露水亮晶晶的！']
    },
    // 漂流木信瓶：待在營地時不定時漂到草地上
    bottle: {
      firstDelaySec: [40, 90], intervalSec: [150, 360], dailyMax: 6,
      area: { x0: 22, x1: 78, y0: 58, y1: 80 },          // bg_camp.png 百分比
      gifts: [
        { weight: 40, reward: { coins: [30, 80] } },
        { weight: 30, reward: { dew: [1, 3] } },
        { weight: 20, reward: { items: { item_exp_berry: 1 } } },
        { weight: 10, reward: { mats: { random: [1, 2] } } }
      ],
      messages: [
        '今天辛苦了，記得喝口水、讓肩膀放鬆一下。',
        '不用每件事都做到完美，你已經很棒了。',
        '下班路上看看天空吧，雲一直都在慢慢走。',
        '把今天交給營火，明天再出發就好。',
        '有人默默謝謝你今天的認真。',
        '慢慢來，比較快。',
        '今晚早點睡，夢裡的森林也很溫柔。'
      ]
    },
    // 下班收成籃：離線超過 1 小時，營火旁出現籃子，一鍵領取離線露水與素材
    basket: { minOfflineHours: 1, pos: { x: 40, y: 55 }, hoursPerMat: 2, maxMats: 6 },
    zen: { hint: '點一下畫面回到營地' }
  };

  /* ---------------------------------------------------------------
   * 9. CRAFT_RECIPES — 3 種裝備（每隻精靈 3 個欄位各裝 1 件）
   * 品質由工坊等級決定權重（見 CAMP_BUILDINGS.workshop）
   * 主屬性實際值 = baseStats × quality.statMul（四捨五入）
   * 副詞條數量 = quality.substats 範圍內隨機（1~2 條），同一件不重複
   * --------------------------------------------------------------- */
  const EQUIP_SLOTS = {
    wrist:   { name: '護腕' },
    pendant: { name: '墜飾' },
    hair:    { name: '髮飾' }
  };

  // 鍛造品質三階；substats = [最少, 最多] 條副詞條（1~2 條）
  const CRAFT_QUALITIES = [
    { id: 'common', name: '普通', color: '#B9B2A3', statMul: 1.00, substats: [1, 1] },
    { id: 'fine',   name: '精良', color: '#8FA876', statMul: 1.15, substats: [1, 2] },
    { id: 'epic',   name: '史詩', color: '#E0B866', statMul: 1.35, substats: [2, 2] }
  ];

  // 副詞條池：value 在 [min, max] 之間取整數；weight 為抽中權重；roles 空陣列 = 全職業皆可
  const SUBSTAT_POOL = [
    { stat: 'hpPct',        name: '生命',       unit: '%', min: 3, max: 8,  weight: 14, roles: [] },
    { stat: 'atkPct',       name: '攻擊',       unit: '%', min: 3, max: 8,  weight: 14, roles: [] },
    { stat: 'defPct',       name: '防禦',       unit: '%', min: 3, max: 8,  weight: 12, roles: [] },
    { stat: 'aspdPct',      name: '攻擊速度',   unit: '%', min: 2, max: 6,  weight: 10, roles: ['ranged', 'guardian'] },
    { stat: 'critRate',     name: '暴擊率',     unit: '%', min: 2, max: 6,  weight: 10, roles: ['ranged', 'guardian'] },
    { stat: 'critDmg',      name: '暴擊傷害',   unit: '%', min: 5, max: 15, weight: 8,  roles: ['ranged', 'guardian'] },
    { stat: 'healPct',      name: '治療量',     unit: '%', min: 3, max: 8,  weight: 10, roles: ['healer'] },
    { stat: 'skillCdPct',   name: '技能冷卻縮短', unit: '%', min: 3, max: 8, weight: 8, roles: [] },
    { stat: 'dmgTakenDown', name: '受到傷害降低', unit: '%', min: 2, max: 5, weight: 8, roles: ['guardian'] },
    { stat: 'costDown',     name: '部署費用',   unit: '點', min: 1, max: 1, weight: 3, roles: [] }
  ];

  const CRAFT_RECIPES = [
    {
      id: 'eq_01', name: '苔絨護腕', slot: 'wrist', asset: 'eq_01', suggestRole: 'guardian',
      desc: '用柔軟苔絨縫成的護腕，戴上後很安心。',
      cost: { coins: 300, mats: { mat_01: 6, mat_02: 2 } },
      baseStats: { hp: 120, def: 15 },
      craftTime: 0,
      fallback: { color: '#9DB68A', glyph: '腕' }
    },
    {
      id: 'eq_02', name: '露珠鈴墜', slot: 'pendant', asset: 'eq_02', suggestRole: 'healer',
      desc: '一顆會發出清音的露珠石墜飾。',
      cost: { coins: 300, mats: { mat_02: 6, mat_03: 2 } },
      baseStats: { hp: 80, healPct: 8 },
      craftTime: 0,
      fallback: { color: '#9CC3D2', glyph: '墜' }
    },
    {
      id: 'eq_03', name: '晨光羽飾', slot: 'hair', asset: 'eq_03', suggestRole: 'ranged',
      desc: '收集晨曦花粉染成的羽毛髮飾。',
      cost: { coins: 400, mats: { mat_03: 6, mat_01: 2 } },
      baseStats: { atk: 25, critRate: 5 },
      craftTime: 0,
      fallback: { color: '#EBD08F', glyph: '羽' }
    },
    {
      id: 'eq_04', name: '橡實殼護腕', slot: 'wrist', asset: 'eq_04', suggestRole: 'ranged',
      desc: '用磨亮的橡實殼和皮繩編成，拉弓時手腕特別穩。',
      cost: { coins: 600, mats: { mat_04: 5, mat_01: 3 } },
      baseStats: { atk: 18, critRate: 6 }, craftTime: 0,
      fallback: { color: '#B9824E', glyph: '腕' }
    },
    {
      id: 'eq_05', name: '苔石護身符', slot: 'pendant', asset: 'eq_05', suggestRole: 'guardian',
      desc: '刻著盾牌的河石，長了一點苔，握著就覺得踏實。',
      cost: { coins: 600, mats: { mat_05: 5, mat_01: 4 } },
      baseStats: { hp: 180, def: 18 }, craftTime: 0,
      fallback: { color: '#A7B08E', glyph: '符' }
    },
    {
      id: 'eq_06', name: '小花冠髮圈', slot: 'hair', asset: 'eq_06', suggestRole: 'healer',
      desc: '洋甘菊編成的髮圈，聞起來像午後的陽光。',
      cost: { coins: 600, mats: { mat_05: 4, mat_04: 3 } },
      baseStats: { hp: 90, healPct: 10 }, craftTime: 0,
      fallback: { color: '#EFE3B8', glyph: '圈' }
    }
  ];

  /* ---------------------------------------------------------------
   * 10. CAMP_BUILDINGS — 營火／孵化巢／工坊 Lv.1~5
   * levels[i].upgradeCost = 從上一級升到此級的花費（Lv.1 為初始，無花費）
   * requires.stageClear = 需先通關的普通關卡
   * --------------------------------------------------------------- */
  const CAMP_BUILDINGS = [
    {
      id: 'campfire', name: '營火', desc: '大家圍著取暖的地方，走越多路火越旺。',
      pos: { x: 52, y: 43.5 }, area: { x0: 44, y0: 30, x1: 59, y1: 40 },   // 名牌在營火下方草地；area＝點營火本身也能開
      levels: [
        { lv: 1, upgradeCost: null, requires: null,
          effects: { stepDewBonusPct: 0, teamHpPct: 0, teamAtkPct: 0, dailyFreeDew: 0, offlineDewPerHour: 1 },
          desc: '基礎營火，離線每小時累積 1 露水。' },
        { lv: 2, upgradeCost: { coins: 500, mats: { mat_01: 5 } }, requires: { stageClear: '1-3' },
          effects: { stepDewBonusPct: 5, teamHpPct: 3, teamAtkPct: 0, dailyFreeDew: 2, offlineDewPerHour: 1.5 },
          desc: '步數換露水 +5%，全隊 HP +3%，每日領 2 露水，離線每小時 1.5 露水。' },
        { lv: 3, upgradeCost: { coins: 1500, mats: { mat_01: 12, mat_02: 4 } }, requires: { stageClear: '1-5' },
          effects: { stepDewBonusPct: 10, teamHpPct: 6, teamAtkPct: 3, dailyFreeDew: 4, offlineDewPerHour: 2 },
          desc: '步數換露水 +10%，全隊 HP +6%、攻擊 +3%，每日領 4 露水，離線每小時 2 露水。' },
        { lv: 4, upgradeCost: { coins: 4000, mats: { mat_01: 25, mat_02: 10 } }, requires: { stageClear: '2-5' },
          effects: { stepDewBonusPct: 15, teamHpPct: 9, teamAtkPct: 6, dailyFreeDew: 6, offlineDewPerHour: 2.5 },
          desc: '步數換露水 +15%，全隊 HP +9%、攻擊 +6%，每日領 6 露水，離線每小時 2.5 露水。' },
        { lv: 5, upgradeCost: { coins: 9000, mats: { mat_01: 45, mat_02: 20, mat_03: 10 } }, requires: { stageClear: '3-5' },
          effects: { stepDewBonusPct: 20, teamHpPct: 12, teamAtkPct: 9, dailyFreeDew: 10, offlineDewPerHour: 3 },
          desc: '步數換露水 +20%，全隊 HP +12%、攻擊 +9%，每日領 10 露水，離線每小時 3 露水。' }
      ]
    },
    {
      id: 'nest', name: '孵化巢', desc: '鋪滿苔絨的小窩，精靈會從這裡被召喚出來。',
      pos: { x: 75, y: 33.5 }, area: { x0: 60, y0: 13, x1: 96, y1: 30 },   // 名牌在帳篷下方；area＝帳篷本身
      levels: [
        { lv: 1, upgradeCost: null, requires: null,
          effects: { summonCostDew: 10, srRateBonus: 0, ssrRateBonus: 0, dupExpBonusPct: 0 },
          desc: '單抽 10 露水，基礎機率 R 55% / SR 36% / SSR 9%。' },
        { lv: 2, upgradeCost: { coins: 600, mats: { mat_02: 5 } }, requires: { stageClear: '1-4' },
          effects: { summonCostDew: 10, srRateBonus: 1, ssrRateBonus: 0, dupExpBonusPct: 10 },
          desc: 'SR 機率 +1%，重複精靈轉經驗 +10%。' },
        { lv: 3, upgradeCost: { coins: 1800, mats: { mat_02: 12, mat_03: 3 } }, requires: { stageClear: '2-2' },
          effects: { summonCostDew: 9, srRateBonus: 2, ssrRateBonus: 0.5, dupExpBonusPct: 20 },
          desc: '單抽 9 露水，SR +2%、SSR +0.5%，重複轉經驗 +20%。' },
        { lv: 4, upgradeCost: { coins: 4500, mats: { mat_02: 25, mat_03: 8 } }, requires: { stageClear: '2-5' },
          effects: { summonCostDew: 9, srRateBonus: 3, ssrRateBonus: 1, dupExpBonusPct: 30 },
          desc: '單抽 9 露水，SR +3%、SSR +1%，重複轉經驗 +30%。' },
        { lv: 5, upgradeCost: { coins: 10000, mats: { mat_01: 15, mat_02: 40, mat_03: 15 } }, requires: { stageClear: '3-5' },
          effects: { summonCostDew: 8, srRateBonus: 4, ssrRateBonus: 2, dupExpBonusPct: 40 },
          desc: '單抽 8 露水，SR +4%、SSR +2%，重複轉經驗 +40%。' }
      ],
      // 機率加成一律從 R 扣除：Lv.5 → R 49% / SR 40% / SSR 11%
      rateRule: 'bonusDeductedFromR'
    },
    {
      id: 'workshop', name: '工坊', desc: '堆滿小工具的木屋，可以把素材做成裝備。',
      pos: { x: 32, y: 47.5 }, area: { x0: 23, y0: 26, x1: 45, y1: 43 },   // 名牌在木頭堆下方；area＝木頭堆
      levels: [
        { lv: 1, upgradeCost: null, requires: null,
          effects: { qualityWeights: { common: 65, fine: 28, epic: 7 }, matCostDownPct: 0 },
          desc: '品質機率 普通 65% / 精良 28% / 史詩 7%。' },
        { lv: 2, upgradeCost: { coins: 500, mats: { mat_01: 4, mat_03: 2 } }, requires: { stageClear: '1-5' },
          effects: { qualityWeights: { common: 65, fine: 28, epic: 7 }, matCostDownPct: 0 },
          desc: '史詩機率 10%，素材消耗 −5%。' },
        { lv: 3, upgradeCost: { coins: 1600, mats: { mat_01: 10, mat_03: 6 } }, requires: { stageClear: '2-3' },
          effects: { qualityWeights: { common: 65, fine: 28, epic: 7 }, matCostDownPct: 0 },
          desc: '史詩機率 14%，素材消耗 −10%。' },
        { lv: 4, upgradeCost: { coins: 4200, mats: { mat_01: 20, mat_02: 10, mat_03: 15 } }, requires: { stageClear: '3-1' },
          effects: { qualityWeights: { common: 65, fine: 28, epic: 7 }, matCostDownPct: 0 },
          desc: '史詩機率 19%，素材消耗 −15%。' },
        { lv: 5, upgradeCost: { coins: 9500, mats: { mat_01: 35, mat_02: 25, mat_03: 30 } }, requires: { stageClear: '3-5' },
          effects: { qualityWeights: { common: 65, fine: 28, epic: 7 }, matCostDownPct: 0 },
          desc: '史詩機率 24%，素材消耗 −20%。' }
      ],
      // 素材折扣後一律無條件進位，最少 1 個
      costRounding: 'ceil'
    }
  ];

  /* ---------------------------------------------------------------
   * 11. DAILY_QUESTS — 每日任務（04:00 重置）＋活躍度寶箱
   * --------------------------------------------------------------- */
  const DAILY_QUESTS = [
    { id: 'dq_steps',   name: '晨間散步',   desc: '今日輸入步數達 3,000 步', type: 'stepsInput',    target: 3000, activity: 30, rewards: { dew: 3 } },
    { id: 'dq_battle',  name: '守護泉水',   desc: '完成 3 場關卡戰鬥（勝利）', type: 'battleWin',   target: 3,    activity: 30, rewards: { coins: 200 } },
    { id: 'dq_trail',   name: '林間散步',   desc: '走完 1 次森林奇遇步道',   type: 'trailRun',      target: 1,    activity: 40, rewards: { mats: { mat_03: 1 }, coins: 100 } }
  ];
  // 每日只有 3 個任務，活躍度上限 = 100（全部完成），三個寶箱皆可拿到；其餘玩法不設每日待辦
  const DAILY_ACTIVITY_CHESTS = [
    { need: 40,  rewards: { dew: 3, coins: 200 } },
    { need: 70,  rewards: { dew: 5, mats: { mat_01: 2, mat_02: 2, mat_03: 1 } } },
    { need: 100, rewards: { dew: 8, summonTicket: 1 } }
  ];

  /* ---------------------------------------------------------------
   * 12. STEP_MILESTONES — 步數里程碑
   * daily：當日累積（04:00 重置）；lifetime：歷史累積（一次性）
   * --------------------------------------------------------------- */
  const STEP_MILESTONES = {
    daily: [
      { steps: 2000,  rewards: { dew: 2 } },
      { steps: 4000,  rewards: { dew: 3, coins: 150 } },
      { steps: 6000,  rewards: { dew: 4, mats: { mat_01: 2, mat_02: 2 } } },
      { steps: 8000,  rewards: { dew: 5, mats: { mat_03: 1 } } },
      { steps: 10000, rewards: { dew: 6, coins: 300 } }
    ],
    lifetime: [
      { steps: 50000,   name: '草原散步家', rewards: { dew: 30, coins: 1000 } },
      { steps: 100000,  name: '溪谷旅人',   rewards: { dew: 50, summonTicket: 1 } },
      { steps: 200000,  name: '花海漫遊者', rewards: { dew: 80, summonTicket: 2, mats: { mat_03: 10 } } },
      { steps: 500000,  name: '晨露行者',   rewards: { dew: 150, summonTicket: 5, title: '晨露行者' } },
      { steps: 1000000, name: '森之百萬步', rewards: { dew: 300, summonTicket: 10, title: '森之百萬步' } }
    ]
  };

  /* ---------------------------------------------------------------
   * 精靈好感度：每天第一次摸某隻精靈 +1 天，達門檻解鎖一段小故事（Lv1 不需解鎖，從 Lv2 起各一段）
   * --------------------------------------------------------------- */
  const BOND = {
    levels: [0, 3, 7, 14, 25],
    rewardDew: [0, 10, 15, 20, 30],
    stories: {
      pet_01: ['每天傍晚都會慢慢走到石頭旁，把背上的苔蘚曬到最後一道光。', '它說走得慢不是落後，是把路上的每一步都踩實。', '背上的苔蘚裡住了三隻小蟲，它從不趕走，說是室友。', '你累的時候它會停下來等，什麼都不問，只是陪著。'],
      pet_02: ['橡果盾裡藏著它撿到的第一顆種子，誰也不給看。', '它發現你今天比較安靜，默默把最大的森果放到你旁邊。', '有一次下雨，它把盾舉在你頭上，自己淋得濕答答。', '盾裡的種子發芽了，它說要等長大了再告訴你是什麼。'],
      pet_03: ['蒲公英啾啾最怕風停，因為沒風就飛不遠。', '它把掉落的絨毛收在小袋子裡，說要送給遠方的朋友。', '它學會一首只有三個音的歌，每天唱給你聽。', '有一天風很大，它沒有飛走，說今天想停在你身邊。'],
      pet_04: ['泡泡水滴精每次開心就多冒一個泡泡，今天已經十二個了。', '泡泡裡有時會映出你的樣子，它說你笑的時候最好看。', '它偷偷練習把泡泡吹成星星形狀，失敗了二十次。', '它送你一個不會破的泡泡，裡面裝著今天的好天氣。'],
      pet_05: ['洋甘菊羊咩的毛有淡淡花香，聞起來就想睡覺。', '它說睡前數十朵花，比數羊有效。', '它偷偷把花香縫進你的小枕頭，說今晚會睡得很好。', '它說你不需要每天都很有精神，今天只是在這裡就很夠了。'],
      pet_06: ['微光菇菇白天縮在樹蔭下，晚上才敢亮起來。', '它的光一緊張就變暗，一放鬆就變成暖黃色。', '它特地為你亮了一整晚，只為了讓你回家時看得清路。', '它發現自己的光在你身邊時最亮，這件事只告訴你。'],
      pet_07: ['星霜狐寶的尾巴尖有一撮冰藍色，摸起來涼涼的。', '它說冬天是最喜歡的季節，因為腳印會留下來。', '它把夜空最亮的一顆星指給你看，說那是它的朋友。', '它在你手心留下一片星霜，說融化的時候願望就會實現。'],
      pet_08: ['茶芽松鼠每天早上第一件事，是泡一壺嫩芽茶。', '它說好茶要等，急不得，人也是。', '它泡了一杯茶放在你旁邊，涼了也沒關係，心意不會冷。', '它在樹洞裡替你留了一個位子，茶杯上寫著你的名字。'],
      pet_09: ['暖陽刺蝟的刺其實是軟的，只有緊張時才會豎起來。', '它喜歡躺在你曬過太陽的衣服上，說像被抱著。', '它今天主動把肚子翻給你看，這是很大的信任。', '它背上多了一圈小小的光，說是被你的陪伴曬出來的。'],
      pet_10: ['月光鹿靈只在安靜的夜裡出現，腳步聲像月光落下。', '它說每個人心裡都有一座小湖，累了就去看看。', '它的角上開出一朵小花，說是你好好睡覺的獎勵。', '它說你已經做得夠多了，剩下的明天再說，今晚月亮替你守著。'],
      pet_11: ['翠紋獅虎看起來很兇，其實最怕打雷。', '它站在隊伍最前面，是因為想讓大家都安心。', '它把你的名字刻在最大的那棵樹上，說森林會記得你。', '它放下所有戒備，在你身旁睡著了，這是它第一次。'],
      pet_12: ['霧湖水龍很少說話，但每次你出現，湖面都會變平靜。', '它說霧不是遮住東西，是讓世界慢下來。', '它帶你看霧散開的那一刻，說想讓你知道煩惱也會散。', '它說湖水很深，但你想說的時候，它永遠都在。'],
      pet_13: ['曦光鳳凰的羽毛會在清晨第一道陽光出現時微微發熱。', '它說新的一天不需要準備好，只需要醒來。', '它把最小的一根羽毛留在你枕邊，說今晚會有好夢。', '它在你累的時候唱了一首沒有歌詞的歌，天就亮了。'],
      pet_14: ['櫻花麻糬被戳一下會凹進去，慢慢彈回來，它覺得很好玩。', '它說春天不用趕，花會自己開。', '它把一片花瓣貼在你的手背上，說這是春天的印章。', '它說每一片落下的花瓣不是結束，是在鋪一條回來的路。'],
      pet_15: ['薄荷剉冰一走近，空氣就涼一點點。', '它說夏天很長，但可以一口一口吃完。', '它偷偷在你的水杯放了一片薄荷葉，說這樣比較有精神。', '它融化了一點點，但說沒關係，你在，它就覺得很清涼。'],
      pet_16: ['楓糖南瓜派紅貓的毛是楓葉的顏色，走過的地方有甜甜的味道。', '它說秋天適合慢慢吃、慢慢走、慢慢想。', '它收集落葉，在你腳邊堆成一張軟軟的床。', '它把最甜的一塊南瓜派留給你，說這是秋天給你的禮物。'],
      pet_17: ['熱可可兔的耳朵一碰到冷風就會捲起來，像小小的杯子。', '它說冬天最棒的事，是有人陪著喝一杯熱的。', '它在你的口袋塞了一顆小暖爐，說這樣手就不冷了。', '它把最後一口熱可可讓給你，說今天辛苦了。'],
      pet_18: ['蜜光熊熊每天會分一小匙蜂蜜給身邊的小蜜蜂，說這是好朋友的薪水。', '它說擋在前面不是因為不怕，是想讓後面的人可以放心。', '它把盾牌上的蜂蜜擦乾淨，才敢讓你摸摸看。', '它在你的茶裡加了一點蜂蜜，說今天也辛苦了。'],
      pet_19: ['橡帽貓頭鷹白天常常打瞌睡，帽子會慢慢滑下來。', '它說看得遠不是為了比較，是為了早一點發現誰需要幫忙。', '它把撿到最漂亮的葉子夾進你的書裡當書籤。', '它整晚守在樹枝上，說只要你睡得好，它就不睏。'],
      pet_20: ['河石小水獺有一顆最喜歡的石頭，睡覺時也抱著。', '它說石頭被河水磨了很久才變得這麼圓，慢慢來也很好。', '它在你手心放了一顆小石頭，說握著會比較安心。', '它朝你潑了一點水花，說笑一下，今天就會順一點。'],
      pet_21: ['礦燈小鼴鼠的頭燈其實是螢火蟲朋友送的，它每天都會擦得亮亮的。', '它說土裡很暗，所以更要記得帶一盞燈。', '它挖到一顆小水晶，偷偷放在你的枕頭旁邊。', '它說挖累了就躺一下，寶石又不會跑掉。'],
      pet_22: ['雲鯨寶寶最喜歡趴在雲上，被太陽曬得暖呼呼就會睡著。', '它說唱歌不是為了好聽，是想讓累的人聽了能鬆一口氣。', '它朝天空噴了一道小彩虹，說今天的份送給你。', '它說不管飄多遠，只要抬頭就能找到回營地的路。'],
      pet_23: ['燈籠小熊貓的燈籠是奶奶親手糊的，破了也捨不得換。', '它說晚上走路不用怕，只要手上有一盞小小的光。', '它把一盞小燈籠掛在你的帳篷門口，說這樣回來就找得到。', '它說燈籠要一盞一盞點，日子也是一天一天過。']
    }
  };

  /* ---------------------------------------------------------------
   * 敵人季節變種：依手機真實季節，讓部分小怪換色（不需新圖）。只影響非 Boss，數值微調。
   * --------------------------------------------------------------- */
  const ENEMY_VARIANTS = {
    chancePct: 40,
    spring: { prefix: '花苞', filter: 'hue-rotate(-35deg) saturate(1.25) brightness(1.06)', hpMul: 1, atkMul: 1, spdMul: 1, tip: '春天的花苞版，數值和平常一樣。' },
    summer: { prefix: '薄荷', filter: 'hue-rotate(60deg) saturate(1.2) brightness(1.05)', hpMul: 0.95, atkMul: 1, spdMul: 1.1, tip: '夏天的薄荷版，稍快但比較脆。' },
    autumn: { prefix: '楓紅', filter: 'sepia(.55) hue-rotate(-25deg) saturate(1.7) brightness(1.02)', hpMul: 0.95, atkMul: 1.1, spdMul: 1, tip: '秋天的楓紅版，攻擊稍高但比較脆。' },
    winter: { prefix: '雪霧', filter: 'saturate(.35) brightness(1.18) hue-rotate(160deg)', hpMul: 1.1, atkMul: 1, spdMul: 0.9, tip: '冬天的雪霧版，比較慢但比較耐打。' }
  };

  /* ---------------------------------------------------------------
   * 夥伴連攜：組合裡的夥伴「同時在場上」就會觸發（不用全部帶進隊伍以外的地方）
   * eff.target：members＝只加成組合成員；team＝全隊。可用：def / atk / aspd（%）、dmgReduce（%）、regen（每秒回復最大 HP %）、energy（每秒部署能量）
   * --------------------------------------------------------------- */
  const SYNERGIES = [
    { id: 'syn_01', name: '森林鄰居', pets: ['pet_08', 'pet_18'], desc: '松鼠和熊熊住隔壁：兩隻防禦 +15%。', eff: { target: 'members', def: 15 } },
    { id: 'syn_02', name: '苔蘚好夥伴', pets: ['pet_01', 'pet_21'], desc: '一個在土上、一個在土裡：兩隻防禦 +15%。', eff: { target: 'members', def: 15 } },
    { id: 'syn_03', name: '橡實好朋友', pets: ['pet_02', 'pet_19'], desc: '都戴著橡實：兩隻攻擊 +15%。', eff: { target: 'members', atk: 15 } },
    { id: 'syn_04', name: '提燈夜巡', pets: ['pet_19', 'pet_21', 'pet_23'], desc: '三盞小燈照亮夜路：三隻攻擊速度 +15%。', eff: { target: 'members', aspd: 15 } },
    { id: 'syn_05', name: '晨光小隊', pets: ['pet_03', 'pet_05', 'pet_09'], desc: '早起的三個好朋友：全隊攻擊速度 +10%。', eff: { target: 'team', aspd: 10 } },
    { id: 'syn_06', name: '冰與火', pets: ['pet_15', 'pet_17'], desc: '一冰一熱剛剛好：兩隻攻擊 +18%。', eff: { target: 'members', atk: 18 } },
    { id: 'syn_07', name: '午茶時光', pets: ['pet_14', 'pet_16', 'pet_17'], desc: '麻糬、南瓜派和熱可可湊成一桌：部署能量每秒 +0.4。', eff: { energy: 0.4 } },
    { id: 'syn_08', name: '海的孩子', pets: ['pet_20', 'pet_22'], desc: '水獺和小鯨魚一起唱歌：全隊每秒回復 0.5% HP。', eff: { target: 'team', regen: 0.5 } },
    { id: 'syn_09', name: '霧湖之歌', pets: ['pet_04', 'pet_07', 'pet_12'], desc: '霧湖邊的三個老朋友：三隻攻擊 +12%、防禦 +12%。', eff: { target: 'members', atk: 12, def: 12 } },
    { id: 'syn_10', name: '森林之王', pets: ['pet_01', 'pet_06', 'pet_11'], desc: '獅虎帶著老朋友守護森林：全隊防禦 +10%。', eff: { target: 'team', def: 10 } },
    { id: 'syn_11', name: '日與月', pets: ['pet_10', 'pet_13'], desc: '月光和曦光輪流守夜：全隊受到的傷害 −10%。', eff: { target: 'team', dmgReduce: 10 } }
  ];

  /* ---------------------------------------------------------------
   * 夥伴遠征：派沒上場的夥伴出去 2 或 8 小時，回來帶素材、經驗與明信片
   * 收穫 = 地點基礎 × 時長倍率 ×（1 + 每多 1 隻 +15%）×（有同屬性 +25%）
   * --------------------------------------------------------------- */
  const EXPEDITION = {
    slots: 3, maxPets: 3, unlock: '1-1',
    petBonusPct: 15, elementBonusPct: 25, expPerHour: 50,
    durations: [
      { id: 'short', name: '短途', hours: 2, mul: 1 },
      { id: 'long', name: '長途', hours: 8, mul: 3.2 }
    ],
    places: [
      { id: 'ex_1', name: '晨露草原', element: 'grass', unlock: '1-1', coins: 90, mats: { mat_01: [1, 3], mat_02: [0, 1] },
        lines: ['{n}在草原上追著蒲公英跑，回來時頭上還黏著一朵。', '{n}幫迷路的小栗球找到回家的路。', '{n}躺在三葉草堆裡，睡了一個長長的午覺。'] },
      { id: 'ex_2', name: '迷霧苔原', element: 'water', unlock: '1-5', coins: 120, mats: { mat_02: [1, 3], mat_01: [0, 1] },
        lines: ['{n}在霧裡撿到一顆亮晶晶的露珠石。', '{n}和打盹的青苔岩一起發呆，誰都沒說話，但很舒服。', '{n}說霧散開的那一刻，整片苔原都在發光。'] },
      { id: 'ex_3', name: '雷雲山谷', element: 'light', unlock: '2-5', coins: 150, mats: { mat_03: [1, 2], mat_04: [0, 1] },
        lines: ['{n}躲過了一場小雷雨，雨停後看見了彩虹。', '{n}撿了一把靜電毛球掉下的絨毛，摸起來麻麻的。', '{n}對著山谷大喊了一聲，回音說：辛苦了。'] },
      { id: 'ex_4', name: '螢光夜林', element: 'grass', unlock: '3-5', coins: 180, mats: { mat_05: [0, 1], mat_01: [1, 2] },
        lines: ['{n}跟著螢火蟲走，找到一片會發光的蘑菇田。', '{n}聽打呼蘑菇打呼，聽著聽著也睡著了。', '{n}在月光下的池塘邊，看見倒影對它微笑。'] },
      { id: 'ex_5', name: '雲海花原', element: 'light', unlock: '4-5', coins: 210, mats: { mat_04: [0, 1], mat_05: [0, 1], mat_03: [1, 1] }, items: { item_exp_berry: 0.3 },
        lines: ['{n}在雲海邊數雲朵，數到一百朵就回來了。', '{n}編了一個小花圈，說要送給你。', '{n}說站在雲上看夕陽，好像所有煩惱都變小了。'] }
    ]
  };

  /* 夥伴功能標籤：卡片上一眼看出這隻在隊伍裡做什麼（4 字以內） */
  const PET_TAGS = {
    pet_01: '加擋鐵壁',
    pet_02: '範圍補血',
    pet_03: '攻速爆發',
    pet_04: '擊退暈眩',
    pet_05: '回血減傷',
    pet_06: '群攻緩速',
    pet_07: '冰凍控場',
    pet_08: '加快能量',
    pet_09: '破防',
    pet_10: '攻補兼備',
    pet_11: '加擋暈眩',
    pet_12: '群攻緩速',
    pet_13: '大量補血',
    pet_14: '全體補血',
    pet_15: '緩速控場',
    pet_16: '加快能量',
    pet_17: '補血回能',
    pet_18: '全隊減傷',
    pet_19: '打王打飛',
    pet_20: '補血加速',
    pet_21: '暈眩撿金',
    pet_22: '全場緩速',
    pet_23: '濺射群攻'
  };

  /* ---------------------------------------------------------------
   * 匯出（深度凍結，避免 game.js 意外改到原始資料）
   * --------------------------------------------------------------- */
  function deepFreeze(o) {
    Object.getOwnPropertyNames(o).forEach(function (k) {
      const v = o[k];
      if (v && typeof v === 'object' && !Object.isFrozen(v)) deepFreeze(v);
    });
    return Object.freeze(o);
  }

  const GAME_DATA = deepFreeze({
    META, ASSETS,
    ELEMENTS, ELEMENT_MULTIPLIER, ROLES, RARITIES, CURRENCIES, MATERIALS,
    ECONOMY, SUMMON, STAR_RULES, LEVEL_RULES, BATTLE_RULES,
    ITEMS, SHINY, EVOLUTION, BATTLEFIELDS,
    PETS, ENEMIES, ELITE_MODIFIER,
    DIFFICULTY, CHAPTERS, ENDLESS_MODE,
    TRAIL, SWEEP, CAMP_EVENTS,
    EQUIP_SLOTS, CRAFT_QUALITIES, SUBSTAT_POOL, CRAFT_RECIPES,
    CAMP_BUILDINGS,
    DAILY_QUESTS, DAILY_ACTIVITY_CHESTS, WELLBEING, SEASONS, BOND, ENEMY_VARIANTS,
    STEP_MILESTONES, SYNERGIES, EXPEDITION, PET_TAGS
  });

  root.GAME_DATA = GAME_DATA;
  if (typeof module !== 'undefined' && module.exports) module.exports = GAME_DATA;
})(typeof window !== 'undefined' ? window : globalThis);
