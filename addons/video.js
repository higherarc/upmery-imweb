/* 업메리 소개 영상 칸.
   upmery.js 뒤에 그대로 이어 붙여 씁니다 (addons/README 참고).
   첫 화면(Hero) 바로 아래, 'Sections_root' 맨 앞에 영상 칸을 끼워 넣습니다. */
(function () {
  if (window.__UPV) return;
  window.__UPV = 1;

  var KAKAO = "https://pf.kakao.com/_lvxedX/chat";
  var CHAPTERS = [
    [30, "시중 강의의 90%의 함정"],
    [61, "알고리즘은 계속 바뀝니다"],
    [91, "수강생 실제 수익 사례"],
    [110, "업메리 커리큘럼"],
    [157, "1,000만 원을 날린 이유"],
    [198, "15분 통화 안내"],
  ];
  var base = function () { return window.__UPB || ""; };
  var mmss = function (t) { var m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ":" + (s < 10 ? "0" : "") + s; };

  var css =
    "#upmery-root .upv{background:#fff;padding:120px 0}" +
    "#upmery-root .upv-grid{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:'head media' 'list media';column-gap:72px;align-items:center}" +
    "#upmery-root .upv-head{grid-area:head;align-self:end}#upmery-root .upv-list{grid-area:list;align-self:start}#upmery-root .upv-media{grid-area:media}" +
    "#upmery-root .upv-chap{list-style:none;margin:32px 0 0;padding:0;display:grid;gap:8px}" +
    "#upmery-root .upv-chap button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:14px;width:100%;padding:13px 16px;border-radius:14px;background:#f7f6f9;font-size:16px;font-weight:600;color:var(--ink,#191f28);letter-spacing:-.015em;transition:background .2s ease,color .2s ease}" +
    "#upmery-root .upv-chap button:hover{background:#eeeaf2}" +
    "#upmery-root .upv-chap button:focus-visible{outline:3px solid rgba(122,18,166,.35);outline-offset:2px}" +
    "#upmery-root .upv-chap button[aria-current=true]{background:#7a12a6;color:#fff}" +
    "#upmery-root .upv-chap time{flex:none;min-width:40px;font-size:14px;font-weight:700;color:#7a12a6;font-variant-numeric:tabular-nums}" +
    "#upmery-root .upv-chap button[aria-current=true] time{color:#e7c8f5}" +
    "#upmery-root .upv-cta{display:inline-flex;align-items:center;gap:8px;margin-top:28px;padding:15px 24px;border-radius:14px;background:#191f28;color:#fff;font-size:16px;font-weight:700;text-decoration:none;letter-spacing:-.015em}" +
    "#upmery-root .upv-cta:hover{background:#2a1236}" +
    "#upmery-root .upv-phone{position:relative;width:300px;aspect-ratio:406/720;border-radius:40px;padding:9px;background:#0f0d12;box-shadow:0 40px 80px -20px rgba(74,16,104,.45),0 0 0 1px rgba(0,0,0,.08)}" +
    "#upmery-root .upv-screen{position:relative;width:100%;height:100%;border-radius:31px;overflow:hidden;background:#000}" +
    "#upmery-root .upv-screen video{display:block;width:100%;height:100%;object-fit:cover}" +
    "#upmery-root .upv-play{all:unset;position:absolute;inset:0;cursor:pointer;display:flex;align-items:flex-end;justify-content:center;padding-bottom:22px;box-sizing:border-box;background:linear-gradient(180deg,rgba(0,0,0,0) 62%,rgba(0,0,0,.5))}" +
    "#upmery-root .upv-play:focus-visible{outline:3px solid #c99be0;outline-offset:-6px;border-radius:31px}" +
    "#upmery-root .upv-play i{display:flex;align-items:center;gap:10px;padding:12px 18px 12px 14px;border-radius:999px;background:rgba(255,255,255,.95);color:#191f28;font-style:normal;font-size:15px;font-weight:700;letter-spacing:-.015em;box-shadow:0 10px 30px rgba(0,0,0,.25);transition:transform .25s ease}" +
    "#upmery-root .upv-play:hover i{transform:scale(1.06)}" +
    "#upmery-root .upv-play i::before{content:'';width:30px;height:30px;border-radius:50%;background:#7a12a6 no-repeat 56% 50%/11px 12px url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 11 12'%3E%3Cpath d='M0 0l11 6-11 6z' fill='%23fff'/%3E%3C/svg%3E\")}" +
    "#upmery-root .upv-play i small{font-size:13px;font-weight:600;color:#6b7684;font-variant-numeric:tabular-nums}" +
    
    "#upmery-root .upv-play[hidden]{display:none}" +
    "@media (max-width:900px){#upmery-root .upv{padding:88px 0}#upmery-root .upv-grid{grid-template-columns:1fr;grid-template-areas:'head' 'media' 'list';row-gap:36px}#upmery-root .upv-media{display:flex;justify-content:center}#upmery-root .upv-chap{margin-top:0}#upmery-root .upv-phone{width:min(280px,72vw)}#upmery-root .upv-chap button{font-size:15px;padding:12px 14px}}" +
    "@media (prefers-reduced-motion:reduce){#upmery-root .upv-play i{transition:none}}";

  function build() {
    var sec = document.createElement("section");
    sec.className = "Sections_section upv";
    sec.id = "video";
    sec.setAttribute("aria-labelledby", "video-title");
    sec.innerHTML =
      '<div class="Sections_wrap"><div class="upv-grid">' +
      '<div class="upv-head">' +
      '<p class="Sections_kicker">영상으로 먼저 보기</p>' +
      '<h2 id="video-title" class="Sections_title">업메리가 어떻게 가르치는지\n4분 영상으로 보여드려요</h2>' +
      '<p class="Sections_lead">현직 타로 강사가 직접 설명해요.\n리딩만 배워서는 왜 수익이 안 나는지, 업메리에서는 무엇을 어떤 순서로 배우는지 담았어요.</p>' +
      "</div>" +
      '<div class="upv-list">' +
      '<ul class="upv-chap" aria-label="영상 구간 바로 보기"></ul>' +
      '<a class="upv-cta" href="' + KAKAO + '" target="_blank" rel="noopener noreferrer">영상 보고 무료통화상담 신청하기</a>' +
      "</div>" +
      '<div class="upv-media"><div class="upv-phone"><div class="upv-screen">' +
      '<video playsinline preload="none"></video>' +
      '<button type="button" class="upv-play" aria-label="소개 영상 재생 (3분 47초)"><i>소개 영상 보기<small>3:47</small></i></button>' +
      "</div></div></div>" +
      "</div></div>";

    var v = sec.querySelector("video");
    v.src = base() + "/video/talk.mp4";
    v.poster = base() + "/video/talk-poster.jpg";
    var play = sec.querySelector(".upv-play");
    var list = sec.querySelector(".upv-chap");

    var start = function (t) {
      play.hidden = true;
      v.controls = true;
      if (typeof t === "number") { try { v.currentTime = t; } catch (e) {} }
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    };
    play.addEventListener("click", function () { start(); });

    CHAPTERS.forEach(function (c) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.innerHTML = "<time>" + mmss(c[0]) + "</time><span></span>";
      b.querySelector("span").textContent = c[1];
      b.addEventListener("click", function () {
        start(c[0]);
        // 휴대폰에서는 영상이 아래에 있으니 영상이 보이게 내려 준다
        var r = v.getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight) v.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      li.appendChild(b);
      list.appendChild(li);
    });

    // 지금 재생 중인 구간 표시
    var btns = list.querySelectorAll("button");
    v.addEventListener("timeupdate", function () {
      var k = -1;
      for (var i = 0; i < CHAPTERS.length; i++) if (v.currentTime >= CHAPTERS[i][0] - 0.5) k = i;
      for (var j = 0; j < btns.length; j++) btns[j].setAttribute("aria-current", j === k ? "true" : "false");
    });
    return sec;
  }

  var sec = null;
  function place() {
    var root = document.getElementById("upmery-root");
    if (!root) return false;
    var target = root.querySelector(".Sections_root");
    if (!target) return false;
    if (sec && sec.parentNode === target && target.firstElementChild === sec) return true;
    if (!document.getElementById("upv-style")) {
      var st = document.createElement("style");
      st.id = "upv-style";
      st.textContent = css;
      document.head.appendChild(st);
    }
    if (!sec) sec = build();
    target.insertBefore(sec, target.firstChild);
    return true;
  }

  // 위젯이 그려질 때까지 기다렸다가 넣고, 혹시 다시 그려져 빠지면 다시 넣는다
  var tries = 0;
  var timer = window.setInterval(function () {
    tries++;
    if (place() || tries > 150) {
      window.clearInterval(timer);
      var root = document.getElementById("upmery-root");
      if (root && "MutationObserver" in window) {
        new MutationObserver(function () { if (!sec || !sec.isConnected) place(); }).observe(root, { childList: true, subtree: true });
      }
    }
  }, 100);
})();
