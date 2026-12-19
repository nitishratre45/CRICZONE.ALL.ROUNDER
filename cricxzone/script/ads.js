/* CRICXZONE SPONSOR BANNER
 * Edit IMAGE_URL and CLICK_URL here to update the ad across all pages.
 */
(function () {
  "use strict";
  var IMAGE_URL = "https://i.imgur.com/rLEYEqA.jpeg";
  var CLICK_URL = "https://cutt.ly/2yLdrDz8";
  var ID = "cricxzone-ace2king-ad";

  function renderAd() {
    if (!document.body || document.getElementById(ID)) return;
    var wrap = document.createElement("div");
    wrap.id = ID;
    wrap.style.cssText = "width:100%;max-width:1280px;margin:12px auto;padding:0 10px;box-sizing:border-box;text-align:center;";
    var link = document.createElement("a");
    link.href = CLICK_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.style.cssText = "display:block;line-height:0;";
    var img = document.createElement("img");
    img.src = IMAGE_URL;
    img.alt = "Sponsored banner";
    img.loading = "lazy";
    img.decoding = "async";
    img.style.cssText = "display:block;width:100%;height:auto;max-width:100%;border:0;border-radius:8px;margin:0 auto;";
    link.appendChild(img);
    wrap.appendChild(link);
    document.body.insertBefore(wrap, document.body.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAd, { once: true });
  } else {
    renderAd();
  }
})();