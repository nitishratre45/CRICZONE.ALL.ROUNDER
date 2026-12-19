/* CRICXZONE SPONSOR BANNER
   Responsive sponsor card with subtle entrance, glow and hover effects.
*/
(function () {
  "use strict";

  var IMAGE_URL = "https://i.imgur.com/rLEYEqA.jpeg";
  var CLICK_URL = "https://cutt.ly/2yLdrDz8";
  var BANNER_ID = "cricxzone-ace2king-banner";
  var STYLE_ID = "cricxzone-ace2king-style";

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${BANNER_ID} {
        width: calc(100% - 24px);
        max-width: 1000px;
        margin: 18px auto 22px;
        padding: clamp(14px, 2.4vw, 26px);
        box-sizing: border-box;
        position: relative;
        overflow: hidden;
        isolation: isolate;
        border: 1px solid rgba(129, 150, 205, .34);
        border-radius: clamp(22px, 4.8vw, 46px);
        background:
          radial-gradient(ellipse at 92% 8%, rgba(83, 112, 190, .16), transparent 38%),
          linear-gradient(145deg, #171f30 0%, #101725 58%, #151d2d 100%);
        box-shadow: 0 16px 42px rgba(0, 0, 0, .28), inset 0 1px 0 rgba(255,255,255,.06);
        animation: czAdEnter .65s cubic-bezier(.2,.8,.2,1) both;
      }
      #${BANNER_ID}::before {
        content: "";
        position: absolute;
        inset: -45% auto -45% -35%;
        width: 35%;
        z-index: -1;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,.045), transparent);
        transform: rotate(22deg);
        animation: czAdSweep 7s ease-in-out infinite;
        pointer-events: none;
      }
      #${BANNER_ID} .cz-ad-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        margin: 0 0 clamp(14px, 2vw, 22px);
      }
      #${BANNER_ID} .cz-ad-heading {
        margin: 0;
        color: #f3f6ff;
        font: 800 clamp(17px, 2.8vw, 29px)/1.2 system-ui, -apple-system, "Segoe UI", sans-serif;
        letter-spacing: -.55px;
        text-align: left;
      }
      #${BANNER_ID} .cz-ad-cta {
        min-height: 54px;
        padding: 0 clamp(18px, 3vw, 32px);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        flex: 0 0 auto;
        border: 1px solid rgba(219,255,139,.5);
        border-radius: 22px;
        background: linear-gradient(135deg, #b5f33b, #91df25);
        color: #14210a;
        box-shadow: 0 0 0 7px rgba(158, 226, 43, .14), 0 8px 24px rgba(142, 220, 35, .18);
        font: 850 clamp(15px, 2.2vw, 22px)/1 system-ui, -apple-system, "Segoe UI", sans-serif;
        text-decoration: none;
        white-space: nowrap;
        transition: transform .22s ease, box-shadow .22s ease, filter .22s ease;
        animation: czAdCtaGlow 3s ease-in-out infinite;
      }
      #${BANNER_ID} .cz-ad-cta:hover {
        transform: translateY(-3px) scale(1.025);
        filter: brightness(1.06);
        box-shadow: 0 0 0 8px rgba(158, 226, 43, .18), 0 12px 30px rgba(142, 220, 35, .28);
      }
      #${BANNER_ID} .cz-ad-cta svg {
        width: 23px;
        height: 23px;
        flex: 0 0 auto;
      }
      #${BANNER_ID} .cz-ad-image-link {
        display: block;
        position: relative;
        overflow: hidden;
        border: 1px solid rgba(255,255,255,.22);
        border-radius: clamp(16px, 3vw, 28px);
        line-height: 0;
        box-shadow: 0 9px 28px rgba(0,0,0,.25);
        transition: transform .25s ease, box-shadow .25s ease;
      }
      #${BANNER_ID} .cz-ad-image-link:hover {
        transform: translateY(-2px);
        box-shadow: 0 14px 34px rgba(0,0,0,.34), 0 0 22px rgba(76,139,255,.12);
      }
      #${BANNER_ID} .cz-ad-image {
        display: block;
        width: 100%;
        height: auto;
        max-width: 100%;
        border: 0;
        margin: 0;
      }
      #${BANNER_ID} .cz-ad-close {
        position: absolute;
        z-index: 2;
        top: clamp(12px, 2vw, 20px);
        right: clamp(12px, 2vw, 20px);
        width: 42px;
        height: 42px;
        display: grid;
        place-items: center;
        padding: 0;
        border: 1px solid rgba(255,255,255,.4);
        border-radius: 50%;
        background: rgba(12,18,30,.82);
        color: #f4f6fb;
        font: 300 30px/1 Arial, sans-serif;
        cursor: pointer;
        box-shadow: 0 4px 14px rgba(0,0,0,.28);
        transition: transform .2s ease, background .2s ease;
      }
      #${BANNER_ID} .cz-ad-close:hover {
        transform: rotate(90deg) scale(1.07);
        background: #27334a;
      }
      @keyframes czAdEnter {
        from { opacity: 0; transform: translateY(14px) scale(.985); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes czAdSweep {
        0%, 60% { left: -45%; opacity: 0; }
        72% { opacity: 1; }
        100% { left: 130%; opacity: 0; }
      }
      @keyframes czAdCtaGlow {
        0%, 100% { box-shadow: 0 0 0 7px rgba(158,226,43,.12), 0 8px 24px rgba(142,220,35,.16); }
        50% { box-shadow: 0 0 0 9px rgba(158,226,43,.18), 0 10px 28px rgba(142,220,35,.24); }
      }
      @media (max-width: 560px) {
        #${BANNER_ID} { width: calc(100% - 16px); padding: 14px; border-radius: 23px; margin: 14px auto 18px; }
        #${BANNER_ID} .cz-ad-top { align-items: stretch; flex-direction: column; gap: 14px; margin-bottom: 15px; padding-right: 34px; }
        #${BANNER_ID} .cz-ad-heading { font-size: clamp(17px, 5vw, 22px); }
        #${BANNER_ID} .cz-ad-cta { min-height: 46px; align-self: flex-start; border-radius: 16px; font-size: 16px; }
        #${BANNER_ID} .cz-ad-close { width: 34px; height: 34px; top: 10px; right: 10px; font-size: 25px; }
        #${BANNER_ID} .cz-ad-image-link { border-radius: 14px; }
      }
      @media (prefers-reduced-motion: reduce) {
        #${BANNER_ID}, #${BANNER_ID}::before, #${BANNER_ID} .cz-ad-cta { animation: none !important; }
        #${BANNER_ID} .cz-ad-cta, #${BANNER_ID} .cz-ad-image-link, #${BANNER_ID} .cz-ad-close { transition: none !important; }
      }
    `;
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

    var heading = document.createElement("h3");
    heading.className = "cz-ad-heading";
    heading.textContent = "Play Now And Earn Real Cash";

    var cta = document.createElement("a");
    cta.className = "cz-ad-cta";
    cta.href = CLICK_URL;
    cta.target = "_blank";
    cta.rel = "noopener noreferrer";
    cta.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3"></rect><path d="M2.5 9h19M7 14h4"></path></svg><span>Get ID Now</span>';

    var close = document.createElement("button");
    close.className = "cz-ad-close";
    close.type = "button";
    close.setAttribute("aria-label", "Close advertisement");
    close.textContent = "×";
    close.addEventListener("click", function () {
      wrapper.remove();
    });

    var anchor = document.createElement("a");
    anchor.className = "cz-ad-image-link";
    anchor.href = CLICK_URL;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";

    var image = document.createElement("img");
    image.className = "cz-ad-image";
    image.src = IMAGE_URL;
    image.alt = "Sponsored banner";
    image.loading = "lazy";
    image.decoding = "async";

    anchor.appendChild(image);
    top.appendChild(heading);
    top.appendChild(cta);
    wrapper.appendChild(top);
    wrapper.appendChild(anchor);
    wrapper.appendChild(close);

    var target = document.querySelector("#watch .channel-grid, .channels, #p1 .lh, #p1 .chs, .fc-events, .cz-match-panel, #cz-player-details");
    if (target && target.parentNode) target.parentNode.insertBefore(wrapper, target);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createBanner, { once: true });
  } else {
    createBanner();
  }
})();