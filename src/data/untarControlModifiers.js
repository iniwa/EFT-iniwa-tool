export const UNTAR_CONTROL_SEASON_ID = 'untar-control-2026'

const globals = [
  ['untar-control', 'UNTAR Control', 'UNTARは全Scavに敵対。PMCも兵士への攻撃、警告無視、封鎖区域への侵入、物資箱の開封でレイド終了まで敵対する。無線機なしではキルも即敵対。装備時は調査中も敵対し、Scavか先に攻撃してきた相手なら解除される。'],
  ['tough-times', 'Tough Times', '脱出地点によってはUNTARとの敵対状況、経過時間、ソロ、スキル、装備の条件がある。車両はユーロ払いでFence評判は上がらない。シーズン序盤はプレイヤーScavの再出撃待ちが大幅に延びる。'],
  ['peace-market', 'Peace Market', 'Peacekeeperの全体タスク達成後にフリーマーケットの対人取引を解禁。取引はユーロ限定で出品制限も緩和。'],
  ['no-insurance', 'No Insurance', 'トレーダー保険は原則不可。個人効果「Peacekeeper’s Insurance」が唯一の例外。'],
  ['supply-shortage', 'Supply Shortage', '食料・医薬品・大型バックパック・爆発物の供給が減り、高価な品は大半のトレーダーで購入不可。一部はPeacekeeperが販売。'],
  ['smart-pmcs', 'Smart PMCs', 'スキル経験値+25%。成長速度を変える個人効果と重複する。'],
]

const positive = [
  ['lockpicker', 'Lockpicker', -1, 'マルチツールを使ってドアやコンテナの南京錠を解錠できる。'],
  ['enhanced-secure-container', 'Enhanced Secure Container', -2, 'Epsilon Xを初期所持。死亡しても中身のFound in Raid状態が維持される。'],
  ['kleptomaniac', 'Kleptomaniac', -2, 'Searchの開始レベル40、成長速度+100%。'],
  ['cold-blooded', 'Cold-Blooded', -4, 'レイド中の体温が下がり、サーマル光学機器で発見されにくくなる。'],
  ['marathon-runner', 'Marathon Runner', -5, '腕・脚のスタミナ消費速度-25%。'],
  ['juice-time', 'Juice Time', -1, 'ジュースの摂取で240秒間Painkiller効果。'],
  ['street-tax', 'Street Tax', -2, '一部のScavから週1回、多額のみかじめ料を受け取る。'],
  ['hercules', 'Hercules', -6, 'StrengthとEnduranceの開始レベル20。'],
  ['prodigy', 'Prodigy', -4, 'スキル成長速度+20%。'],
  ['sturdy-bones', 'Sturdy Bones', -2, '骨折確率-50%、落下ダメージ-30%。'],
  ['lucky', 'Lucky', -1, '幸運に関する効果。具体的な発動条件は未確認。'],
  ['introvert', 'Introvert', -1, 'ソロプレイ時のスキル成長速度+30%。'],
  ['fast-crafting', 'Fast Crafting', -2, 'Craftingの開始レベル40、成長速度+100%。'],
  ['friends-extract', "Friend's Extract", -2, 'Scav用脱出地点があるマップでは、PMCレイドでそのうち1か所を追加で利用できる。'],
  ['advanced-hideout', 'Advanced Hideout', -4, 'Bitcoin Farm、Gym、Scav Caseなどを建設済みの状態で開始。'],
  ['safecracker', 'Safecracker', -4, '鍵・キーカードの使用時、50%の確率で耐久を消費しない。'],
  ["sailor's-nostalgia", "Sailor's Nostalgia", -2, '魚の缶詰を食べると600秒間Health Regeneration (+1)効果。'],
  ['the-tarkov-shooter', 'The Tarkov Shooter', -2, 'Bolt-action Riflesの開始レベル51。'],
  ['sprinter', 'Sprinter', -4, '走行速度+15%。'],
  ['hypodipsia', 'Hypodipsia', -2, '水分消費速度-50%。'],
  ['average', 'Average', -8, '全スキルがレベル30で固定される。'],
  ['tap-rack-roll', 'Tap, Rack, Roll', -1, 'Troubleshootingの開始レベル40。故障解除前の点検が不要になる。'],
  ['refs-builders', "Ref's Builders", -2, 'GPコインとLegaメダルでハイドアウト設備を建設できる。'],
  ['heavyweight', 'Heavyweight', -2, '移動速度-5%、最大携行重量+30 kg、重量超過のしきい値+5 kg。'],
  ['peacekeepers-insurance', "Peacekeeper's Insurance", -4, '装備をユーロでPeacekeeperの保険に加入させられる。'],
  ['bushborne', 'Bushborne', -4, '茂みでの歩行音-75%。茂みによる減速がなくなる。'],
  ['youth', 'Youth', -6, 'Energy消費速度-20%、腕・脚のスタミナ+25ポイント。'],
  ['diet', 'Diet', -1, '飲食時に消費するアイテムのリソース量-50%。'],
  ['thrombophilia', 'Thrombophilia', -6, '出血確率-100%。'],
  ['polyphagia', 'Polyphagia', -2, 'Energy消費速度-45%。'],
  ['kappa-protocol', 'Kappa Protocol', -8, 'Secure Container Kappaを初期所持。'],
]

const negative = [
  ['extrovert', 'Extrovert', 3, 'ソロプレイ時のスキル成長速度-30%。'],
  ['loose-tongue', 'Loose Tongue', 2, '行動に伴い、キャラクターがときどき声を出す。'],
  ['zero-to-hero', 'Zero To Hero', 2, '所持品が空の状態で始まり、ボーナス品も受け取れない。'],
  ['deadline', 'Deadline', 4, '30日以内にいずれかのエンディングに到達できなければ、シーズンキャラクターがリセットされる。'],
  ['osteoporosis', 'Osteoporosis', 2, '骨折確率+50%、落下ダメージ+50%。'],
  ['incompetent', 'Incompetent', 8, 'スキル成長速度-100%。'],
  ['personality-vacuum', 'Personality Vacuum', 6, 'Charismaが成長せず、全トレーダーの商品・サービス価格+50%。物々交換の必要数は増えない。'],
  ['broken-secure-container', 'Broken Secure Container', 6, '安全コンテナの収納対象を現金、鍵、ドッグタグ、刺激剤、特殊装備、一部のコンテナ、バトルパス用文書に限定。'],
  ['unlucky', 'Unlucky', 1, '不運によって、ときに深刻な結果が起きる。'],
  ['schizo', 'Schizo', 2, '発生していない音がときどき聞こえる。'],
  ['three-fingered', 'Three-Fingered', 2, 'リロード時にマガジンを落とす確率15%。'],
  ['shaky-aim', 'Shaky Aim', 3, '照準を3秒より長く維持すると、手の震え・痛み・視野狭窄が発生する。'],
  ['coagulopathy', 'Coagulopathy', 3, '出血が起こると即座にHeavy Bleedingになる。'],
  ['exhaustion', 'Exhaustion', 5, '腕・脚のスタミナ-20ポイント。'],
  ['polydipsia', 'Polydipsia', 1, '水分消費速度+25%。'],
  ['dr-jekyll', 'Dr. Jekyll', 2, 'Fresh Woundが発生するとレイド終了まで解除できない。'],
  ['no-flea-market', 'No Flea Market', 8, 'フリーマーケットでのプレイヤー間取引が無効になる。'],
  ['no-repairs', 'No Repairs', 2, 'トレーダーの修理サービスを利用できない。'],
  ['no-love-from-fence', 'No Love From Fence', 2, 'Fenceの初期評判-7.0。'],
  ['no-scav-runs', 'No Scav Runs', 3, 'Scavでの出撃が無効になる。'],
  ['hemophilia', 'Hemophilia', 2, '出血確率+70%。'],
  ['well-that-hurt', 'Well That Hurt!', 1, 'メディキットのリソース消費量+33%。'],
  ['chronic-fatigue-syndrome', 'Chronic Fatigue Syndrome', 1, 'Energy消費速度+20%。'],
  ['allergic', 'Allergic', 2, '飲食物・医薬品からランダムに選ばれた4品目にアレルギーを持つ。'],
  ['third-leg', 'Third Leg', 1, '移動速度-2%、Therapistでの購入価格-5%。'],
]

function personalModifiers(entries, kind) {
  return Object.freeze(entries.map(([id, name, points, description]) =>
    Object.freeze({ id, name, points, description, kind }),
  ))
}

export const UNTAR_CONTROL_SEASON = Object.freeze({
  seasonId: UNTAR_CONTROL_SEASON_ID,
  displayName: 'UNTAR Control — Season 2',
  verifiedAt: '2026-12-27',
  patch: '1.4.0.0',
  status: 'active',
  confidence: 'official-globals-preview-personal',
  provisionalPersonal: true,
  officialRulesSource: 'https://steamcommunity.com/app/3932890/announcements/detail/759583093144161402',
  observedSources: Object.freeze(['https://t.me/escapefromtarkovEN/7003', 'https://www.scavlog.com/threads/2026-11-19-untar-control-season2-modifiers']),
  sourceNote: 'UNTAR Control 開催中。新規の個人効果はプラス12種・マイナス11種で、前季からの多くの効果も再調整されました。シーズン2の全体6種は1.4.0.0準拠です。個人効果とポイントは事前発表を基にした試算のため、キャラクター作成時にゲーム内で確認してください。',
  globals: Object.freeze(globals.map(([id, name, description]) => Object.freeze({ id, name, description, kind: 'global' }))),
  positive: personalModifiers(positive, 'positive'),
  negative: personalModifiers(negative, 'negative'),
})
