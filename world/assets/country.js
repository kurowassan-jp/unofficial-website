/* ===== 国ごとのページ 共通スクリプト =====
   各 HTML の中にある window.COUNTRY の内容から、ページ全体を組み立てます。
   スクロール量に合わせて動画の再生位置を動かし、紹介カードを順番に出します。 */

/* fallback：その国の動画・画像（video/◯◯.mp4・img/◯◯.jpg）がまだ無いときに、代わりに使う国。
   正しい名前のファイルを置けば、自動でそちらが使われます（ここを書きかえる必要はありません）。 */
const ALL = [
  { id:"korea",       ja:"韓国",         en:"KOREA",       code:"KPO", fallback:"switzerland" },
  { id:"kenya",       ja:"ケニア",       en:"KENYA",       code:"NBO" },
  { id:"switzerland", ja:"スイス",       en:"SWITZERLAND", code:"ZRH" },
  { id:"portugal",    ja:"ポルトガル",   en:"PORTUGAL",    code:"OPO" },
  { id:"denmark",     ja:"デンマーク",   en:"DENMARK",     code:"CPH", fallback:"portugal" },
  { id:"norway",      ja:"ノルウェー",   en:"NORWAY",      code:"OSL" },
  { id:"sweden",      ja:"スウェーデン", en:"SWEDEN",      code:"ARN", fallback:"norway" },
];

/* 国ごとの Maibaru Travel の動画（YouTube）。
   start：再生を始める位置（秒）。北欧3か国は1本の動画なので、その国の場面（チャプター）から始める。 */
const VIDEOS = {
  korea:       { v:"nM1knQFYKy0", len:"20:45",   date:"2026.11.20", title:"韓国の古都と伝統の村を旅する｜慶州・安東、幻想的な火祭りの夜" },
  kenya:       { v:"lDJ4_PsV03U", len:"52:32",   date:"2026.02.28", title:"初めてのアフリカ旅行🇰🇪野生動物に出会えるホテルと人生を変えるサファリ7日間 ｜ケニア" },
  switzerland: { v:"HHcS7msn2VQ", len:"59:00",   date:"2026.09.04", title:"スイスを巡る８日間、美しい街から湖を渡りアルプスへ｜チューリッヒ｜マッターホルン" },
  portugal:    { v:"g_tgj4HWYB8", len:"1:01:18", date:"2026.09.18", title:"ポルトガル縦断の旅🇵🇹北から南へ町を辿り、世界の果てを目指す１週間｜リスボン｜ポルト" },
  denmark:     { v:"9q4vaFIf9Pw", len:"53:43",   date:"2026.07.31", title:"最高の北欧旅行｜７日間で巡るデンマーク・ノルウェー・スウェーデン｜童話の街からフィヨルドへ", start:86,   part:"デンマークの場面（01:26 デンマークの首都コペンハーゲン）" },
  norway:      { v:"9q4vaFIf9Pw", len:"53:43",   date:"2026.07.31", title:"最高の北欧旅行｜７日間で巡るデンマーク・ノルウェー・スウェーデン｜童話の街からフィヨルドへ", start:1149, part:"ノルウェーの場面（19:09 フェリーで海を渡りノルウェーへ）" },
  sweden:      { v:"9q4vaFIf9Pw", len:"53:43",   date:"2026.07.31", title:"最高の北欧旅行｜７日間で巡るデンマーク・ノルウェー・スウェーデン｜童話の街からフィヨルドへ", start:2437, part:"スウェーデンの場面（40:37 古城の街オレブロ）" },
};
const escHTML = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));

(function () {
  const C = window.COUNTRY;
  const VD = VIDEOS[C.id];
  document.documentElement.style.setProperty('--accent', C.accent);
  document.title = `${C.ja}へ ─ ${C.en}`;

  const n = C.chapters.length;
  // 各章の表示区間（0〜1）。動画全体を章の数で等分し、前後に少し余白をとる
  const span = 1 / n;
  const ranges = C.chapters.map((_, i) => [i * span + span * 0.08, (i + 1) * span - span * 0.08]);

  document.body.innerHTML = `
  <div class="skybg" aria-hidden="true"></div>
  <header class="topbar">
    <a class="back" href="index.html">← ターミナルへ戻る</a>
    <span class="flightno">${C.flight} · ${C.code}</span>
  </header>

  ${VD ? `
  <!-- 動画（YouTube）：ページのいちばん上に置く -->
  <section class="watch">
    <h3>WATCH THE TRIP</h3>
    <div class="ttl">動画で見る、${C.ja}の旅</div>
    <div class="wplayer">
      <button class="poster" type="button" data-v="${VD.v}" data-start="${VD.start || 0}" aria-label="「${escHTML(VD.title)}」をこのページで再生">
        <img src="https://i.ytimg.com/vi/${VD.v}/hqdefault.jpg" alt="">
        <span class="play"></span><span class="dur">${VD.len}</span>
      </button>
    </div>
    <p class="vtitle">「${escHTML(VD.title)}」<small>Maibaru Travel ・ ${VD.date} 公開</small></p>
    ${VD.start ? `<p class="vnote">北欧3か国をめぐる1本の動画です。▶を押すと、${VD.part}から再生します。</p>` : ''}
    <a class="ytlink" href="https://www.youtube.com/watch?v=${VD.v}${VD.start ? `&t=${VD.start}s` : ''}" target="_blank" rel="noopener">YouTubeで見る ↗</a>
    <p class="watch-next">↓ スクロールすると、${C.ja}の旅をたどります</p>
  </section>` : ''}

  <section class="journey" style="height:${(C.scroll || 160 * n + 100) + 100}vh">
    <div class="stage">
      <video muted playsinline preload="auto"></video>
      <div class="shade"></div>
      ${C.chapters.map((c, i) => `
        <article class="chap">
          <div class="num">0${i + 1} / 0${n}</div>
          <h2>${c.title}</h2>
          <p>${c.text}</p>
          ${c.fact ? `<div class="fact"><small>${c.fact[0]}</small><b>${c.fact[1]}</b></div>` : ''}
        </article>`).join('')}
      <div class="track"><b></b>${ranges.slice(1).map((r, i) => `<i style="left:${(i + 1) * span * 100}%"></i>`).join('')}</div>
      <div class="loading">LOADING…</div>
    </div>

  <div class="arrive">
    <div class="arrive-inner">
      <div class="kicker">ARRIVED · 到着</div>
      <h1>${C.ja}</h1>
      <div class="local">${C.local}</div>
      <p class="lead">${C.lead}</p>
      <div class="pass-wrap">
        <div class="pass">
          <div class="main">
            <div><div class="code">TYO</div><div class="city">TOKYO 東京</div></div>
            <div class="plane">✈</div>
            <div class="to"><div class="code">${C.code}</div><div class="city">${C.cityEn} ${C.city}</div></div>
            <div class="meta">
              <div>FLIGHT<b>${C.flight}</b></div>
              <div>DURATION<b>${C.duration}</b></div>
              <div>TIME DIFF<b>${C.diff}</b></div>
              <div>SEAT<b>${C.seat}</b></div>
            </div>
          </div>
          <div class="stub"><span>BOARDING PASS</span></div>
        </div>
        <div class="stamp">WELCOME</div>
      </div>
      <div class="hint">SCROLL</div>
    </div>
  </div>
  </section>

  <section class="info">
    <h3>TRAVEL INFO</h3>
    <div class="ttl">${C.ja}の基本情報</div>
    <div class="grid">
      ${C.info.map(([k, v, s]) => `<div class="cell"><small>${k}</small><b>${v}</b>${s ? `<span>${s}</span>` : ''}</div>`).join('')}
    </div>
    <div class="phrase">
      <div class="say">${C.phrase[0]}</div>
      <p>${C.phrase[1]}</p>
    </div>
  </section>

  <section class="next">
    <h3>NEXT DEPARTURE</h3>
    <div class="cards">
      ${ALL.filter(a => a.id !== C.id).map(a => `
        <a class="card" href="${a.id}.html">
          <img src="img/${a.id}.jpg" alt="" loading="lazy"${a.fallback ? ` onerror="this.onerror=null;this.src='img/${a.fallback}.jpg'"` : ''}>
          <div><small>${a.code}</small><b>${a.ja}</b></div>
        </a>`).join('')}
    </div>
    <a class="home-btn" href="index.html">ターミナルへ戻る</a>
    <a class="home-btn rewind-btn" href="../rewind-2026/index.html">REWIND 2026（ふりかえり）へ</a>
  </section>

  <footer class="fan-note">
    <b>UNOFFICIAL FAN SITE</b>
    このページは、ファンが個人で作った<strong>非公式</strong>のページです。Maibaru Travel ご本人・運営とは関係ありません。内容は個人がまとめたもので、正確性を保証するものではありません。<br>
    動画とサムネイルの著作権は Maibaru Travel に帰属します。動画は YouTube の埋め込みプレーヤーで表示しています（YouTube・Google LLC とは関係ありません）。<br>
    風景の映像・画像：サイト管理人が Google Gemini で生成したイメージ（動画本編の映像ではありません）／背景の空の写真：サイト管理人が撮影／フォント：Google Fonts（SIL Open Font License）<br>
    YouTube は Google LLC の商標です。動画を再生すると <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">YouTube 利用規約</a> が適用されます。／<a href="../home/privacy.html">プライバシーポリシー</a>
  </footer>`;

  /* ---------- YouTube：サムネイルを押したら、その場で埋め込みプレーヤーに切りかえる ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('.poster');
    if (!b) return;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1&rel=0${+b.dataset.start ? `&start=${b.dataset.start}` : ''}`;
    f.title = b.getAttribute('aria-label');
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';   // YouTubeの規定：どのサイトから再生しているかを伝える
    b.replaceWith(f);
  });

  /* ---------- 動画の読み込み ---------- */
  const journey = document.querySelector('.journey');
  const stage = journey.querySelector('.stage');
  const v = stage.querySelector('video');
  const bar = stage.querySelector('.track b');
  const chaps = [...stage.querySelectorAll('.chap')];
  const url = `video/${C.id}.mp4`;
  const me = ALL.find(a => a.id === C.id) || {};
  const backup = me.fallback ? `video/${me.fallback}.mp4` : '';   // 動画がまだ無いときの代わり

  // ファイルが無いときは、代わりの動画に切りかえる（1回だけ）
  v.addEventListener('error', () => {
    if (backup && !v.dataset.fb) { v.dataset.fb = '1'; v.src = backup; }
  });

  // サーバー経由で開いたときは、動画を丸ごとメモリに読み込んでおく（シークが滑らかになる）
  // ファイルを直接ダブルクリックで開いた場合は fetch できないので、そのまま src に入れる
  const load = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); })
    .then(b => { v.src = URL.createObjectURL(b); });
  if (location.protocol.startsWith('http')) {
    load(url).catch(() => backup ? load(backup).catch(() => { v.src = backup; }) : (v.src = url));
  } else {
    v.src = url;
  }
  v.addEventListener('loadeddata', () => stage.classList.add('ready'));
  // iOS Safari は一度 play() しないとシークが反映されないことがある
  v.addEventListener('loadedmetadata', () => {
    const p = v.play(); if (p) p.then(() => v.pause()).catch(() => {});
  });

  /* ---------- スクロール → 再生位置 ---------- */
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  let shown = -1;

  function tick() {
    const H = innerHeight;
    const r = journey.getBoundingClientRect();
    // p：動画の再生位置（ページの一番上から動く）
    // q：紹介カードと進行バー（到着画面が画面外へ流れてから始まる）
    const p = clamp(-r.top / (r.height - H));
    const q = clamp((-r.top - H) / (r.height - 2 * H));
    const visible = r.bottom > 0 && r.top < H;

    bar.style.transform = `scaleX(${q})`;
    chaps.forEach((el, i) => el.classList.toggle('on', -r.top > H * 0.6 && q >= ranges[i][0] && q <= ranges[i][1]));

    if (visible && v.duration) {
      const target = p * (v.duration - 0.05);
      const cur = shown < 0 ? target : shown;
      // 目標位置へ毎フレーム少しずつ近づけて、カクつきを抑える
      const next = Math.abs(target - cur) < 0.01 ? target : cur + (target - cur) * 0.2;
      if (!v.seeking && Math.abs(v.currentTime - next) > 0.01) v.currentTime = next;
      shown = next;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
