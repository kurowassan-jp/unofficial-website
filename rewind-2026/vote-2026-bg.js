/* =========================================================
   背景動画：3本を順番に、ふわっと切りかえながらずっと流す
   動画は bg フォルダ（Pixabay の動画を 720p・音声なしに軽くしたもの）
   順番や本数を変えたいときは、下の BG_VIDEOS を書きかえる
   ========================================================= */
(function(){
  const BG_VIDEOS = ["bg/mountain.mp4", "bg/sea.mp4", "bg/forest.mp4"];
  const FADE = 1.6;              // 切りかえにかける秒数
  const KEY = "mb-vote-bg-paused";

  const css = `
  .bgv{position:fixed;inset:0;z-index:-1;overflow:hidden;background:#0a0f1e;pointer-events:none}
  .bgv video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity ${FADE}s ease}
  .bgv video.on{opacity:1}
  .bgv::after{content:"";position:absolute;inset:0;
    background:radial-gradient(120% 90% at 50% 20%,rgba(8,12,24,.35),rgba(8,12,24,.78) 70%),linear-gradient(rgba(8,12,24,.25),rgba(8,12,24,.6))}
  .bgv-btn{position:fixed;left:16px;bottom:16px;z-index:10;display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;
    background:rgba(8,12,24,.75);border:1px solid rgba(245,240,230,.18);color:#f5f0e6;font:13px/1 "Zen Kaku Gothic New",system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(6px)}
  .bgv-btn:hover{border-color:#ffd27a;color:#ffd27a}
  .bgv-btn:focus-visible{outline:2px solid #ffd27a;outline-offset:2px}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const box = document.createElement("div");
  box.className = "bgv";
  box.setAttribute("aria-hidden", "true");
  const vids = [0, 1].map(() => {
    const v = document.createElement("video");
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.preload = "auto";
    box.appendChild(v);
    return v;
  });
  document.body.prepend(box);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "bgv-btn";
  document.body.appendChild(btn);

  const get = k => { try{ return localStorage.getItem(k); }catch(e){ return null; } };
  const set = (k, v) => { try{ localStorage.setItem(k, v); }catch(e){} };
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  let paused = get(KEY) === "1" || reduce || saveData;

  let idx = Math.floor(Math.random() * BG_VIDEOS.length);  // 毎回ちがう動画から始まる
  let cur = 0, switching = false;

  function load(v, i){ if(!v.src.endsWith(BG_VIDEOS[i])) v.src = BG_VIDEOS[i]; }
  function play(v){ const p = v.play(); if(p && p.catch) p.catch(() => {}); }

  // 1本目を表示して、次の動画を裏で読みこんでおく
  load(vids[cur], idx);
  vids[cur].classList.add("on");
  if(!paused) play(vids[cur]);
  load(vids[1 - cur], (idx + 1) % BG_VIDEOS.length);

  // 終わる少し前に、次の動画をふわっと重ねる
  vids.forEach(v => v.addEventListener("timeupdate", () => {
    if(paused || switching || v !== vids[cur] || !v.duration) return;
    if(v.currentTime < v.duration - FADE - 0.2) return;
    switching = true;
    const next = vids[1 - cur];
    idx = (idx + 1) % BG_VIDEOS.length;
    load(next, idx);
    try{ next.currentTime = 0; }catch(e){}
    play(next);
    next.classList.add("on");
    v.classList.remove("on");
    cur = 1 - cur;
    setTimeout(() => {
      v.pause();
      load(v, (idx + 1) % BG_VIDEOS.length);   // その次の動画を準備
      switching = false;
    }, FADE * 1000 + 100);
  }));
  // 動画が1本だけのときや、切りかえに失敗したときも止まらないように
  vids.forEach(v => v.addEventListener("ended", () => {
    if(v === vids[cur] && !paused){ try{ v.currentTime = 0; }catch(e){} play(v); }
  }));

  function label(){
    btn.textContent = paused ? "▶ 背景を動かす" : "❚❚ 背景を止める";
    btn.setAttribute("aria-pressed", String(paused));
  }
  btn.addEventListener("click", () => {
    paused = !paused;
    set(KEY, paused ? "1" : "0");
    if(paused) vids.forEach(v => v.pause()); else play(vids[cur]);
    label();
  });
  label();
})();
