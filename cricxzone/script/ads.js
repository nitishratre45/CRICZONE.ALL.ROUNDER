/* CRICXZONE SPONSOR BANNER SCRIPT
   Include this file only where the banner should appear.
   Change IMAGE_URL and CLICK_URL here when needed.
*/
(function () {
  "use strict";

  var IMAGE_URL = "https://i.imgur.com/rLEYEqA.jpeg";
  var CLICK_URL = "https://cutt.ly/2yLdrDz8";
  var BANNER_ID = "cricxzone-ace2king-banner";

  function createBanner() {
    if (!document.body || document.getElementById(BANNER_ID)) return;

    var wrapper = document.createElement("div");
    wrapper.id = BANNER_ID;
    wrapper.style.cssText =
      "width:100%;max-width:1280px;margin:12px auto 14px;padding:0;" +
      "box-sizing:border-box;text-align:center;";

    var anchor = document.createElement("a");
    anchor.href = CLICK_URL;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.style.cssText = "display:block;line-height:0;";

    var image = document.createElement("img");
    image.src = IMAGE_URL;
    image.alt = "Sponsored banner";
    image.loading = "lazy";
    image.decoding = "async";
    image.style.cssText =
      "display:block;width:100%;height:auto;max-width:100%;" +
      "border:0;border-radius:8px;margin:0 auto;";

    anchor.appendChild(image);
    wrapper.appendChild(anchor);
    var target = document.querySelector("#watch .channel-grid, .channels, #p1 .lh, #p1 .chs, .fc-events, .cz-match-panel, #cz-player-details");
    if (target && target.parentNode) target.parentNode.insertBefore(wrapper, target);
    else return;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createBanner, { once: true });
  } else {
    createBanner();
  }
})();