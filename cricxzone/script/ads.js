/* CRICXZONE SPONSOR BANNER - responsive animated card */
(function () {
  "use strict";
  var IMAGE_POOL = ["https://i.imgur.com/i4rV51B.jpeg","https://i.imgur.com/Xz1twVx.jpeg","https://i.imgur.com/2dd2xzj.jpeg","https://i.imgur.com/oE7f00t.jpeg","https://i.imgur.com/rLEYEqA.jpeg","https://i.imgur.com/yYpk9NR.jpeg","https://i.imgur.com/VzXLv3u.jpeg","https://i.imgur.com/B51totr.jpeg","https://i.imgur.com/nnjrhjk.jpeg"];
  var IMAGE_URL = IMAGE_POOL[Math.floor(Math.random() * IMAGE_POOL.length)];
  var CLICK_URL = "https://cutt.ly/2yLdrDz8";
  var BANNER_ID = "cricxzone-ace2king-banner";
  var STYLE_ID = "cricxzone-ace2king-style";

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${BANNER_ID} {
        width:100%;max-width:none;margin:18px 0 22px;
        padding:clamp(14px,2.4vw,26px);box-sizing:border-box;position:relative;
        overflow:hidden;isolation:isolate;border:1px solid rgba(129,150,205,.34);
        border-radius:clamp(22px,4.8vw,46px);
        background:radial-gradient(ellipse at 92% 8%,rgba(83,112,190,.16),transparent 38%),linear-gradient(145deg,#171f30 0%,#101725 58%,#151d2d 100%);
        box-shadow:0 16px 42px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.06);
        animation:czAdEnter .65s cubic-bezier(.2,.8,.2,1) both;
      }
      #${BANNER_ID}::before {
        content:"";position:absolute;inset:-45% auto -45% -35%;width:35%;z-index:-1;
        background:linear-gradient(90deg,transparent,rgba(255,255,255,.045),transparent);
        transform:rotate(22deg);animation:czAdSweep 7s ease-in-out infinite;pointer-events:none;
      }
      #${BANNER_ID} .cz-ad-top {display:flex;flex-direction:column;align-items:flex-start;gap:9px;margin:0 0 14px}
      #${BANNER_ID} .cz-ad-action-row {display:flex;align-items:center;gap:clamp(3px,1vw,8px);flex-wrap:nowrap;width:100%;min-width:0}
      #${BANNER_ID} .cz-ad-action-row > a {flex:1 1 0;min-width:0;padding-left:clamp(3px,1vw,9px);padding-right:clamp(3px,1vw,9px);font-size:clamp(9px,1.55vw,16px);letter-spacing:-.55px}
      #${BANNER_ID} .cz-ad-action-row > a:nth-child(2),#${BANNER_ID} .cz-ad-action-row > a:nth-child(2):after {animation-delay:1s}
      #${BANNER_ID} .cz-ad-action-row > a:nth-child(3),#${BANNER_ID} .cz-ad-action-row > a:nth-child(3):after {animation-delay:2s}
      #${BANNER_ID} .cz-ad-copy {display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-width:0}
      #${BANNER_ID} .cz-ad-kicker {display:inline-flex;align-items:center;gap:6px;color:#a8c4d2;font:800 9px/1 system-ui,sans-serif;letter-spacing:1.35px;text-transform:uppercase}
      #${BANNER_ID} .cz-ad-kicker:before {content:"";width:6px;height:6px;border-radius:50%;background:#a8f238;box-shadow:0 0 10px rgba(168,242,56,.8)}
      #${BANNER_ID} .cz-ad-heading {display:inline-flex;align-items:center;justify-content:center;min-height:41px;box-sizing:border-box;max-width:100%;margin:0;padding:0 18px;border:1px solid rgba(219,255,139,.5);border-radius:14px;background:linear-gradient(135deg,#b5f33b,#91df25);box-shadow:0 0 0 7px rgba(158,226,43,.12),0 8px 24px rgba(142,220,35,.16);color:#14210a;text-decoration:none;font:800 clamp(14px,1.8vw,18px)/1 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:-.25px;text-align:center;white-space:nowrap;position:relative;isolation:isolate;overflow:hidden;animation:czAdCtaGlow 3s ease-in-out infinite;transition:transform .22s ease,filter .22s ease;cursor:pointer}
      #${BANNER_ID} .cz-ad-heading:after {content:"";position:absolute;top:-60%;bottom:-60%;left:-35%;width:22%;background:rgba(255,255,255,.42);transform:rotate(25deg);animation:czAdButtonShine 4.5s ease-in-out infinite;pointer-events:none}
      #${BANNER_ID} .cz-ad-heading:hover {transform:translateY(-2px);filter:brightness(1.06)}
      #${BANNER_ID} .cz-ad-heading:after {content:"";position:absolute;top:-60%;bottom:-60%;left:-35%;width:22%;background:rgba(255,255,255,.42);transform:rotate(25deg);animation:czAdButtonShine 4.5s ease-in-out infinite;pointer-events:none}
      #${BANNER_ID} .cz-ad-cta {
        min-height:41px;padding:0 18px;display:inline-flex;align-items:center;justify-content:center;gap:8px;flex:0 0 auto;
        border:1px solid rgba(219,255,139,.5);border-radius:14px;background:linear-gradient(135deg,#b5f33b,#91df25);
        color:#14210a;text-decoration:none;box-shadow:0 0 0 7px rgba(158,226,43,.14),0 8px 24px rgba(142,220,35,.18);
        font:800 clamp(14px,1.8vw,18px)/1 system-ui,-apple-system,"Segoe UI",sans-serif;text-decoration:none;white-space:nowrap;
        position:relative;overflow:hidden;isolation:isolate;
        transition:transform .22s ease,box-shadow .22s ease,filter .22s ease;animation:czAdCtaGlow 3s ease-in-out infinite;
      }
      #${BANNER_ID} .cz-ad-cta:after {content:"";position:absolute;top:-60%;bottom:-60%;left:-35%;width:22%;background:rgba(255,255,255,.42);transform:rotate(25deg);animation:czAdButtonShine 4.5s ease-in-out infinite;pointer-events:none}
      #${BANNER_ID} .cz-ad-cta:hover {transform:translateY(-3px) scale(1.025);filter:brightness(1.06);box-shadow:0 0 0 8px rgba(158,226,43,.18),0 12px 30px rgba(142,220,35,.28)}
      #${BANNER_ID} .cz-ad-cta svg {width:20px;height:20px;flex:0 0 auto}
      #${BANNER_ID} .cz-ad-image-link {display:block;position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.22);border-radius:clamp(16px,3vw,28px);line-height:0;box-shadow:0 9px 28px rgba(0,0,0,.25);transition:transform .25s ease,box-shadow .25s ease}
      #${BANNER_ID} .cz-ad-image-link:hover {transform:translateY(-2px);box-shadow:0 14px 34px rgba(0,0,0,.34),0 0 22px rgba(76,139,255,.12)}
      #${BANNER_ID} .cz-ad-image {display:block;width:100%;height:auto;max-width:100%;border:0;margin:0}
      @keyframes czAdEnter {from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
      @keyframes czAdSweep {0%,60%{left:-45%;opacity:0}72%{opacity:1}100%{left:130%;opacity:0}}
      @keyframes czAdHeadingGlow {0%,65%{transform:translateX(-100%)}85%,100%{transform:translateX(100%)}}
      @keyframes czAdButtonShine {0%,68%{left:-35%;opacity:0}76%{opacity:.9}100%{left:135%;opacity:0}}
      @keyframes czAdCtaGlow {0%,100%{box-shadow:0 0 0 7px rgba(158,226,43,.12),0 8px 24px rgba(142,220,35,.16)}50%{box-shadow:0 0 0 9px rgba(158,226,43,.18),0 10px 28px rgba(142,220,35,.24)}}
      @media(max-width:560px) {
        #${BANNER_ID} {width:100%;max-width:none;padding:10px;border-radius:18px;margin:9px 0 12px}
        #${BANNER_ID} .cz-ad-top {gap:8px;margin-bottom:10px}
        #${BANNER_ID} .cz-ad-action-row {gap:3px;flex-wrap:nowrap}
        #${BANNER_ID} .cz-ad-action-row > a {min-width:0;min-height:35px;padding-left:2px;padding-right:2px;font-size:clamp(8px,2.15vw,12px);letter-spacing:-.65px;border-radius:10px}
        #${BANNER_ID} .cz-ad-action-row > a:first-child svg {width:14px;height:14px}
        #${BANNER_ID} .cz-ad-heading {min-height:38px;font-size:14px;letter-spacing:-.25px;padding:0 16px;border-radius:13px}
        #${BANNER_ID} .cz-ad-cta {min-height:38px;padding:0 16px;align-self:flex-start;border-radius:13px;font-size:14px;gap:8px}
        #${BANNER_ID} .cz-ad-cta svg {width:18px;height:18px}
        #${BANNER_ID} .cz-ad-image-link {border-radius:12px}
      }
      @media(prefers-reduced-motion:reduce) {
        #${BANNER_ID},#${BANNER_ID}::before,#${BANNER_ID} .cz-ad-cta,#${BANNER_ID} .cz-ad-cta:after,#${BANNER_ID} .cz-ad-heading,#${BANNER_ID} .cz-ad-heading:after {animation:none!important}
        #${BANNER_ID} .cz-ad-cta,#${BANNER_ID} .cz-ad-heading,#${BANNER_ID} .cz-ad-image-link {transition:none!important}
      }`;
    document.head.appendChild(style);
  }

  function createBanner() {
    if (!document.body || document.getElementById(BANNER_ID)) return;
    addStyles();
    var wrapper = document.createElement("section");
    wrapper.id = BANNER_ID;
    wrapper.setAttribute("aria-label", "Sponsored promotion");
    var top = document.createElement("div");
    top.className = "cz-ad-top";
    var copy = document.createElement("div");
    copy.className = "cz-ad-copy";
    var kicker = document.createElement("span");
    kicker.className = "cz-ad-kicker";
    kicker.textContent = "SPORTS • LIVE • ACTION";
    var heading = document.createElement("a");
    heading.className = "cz-ad-heading";
    heading.href = CLICK_URL;
    heading.target = "_blank";
    heading.rel = "noopener noreferrer";
    heading.textContent = "Play Now And Earn Real Cash";
    var cta = document.createElement("a");
    cta.className = "cz-ad-cta";
    cta.href = CLICK_URL;
    cta.target = "_blank";
    cta.rel = "noopener noreferrer";
    cta.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3"></rect><path d="M2.5 9h19M7 14h4"></path></svg><span>Get ID Now</span>';
    var bestSite = document.createElement("a");
    bestSite.className = "cz-ad-heading";
    bestSite.href = CLICK_URL;
    bestSite.target = "_blank";
    bestSite.rel = "noopener noreferrer";
    bestSite.textContent = "Best Site";
    var anchor = document.createElement("a");
    anchor.className = "cz-ad-image-link";
    anchor.href = CLICK_URL;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    var image = document.createElement("img");
    image.className = "cz-ad-image";
    image.alt = "Sponsored banner";
    image.loading = "lazy";
    image.decoding = "async";

    /* Start with a random image on each visit, then rotate to another image every minute. */
    var currentImageIndex = IMAGE_POOL.indexOf(IMAGE_URL);
    var imageAttempts = 0;
    function showSponsorImage(index) {
      currentImageIndex = index;
      imageAttempts = 0;
      anchor.style.display = "block";
      image.src = IMAGE_POOL[currentImageIndex];
    }
    image.addEventListener("error", function() {
      if (imageAttempts >= IMAGE_POOL.length - 1) {
        anchor.style.display = "none";
        return;
      }
      imageAttempts++;
      showSponsorImage((currentImageIndex + 1) % IMAGE_POOL.length);
    });
    showSponsorImage(currentImageIndex);
    window.setInterval(function() {
      if (document.visibilityState === "hidden") return;
      var nextIndex = currentImageIndex;
      if (IMAGE_POOL.length > 1) {
        while (nextIndex === currentImageIndex) {
          nextIndex = Math.floor(Math.random() * IMAGE_POOL.length);
        }
      }
      showSponsorImage(nextIndex);
    }, 60000);
    anchor.appendChild(image);
    var actionRow = document.createElement("div");
    actionRow.className = "cz-ad-action-row";
    actionRow.appendChild(cta);
    actionRow.appendChild(heading);
    actionRow.appendChild(bestSite);
    top.appendChild(copy);
    top.appendChild(actionRow);
    wrapper.appendChild(top);
    wrapper.appendChild(anchor);
    var target = document.querySelector("#playerView #cz5LiveChat, #playerView .cz-live-channels-row, #pc .cz5-now-playing") || document.querySelector("#watch .channel-grid, .channels, #p1 .lh, #p1 .chs, .fc-events, .cz-match-panel, #cz-player-details, .info-grid");
    if (target && target.parentNode) {
      target.parentNode.insertBefore(wrapper, target);
      return true;
    }
    return false;
  }
  function bootBanner() {
    if (createBanner()) return;
    if (!document.body || typeof MutationObserver === "undefined") return;
    var observer = new MutationObserver(function () {
      if (createBanner()) observer.disconnect();
    });
    observer.observe(document.body, {childList:true,subtree:true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootBanner, {once:true});
  else bootBanner();
})();