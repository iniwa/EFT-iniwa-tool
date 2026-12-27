<script setup>
// 口径別武器詳細データ
</script>

<template>
    <p class="p-2 small mb-0"><strong>1.4</strong> 5.7×28mm弾を再調整し、SS201 FMJを追加。レイド中はリグ・ポケットの弾をショートカットに登録し、長押し＋ホイールで装填先を選択。短押しでは対応マガジンに順次装填します。</p>
    <div class="memo-static-header">
        AR / DMR / LMG (Assault Rifles, Marksman &amp; Machine Guns)
    </div>
    <table class="memo-table">
        <thead>
            <tr>
                <th class="weapon-col-caliber">口径</th>
                <th class="weapon-col-name text-start ps-3">武器名</th>
                <th class="weapon-col-mode">Mode</th>
                <th class="weapon-col-rpm">RPM</th>
                <th class="weapon-col-desc ps-3">特徴・運用メモ</th>
            </tr>
        </thead>
        <tbody>
            <tr class="memo-caliber-row">
                <td class="weapon-col-caliber border-end border-secondary">
                    6.8x51mm<br><span class="small text-muted">Hybrid</span>
                </td>
                <td class="text-blue fw-bold ps-3">SIG Spear</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">800</td>
                <td class="text-muted-dark">Hybrid運用の有力候補 (目安)。Peacekeeper LL4＋Lightkeeper「Trouble in the Big City」。高価で摩耗・発熱にも注意。</td>
            </tr>

            <tr class="memo-caliber-row">
                <td rowspan="11" class="weapon-col-caliber border-end border-secondary">
                    7.62x51mm<br><span class="small text-muted">NATO</span>
                </td>
                <td class="fw-bold ps-3 text-secondary">RSASS</td>
                <td class="weapon-col-mode"><span class="mode-semi">Semi</span></td>
                <td class="weapon-col-rpm">700</td>
                <td class="text-muted-dark">
                    SR-25のほぼ上位互換。性能は最強クラスだが、本体価格が非常に高い。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">HK G3 SEF</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">600</td>
                <td class="text-muted-dark">拡張マガジンやSPUHRキットに対応。UNTAR Controlパスに取引解放あり。</td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">HK 417A2</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">600</td>
                <td class="text-muted-dark">黒色モデル。新規専用パーツはHK G28にも装着可能。</td>
            </tr>
            <tr>
                <td class="text-blue fw-bold ps-3">SR-25</td>
                <td class="weapon-col-mode"><span class="mode-semi">Semi</span></td>
                <td class="weapon-col-rpm">700</td>
                <td class="text-muted-dark">
                    メタ武器筆頭。リコイル復帰が早く、速射時の集弾性が非常に高い。迷ったらこれ。
                </td>
            </tr>
            <tr>
                <td class="text-blue fw-bold ps-3">M60E6 / E4</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span></td>
                <td class="weapon-col-rpm">550</td>
                <td class="text-muted-dark">
                    <span class="text-blue">LMG</span>。100連発による制圧力が売り。故障の発生条件は要確認。
                </td>
            </tr>
            <tr>
                <td class="text-blue fw-bold ps-3">MDR 7.62</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">650</td>
                <td class="text-muted-dark">
                    ブルパップで取り回しが良い。反動は大きいが、エルゴが高くADSが速い。近距離も対応可。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">SA-58</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">700</td>
                <td class="text-muted-dark">
                    近距離火力お化け。反動が凄まじく、フルカスタム必須。中距離以遠はタップ撃ち推奨。
                </td>
            </tr>
            <tr>
                <td class="text-start ps-3 fw-bold">M1A</td>
                <td class="weapon-col-mode"><span class="mode-semi">Semi</span></td>
                <td class="weapon-col-rpm">700</td>
                <td class="text-muted-dark">
                    <span class="text-blue">50発ドラム</span>運用が可能。対多数戦に強いが、全長が長くエルゴが下がりやすい。
                </td>
            </tr>
            <tr>
                <td class="text-blue fw-bold ps-3">AK-308</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">700</td>
                <td class="text-muted-dark">
                    AK操作系のまま7.62x51mmを撃てる。SA-58等と同様に反動は強烈だが、近距離火力は圧倒的。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">SCAR-H</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">600</td>
                <td class="text-muted-dark">
                    低レートで反動がマイルド。制御しやすいがエルゴが低く、構えが遅いのが欠点。
                </td>
            </tr>
            <tr>
                <td class="text-start ps-3 fw-bold">RFB</td>
                <td class="weapon-col-mode"><span class="mode-semi">Semi</span></td>
                <td class="weapon-col-rpm">700</td>
                <td class="text-muted-dark">
                    高コスパ。<span class="text-green">レーザー装着が可能</span>になり弱点を克服。安価に7.62x51mmを撃てる強力な選択肢。
                </td>
            </tr>

            <tr class="memo-caliber-row">
                <td rowspan="4" class="weapon-col-caliber border-end border-secondary">
                    7.62x39mm
                </td>
                <td class="text-blue fw-bold ps-3">Mk47 Mutant</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">650</td>
                <td class="text-muted-dark">
                    RD-704よりレートが高く、火力で押し切れる。やや重いが精度も優秀。
                </td>
            </tr>
            <tr>
                <td class="text-blue fw-bold ps-3">RD-704</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">600</td>
                <td class="text-muted-dark">
                    非常にコンパクトで高エルゴ。サプレッサー運用でも取り回しが良く、室内戦に強い。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">AKM / 103</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">600</td>
                <td class="text-muted-dark">
                    基本形。カスタムパーツが豊富。103/104等の近代化モデルの方が性能が良い。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">RPD / RPDN</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span></td>
                <td class="weapon-col-rpm">700</td>
                <td class="text-muted-dark">
                    100連ドラムを使うLMG。故障の発生条件は要確認。RPDNはサイト装着可。
                </td>
            </tr>

            <tr class="memo-caliber-row">
                <td rowspan="6" class="weapon-col-caliber border-end border-secondary">
                    5.56x45mm<br><span class="small text-muted">NATO</span>
                </td>
                <td class="fw-bold ps-3">M4A1 / HK416</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">M4: 800<br>HK: 850</td>
                <td class="text-muted-dark">
                    高レートによるDPSが魅力だが、反動制御には高級パーツによるフルカスタムが必須。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">GIAT FAMAS G2</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/<wbr>Burst/<wbr>Semi</td>
                <td class="weapon-col-rpm">1050</td>
                <td class="text-muted-dark">AR-15系マガジン対応。UNTAR Controlパスに取引解放あり。</td>
            </tr>
            <tr>
                <td class="text-blue fw-bold ps-3">AUG A3</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">715</td>
                <td class="text-muted-dark">
                    本体性能が高く、最低限のカスタムで実戦投入可能。<span class="text-blue">コスパ最強</span>枠。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">MDR 5.56</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">650</td>
                <td class="text-muted-dark">
                    7.62版同様に取り回しが良い。5.56mmとしては低レートで、リコイル制御が非常に楽。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">SCAR-L</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">650</td>
                <td class="text-muted-dark">
                    低レート・低反動。近距離の撃ち合いは弱いが、中距離での当てやすさは抜群。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">ADAR / TX-15</td>
                <td class="weapon-col-mode"><span class="mode-semi">Semi</span></td>
                <td class="weapon-col-rpm">800</td>
                <td class="text-muted-dark">
                    M4パーツを流用できるセミオート機。安価に5.56mmを運用したい時に。
                </td>
            </tr>

            <tr class="memo-caliber-row">
                <td rowspan="3" class="weapon-col-caliber border-end border-secondary">
                    5.45x39mm
                </td>
                <td class="text-blue fw-bold ps-3">NL-545</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/2/1</td>
                <td class="weapon-col-rpm">DI: 800<br>GP: 850</td>
                <td class="text-muted-dark">
                    <span class="text-blue">5.45mm最強格</span>。M4並みの高レートで、この口径の火力不足を補える。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">AK-74N / 74M</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">650</td>
                <td class="text-muted-dark">
                    スタンダードな性能。弾が入手しやすく、カスタムパーツも安い。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">SAG AK-545</td>
                <td class="weapon-col-mode"><span class="mode-semi">Semi</span></td>
                <td class="weapon-col-rpm">650</td>
                <td class="text-muted-dark">
                    非常に安価で高精度なセミオート。リコイルがほぼ無く、序盤のスカブ狩り等に最適。
                </td>
            </tr>

            <tr class="memo-caliber-row">
                <td rowspan="3" class="weapon-col-caliber border-end border-secondary">
                    9x39mm
                </td>
                <td class="text-blue fw-bold ps-3">AS VAL / VSS</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">900</td>
                <td class="text-muted-dark">900 RPMと9x39mmで近距離向き (目安)。亜音速弾の落下に注意。耐久消耗・発熱にも注意。</td>
            </tr>
            <tr>
                <td class="text-blue fw-bold ps-3">SR-3M</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">900</td>
                <td class="text-muted-dark">
                    サプレッサー着脱可能なAS VAL。取り回しが良く、屋内戦で圧倒的火力を発揮する。
                </td>
            </tr>
            <tr>
                <td class="fw-bold ps-3">9A-91</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">700</td>
                <td class="text-muted-dark">
                    廉価版9x39mm銃。カスタム幅は狭いが、安価に強力な弾薬を運用できる。
                </td>
            </tr>

            <tr class="memo-caliber-row">
                <td class="weapon-col-caliber border-end border-secondary">
                    .300 Blackout
                </td>
                <td class="text-blue fw-bold ps-3">SIG MCX</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">800</td>
                <td class="text-muted-dark">
                    M4互換の操作感。CBJ弾が強力で、サプレッサー運用時の静音性も高い。
                </td>
            </tr>

            <tr class="memo-caliber-row">
                <td class="weapon-col-caliber border-end border-secondary">
                    12.7x55mm
                </td>
                <td class="fw-bold ps-3">ASh-12</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">650</td>
                <td class="text-muted-dark">PS12Bで近距離向き (目安)。強い反動・重い弾薬・最大20連。低弾速と落下で中距離は扱いに注意。</td>
            </tr>

            <tr class="memo-caliber-row">
                <td class="weapon-col-caliber border-end border-secondary">
                    .308 ME
                </td>
                <td class="fw-bold ps-3">Marlin MXLR</td>
                <td class="weapon-col-mode"><span class="mode-lever">Lever</span></td>
                <td class="weapon-col-rpm">-</td>
                <td class="text-muted-dark">
                    レバーアクション式ライフル。連射は利かないが、独特の操作感と高い単発威力を持つ。
                </td>
            </tr>
        </tbody>
    </table>

    <div class="memo-static-header">
        SMG / PDW / Handgun
    </div>
    <table class="memo-table">
        <thead>
            <tr>
                <th class="weapon-col-caliber">口径</th>
                <th class="weapon-col-name text-start ps-3">武器名</th>
                <th class="weapon-col-mode">Mode</th>
                <th class="weapon-col-rpm">RPM</th>
                <th class="weapon-col-desc ps-3">特徴・運用メモ</th>
            </tr>
        </thead>
        <tbody>
            <tr class="memo-caliber-row">
                <td class="weapon-col-caliber border-end border-secondary">
                    4.6x30mm
                </td>
                <td class="text-blue fw-bold ps-3">MP7A1 / A2</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">950</td>
                <td class="text-muted-dark">
                    高レート・低反動・高貫通。FMJ SXで十分強く、AP SXなら重装兵も溶かせる。A2はフォアグリップ交換可。
                </td>
            </tr>

            <tr class="memo-caliber-row">
                <td class="weapon-col-caliber border-end border-secondary">
                    5.7x28mm
                </td>
                <td class="text-blue fw-bold ps-3">P90</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">900</td>
                <td class="text-muted-dark">標準型は50連・900 RPM。Scourgeは910 RPM。近距離の継続射撃向き (目安)。</td>
            </tr>

            <tr class="memo-caliber-row">
                <td class="weapon-col-caliber border-end border-secondary">
                    .45 ACP
                </td>
                <td class="text-start ps-3 fw-bold">Vector .45</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Burst/Semi</td>
                <td class="weapon-col-rpm">1100</td>
                <td class="text-muted-dark">
                    圧倒的レートで近距離最強クラス。弾消費が激しく、マガジン容量(最大30)がネック。
                </td>
            </tr>

            <tr class="memo-caliber-row">
                <td rowspan="3" class="weapon-col-caliber border-end border-secondary">
                    9x19mm
                </td>
                <td class="text-start ps-3 fw-bold">Vector 9mm</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Burst/Semi</td>
                <td class="weapon-col-rpm">950</td>
                <td class="text-muted-dark">
                    レートは.45より落ちるが、<span class="text-blue">50連ドラム</span>が使用可能で継戦能力が高い。AP 6.3以上推奨。
                </td>
            </tr>
            <tr>
                <td class="text-start ps-3 fw-bold text-blue">UZI PRO</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">1075</td>
                <td class="text-muted-dark">
                    コンパクトで低反動 (目安)。故障の発生条件は要確認。
                </td>
            </tr>
            <tr>
                <td class="text-start ps-3 fw-bold text-muted">UZI (無印)</td>
                <td class="weapon-col-mode"><span class="mode-full">Full</span>/Semi</td>
                <td class="weapon-col-rpm">600</td>
                <td class="text-muted-dark">
                    旧式モデル。50連マガジン使用可。故障の発生条件は要確認。
                </td>
            </tr>

            <tr class="memo-caliber-row">
                <td class="weapon-col-caliber border-end border-secondary">
                    .50 AE
                </td>
                <td class="text-start ps-3 fw-bold text-warning">Desert Eagle</td>
                <td class="weapon-col-mode"><span class="mode-semi">Semi</span></td>
                <td class="weapon-col-rpm">-</td>
                <td class="text-muted-dark">
                    <span class="text-warning">ハンドキャノン</span>。高威力の.50 AE弾を使用。ロマン溢れる一撃必殺のサイドアーム。
                </td>
            </tr>
        </tbody>
    </table>
    <p class="p-2 small text-muted mb-0">2026-10-07確認・コミュニティWiki: <a href="https://wikiwiki.jp/eft/%E6%AD%A6%E5%99%A8%E4%B8%80%E8%A6%A7" target="_blank" rel="noopener noreferrer">武器一覧</a> / <a href="https://wikiwiki.jp/eft/%E5%BC%BE%E8%96%AC" target="_blank" rel="noopener noreferrer">弾薬</a>。RPMは型式別。その他の運用評価・おすすめは目安です。</p>
</template>

<style scoped>
/* カラム幅設定 */
.weapon-col-caliber { width: 120px; text-align: center; font-weight: bold; color: var(--memo-primary); }
.weapon-col-mode    { width: 110px; text-align: center; font-size: 0.85em; }
.weapon-col-rpm     { width: 70px; text-align: center; font-weight: bold; color: var(--memo-text-main); }
.weapon-col-name    { width: 150px; font-weight: bold; }
.weapon-col-desc    { text-align: left; }

/* モード表示の色分け */
.mode-full { color: #ef4444; }
.mode-semi { color: #3b82f6; }
.mode-lever { color: #f59e0b; }
</style>
