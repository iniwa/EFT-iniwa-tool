<script setup>
const emit = defineEmits(['open-task-from-name'])
</script>

<template>
    <p class="p-2 small mb-0"><strong>1.4</strong> 医療品の購入条件は通常PvP・PvE向け。Seasonal PvPの購入先はPeacekeeper（LL1でPropital・Surv12、LL3でSalewa・アルミ副木）。PvEでは1.3.5でPMCボット装備にFiRが付く不具合を修正。</p>
    <div class="memo-static-header">
        📦 交換用アイテム (Barter & Collection)
    </div>
    <div class="container-fluid px-0">
        <div class="row g-0">
            <div class="col-md-6 border-end border-secondary border-bottom border-dark">
                <div class="p-3">
                    <div class="text-blue fw-bold mb-2">Document Case (セラピスト LL2)</div>
                    <ul class="mb-0 text-secondary small">
                        <li>Hydrogen peroxide x 5</li>
                        <li>Golden Star balm x 2</li>
                        <li>SJ12 x 4</li>
                    </ul>
                </div>
            </div>
            <div class="col-md-6 border-bottom border-dark">
                <div class="p-3">
                    <div class="text-blue fw-bold mb-2">冷蔵庫/Holodilnick (イェーガー Lv.2)</div>
                    <ul class="mb-0 text-secondary small">
                        <li>Geiger-Muller counter x 10</li>
                        <li>Alyonka chocolate bar x 9</li>
                        <li>White salt x 5</li>
                    </ul>
                </div>
            </div>
            <div class="col-md-6 border-end border-secondary border-bottom border-dark">
                <div class="p-3">
                    <div class="text-blue fw-bold mb-2">Red Rebel (RR) (イェーガー Lv.3)</div>
                    <div class="small text-muted mb-2">※特殊脱出 (Cliff Descent) 用の近接武器</div>
                    <ul class="mb-0 text-secondary small">
                        <li>Propane tank (5L) x 15</li>
                        <li>Hand drill x 10</li>
                        <li>Dry Fuel (DFuel) x 15</li>
                    </ul>
                </div>
            </div>
            <div class="col-md-6 border-bottom border-dark">
                <div class="p-3">
                    <div class="text-blue fw-bold mb-2">T.H.I.C.C. Item Case (セラピスト Lv.4)</div>
                    <div class="row">
                        <div class="col-12 mb-2">
                            <span class="text-muted small d-block mb-1">【パターンA: 医療品】</span>
                            <ul class="mb-0 text-secondary small">
                                <li>LEDX x 15</li>
                                <li>Defibrillator x 15</li>
                                <li>OLOLO multivitamins x 12</li>
                                <li>Toothpaste x 15</li>
                            </ul>
                        </div>
                        <div class="col-12">
                            <span class="text-muted small d-block mb-1">【パターンB: 除細動器・水・フィギュア】</span>
                            <ul class="mb-0 text-secondary small">
                                <li>Defibrillator x 45</li>
                                <li>Purified water x 25</li>
                                <li>Therapist figurine x 15</li>
                                <li>別ルート: Ref LL4 — Lega medal ×3 + GP coin ×500</li>
                                <li>Peacekeeper LL4 + Special Equipment — Blue folders ×20 + Secure magnetic tape ×30 + Secure flash drive ×30</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-6 border-end border-secondary border-bottom border-dark">
                <div class="p-3">
                    <div class="text-blue fw-bold mb-2">SICC アイテムポーチ (イェーガー Lv.4)</div>
                    <div class="small text-muted mb-2">※鍵・キーカード・ドッグタグ・一部貴重品が入る (5x5マス)。書類は不可。</div>
                    <ul class="mb-0 text-secondary small">
                        <li>Paracord x 12</li>
                        <li>Rye croutons x 12</li>
                        <li>Classic matches x 15</li>
                        <li>Alyonka chocolate bar x 10</li>
                        <li>別ルート: Peacekeeper LL1 + Wiring the Vessel — IBX processor ×2 + Ultralink ×1</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <div class="memo-static-header">
        🔓 タスクとアンロック
    </div>
    <table class="memo-table">
        <thead>
            <tr>
                <th class="text-start ps-4" style="width: 20%;">優先度</th>
                <th style="width: 30%;">解放・報酬アイテム</th>
                <th style="width: 30%;">条件・タスク</th>
                <th style="width: 20%;">トレーダー</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td rowspan="4" class="text-center align-middle border-end border-secondary text-white fw-bold">
                    医療品<br>(優先度は目安)
                </td>
                <td class="fw-bold ps-4 text-green">Propital (交換)</td>
                <td>
                    <button class="task-link" @click="emit('open-task-from-name', 'Health Care Privacy - Part 2')">Health Care Privacy - Part 2</button><br><small>LL2: Gas mask air filter ×1。別交換はLL3でOLOLO multivitamins ×2。通常PvP・PvEの購入はLL4。</small>
                </td>
                <td>Therapist</td>
            </tr>
            <tr>
                <td class="fw-bold ps-4">Salewa (購入)</td>
                <td>
                    <button class="task-link" @click="emit('open-task-from-name', 'Postman Pat - Part 2')">Postman Pat - Part 2</button>
                </td>
                <td>Therapist</td>
            </tr>
            <tr>
                <td class="fw-bold ps-4">Alu Splint (アルミ副木)</td>
                <td>
                    <button class="task-link" @click="emit('open-task-from-name', 'Health Care Privacy - Part 4')">Health Care Privacy - Part 4</button>
                </td>
                <td>Therapist</td>
            </tr>
            <tr>
                <td class="fw-bold ps-4">Surv12 手術キット</td>
                <td>
                    <button class="task-link" @click="emit('open-task-from-name', 'The Survivalist Path - Unprotected but Dangerous')">The Survivalist Path - Unprotected but Dangerous</button><br><small>LL2: YMXC water ×2 の交換。通常PvP・PvEのLL3購入: <button class="task-link" @click="emit('open-task-from-name', 'The Survivalist Path - Tough Guy')">The Survivalist Path - Tough Guy</button>。</small>
                </td>
                <td>Jaeger</td>
            </tr>
            <tr>
                <td rowspan="7" class="text-center align-middle border-end border-secondary text-blue fw-bold border-top border-secondary">
                    中盤以降<br>(重要目標)
                </td>
                <td class="fw-bold ps-4 border-top border-secondary">注射器ケース</td>
                <td class="border-top border-secondary">
                    <button class="task-link" @click="emit('open-task-from-name', 'Thirsty - Secrets')">Thirsty - Secrets</button>
                </td>
                <td class="border-top border-secondary">Therapist</td>
            </tr>
            <tr>
                <td class="fw-bold ps-4">T.H.I.C.C. Item Case</td>
                <td>
                    <button class="task-link" @click="emit('open-task-from-name', 'A Difficult Choice')">A Difficult Choice</button> (報酬)<br><small>旧Private Clinicの利用可否は要確認。</small>
                </td>
                <td>Therapist</td>
            </tr>
            <tr>
                <td class="fw-bold ps-4">Epsilon コンテナ</td>
                <td>
                    <button class="task-link" @click="emit('open-task-from-name', 'The Punisher - Part 6')">The Punisher - Part 6</button>
                </td>
                <td>Prapor</td>
            </tr>
            <tr>
                <td class="fw-bold ps-4 text-red">M855A1 (Craft)</td>
                <td>
                    <button class="task-link" @click="emit('open-task-from-name', 'Special Equipment')">Special Equipment</button>
                </td>
                <td>Peacekeeper</td>
            </tr>
            <tr>
                <td class="fw-bold ps-4 text-red">M80A1 (Craft)</td>
                <td>
                    <button class="task-link" @click="emit('open-task-from-name', 'Wet Job - Part 4')">Wet Job - Part 4</button>
                </td>
                <td>Peacekeeper</td>
            </tr>
            <tr>
                <td class="fw-bold ps-4 text-red">BP (7.62x39mm) (Craft)</td>
                <td>
                    <button class="task-link" @click="emit('open-task-from-name', 'Intimidator')">Intimidator</button>
                </td>
                <td>Prapor</td>
            </tr>
            <tr>
                <td class="fw-bold ps-4 text-info">M.U.L.E. (Craft)</td>
                <td>
                    <button class="task-link" @click="emit('open-task-from-name', 'Decontamination Service')">Decontamination Service</button>
                </td>
                <td>Therapist</td>
            </tr>
        </tbody>
    </table>
    <p class="p-2 small text-muted mb-0">2026-12-27: <a href="https://json.tarkov.dev/endpoints" target="_blank" rel="noopener noreferrer">tarkov.dev</a> の各モードのアイテム・交換・クラフト・タスクを照合。掲載の交換は3モード共通の一例です。タスクの実際の受注可否や旧ルートの利用可否はゲーム内で要確認。優先度は実用目安です。</p>
</template>
