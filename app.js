(function () {
  'use strict';
  const A = window.Autoseg;
  const $ = (s) => document.querySelector(s);
  const SYMBOLS_FONT = 'Noto Sans Symbols 2';

  const LATIN = [
    { name: 'Charis SIL', fallback: 'serif' },
    { name: 'Gentium Book Plus', fallback: 'serif' },
    { name: 'Noto Serif', fallback: 'serif' },
    { name: 'Noto Sans', fallback: 'sans-serif' },
    { name: 'Times New Roman', fallback: 'serif', system: true, label: 'Times New Roman（端末のフォント）' },
  ];
  const JA = [
    { name: 'Noto Serif JP', label: 'Noto Serif JP（明朝）' },
    { name: 'Shippori Mincho', label: 'しっぽり明朝' },
    { name: 'BIZ UDPMincho', label: 'BIZ UDP明朝' },
    { name: 'Klee One', label: 'クレー（教科書体ふう）' },
    { name: 'Noto Sans JP', label: 'Noto Sans JP（ゴシック）' },
    { name: 'BIZ UDPGothic', label: 'BIZ UDPゴシック' },
  ];

  const EXAMPLES = [
    {
      title: '東京方言の頭高型',
      src: `# 1 層目が音調、2 層目が拍
T: H L
S: *い の ち
link: 1-1 2-2,3
gloss: 命 *inoti*`,
    },
    {
      title: '語頭の低下と平板型',
      src: `label: (a)
T: H
S: さ く ら が
link: 1-1,2,3,4
-> 語頭低下
T: L H
S: さ く ら が
link: 1-1 2-2,3,4`,
    },
    {
      title: '中高型 こころ',
      src: `T: L H L
S: こ *こ ろ
link: 1-1 2-2 3-3
gloss: 心`,
    },
    {
      title: '音調の広がり',
      src: `T: L H
S: ba la ma
link: 1-1 2-2
->
T: L H
S: ba la ma
link: 1-1 2-2 2~3`,
    },
    {
      title: '切断と浮遊音調',
      src: `T: H L (H)
S: a ma ta
link: 1-1 1x2 2~2 2-3
gloss: H の切断と、どこにもつながらない H`,
    },
    {
      title: '再建形',
      src: `# \\* と書くとアステリスクがそのまま出ます
label: (1)
T: H L
S: \\*ka ta
link: 1-1 2-2
gloss: \\*kata *shoulder*`,
    },
    {
      title: '変化の過程',
      src: `# 五十嵐 (2023) の書き方にならった例。> は音変化、= は合流、--- で次の段へ
label: HL類
T: H L M
S: σ σ
link: 1-1 2-1 3-2
> 語頭単調化
T: H L M
S: σ σ
link: 1-1 2-2 3-2
---
label: L類
form: *∅.LM
>
form: *∅.LH
gloss: cf. 杵築 i.nu「犬」
---
label: H類
form: *H.M
=
form: *H.M`,
    },
    {
      title: '3 層の表示',
      src: `T: H L
μ: μ μ μ
S: ka n ta
link: 1-1 2-2,3
link: μ1-S1 μ2-S2 μ3-S3`,
    },
    {
      title: '括弧つき格子 Halle & Idsardi 式',
      src: `# gridlines で列を縦線で結び、labels-right で行の名前を右に置く
option: gridlines labels-right
grid line 2: x . . . . .
grid line 1: (x . x . x .)
grid line 0: (x x) (x x) (x x)
S: pa ta ka ma na sa`,
    },
    {
      title: '格子を列の高さで書く',
      src: `grid: 2 1 3 1
S: A la ba ma`,
    },
    {
      title: '格子と s/w の樹形 Liberman & Prince 式',
      src: `grid: 2 1 3 1
S: Mis si ssip pi
tree-below: [ [.w s w ] [.s s w ] ]`,
    },
    {
      title: '韻律範疇の樹形',
      src: `tree: [.ω [.F . . ] [.F . . ] ]
S: ア メ リ カ`,
    },
    {
      title: '格子と声調層',
      src: `grid: 1 2 1
S: こ *こ ろ
T: L H L
link: 1-1 2-2 3-3
gloss: 心`,
    },
    {
      title: '括弧つき範疇と声調の多重連結',
      src: `# Lα を最初の拍と α の左括弧の両方に、L% を ι の右括弧につなぐ
S: [_ι [_α=ap は *し が ]_α ]_ι=ip
T: Lα H* L L%
link: 1-1 2-2 3-3
link: T1-@ap T4-@ip
gloss: 橋が`,
    },
    {
      title: '樹形の節点に音調をつなぐ',
      src: `T: %L H-
tree: [.AP=ap [.ω . . . . ] ]
S: さ く ら が
link: T1-@ap T2-@ap`,
    },
  ];

  // the association, grid and tree tabs share one engine; each has its own examples
  const byTitle = (t) => EXAMPLES.find((e) => e.title === t);
  EXAMPLES.push({
    title: '代償延長',
    src: `# ~σ~ は消えた節点。x で連結を切り、~ の破線でつなぎ直します
label: (1)
σ: σ σ σ
μ: μ μ μ
S: ta ka a
link: 1-1 2-2 3-3
link: μ1-S1 μ2-S2 μ3-S3
gloss: 基底形
-> 音節の削除
σ: σ σ ~σ~
μ: μ μ μ
S: ta ka a
link: 1-1 2-2 3x3
link: μ1-S1 μ2-S2 μ3-S3
-> つなぎ直し
σ: σ σ ~σ~
μ: μ μ μ
S: ta ka a
link: 1-1 2-2 2~3 3x3
link: μ1-S1 μ2-S2 μ3-S3
->
σ: σ σ
μ: μ μ μ
S: ta ka a
link: 1-1 2-2,3
link: μ1-S1 μ2-S2 μ3-S3
gloss: 表層形`,
  });
  EXAMPLES.push({
    title: '樹形での代償延長',
    src: `# 樹形の節点も ~σ~ で消えた節点として描けます
tree: [.ω [.σ ta ] [.σ ka ] [.~σ~ a ] ]
->
tree: [.ω [.σ ta ] [.σ ka a ] ]`,
  });
  const AUTO_EXAMPLES = ['東京方言の頭高型', '語頭の低下と平板型', '中高型 こころ', '音調の広がり', '切断と浮遊音調', '再建形', '変化の過程', '3 層の表示', '代償延長'].map(byTitle);
  const GRID_EXAMPLES = [
    byTitle('括弧つき格子 Halle & Idsardi 式'),
    byTitle('格子を列の高さで書く'),
    {
      title: '格子の印を行ごとに書く',
      src: `# 上の行から順に。. は印のない位置
grid: . . x .
grid: x . x .
grid: x x x x
S: A la ba ma`,
    },
    {
      title: '括弧に下付きの名前を付ける',
      src: `option: labels-right
grid line 1: x . x .
grid line 0: (x x)_F (x x)_F
S: ta ka sa ki`,
    },
    {
      title: '日本語の拍の上の格子',
      src: `grid 2: x . . .
grid 1: x . x .
grid 0: x x x x
S: あ め り か`,
    },
  ];
  const TREE_EXAMPLES = [
    {
      title: 'フットと語の樹形',
      src: `# 葉に直接ことばを書けます
tree: [.ω [.F ア メ ] [.F リ カ ] ]`,
    },
    {
      title: '韻律階層 σ・F・ω',
      src: `tree: [.ω [.F [.σ ta ] [.σ ka ] ] [.F [.σ sa ] [.σ ki ] ] ]`,
    },
    {
      title: 'フットに入らない音節がある例',
      src: `# 1 行に樹形をいくつも並べられます。フットに入らない σ はそのまま書きます
tree: [.F σ σ ] σ [.F σ σ ]
S: a me ri ka ni`,
    },
    {
      title: '主要部に強勢の印を付けた韻律階層',
      src: `# 節点の名前の前の * で、その節点の上にアスタリスクを置きます
tree: [.*ω [.*F [.*σ ta ] [.σ ka ] ] [.F [.*σ sa ] [.σ ki ] ] ]`,
    },
    {
      title: 's/w の樹形',
      src: `# 葉の s と w は、下の層の要素に 1 つずつ対応します
tree: [ [.s s w ] [.w s w ] ]
S: ta ka sa ki`,
    },
    {
      title: '根を下に置く樹形',
      src: `S: Mis si ssip pi
tree-below: [ [.w s w ] [.s s w ] ]`,
    },
    byTitle('韻律範疇の樹形'),
    byTitle('樹形での代償延長'),
  ];
  const COMBO_EXAMPLES = ['格子と s/w の樹形 Liberman & Prince 式', '格子と声調層', '括弧つき範疇と声調の多重連結', '樹形の節点に音調をつなぐ'].map(byTitle);

  const VOWEL_EXAMPLES = [
    {
      title: 'IPA の母音図',
      src: `vowels: i y ɨ ʉ ɯ u ɪ ʏ ʊ e ø ɘ ɵ ɤ o ə ɛ œ ɜ ɞ ʌ ɔ æ ɐ a ɶ ɑ ɒ`,
    },
    {
      title: '東京方言の短母音',
      src: `option: ja
i: 狭 前舌 非円唇
e: 中 前舌 非円唇
a: 広 中舌 非円唇
o: 中 後舌 円唇
ɯ: 狭 準後舌 非円唇`,
    },
    {
      title: '補助記号と細かい調整',
      src: `# e̞ は下寄り、ɯ̟ は前寄り、ä は中舌寄り。h や b で少しずつ動かせます
option: fine ja
vowels: i e̞ ä o̞ ɯ̟
ɨ: 狭 中舌 非円唇 h+0.05 b-0.05
ʉ̞: 狭 中舌 円唇`,
    },
    {
      title: '連鎖推移の矢印',
      src: `# > は矢印、~> は破線の矢印、- は矢じりのない線
vowels: i e ɛ a u o ɔ ə
arrow: a > ɛ > e > i
arrow: ɔ > o > u
arrow: i ~> ə`,
    },
    {
      title: '中舌母音のある体系',
      src: `chart: rectangle
option: ja
vowels: i ɨ u e o a`,
    },
    {
      title: '三角形の図と 3 段の高さ',
      src: `chart: triangle
option: three
vowels: i u e o a`,
    },
    {
      title: 'フォルマント図',
      src: `chart: formant
# 母音: F1 F2 の順に Hz で。値は説明のための例です
i: 300 2300
e: 480 2000
a: 750 1300
o: 500 900
ɯ: 330 1400
arrow: i - e - a - o - ɯ`,
    },
  ];

  const TABLEAU_EXAMPLES = [
    {
      title: '基本のタブロー',
      src: `# 致命的な違反の ! と網かけ、☞ は自動で付きます
input: /pat/
constraints: *Coda >> Max >> Dep
cand: pat | * | |
cand: pa | | * |
cand: pa.tə | | | *`,
    },
    {
      title: '順位づけのない制約',
      src: `# , でつないだ制約は破線で区切られ、違反を合わせて比べます
input: /stap/
constraints: *Complex >> Anchor-IO, Contiguity-IO
cand: stap | * | |
cand: sap | | | *
cand: tap | | * |
cand: sə.tap | | | **`,
    },
    {
      title: '想定した勝者とずれたとき',
      src: `# intended に想定する勝者を書くと、実際に勝つ候補に ☹ が付きます
input: /pat/
constraints: *Coda >> Max >> Dep
cand: pat | * | |
cand: pa | | * |
cand: pa.tə | | | *
intended: b`,
    },
    {
      title: '調和文法 Harmonic Grammar',
      src: `# 重みを付けると、違反の重み付きの和 H で比べます
type: hg
input: /pakt/
constraints: Max, *Coda, *Complex
weights: 3 2 2
cand: pakt | | 1 | 1
cand: pak | 1 | 1 |
cand: pa | 2 | |`,
    },
    {
      title: '最大エントロピー MaxEnt',
      src: `# P は exp(−H) を合計で割った値。|| のあとは観察された頻度
type: maxent
input: /tab/
constraints: *VoicedCoda, Ident(voice)
weights: 2 1.5
cand: tab | 1 | || 0.4
cand: tap | | 1 || 0.6`,
    },
    {
      title: '比較タブロー W と L',
      src: `# 勝者と各敗者を比べ、勝者が有利な制約に W、不利な制約に L を付けます
type: comparative
input: /stap/
constraints: *Complex >> Anchor-IO >> Contiguity-IO
cand: stap | * | |
cand: sap | | | *
cand: tap | | * |
intended: b`,
    },
  ];


  // ------------------------------------------------------------ templates: 五十嵐 (2023) 日琉祖語四声仮説
  // Each class: syllables, tones, links in 後期日琉祖語, 甲種祖語 (語頭単調化), 乙種祖語 (低調遅延), and the shorthand forms.
  const SHISEI = {
    1: [
      { cls: 'H類', no: '1.1', gloss: '蚊', syl: ['\\*ka'], tones: 'H M', base: '1-1,2', sh: 'HM' },
      { cls: 'HL類', no: '1.2', gloss: '名', syl: ['\\*na'], tones: 'H L M', base: '1-1,2,3', sh: 'HLM' },
      { cls: 'L類', no: '1.3', gloss: '菜', syl: ['\\*na'], tones: 'L M', base: '1-1,2', sh: 'LM' },
      { cls: 'LH類', no: '1.3b', gloss: '歯', syl: ['\\*pa'], tones: 'L H M', base: '1-1,2,3', sh: 'LHM' },
    ],
    2: [
      { cls: 'H類', no: '2.1', gloss: '鷹', syl: ['\\*ta', 'ka'], tones: 'H M', base: '1-1 2-2', sh: 'H.M', kou: ['1-1 2-2', 'H.M'], otsu: ['1-1 2-2', 'H.M'] },
      { cls: 'HL類', no: '2.2', gloss: '川', syl: ['\\*ka', 'pa'], tones: 'H L M', base: '1-1,2 2-3', sh: 'HL.M', kou: ['1-1 2-2,3', 'H.LM'], otsu: ['1-1 2-2,3', 'H.LM'] },
      { cls: 'L類', no: '2.3', gloss: '山', syl: ['\\*ja', 'ma'], tones: 'L M', base: '1-1 2-2', sh: 'L.M', kou: ['1-1 2-2', 'L.M'], otsu: ['2-1,2', '∅.LM'] },
      { cls: 'LH類', no: '2.4/5', gloss: '鎌', syl: ['\\*ka', 'ma'], tones: 'L H M', base: '1-1,2 2-3', sh: 'LH.M', kou: ['1-1 2-2,3', 'L.HM'], otsu: ['1-1,2 2-3', 'LH.M'] },
    ],
    3: [
      { cls: 'H類', no: '3.1', gloss: '錨', syl: ['\\*i', 'ka', 'ri'], tones: 'H M', base: '1-1 3-2', sh: 'H.∅.M', kou: ['1-1 3-2', 'H.∅.M'], otsu: ['1-1 3-2', 'H.∅.M'] },
      { cls: 'HL-2類', no: '3.2', gloss: '二つ', syl: ['\\*pu', 'ta', 'tu'], tones: 'H L M', base: '1-1 2-1,2 3-3', sh: 'H.HL.M', kou: ['1-1 2-1 3-2,3', 'H.H.LM'], otsu: ['1-1 2-1 3-2,3', 'H.H.LM'] },
      { cls: 'L類', no: '3.4', gloss: '鋏', syl: ['\\*pa', 'sa', 'mi'], tones: 'L M', base: '1-1 3-2', sh: 'L.∅.M', kou: ['1-1 3-2', 'L.∅.M'], otsu: ['3-1,2', '∅.∅.LM'] },
      { cls: 'LH-2類', no: '3.5', gloss: '姿', syl: ['\\*su', 'ga', 'ta'], tones: 'L H M', base: '1-1 2-1,2 3-3', sh: 'L.LH.M', kou: ['1-1 2-1 3-2,3', 'L.L.HM'], otsu: ['1-1 2-1,2 3-3', 'L.LH.M'] },
      { cls: 'LH類', no: '3.6/7', gloss: '左', syl: ['\\*pi', 'da', 'ri'], tones: 'L H M', base: '1-1,2 3-3', sh: 'LH.∅.M', kou: ['1-1 2-2 3-3', 'L.H.M'], otsu: ['1-1,2 3-3', 'LH.∅.M'] },
    ],
  };

  function shiseiTemplate(n, withGrid) {
    const rows = SHISEI[n];
    const grid = (k) => (withGrid ? `grid: ${[2, ...Array(k - 1).fill(1)].join(' ')}\n` : '');
    const frame = (c, links, sh, extra) => `${grid(c.syl.length)}S: ${c.syl.join(' ')}\nT: ${c.tones}\nlink: ${links}\ngloss: ${extra || ''}/${sh}/`;
    const head = [
      `# 五十嵐陽介 (2023)「日琉祖語四声仮説」による ${n} 拍（${n} 音節）名詞`,
      n === 1
        ? '# 発表資料では 1 音節語は後期日琉祖語の形だけが示されています。変化を書き足すときは、各段の最後に > の行と次の図を加えてください'
        : '# 左から 甲種祖語 < 後期日琉祖語 > 乙種祖語。= は変化なし、< と > は変化あり',
      withGrid ? '# 格子の印は仮に初頭音節を強くしたものです。分析に合わせて書き換えてください' : '',
      '# 層 S は音節、層 T は声調。* は \\* と書きます',
      '# option: base=S で音節の層を基準に間隔をそろえます',
      'option: base=S',
    ].filter(Boolean).join('\n');
    // name each change once, on the first arrow that shows it
    const firstL = rows.findIndex((c) => c.kou && c.kou[1] !== c.sh);
    const firstR = rows.findIndex((c) => c.otsu && c.otsu[1] !== c.sh);
    const body = rows.map((c, i) => {
      const lab = `label: ${c.cls}（${c.no}）`;
      if (n === 1) return `${lab}\n${frame(c, c.base, c.sh, `「${c.gloss}」 `)}`;
      const left = c.kou[1] === c.sh ? '=' : '<';
      const right = c.otsu[1] === c.sh ? '=' : '>';
      const capL = i === firstL ? ' 語頭単調化' : '', capR = i === firstR ? ' 低調遅延' : '';
      return [
        lab,
        frame(c, c.kou[0], c.kou[1]),
        left + capL,
        frame(c, c.base, c.sh, `「${c.gloss}」 `),
        right + capR,
        frame(c, c.otsu[0], c.otsu[1]),
      ].join('\n');
    });
    return head + '\n' + body.join('\n---\n');
  }
  const SHISEI_TEMPLATES = [1, 2, 3].map((n) => ({ title: `${n} 拍名詞の成立過程`, src: shiseiTemplate(n, false), group: '五十嵐 (2023) のテンプレート' }));
  const SHISEI_GRID_TEMPLATES = [1, 2, 3].map((n) => ({ title: `${n} 拍名詞の成立過程と格子`, src: shiseiTemplate(n, true), group: '五十嵐 (2023) のテンプレート' }));

  AUTO_EXAMPLES.push(...SHISEI_TEMPLATES);
  GRID_EXAMPLES.push(...SHISEI_GRID_TEMPLATES);
  COMBO_EXAMPLES.push(...SHISEI_GRID_TEMPLATES);

  const MODES = {
    auto: { engine: window.Autoseg, examples: AUTO_EXAMPLES, combos: true, empty: '左の欄に層を書くと、ここに図が出ます。' },
    grid: { engine: window.Autoseg, examples: GRID_EXAMPLES, combos: true, empty: '左の欄に grid: の行と層を書くと、ここに格子が出ます。' },
    tree: { engine: window.Autoseg, examples: TREE_EXAMPLES, combos: true, empty: '左の欄に tree: の行を書くと、ここに樹形が出ます。' },
    vowel: { engine: window.Vowel, examples: VOWEL_EXAMPLES, empty: '左の欄に母音を書くと、ここに母音図が出ます。' },
    tableau: { engine: window.Tableau, examples: TABLEAU_EXAMPLES, empty: '左の欄に制約と候補を書くと、ここにタブローが出ます。' },
  };
  let mode = 'auto';
  const ORDER = ['auto', 'grid', 'tree', 'vowel', 'tableau'];
  const srcs = { auto: AUTO_EXAMPLES[0].src, grid: GRID_EXAMPLES[0].src, tree: TREE_EXAMPLES[0].src, vowel: VOWEL_EXAMPLES[0].src, tableau: TABLEAU_EXAMPLES[0].src };
  const isAuto = (m) => MODES[m].engine === window.Autoseg;

  const DEFAULTS = { latin: 'Charis SIL', ja: 'Noto Serif JP', size: 30, tier: 1.7, gap: 0.9, lw: 1.3, ink: '#1b1e23', transparent: false, scale: 4, embed: true };

  // ---------------------------------------------------------------- state

  const el = {
    src: $('#src'), preview: $('#preview'), notices: $('#notices'), status: $('#status'), sheet: $('#sheet'),
    latin: $('#opt-latin'), ja: $('#opt-ja'), size: $('#opt-size'), tier: $('#opt-tier'), gap: $('#opt-gap'), lw: $('#opt-lw'),
    ink: $('#opt-ink'), transparent: $('#opt-transparent'), scale: $('#opt-scale'), embed: $('#opt-embed'), examples: $('#examples'),
    combos: $('#opt-combos'),
  };

  for (const f of LATIN) el.latin.add(new Option(f.label || f.name, f.name));
  for (const f of JA) el.ja.add(new Option(f.label, f.name));
  function fillExamples() {
    while (el.examples.children.length > 1) el.examples.removeChild(el.examples.lastChild);
    const own = MODES[mode].examples;
    const withCombos = MODES[mode].combos && el.combos.checked;
    const groups = new Map();
    own.forEach((ex, i) => {
      const g = ex.group || (withCombos ? 'この種類の例' : '');
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(new Option(ex.title, 'own:' + i));
    });
    if (withCombos) groups.set('組み合わせた例', COMBO_EXAMPLES.map((ex, i) => new Option(ex.title, 'combo:' + i)));
    for (const [label, opts] of groups) {
      if (!label) { opts.forEach((op) => el.examples.appendChild(op)); continue; }
      const g = document.createElement('optgroup');
      g.label = label;
      opts.forEach((op) => g.appendChild(op));
      el.examples.appendChild(g);
    }
  }

  function familyOf(o) {
    const lat = LATIN.find((f) => f.name === o.latin) || LATIN[0];
    return `"${lat.name}", "${o.ja}", "${SYMBOLS_FONT}", ${lat.fallback}`;
  }

  function readOptions() {
    const o = {
      latin: el.latin.value, ja: el.ja.value,
      size: +el.size.value, tier: +el.tier.value, gap: +el.gap.value, lw: +el.lw.value,
      ink: el.ink.value, transparent: el.transparent.checked, scale: +el.scale.value, embed: el.embed.checked,
      combos: el.combos.checked,
    };
    o.family = familyOf(o);
    return o;
  }

  function writeOptions(o) {
    el.latin.value = o.latin; el.ja.value = o.ja;
    el.size.value = o.size; el.tier.value = o.tier; el.gap.value = o.gap; el.lw.value = o.lw;
    el.ink.value = o.ink; el.transparent.checked = !!o.transparent; el.scale.value = String(o.scale); el.embed.checked = o.embed !== false;
    el.combos.checked = !!o.combos;
    showOutputs();
  }

  function showOutputs() {
    $('#out-size').textContent = el.size.value + ' px';
    $('#out-tier').textContent = (+el.tier.value).toFixed(1);
    $('#out-gap').textContent = (+el.gap.value).toFixed(2);
    $('#out-lw').textContent = (+el.lw.value).toFixed(1) + ' px';
  }

  // share link / local storage
  const b64e = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const b64d = (s) => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));

  function loadInitial() {
    let state = null;
    if (location.hash.startsWith('#d=')) {
      try { state = JSON.parse(b64d(location.hash.slice(3))); } catch (e) { /* ignore broken link */ }
      history.replaceState(null, '', location.href.split('#')[0]);
    }
    if (!state) {
      try { state = JSON.parse(localStorage.getItem('phonologist') || 'null'); } catch (e) { state = null; }
    }
    writeOptions({ ...DEFAULTS, ...(state && state.o) });
    if (state && state.srcs) Object.assign(srcs, state.srcs);
    else if (state && typeof state.src === 'string') srcs.auto = state.src; // older saved state and links
    mode = state && MODES[state.mode] ? state.mode : 'auto';
    el.src.value = srcs[mode];
  }

  function save() {
    const { family, ...o } = readOptions();
    srcs[mode] = el.src.value;
    try { localStorage.setItem('phonologist', JSON.stringify({ mode, srcs, o })); } catch (e) { /* private mode */ }
  }

  function setMode(m, focus) {
    if (!MODES[m]) return;
    srcs[mode] = el.src.value;
    mode = m;
    el.src.value = srcs[mode];
    selected = null;
    document.body.dataset.mode = mode;
    document.querySelectorAll('.mode-tab').forEach((b) => {
      const on = b.dataset.mode === mode;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    fillExamples();
    render();
  }

  // ---------------------------------------------------------------- fonts

  const fontCSSURL = $('#font-css').href;
  let fontCSSText = null;

  async function ensureFonts(o, text) {
    const names = [o.latin, o.ja, SYMBOLS_FONT].filter((nm) => !(LATIN.find((f) => f.name === nm) || {}).system);
    const jobs = [];
    for (const nm of names) {
      jobs.push(document.fonts.load(`${o.size}px "${nm}"`, text));
      jobs.push(document.fonts.load(`italic ${o.size}px "${nm}"`, text));
    }
    await Promise.all(jobs.map((p) => p.catch(() => null)));
  }

  function rangeHits(range, cps) {
    for (const part of range.split(',')) {
      const p = part.trim().replace(/^U\+/i, '');
      let lo, hi;
      if (p.includes('-')) { const [a, b] = p.split('-'); lo = parseInt(a, 16); hi = parseInt(b, 16); }
      else if (p.includes('?')) { lo = parseInt(p.replace(/\?/g, '0'), 16); hi = parseInt(p.replace(/\?/g, 'F'), 16); }
      else { lo = hi = parseInt(p, 16); }
      for (const c of cps) if (c >= lo && c <= hi) return true;
    }
    return false;
  }

  const blobToDataURL = (b) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(b); });

  async function embeddedFontCSS(o, text, usesItalic) {
    if (!fontCSSText) fontCSSText = await fetch(fontCSSURL).then((r) => r.text());
    const cps = new Set([...text].map((c) => c.codePointAt(0)));
    const want = new Set([o.latin, o.ja, SYMBOLS_FONT]);
    const blocks = fontCSSText.match(/@font-face\s*\{[^}]*\}/g) || [];
    const picked = blocks.filter((b) => {
      const fam = (b.match(/font-family:\s*['"]([^'"]+)['"]/) || [])[1];
      if (!want.has(fam)) return false;
      const style = (b.match(/font-style:\s*(\w+)/) || [])[1];
      if (style === 'italic' && !usesItalic) return false;
      const ur = (b.match(/unicode-range:\s*([^;]+);/) || [])[1];
      return !ur || rangeHits(ur, cps);
    });
    const out = [];
    for (const b of picked) {
      const url = (b.match(/url\(([^)]+)\)/) || [])[1];
      if (!url) continue;
      const data = await fetch(url.replace(/['"]/g, '')).then((r) => r.blob()).then(blobToDataURL);
      out.push(b.replace(/url\([^)]+\)/, `url(${data})`));
    }
    return out.join('\n');
  }

  // ---------------------------------------------------------------- render

  let current = null; // { parsed, lay, o }
  let selected = null; // { f, t, i }
  let multi = []; // hits picked by dragging a box over the figure
  let renderSeq = 0;

  async function render() {
    const seq = ++renderSeq;
    const o = readOptions();
    const E = MODES[mode].engine;
    const parsed = E.parse(el.src.value);
    await ensureFonts(o, E.textOf(parsed));
    if (seq !== renderSeq) return;
    const lay = E.layout(parsed, o);
    current = { parsed, lay, o, mode };

    if (selected && isAuto(mode)) {
      const f = parsed.frames[selected.f];
      if (!f || !f.tiers[selected.t] || !f.tiers[selected.t].elems[selected.i]) selected = null;
    }

    multi = [];
    showSelBar();
    if (editing) return; // keep the text box while a label is being edited
    if (lay.empty) {
      el.preview.innerHTML = `<p class="empty">${MODES[mode].empty}</p>`;
    } else {
      el.preview.innerHTML = A.toSVG(lay, o, { hits: true, noBackground: true });
      markSelection();
    }
    el.sheet.classList.toggle('transparent', o.transparent);
    showNotices(parsed);
    save();
  }

  function showNotices(parsed) {
    const msgs = parsed.errors.map((m) => ({ kind: 'error', m }));
    (parsed.frames || []).forEach((f) => {
      for (const [p, q] of A.crossings(f)) {
        const nm = (l) => `${f.tiers[l.ta].name}${l.ia + 1}–${f.tiers[l.tb].name}${l.ib + 1}`;
        msgs.push({ kind: 'note', m: `${nm(p)} と ${nm(q)} の連結線が交差しています。` });
      }
    });
    const offers = isAuto(mode) ? missingRows(parsed).filter((x) => !keptAsIs.has(x.id)) : [];
    const escH = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    el.notices.innerHTML = msgs.map((x) => `<p class="${x.kind}">${escH(x.m)}</p>`).join('')
      + offers.map((x, k) => `<p class="offer">${escH(x.m)} <button type="button" class="quiet small-btn" data-offer="${k}">ほかの図にも入れる</button> <button type="button" class="quiet small-btn" data-keep="${k}">このままにする</button></p>`).join('');
    el.notices.querySelectorAll('[data-offer]').forEach((b) => b.addEventListener('click', () => addRow(offers[+b.dataset.offer])));
    el.notices.querySelectorAll('[data-keep]').forEach((b) => b.addEventListener('click', () => { keptAsIs.add(offers[+b.dataset.keep].id); showNotices(current.parsed); }));
  }

  // ---- a tier (or grid, or tree) written in only some of the forms set side by side
  // Each one can be copied into the forms that lack it, at the same place among their rows.
  function rowKeys(f) {
    const keys = [];
    const add = (key, name, lines) => {
      const k = keys.find((x) => x.key === key);
      if (k) k.lines.push(...lines); else keys.push({ key, name, lines: [...lines] });
    };
    for (const r of f.rows) {
      if (r.kind === 'tier' && !r.tier.fromLeaves) add('t:' + r.tier.name, `「${r.tier.name}」の段`, [r.tier.line]);
      else if (r.kind === 'grid') add('grid', '格子', r.rows.map((x) => x.line));
      else if (r.kind === 'tree') add('tree', '樹形', [r.line]);
    }
    return keys;
  }
  const keptAsIs = new Set();
  function missingRows(parsed) {
    const frames = parsed.frames || [];
    const rows = [];
    frames.forEach((f, k) => { if (k === 0 || f.newRow) rows.push([]); rows[rows.length - 1].push(k); });
    const out = [];
    for (const row of rows) {
      if (row.length < 2) continue;
      const keysOf = row.map((k) => rowKeys(frames[k]));
      const seen = [];
      keysOf.forEach((ks) => ks.forEach((x) => { if (!seen.includes(x.key)) seen.push(x.key); }));
      for (const key of seen) {
        const lack = row.filter((k, j) => !keysOf[j].some((x) => x.key === key));
        if (!lack.length) continue;
        // copy from the nearest form that has it
        const fromJ = keysOf.findIndex((ks) => ks.some((x) => x.key === key));
        const from = keysOf[fromJ].find((x) => x.key === key);
        const order = keysOf[fromJ].map((x) => x.key);
        const names = lack.map((k) => frames[k].label || `${k + 1} 番目の図`).join('、');
        out.push({ id: `${key}@${row[0]}:${lack.join(',')}`, m: `${from.name}は ${names} にありません。`, key, from, order, lack, keysOf: lack.map((k) => keysOf[row.indexOf(k)]) });
      }
    }
    return out;
  }
  function addRow(x) {
    const L = el.src.value.split(/\r?\n/);
    const text = x.from.lines.map((i) => L[i]);
    const at = x.order.indexOf(x.key);
    const frames = current.parsed.frames;
    // insert from the bottom up, so earlier line numbers stay right
    const plan = x.lack.map((k, j) => {
      const ks = x.keysOf[j];
      const before = x.order.slice(0, at).reverse().map((key) => ks.find((y) => y.key === key)).find(Boolean);
      const after = x.order.slice(at + 1).map((key) => ks.find((y) => y.key === key)).find(Boolean);
      let pos;
      if (before) pos = Math.max(...before.lines) + 1;
      else if (after) pos = Math.min(...after.lines);
      else pos = frames[k].lastLine + 1;
      return pos;
    }).sort((a, b) => b - a);
    for (const pos of plan) L.splice(pos, 0, ...text);
    el.src.value = L.join('\n');
    render();
    flash(`${x.from.name}をほかの図にも入れました。中身は写したものなので、必要なら書き換えてください。`);
  }

  // ---------------------------------------------------------------- editing on the figure
  // Every edit is written back into the text, which stays the one source of the figure.

  const hitOf = (target) => {
    const r = target && target.closest ? target.closest('.hit') : null;
    return r && current ? { r, h: current.lay.hits[+r.dataset.h] } : null;
  };
  const kindOf = (h) => h.kind || 'el';
  const elemOf = (h) => {
    const f = current.parsed.frames[h.f];
    return f && f.tiers[h.t] ? f.tiers[h.t].elems[h.i] : null;
  };

  function markSelection() {
    el.preview.querySelectorAll('.hit.selected').forEach((r) => r.classList.remove('selected'));
    if (!current) return;
    for (const k of multi) { const r = el.preview.querySelector(`.hit[data-h="${k}"]`); if (r) r.classList.add('selected'); }
    if (!selected) return;
    const k = current.lay.hits.findIndex((h) => kindOf(h) === 'el' && h.f === selected.f && h.t === selected.t && h.i === selected.i);
    const r = k >= 0 ? el.preview.querySelector(`.hit[data-h="${k}"]`) : null;
    if (r) r.classList.add('selected');
  }

  const svgPoint = (ev) => {
    const svg = el.preview.querySelector('svg');
    const rc = svg.getBoundingClientRect();
    const k = rc.width / current.lay.width;
    return { x: (ev.clientX - rc.left) / k, y: (ev.clientY - rc.top) / k, k };
  };

  let pending = false;
  const renderSoon = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; render(); });
  };

  // ---- association diagrams, grids, trees: links, nudges, text
  // two clicks on elements of different tiers join them with a solid line; clicking a line changes its kind
  function clickElement(hit) {
    if (!selected || selected.f !== hit.f || selected.t === hit.t) {
      selected = (selected && selected.f === hit.f && selected.t === hit.t && selected.i === hit.i) ? null : hit;
      markSelection();
      return;
    }
    let a = selected, b = hit;
    if (a.t > b.t) [a, b] = [b, a];
    selected = null;
    const f = current.parsed.frames[hit.f];
    const exists = f.links.some((l) => l.ta === a.t && l.ia === a.i && l.tb === b.t && l.ib === b.i);
    if (exists) { markSelection(); flash('もうつながっています。線をクリックすると種類が変わります。'); return; }
    f.links.push({ ta: a.t, ia: a.i, tb: b.t, ib: b.i, style: '-' });
    rewriteLinks(f);
    render();
  }

  const LINE_CYCLE = ['-', '~', '.', 'x', null];
  const LINE_NAMES = { '-': '実線', '~': '破線', '.': '点線', x: '切断', null: 'なし' };
  function clickLine(h) {
    const f = current.parsed.frames[h.f];
    const list = h.kind === 'link' ? f.links : f.nodeLinks;
    const k = h.kind === 'link' ? h.li : h.ni;
    const l = list[k];
    if (!l) return;
    const next = LINE_CYCLE[(LINE_CYCLE.indexOf(l.style) + 1) % LINE_CYCLE.length];
    if (next) l.style = next; else list.splice(k, 1);
    rewriteLinks(f);
    render();
    flash(`線を${LINE_NAMES[next]}にしました。`);
  }

  const stripDx = (tok) => tok.replace(/@[+-]?\d*\.?\d+$/, '');
  const fmtDx = (dx) => { const r = Math.round(dx * 100) / 100; return Math.abs(r) < 0.01 ? '' : '@' + (r > 0 ? '+' : '') + r; };

  // ---- vowel charts: write a dragged vowel's position into its own line
  function placeVowel(sym, pos) {
    const P = window.Vowel.parse(el.src.value).P;
    const v = P.byKey.get(sym);
    if (!v) return;
    const lines = el.src.value.split(/\r?\n/);
    const ja = P.opts.has('ja');
    let body;
    if (pos.f1 !== undefined) body = `${pos.f1} ${pos.f2}`;
    else {
      body = `${pos.h.toFixed(3)} ${pos.b.toFixed(3)}`;
      if (v.r !== undefined) body += ' ' + (v.r ? (ja ? '円唇' : 'rounded') : (ja ? '非円唇' : 'unrounded'));
    }
    if (v.line !== undefined) {
      const key = lines[v.line].match(/^(\s*[^:：]+?\s*[:：]\s?)/)[1];
      lines[v.line] = key + body;
    } else if (v.listLine !== undefined) {
      const L = lines[v.listLine];
      const m = L.match(/^(\s*[^:：]+?\s*[:：]\s?)(.*)$/);
      const rest = m[2].split(/(\s+)/).filter((t) => t !== sym).join('').replace(/\s{2,}/g, ' ').trim();
      lines[v.listLine] = m[1] + rest;
      lines.splice(v.listLine + 1, 0, `${sym}: ${body}`);
    }
    el.src.value = lines.join('\n');
  }

  // ---- tableaux: add or take away a violation, choose the intended winner
  function changeViolation(c, j, delta) {
    const T = window.Tableau.parse(el.src.value).T;
    const cand = T.cands[c];
    if (!cand) return;
    const lines = el.src.value.split(/\r?\n/);
    const m = lines[cand.line].match(/^(\s*[^:：|]+?\s*[:：]\s?)(.*)$/);
    const [main, obs] = m[2].split('||');
    const cells = main.split('|');
    while (cells.length < T.cons.length + 1) cells.push(' ');
    const raw = cells[j + 1].trim();
    const n = Math.max(0, cand.cells[j].n + delta);
    const digits = /^\d+$/.test(raw) || T.opts.has('numbers') || T.type === 'hg' || T.type === 'maxent';
    const t = n === 0 ? '' : digits ? String(n) : '*'.repeat(n);
    cells[j + 1] = ` ${t} `;
    lines[cand.line] = m[1] + cells.map((x, k) => (k === 0 ? x.trimEnd() + ' ' : x)).join('|').replace(/ +$/, '') + (obs !== undefined ? ' ||' + obs : '');
    el.src.value = lines.join('\n');
  }
  function setIntended(c) {
    const lines = el.src.value.split(/\r?\n/);
    const letter = String.fromCharCode(97 + c);
    const k = lines.findIndex((l) => /^\s*(intended|winner|勝者)\s*[:：]/i.test(l));
    if (k >= 0) {
      const same = lines[k].replace(/^[^:：]*[:：]/, '').trim().toLowerCase() === letter;
      if (same) lines.splice(k, 1); else lines[k] = `intended: ${letter}`;
    } else lines.push(`intended: ${letter}`);
    el.src.value = lines.join('\n');
  }

  // ---- pointer handling: a press that does not move is a click; one that moves is a drag
  let drag = null;
  let clickTimer = null;
  el.preview.addEventListener('pointerdown', (ev) => {
    if (!current || ev.button !== 0 || editing) return;
    const hit = hitOf(ev.target);
    if (!hit) return;
    const h = hit.h, kind = kindOf(h);
    drag = { kind, h, x0: ev.clientX, y0: ev.clientY, moved: false, shift: ev.shiftKey };
    if (kind === 'el') {
      const e = elemOf(h);
      if (e && e.src) {
        const lines = el.src.value.split(/\r?\n/);
        const tok = lines[e.src.line].slice(e.src.start, e.src.end);
        Object.assign(drag, { lines, line: e.src.line, start: e.src.start, end: e.src.end, base: stripDx(tok), dx0: e.dx || 0, k: svgPoint(ev).k });
      }
    }
    el.preview.setPointerCapture(ev.pointerId);
    ev.preventDefault();
  });

  el.preview.addEventListener('pointermove', (ev) => {
    if (!drag) return;
    const dist = Math.hypot(ev.clientX - drag.x0, ev.clientY - drag.y0);
    if (!drag.moved && dist < 4) return;
    drag.moved = true;
    if (drag.kind === 'el' && drag.lines) {
      const dx = drag.dx0 + (ev.clientX - drag.x0) / drag.k / current.o.size;
      const lines = drag.lines.slice();
      const L = lines[drag.line];
      lines[drag.line] = L.slice(0, drag.start) + drag.base + fmtDx(dx) + L.slice(drag.end);
      el.src.value = lines.join('\n');
      renderSoon();
    } else if (drag.kind === 'vowel') {
      const p = svgPoint(ev);
      placeVowel(drag.h.sym, window.Vowel.invert(current.lay, p.x, p.y));
      renderSoon();
    }
  });

  const endDrag = (ev) => {
    if (!drag) return;
    const d = drag;
    drag = null;
    if (d.moved) { flash(d.kind === 'vowel' ? '母音の位置を書き換えました。' : '位置の補正を書き込みました。'); return; }
    // wait a moment before acting on a click: the second press of a double click cancels it
    const later = (fn) => {
      if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; return; }
      clickTimer = setTimeout(() => { clickTimer = null; fn(); }, 240);
    };
    if (d.kind === 'el') { const hit = { f: d.h.f, t: d.h.t, i: d.h.i }; later(() => clickElement(hit)); }
    else if (d.kind === 'link' || d.kind === 'nlink') clickLine(d.h);
    else if (d.kind === 'cell') { changeViolation(d.h.c, d.h.j, d.shift ? -1 : 1); render(); }
    else if (d.kind === 'cand') later(() => { setIntended(d.h.c); render(); });
  };
  el.preview.addEventListener('pointerup', endDrag);
  el.preview.addEventListener('pointercancel', () => { drag = null; });

  // right click on a tableau cell takes a violation away
  el.preview.addEventListener('contextmenu', (ev) => {
    const hit = hitOf(ev.target);
    if (!hit || kindOf(hit.h) !== 'cell') return;
    ev.preventDefault();
    changeViolation(hit.h.c, hit.h.j, -1);
    render();
  });

  // double click an element, a label, a gloss, a caption, a node name … to change its text in place
  let editing = null;
  function sourceOf(h) {
    if (kindOf(h) === 'el') {
      const e = elemOf(h);
      return e && e.src ? { ...e.src, element: true } : null;
    }
    return h.src || null;
  }
  el.preview.addEventListener('dblclick', (ev) => {
    // pointer capture sends the event to the preview itself, so look up what is under the pointer
    const under = document.elementsFromPoint(ev.clientX, ev.clientY).find((n) => n.classList && n.classList.contains('hit') && !n.classList.contains('hit-link'));
    const hit = hitOf(under);
    if (!hit) return;
    const src = sourceOf(hit.h);
    if (!src) return;
    if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
    const lines = el.src.value.split(/\r?\n/);
    const tok = lines[src.line].slice(src.start, src.end);
    const base = src.element ? stripDx(tok) : tok, tail = tok.slice(base.length);
    const rc = hit.r.getBoundingClientRect(), pc = el.preview.getBoundingClientRect();
    const input = document.createElement('input');
    input.className = 'inline-edit';
    input.value = base;
    input.setAttribute('aria-label', '文字を直す');
    input.style.left = `${rc.left - pc.left + rc.width / 2}px`;
    input.style.top = `${rc.top - pc.top + rc.height / 2}px`;
    input.size = Math.max(6, base.length + 2);
    el.preview.appendChild(input);
    editing = input;
    selected = null;
    input.focus(); input.select();
    const finish = (commit) => {
      if (!editing) return;
      editing = null;
      let v = input.value.trim();
      input.remove();
      if (commit && v !== base && (v || !src.element)) {
        if (src.element) v = v.replace(/\s+/g, '_');
        if (src.token) v = v.replace(/\s+/g, '');
        if (src.start === src.end && v) v = ' ' + v; // a new caption after an arrow
        const L = el.src.value.split(/\r?\n/);
        const line = L[src.line];
        L[src.line] = line.slice(0, src.start) + v + tail + line.slice(src.end);
        el.src.value = L.join('\n');
        flash('文字を書き換えました。');
      }
      render();
    };
    input.addEventListener('keydown', (k) => {
      if (k.key === 'Enter') { k.preventDefault(); finish(true); }
      if (k.key === 'Escape') { k.preventDefault(); finish(false); }
    });
    input.addEventListener('blur', () => finish(true));
  });

  function rewriteLinks(f) {
    const lines = el.src.value.split(/\r?\n/);
    const remove = new Set(f.linkLines.map((l) => l.line));
    const insertAt = f.linkLines.length ? f.linkLines[0].line : Math.max(...f.tiers.map((t) => t.line)) + 1;
    const fresh = A.serializeLinks(f);
    const out = [];
    lines.forEach((l, i) => {
      if (i === insertAt) out.push(...fresh);
      if (!remove.has(i)) out.push(l);
    });
    if (insertAt >= lines.length) out.push(...fresh);
    el.src.value = out.join('\n');
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (selected || multi.length)) { selected = null; multi = []; markSelection(); showSelBar(); }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '');
    if ((e.key === 'Delete' || e.key === 'Backspace') && !typing && !editing) {
      if (!multi.length && selected && current) {
        const k = current.lay.hits.findIndex((h) => kindOf(h) === 'el' && h.f === selected.f && h.t === selected.t && h.i === selected.i);
        if (k >= 0) multi = [k];
      }
      if (multi.length) { e.preventDefault(); deleteSelection(); }
    }
  });

  // ---- drag a box over the figure to pick several things, then delete them
  const BOXABLE = new Set(['el', 'link', 'nlink', 'text', 'vowel']);
  let marquee = null;
  const selBar = document.createElement('div');
  selBar.className = 'sel-bar';
  selBar.hidden = true;
  selBar.innerHTML = '<span></span> <button type="button" class="small-btn">消す</button> <button type="button" class="quiet small-btn">選択をやめる</button>';
  el.sheet.appendChild(selBar);
  selBar.querySelectorAll('button')[0].addEventListener('click', () => deleteSelection());
  selBar.querySelectorAll('button')[1].addEventListener('click', () => { multi = []; markSelection(); showSelBar(); });
  function showSelBar() {
    selBar.hidden = !multi.length;
    if (multi.length) selBar.querySelector('span').textContent = `${multi.length} 個を選んでいます。Delete キーでも消せます。`;
  }

  el.sheet.addEventListener('pointerdown', (ev) => {
    if (!current || ev.button !== 0 || editing || drag) return;
    if (ev.target.closest && (ev.target.closest('.hit') || ev.target.closest('.sel-bar') || ev.target.closest('input'))) return;
    if (!(isAuto(current.mode) || current.mode === 'vowel') || !el.preview.querySelector('svg')) return;
    const sc = el.sheet.getBoundingClientRect();
    // leave the text box, so that Delete acts on the figure
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    const box = document.createElement('div');
    box.className = 'marquee';
    el.sheet.appendChild(box);
    marquee = { x0: ev.clientX, y0: ev.clientY, sc, box, add: ev.shiftKey };
    el.sheet.setPointerCapture(ev.pointerId);
    ev.preventDefault();
  });
  el.sheet.addEventListener('pointermove', (ev) => {
    if (!marquee) return;
    const m = marquee;
    const x = Math.min(m.x0, ev.clientX), y = Math.min(m.y0, ev.clientY);
    Object.assign(m.box.style, {
      left: `${x - m.sc.left + el.sheet.scrollLeft}px`, top: `${y - m.sc.top + el.sheet.scrollTop}px`,
      width: `${Math.abs(ev.clientX - m.x0)}px`, height: `${Math.abs(ev.clientY - m.y0)}px`,
    });
  });
  const endMarquee = (ev) => {
    if (!marquee) return;
    const m = marquee;
    marquee = null;
    m.box.remove();
    if (!m.add) multi = [];
    selected = null;
    if (Math.hypot(ev.clientX - m.x0, ev.clientY - m.y0) >= 4) {
      const a = svgPoint({ clientX: Math.min(m.x0, ev.clientX), clientY: Math.min(m.y0, ev.clientY) });
      const b = svgPoint({ clientX: Math.max(m.x0, ev.clientX), clientY: Math.max(m.y0, ev.clientY) });
      const inBox = (x, y) => x >= a.x && x <= b.x && y >= a.y && y <= b.y;
      current.lay.hits.forEach((h, k) => {
        const kind = kindOf(h);
        if (!BOXABLE.has(kind) || multi.includes(k)) return;
        let ok;
        if (kind === 'link' || kind === 'nlink') {
          // a line is picked when any part of it falls inside the box
          ok = false;
          for (let t = 0; t <= 1.0001 && !ok; t += 0.1) ok = inBox(h.x + h.lx1 + (h.lx2 - h.lx1) * t, h.y + h.ly1 + (h.ly2 - h.ly1) * t);
        } else ok = h.x < b.x && h.x + h.w > a.x && h.y < b.y && h.y + h.h > a.y;
        if (ok) multi.push(k);
      });
    }
    markSelection();
    showSelBar();
  };
  el.sheet.addEventListener('pointerup', endMarquee);
  el.sheet.addEventListener('pointercancel', () => { if (marquee) { marquee.box.remove(); marquee = null; } });

  function deleteSelection() {
    if (!current || !multi.length) return;
    const hs = multi.map((k) => current.lay.hits[k]).filter(Boolean);
    const L = el.src.value.split(/\r?\n/);
    const cuts = new Map(); // line -> [{start, end}]
    const cut = (line, start, end) => { if (!cuts.has(line)) cuts.set(line, []); cuts.get(line).push({ start, end }); };
    const drop = new Set();
    const rewrite = new Map(); // line -> new text (may hold several lines)
    if (current.mode === 'vowel') deleteVowels(hs, L, drop, rewrite);
    else {
      const P = current.parsed;
      const gone = new Map(); // frame -> Set "t:i"
      const touched = new Set();
      const mark = (fi) => { if (!gone.has(fi)) gone.set(fi, new Set()); touched.add(fi); return gone.get(fi); };
      for (const h of hs) {
        const kind = kindOf(h), f = P.frames[h.f];
        if (kind === 'el') {
          const e = elemOf(h);
          if (!e || !e.src) continue;
          mark(h.f).add(`${h.t}:${h.i}`);
          cut(e.src.line, e.src.start, e.src.end);
        } else if (kind === 'link') { mark(h.f); f.links[h.li].dead = true; }
        else if (kind === 'nlink') { mark(h.f); f.nodeLinks[h.ni].dead = true; }
        else if (kind === 'text' && h.src) {
          const s0 = h.src, line = L[s0.line];
          if (s0.caption) cut(s0.line, s0.start, s0.end);
          else if (s0.token) cut(s0.line, line[s0.start - 1] === '.' ? s0.start - 1 : s0.start, s0.end);
          else drop.add(s0.line); // a label, a gloss, a form: the whole line goes
        }
      }
      for (const fi of touched) {
        const f = P.frames[fi], g = gone.get(fi);
        const before = (t, i) => { let c = 0; for (const key of g) { const [tt, ii] = key.split(':').map(Number); if (tt === t && ii < i) c++; } return c; };
        const keep = (t, i) => !g.has(`${t}:${i}`);
        f.links = f.links.filter((l) => !l.dead && keep(l.ta, l.ia) && keep(l.tb, l.ib))
          .map((l) => ({ ...l, ia: l.ia - before(l.ta, l.ia), ib: l.ib - before(l.tb, l.ib) }));
        f.nodeLinks = f.nodeLinks.filter((l) => !l.dead && keep(l.ta, l.ia)).map((l) => ({ ...l, ia: l.ia - before(l.ta, l.ia) }));
        // a tier with nothing left goes away
        f.tiers.forEach((t, ti) => { if (!t.fromLeaves && t.elems.length && t.elems.every((_, i) => !keep(ti, i))) drop.add(t.line); });
        const fresh = A.serializeLinks(f);
        if (f.linkLines.length) {
          f.linkLines.forEach((l, k) => { if (k === 0 && fresh.length) rewrite.set(l.line, fresh.join('\n')); else drop.add(l.line); });
        } else if (fresh.length) {
          const at = Math.max(...f.tiers.filter((t) => !t.fromLeaves).map((t) => t.line));
          rewrite.set(at, (rewrite.get(at) || L[at]) + '\n' + fresh.join('\n'));
        }
      }
    }
    for (const [line, cs] of cuts) {
      let t = L[line];
      for (const c of cs.sort((p, q) => q.start - p.start)) t = t.slice(0, c.start) + t.slice(c.end);
      L[line] = t.replace(/(\S) {2,}(?=\S)/g, '$1 ').replace(/\s+$/, '');
    }
    for (const [line, t] of rewrite) if (!drop.has(line)) L[line] = t;
    const out = L.filter((_, i) => !drop.has(i));
    const n = hs.length;
    el.src.value = out.join('\n');
    multi = [];
    selected = null;
    render();
    flash(`${n} 個を消しました。`);
  }

  function deleteVowels(hs, L, drop, rewrite) {
    const P = current.parsed.P, U = window.PhonoKit.unesc;
    const syms = new Set(hs.filter((h) => h.kind === 'vowel').map((h) => h.sym));
    const lists = new Set();
    for (const v of P.vowels) {
      if (!syms.has(v.sym)) continue;
      if (v.line !== undefined) drop.add(v.line);
      if (v.listLine !== undefined) lists.add(v.listLine);
    }
    for (const h of hs) if (h.kind === 'text' && h.src) drop.add(h.src.line);
    const keyOf = (line) => line.match(/^\s*[^:：]+?\s*[:：]\s?/)[0];
    for (const i of lists) {
      const head = keyOf(L[i]);
      const rest = L[i].slice(head.length).split(/\s+/).filter((w) => w && !syms.has(U(w)));
      if (rest.length) L[i] = head + rest.join(' '); else drop.add(i);
    }
    const SIGN = { arrow: '>', dash: '~>', line: '-' };
    const byLine = new Map();
    for (const a of P.arrows) { if (!byLine.has(a.line)) byLine.set(a.line, []); byLine.get(a.line).push(a); }
    for (const [i, as] of byLine) {
      if (!as.some((a) => syms.has(a.from) || syms.has(a.to))) continue;
      const rest = as.filter((a) => !syms.has(a.from) && !syms.has(a.to));
      // arrows on one line form a chain (a > e > i); a broken chain goes on separate lines
      const chains = [];
      for (const a of rest) {
        const c = chains[chains.length - 1];
        if (c && c.to === a.from) { c.text += ` ${SIGN[a.kind]} ${a.to}`; c.to = a.to; }
        else chains.push({ text: `${a.from} ${SIGN[a.kind]} ${a.to}`, to: a.to });
      }
      if (rest.length) rewrite.set(i, chains.map((c) => keyOf(L[i]) + c.text).join('\n'));
      else drop.add(i);
    }
  }

  // ---------------------------------------------------------------- export

  function flash(msg) {
    el.status.textContent = msg;
    clearTimeout(flash.t);
    flash.t = setTimeout(() => { el.status.textContent = ''; }, 4000);
  }

  function download(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  function baseName() {
    if (current && current.mode === 'vowel') return 'phonologist-vowels';
    if (current && current.mode === 'tableau') {
      const t = (current.parsed.T.input || 'tableau').replace(/[\\/:*?"<>|\s]+/g, '').slice(0, 24);
      return 'phonologist-tableau-' + (t || 'tableau');
    }
    const f = current && current.parsed.frames.find((x) => x.tiers.length);
    const t = f && f.tiers[f.tiers.length - 1].elems.map((e) => e.text).join('');
    const clean = (t || 'diagram').replace(/[\\/:*?"<>|\s]+/g, '').slice(0, 24);
    return 'phonologist-' + (clean || 'diagram');
  }

  async function pngBlob() {
    await render();
    if (!current || current.lay.empty) throw new Error('図がありません。');
    const c = A.toCanvas(current.lay, current.o, current.o.scale);
    return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('PNG を作れませんでした。'))), 'image/png'));
  }

  $('#dl-png').addEventListener('click', async () => {
    try { download(await pngBlob(), baseName() + '.png'); flash('PNG を保存しました。'); }
    catch (e) { flash(e.message); }
  });

  $('#copy-png').addEventListener('click', async () => {
    try {
      const blob = await pngBlob();
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      flash('PNG をクリップボードにコピーしました。');
    } catch (e) {
      flash('このブラウザでは画像をコピーできませんでした。PNG を保存してお使いください。');
    }
  });

  $('#dl-svg').addEventListener('click', async () => {
    await render();
    if (!current || current.lay.empty) { flash('図がありません。'); return; }
    const { lay, o, parsed } = current;
    let fontCSS = '';
    const lat = LATIN.find((f) => f.name === o.latin) || {};
    if (o.embed) {
      try {
        const usesItalic = lay.items.some((it) => it.runs && it.runs.some((r) => r.italic));
        flash('フォントを埋め込んでいます…');
        fontCSS = await embeddedFontCSS(o, MODES[current.mode].engine.textOf(parsed), usesItalic);
      } catch (e) {
        flash('フォントを埋め込めなかったため、フォント名だけを指定して保存しました。');
      }
    }
    const svg = '<?xml version="1.0" encoding="UTF-8"?>\n' + A.toSVG(lay, o, { fontCSS });
    download(new Blob([svg], { type: 'image/svg+xml' }), baseName() + '.svg');
    flash(o.embed && fontCSS ? 'SVG を保存しました。' + (lat.system ? ' 端末のフォントは埋め込んでいません。' : '') : 'SVG を保存しました。');
  });

  $('#copy-link').addEventListener('click', async () => {
    const { family, ...o } = readOptions();
    srcs[mode] = el.src.value;
    const url = location.href.split('#')[0] + '#d=' + b64e(JSON.stringify({ mode, srcs: { [mode]: el.src.value }, o }));
    history.replaceState(null, '', url);
    try { await navigator.clipboard.writeText(url); flash('この図を開くリンクをコピーしました。'); }
    catch (e) { flash('リンクをアドレス欄に入れました。そこからコピーしてください。'); }
  });

  // ---------------------------------------------------------------- wiring

  let timer;
  el.src.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(render, 120); });
  el.combos.addEventListener('change', () => { fillExamples(); save(); });
  const wideBtn = $('#wide');
  wideBtn.addEventListener('click', () => {
    const on = document.body.classList.toggle('wide-editor');
    wideBtn.textContent = on ? '入力欄を戻す' : '入力欄を広げる';
    wideBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    try { localStorage.setItem('phonologist-wide', on ? '1' : ''); } catch (e) { /* private mode */ }
    if (on) el.src.focus();
  });
  try { if (localStorage.getItem('phonologist-wide')) wideBtn.click(); } catch (e) { /* private mode */ }
  for (const k of ['latin', 'ja', 'size', 'tier', 'gap', 'lw', 'ink', 'transparent', 'scale', 'embed']) {
    el[k].addEventListener('input', () => { showOutputs(); render(); });
  }
  el.examples.addEventListener('change', () => {
    const [kind, k] = el.examples.value.split(':');
    const ex = (kind === 'combo' ? COMBO_EXAMPLES : MODES[mode].examples)[+k];
    if (ex) { el.src.value = ex.src; selected = null; render(); }
    el.examples.value = '';
  });

  // logo: the site name drawn by the engine itself
  async function drawLogo() {
    const o = { ...DEFAULTS, latin: 'Charis SIL', ja: 'Noto Serif JP', size: 22, tier: 1.15, gap: 0.12, lw: 1.4, ink: '#1b1e23', transparent: true };
    o.family = familyOf(o);
    const parsed = A.parse('T: L H L\nS: pho no lo gist\nlink: 1-1 2-2 2~3 3-4');
    await ensureFonts(o, 'phonologistHL');
    const lay = A.layout(parsed, o);
    $('#logo').innerHTML = A.toSVG(lay, o, { lineColor: '#2d4a9c', noBackground: true });
  }

  document.querySelectorAll('.mode-tab').forEach((b) => {
    b.addEventListener('click', () => setMode(b.dataset.mode));
    b.addEventListener('keydown', (e) => {
      const k = ORDER.indexOf(mode), n = ORDER.length;
      if (e.key === 'ArrowRight') { e.preventDefault(); setMode(ORDER[(k + 1) % n], true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); setMode(ORDER[(k + n - 1) % n], true); }
    });
  });

  loadInitial();
  setMode(mode);
  drawLogo();
  document.fonts.ready.then(() => { render(); drawLogo(); });
})();
