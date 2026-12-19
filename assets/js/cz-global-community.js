/* CRICZONE Global Loading + Community Popup — shared across all site folders */
(function () {
  if (window.__CZ_GLOBAL_COMMUNITY__) return;
  window.__CZ_GLOBAL_COMMUNITY__ = true;

  var photos = [
    { name: "ROHIT SHARMA", src: "https://www.bcci.tv/_next/image?q=75&url=%2Fapi%2Fteam-assets%3Fpathname%3Dsquad%252F11326.png%26brand%3Dbcci%26fallback%3Dfallback-player-men&w=3840" },
    { name: "VIRAT KOHLI", src: "https://static-files.cricket-australia.pulselive.com/headshots/440/10917-camedia.png" }
  ];
  var reducedMotion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  // Preload both portraits so the 1-second swap is immediate and reliable.
  photos.forEach(function(photo){var preload=new Image();preload.decoding="async";preload.src=photo.src;});
  var telegram = "https://t.me/+pN15_8gc54s2NDU1";

  /* Build each portrait pair once. Rotation only toggles opacity; image URLs are never reassigned. */
  function createPhotoPair(container, className) {
    container.style.position = "relative";
    photos.forEach(function(photo,index){
      var img = document.createElement("img");
      img.className = className;
      img.alt = photo.name;
      img.decoding = "async";
      img.src = photo.src;
      img.style.position = "absolute";
      img.style.inset = "0";
      img.style.opacity = index === 0 ? "1" : "0";
      img.style.transition = "opacity .18s ease";
      img.style.pointerEvents = "none";
      container.appendChild(img);
    });
    return Array.from(container.querySelectorAll("img"));
  }
  function showPhotoPair(images,index) {
    images.forEach(function(img,i){
      img.style.opacity = i === index ? "1" : "0";
    });
  }

  /* Replace cricket emoji in site navbar/brand marks with rotating player portraits. */
  var logoPhotoIndex = 0;
  function updateBrandPhotos(root) {
    var selector = ".cz-brand-mark,.brand-mark,.brand-icon,.logo-icon,[class*='brand-mark']";
    var candidates = [];
    if (!root || root.nodeType === 9) {
      candidates = Array.from(document.querySelectorAll(selector));
    } else if (root.nodeType === 1) {
      if (root.matches(selector)) candidates.push(root);
      candidates = candidates.concat(Array.from(root.querySelectorAll(selector)));
    }
    candidates.forEach(function (el) {
      if (el.dataset.czPlayerLogo === "1") return;
      var hasCricketEmoji = (el.textContent || "").trim() === "🏏";
      var isLogoContainer = /brand-mark|brand-icon|logo-icon/i.test(String(el.className || ""));
      if (!hasCricketEmoji && !isLogoContainer) return;
      if (!hasCricketEmoji && el.querySelector("img,svg")) return;
      el.dataset.czPlayerLogo = "1";
      el.classList.add("cz-player-brand-photo");
      el.replaceChildren();
      createPhotoPair(el, "cz-player-brand-img");
    });
  }
  var brandPhotoStyle = document.createElement("style");
  brandPhotoStyle.textContent = ".cz-player-brand-photo{position:relative!important;isolation:isolate!important;overflow:hidden!important;padding:0!important;border:1px solid rgba(105,205,255,.28)!important;outline:0!important;box-shadow:0 3px 12px rgba(0,0,0,.22),0 0 14px rgba(40,160,255,.08)!important;background:#101b2b!important;border-radius:11px!important;transform:translateZ(0);transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease!important}.cz-player-brand-photo:after{content:\"\";position:absolute;inset:-40% auto -40% -75%;width:42%;pointer-events:none;background:linear-gradient(105deg,transparent,rgba(255,255,255,.24),transparent);transform:skewX(-18deg);animation:cz-brand-sheen 6s ease-in-out infinite}.cz-player-brand-img{position:absolute!important;inset:0!important;z-index:0;display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center 20%!important;border:0!important;outline:0!important;box-shadow:none!important;border-radius:inherit!important;opacity:0;transition:opacity .22s ease,transform .28s ease!important}.cz-player-brand-photo:hover{transform:translateY(-2px) scale(1.035)!important;border-color:rgba(105,205,255,.65)!important;box-shadow:0 7px 18px rgba(0,0,0,.28),0 0 18px rgba(40,160,255,.2)!important}.cz-player-brand-photo:hover .cz-player-brand-img{transform:scale(1.06)!important}@keyframes cz-brand-sheen{0%,68%,100%{left:-75%;opacity:0}74%{opacity:1}92%{left:140%;opacity:0}}@media(prefers-reduced-motion:reduce){.cz-player-brand-photo,.cz-player-brand-img{transition:none!important}.cz-player-brand-photo:after{animation:none!important}.cz-player-brand-photo:hover,.cz-player-brand-photo:hover .cz-player-brand-img{transform:none!important}}";
  document.head.appendChild(brandPhotoStyle);
  updateBrandPhotos(document);
  var brandObserver = null;
  var brandScanQueued = false;
  function startBrandObserver() {
    if (brandObserver || !document.documentElement) return;
    brandObserver = new MutationObserver(function(records) {
      if (brandScanQueued) return;
      brandScanQueued = true;
      window.requestAnimationFrame(function() {
        brandScanQueued = false;
        records.forEach(function(record) {
          record.addedNodes.forEach(function(node) {
            if (node.nodeType === 1) updateBrandPhotos(node);
          });
        });
      });
    });
    brandObserver.observe(document.documentElement,{childList:true,subtree:true});
  }
  function stopBrandObserver() {
    if (brandObserver) brandObserver.disconnect();
    brandObserver = null;
    brandScanQueued = false;
  }
  startBrandObserver();
  var brandPhotoTimer = null;
  function rotateBrandPhotos() {
    if (document.hidden || reducedMotion.matches) return;
    logoPhotoIndex = (logoPhotoIndex + 1) % photos.length;
    document.querySelectorAll(".cz-player-brand-photo").forEach(function(container){
      showPhotoPair(Array.from(container.querySelectorAll(".cz-player-brand-img")),logoPhotoIndex);
    });
  }
  var style = document.createElement("style");
  style.textContent = `
    #cz-global-loader{position:fixed;inset:0;z-index:2147483646;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 48%,#17112c 0%,#090910 42%,#050509 100%);color:#f7f5ff;font-family:Inter,system-ui,sans-serif;opacity:1;visibility:visible;transition:opacity .45s,visibility .45s}
    #cz-global-loader.cz-hide{opacity:0;visibility:hidden;pointer-events:none}
    #cz-global-loader .cz-load-inner{width:min(82vw,330px);text-align:center}
    #cz-global-loader .cz-photo-frame{position:relative;width:126px;height:126px;margin:0 auto 25px;border-radius:30px;padding:2px;background:linear-gradient(135deg,#8b5cf6,#2563eb,#a855f7);box-shadow:0 0 65px #7138d755;overflow:hidden}
    #cz-global-loader img{width:100%;height:100%;display:block;object-fit:cover;object-position:center 20%;border-radius:28px;background:#171722;transition:opacity .25s}
    #cz-global-loader .cz-load-brand{font-size:27px;font-weight:900;letter-spacing:5px;margin:0 0 10px}
    #cz-global-loader .cz-load-caption{font-size:11px;letter-spacing:3px;color:#9a91b1;text-transform:uppercase}
    #cz-global-loader .cz-load-track{height:4px;border-radius:20px;background:#ffffff12;margin:34px auto 0;overflow:hidden;width:82%}
    #cz-global-loader .cz-load-track:after{content:"";display:block;height:100%;width:38%;border-radius:20px;background:linear-gradient(90deg,#8b5cf6,#3478ff);animation:cz-load-progress 1.25s ease-in-out infinite alternate}
    @keyframes cz-load-progress{from{transform:translateX(-110%)}to{transform:translateX(270%)}}
    #cz-global-community{position:fixed;inset:0;z-index:2147483645;display:grid;place-items:center;padding:18px;background:#05050bdc;backdrop-filter:blur(13px);-webkit-backdrop-filter:blur(13px);opacity:0;visibility:hidden;transition:opacity .38s cubic-bezier(.22,1,.36,1),visibility .38s,backdrop-filter .38s ease;font-family:Inter,system-ui,sans-serif;color:#f8f7ff}
    #cz-global-community.cz-show{opacity:1;visibility:visible}
    #cz-global-community .cz-community-card{position:relative;width:min(100%,440px);padding:30px 22px 25px;text-align:center;border:1px solid #ffffff20;border-radius:30px;background:radial-gradient(ellipse at 50% 0%,#6d36a52b,transparent 55%),linear-gradient(145deg,#171323,#090a12 78%);box-shadow:0 25px 90px #000a,0 0 45px #7138d51c;transform:translate3d(0,22px,0) scale(.965);opacity:0;transition:transform .42s cubic-bezier(.16,1,.3,1),opacity .32s ease}
    #cz-global-community.cz-show .cz-community-card{transform:translate3d(0,0,0) scale(1);opacity:1;transition-delay:.03s}
    #cz-global-community .cz-community-close{position:absolute;right:13px;top:13px;width:36px;height:36px;border:1px solid #ffffff25;border-radius:50%;background:#ffffff0b;color:#ddd;font-size:23px;cursor:pointer}
    #cz-global-community .cz-community-photo{position:relative;width:90px;height:90px;margin:4px auto 16px;border-radius:24px;overflow:hidden;border:1px solid #ffffff22;box-shadow:0 0 32px #7040b933}
    #cz-global-community .cz-community-photo img{width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block}
    #cz-global-community .cz-community-tag{display:inline-block;margin-bottom:12px;padding:8px 14px;border:1px solid #8b5cf64a;border-radius:30px;background:#6d36a51b;color:#c8b2ff;font-size:10px;font-weight:900;letter-spacing:1.6px}
    #cz-global-community h2{font-size:clamp(23px,6vw,30px);line-height:1.15;margin:0;font-weight:850;letter-spacing:-.7px}
    #cz-global-community .cz-community-copy{color:#aaa6b8;font-size:14px;line-height:1.55;margin:12px auto 22px;max-width:310px}
    #cz-global-community .cz-community-cats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:20px}
    #cz-global-community .cz-community-cat{padding:15px 5px 12px;border:1px solid #ffffff12;border-radius:18px;background:#ffffff08;color:#c8c4d3;font-size:12px}
    #cz-global-community .cz-community-cat b{display:block;font-size:25px;margin-bottom:5px}
    #cz-global-community .cz-community-join{min-height:60px;display:flex;align-items:center;justify-content:center;gap:12px;border:1px solid #a9baff55;border-radius:17px;background:linear-gradient(105deg,#7838e8,#285fe9 58%,#168bd4);color:#fff;text-decoration:none;font-size:14px;font-weight:900;letter-spacing:.8px;box-shadow:0 12px 30px #4934d94a;transition:transform .2s ease,filter .2s ease,box-shadow .2s ease}
    #cz-global-community .cz-community-join:hover{transform:translateY(-2px);filter:brightness(1.1);box-shadow:0 16px 36px #4934d977}
    #cz-global-community .cz-community-join:focus-visible,#cz-global-community .cz-community-close:focus-visible{outline:2px solid #d5ef7b;outline-offset:4px}
    #cz-global-community .cz-community-join span:first-child{font-size:22px}
    #cz-global-community .cz-community-foot{margin:16px 0 0;color:#89839d;font-size:10px;letter-spacing:1.5px;font-weight:800}
    #cz-global-community .cz-community-trust{margin:9px 0 0;color:#aaa6b8;font-size:11px;line-height:1.4}
    #cz-global-community .cz-community-cat{transition:transform .2s ease,border-color .2s ease,background .2s ease}
    #cz-global-community .cz-community-cat:hover{transform:translateY(-2px);border-color:#8b5cf64a;background:#8b5cf615}
    @media(max-height:650px){#cz-global-community{align-items:start;overflow-y:auto}#cz-global-community .cz-community-card{margin:auto;padding:22px 18px}#cz-global-community .cz-community-photo{width:68px;height:68px;margin-bottom:10px}#cz-global-community .cz-community-copy{margin:8px auto 14px}#cz-global-community .cz-community-cats{margin-bottom:14px}#cz-global-community .cz-community-foot{margin-top:12px}}
    @media(max-width:380px){#cz-global-community .cz-community-card{padding:26px 16px 21px}#cz-global-community .cz-community-cats{gap:7px}#cz-global-community .cz-community-cat{padding:12px 3px;font-size:11px}}
    /* Hard viewport centering: prevent popup clipping on narrow screens and short viewports */
    #cz-global-community{position:fixed!important;top:0!important;right:0!important;bottom:0!important;left:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;min-width:0!important;max-width:100vw!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;overflow-x:hidden!important;overflow-y:auto!important;padding:16px!important}
    #cz-global-community .cz-community-card{display:block!important;flex:0 1 440px!important;width:100%!important;max-width:440px!important;min-width:0!important;max-height:calc(100dvh - 32px)!important;margin:0 auto!important;box-sizing:border-box!important;overflow-y:auto!important;overscroll-behavior:contain}
    #cz-global-community .cz-community-cats{width:100%;grid-template-columns:repeat(3,minmax(0,1fr))}
    #cz-global-community .cz-community-cat{min-width:0;overflow-wrap:anywhere}
    @media(max-width:560px){
      #cz-global-community{padding:12px!important}
      #cz-global-community .cz-community-card{flex-basis:auto;width:100%!important;max-width:420px!important;max-height:calc(100dvh - 24px)!important;padding:24px 16px 20px!important;border-radius:22px}
      #cz-global-community .cz-community-photo{width:76px;height:76px;margin:2px auto 12px}
      #cz-global-community .cz-community-copy{margin:9px auto 16px;font-size:13px}
      #cz-global-community .cz-community-cat{padding:12px 4px 10px;font-size:11px}
      #cz-global-community .cz-community-cat b{font-size:22px}
      #cz-global-community .cz-community-join{min-height:54px;font-size:12px}
    }
    @media(max-height:620px){
      #cz-global-community{align-items:flex-start!important}
      #cz-global-community .cz-community-card{margin:auto!important;max-height:calc(100dvh - 24px)!important;padding:17px 16px!important}
      #cz-global-community .cz-community-photo{width:58px;height:58px;margin:0 auto 8px}
      #cz-global-community .cz-community-tag{margin-bottom:7px;padding:6px 10px}
      #cz-global-community .cz-community-copy{margin:7px auto 10px}
      #cz-global-community .cz-community-cats{margin-bottom:11px}
      #cz-global-community .cz-community-foot{margin-top:9px}
    }
    @media(prefers-reduced-motion:reduce){#cz-global-loader,#cz-global-community,#cz-global-community .cz-community-card{transition:none!important;transform:none!important;opacity:1!important}#cz-global-loader .cz-load-track:after{animation:none}}
  `;
  document.head.appendChild(style);



  var loader=document.createElement("div");
  loader.id="cz-global-loader";
  loader.innerHTML='<div class="cz-load-inner"><div class="cz-photo-frame"></div><div class="cz-load-brand">CRICZONE</div><div class="cz-load-caption">CONNECTING TO CRICZONE...</div><div class="cz-load-track"></div></div>';
  document.documentElement.appendChild(loader);

  /* Keep the global loader visible until the initial page load and tracked data requests settle. */
  var loaderStartedAt = Date.now();
  var loaderMinVisible = 650;
  var loaderPendingRequests = 0;
  var loaderWindowLoaded = document.readyState === "complete";
  var loaderHideTimer = null;
  var loaderSafetyTimer = null;
  var loaderHidden = false;

  function tryHideGlobalLoader() {
    if (loaderHidden || !loaderWindowLoaded || loaderPendingRequests > 0) return;
    var remaining = Math.max(0, loaderMinVisible - (Date.now() - loaderStartedAt));
    if (loaderHideTimer) window.clearTimeout(loaderHideTimer);
    loaderHideTimer = window.setTimeout(function() {
      if (loaderHidden || loaderPendingRequests > 0 || !loaderWindowLoaded) return;
      loaderHidden = true;
      if (loaderSafetyTimer) window.clearTimeout(loaderSafetyTimer);
      if (rotateTimer) window.clearInterval(rotateTimer);
      rotateTimer = null;
      loader.classList.add("cz-hide");
    }, remaining);
  }

  function trackLoaderRequest(promise) {
    loaderPendingRequests++;
    return promise.finally(function() {
      loaderPendingRequests = Math.max(0, loaderPendingRequests - 1);
      tryHideGlobalLoader();
    });
  }

  if (typeof window.fetch === "function") {
    var originalLoaderFetch = window.fetch;
    window.fetch = function() {
      var result;
      try { result = originalLoaderFetch.apply(this, arguments); }
      catch (error) {
        tryHideGlobalLoader();
        throw error;
      }
      return trackLoaderRequest(Promise.resolve(result));
    };
  }

  if (window.XMLHttpRequest) {
    var originalXhrSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function() {
      var xhr = this;
      loaderPendingRequests++;
      var finished = false;
      function finishTrackedXhr() {
        if (finished) return;
        finished = true;
        xhr.removeEventListener("loadend", finishTrackedXhr);
        loaderPendingRequests = Math.max(0, loaderPendingRequests - 1);
        tryHideGlobalLoader();
      }
      xhr.addEventListener("loadend", finishTrackedXhr);
      try { return originalXhrSend.apply(xhr, arguments); }
      catch (error) { finishTrackedXhr(); throw error; }
    };
  }

  window.addEventListener("load", function() {
    loaderWindowLoaded = true;
    tryHideGlobalLoader();
  }, { once: true });

  /* Safety fallback prevents a stalled third-party request from covering the site indefinitely. */
  loaderSafetyTimer = window.setTimeout(function() {
    if (loaderHidden) return;
    loaderHidden = true;
    if (loaderHideTimer) window.clearTimeout(loaderHideTimer);
    if (rotateTimer) window.clearInterval(rotateTimer);
    rotateTimer = null;
    loader.classList.add("cz-hide");
  }, 20000);

  var loadImages=createPhotoPair(loader.querySelector(".cz-photo-frame"),"cz-load-img");
  var photoIndex=0;
  function setPhoto(index){
    photoIndex=index%photos.length;
    showPhotoPair(loadImages,photoIndex);
  }
  setPhoto(0);
  // Loader photo rotation starts/stops with page visibility in startRuntime().

  var popup=document.createElement("div");
  popup.id="cz-global-community";
  popup.innerHTML='<section class="cz-community-card" role="dialog" aria-modal="true" aria-labelledby="cz-community-title"><button class="cz-community-close" type="button" aria-label="Close">×</button><div class="cz-community-photo"></div><div class="cz-community-tag">✦ CRICZONE COMMUNITY</div><h2 id="cz-community-title">Join Our Channels</h2><p class="cz-community-copy">For Clips, Links and Premium Contents</p><div class="cz-community-cats"><div class="cz-community-cat"><b>🎬</b>Clips</div><div class="cz-community-cat"><b>🔗</b>Links</div><div class="cz-community-cat"><b>⭐</b>Premium</div></div><a class="cz-community-join" href="'+telegram+'" target="_self" rel="noopener noreferrer" role="button" aria-label="Open CRICZONE Telegram invite"><span>✈</span><span>JOIN TELEGRAM</span><span>➜</span></a><div class="cz-community-foot">CRICZONE • COMMUNITY</div><p class="cz-community-trust">Free to join · Get updates in our Telegram community</p></section>';
  document.documentElement.appendChild(popup);
  var popupImages=createPhotoPair(popup.querySelector(".cz-community-photo"),"cz-popup-img");
  var popupPhotoIndex=0;
  function setPopupPhoto(index){
    popupPhotoIndex=index%photos.length;
    showPhotoPair(popupImages,popupPhotoIndex);
  }
  setPopupPhoto(0);
  var popupVisible = false;
  var popupTimer = null;
  var popupDueAt = 0;
  var popupRemaining = 5000;
  var popupRepeatDelays = [60000, 300000, 600000, 900000];
  var popupRepeatIndex = 0;
  var returnFocusTo = null;
  var popupCloseButton = popup.querySelector(".cz-community-close");

  popup.setAttribute("aria-hidden","true");
  popup.setAttribute("tabindex","-1");

  function schedulePopup(delay) {
    if (popupTimer) window.clearTimeout(popupTimer);
    popupRemaining = Math.max(0, delay);
    popupDueAt = Date.now() + popupRemaining;
    if (document.hidden) return;
    popupTimer = window.setTimeout(function() {
      popupTimer = null;
      popupRemaining = 0;
      showPopup();
    }, popupRemaining);
  }

  function showPopup() {
    if (popupVisible || document.hidden) return;
    popupVisible = true;
    returnFocusTo = document.activeElement;
    popup.classList.add("cz-show");
    popup.setAttribute("aria-hidden","false");
    popupCloseButton.focus({preventScroll:true});
  }

  function closePopup() {
    if (!popupVisible) return;
    popupVisible = false;
    popup.classList.remove("cz-show");
    popup.setAttribute("aria-hidden","true");
    if (returnFocusTo && typeof returnFocusTo.focus === "function") {
      returnFocusTo.focus({preventScroll:true});
    }
    returnFocusTo = null;
    var nextDelay = popupRepeatDelays[Math.min(popupRepeatIndex, popupRepeatDelays.length - 1)];
    popupRepeatIndex++;
    schedulePopup(nextDelay);
  }

  function handlePopupKeys(event) {
    if (!popupVisible) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closePopup();
      return;
    }
    if (event.key !== "Tab") return;
    var focusable = Array.from(popup.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'))
      .filter(function(el){ return el.offsetWidth || el.offsetHeight || el.getClientRects().length; });
    if (!focusable.length) {
      event.preventDefault();
      popupCloseButton.focus();
      return;
    }
    var first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  }

  popup.addEventListener("click",function(event){
    if(event.target === popup) closePopup();
  });
  document.addEventListener("keydown",handlePopupKeys);

  /* Navigate directly to the invite in the same tab so desktop Telegram/browser handoff is not blocked as a popup. */
  var joinLink=popup.querySelector(".cz-community-join");
  joinLink.addEventListener("click",function(event){
    event.preventDefault();
    window.location.assign(telegram);
  });

  /* Dismiss only through the explicit close button. */
  popupCloseButton.addEventListener("click",closePopup);

  var rotateTimer = null;
  var popupRotate = null;
  var brandPhotoTimer = null;
  var loaderTimer = null;
  var legacyObserver = null;

  function removeLegacyPopups(root) {
    var ids = ["cz-tg-local-modal","cz5-tg-modal","telegramModal","tgOverlay"];
    ids.forEach(function(id) {
      if (root && root.nodeType === 1 && root.id === id) root.remove();
      if (root && root.querySelectorAll) root.querySelectorAll("#" + id).forEach(function(el){el.remove();});
      var existing = document.getElementById(id);
      if (existing) existing.remove();
    });
  }

  function startLegacyObserver() {
    if (legacyObserver || !document.documentElement) return;
    legacyObserver = new MutationObserver(function(records) {
      records.forEach(function(record) {
        record.addedNodes.forEach(function(node) {
          if (node.nodeType === 1) removeLegacyPopups(node);
        });
      });
    });
    legacyObserver.observe(document.documentElement,{childList:true,subtree:true});
    removeLegacyPopups(document);
  }

  function startRuntime() {
    startBrandObserver();
    startLegacyObserver();
    if (!document.hidden && !reducedMotion.matches) {
      if (!brandPhotoTimer) brandPhotoTimer = window.setInterval(rotateBrandPhotos,15000);
      if (!popupRotate) popupRotate = window.setInterval(function(){
        if (popupVisible && !document.hidden) setPopupPhoto(popupPhotoIndex+1);
      },1000);
      if (!rotateTimer && !loader.classList.contains("cz-hide")) {
        rotateTimer = window.setInterval(function(){setPhoto(photoIndex+1);},1000);
      }
    }
    if (!popupVisible && !popupTimer) {
      schedulePopup(popupRemaining);
    }
  }

  function stopRuntime() {
    if (rotateTimer) window.clearInterval(rotateTimer);
    if (popupRotate) window.clearInterval(popupRotate);
    if (brandPhotoTimer) window.clearInterval(brandPhotoTimer);
    if (loaderTimer) window.clearTimeout(loaderTimer);
    if (popupTimer) {
      popupRemaining = Math.max(0,popupDueAt-Date.now());
      window.clearTimeout(popupTimer);
    }
    rotateTimer = popupRotate = brandPhotoTimer = loaderTimer = popupTimer = null;
    stopBrandObserver();
    if (legacyObserver) legacyObserver.disconnect();
    legacyObserver = null;
  }

  document.addEventListener("visibilitychange",function(){
    if (document.hidden) stopRuntime();
    else startRuntime();
  });
  window.addEventListener("pagehide",stopRuntime);
  window.addEventListener("pageshow",function(event){
    if (event.persisted) startRuntime();
  });

  /* Preserve the original 2-second loader and 5-second first popup timings. */
  startRuntime();
})();