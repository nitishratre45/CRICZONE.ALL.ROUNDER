(() => {
  "use strict";
  const cfg = window.CRICZONE_SMAT_CONFIG || {};
  const video = document.getElementById("video");
  const overlay = document.getElementById("overlay");
  const title = document.getElementById("overlayTitle");
  const message = document.getElementById("overlayMessage");
  const kicker = document.getElementById("overlayKicker");
  const label = document.getElementById("liveLabel");
  const header = document.getElementById("headerStatus");
  const badge = document.getElementById("liveBadge");
  const retryButton = document.getElementById("retry");
  const soundButton = document.getElementById("sound");
  const toast = document.getElementById("toast");
  let hls = null, retryTimer = null, retryDelay = Number(cfg.retryDelayMs) || 5000;
  let destroyed = false, isLive = false, fatalCount = 0;

  const setStatus = (text, live = false) => {
    label.textContent = text;
    header.textContent = text;
    badge.classList.toggle("ok", live);
    isLive = live;
    if (live) overlay.hidden = true;
  };
  const showOverlay = (heading, detail, small = "LIVE BROADCAST") => {
    title.innerHTML = heading;
    message.textContent = detail;
    kicker.textContent = small;
    overlay.hidden = false;
  };
  const showError = text => { toast.textContent = text; toast.hidden = false; };
  const clearError = () => { toast.hidden = true; toast.textContent = ""; };
  const stopHls = () => {
    if (hls) { hls.destroy(); hls = null; }
    video.pause();
    video.removeAttribute("src");
    video.load();
  };
  const scheduleRetry = () => {
    if (destroyed || retryTimer) return;
    const delay = Math.min(retryDelay, Number(cfg.maxRetryDelayMs) || 20000);
    setStatus("RETRYING");
    showOverlay("RECONNECTING<br>TO LIVE FEED", "The connection dropped. CRICZONE is trying again.");
    retryTimer = setTimeout(() => {
      retryTimer = null;
      retryDelay = Math.min(retryDelay * 1.5, Number(cfg.maxRetryDelayMs) || 20000);
      connect();
    }, delay);
  };
  const connect = () => {
    if (destroyed) return;
    clearTimeout(retryTimer); retryTimer = null;
    clearError(); stopHls(); fatalCount = 0;
    if (!/^https:\/\//i.test(cfg.hlsUrl || "") || cfg.hlsUrl.includes("YOUR-")) {
      setStatus("SETUP REQUIRED");
      showOverlay("STREAM URL<br>NOT CONFIGURED", "Add a valid public HTTPS HLS playlist URL in config.js.");
      return;
    }
    setStatus("CONNECTING");
    showOverlay("CONNECTING TO<br>THE LIVE FEED", "Loading the live playlist. Please wait.");
    if (window.Hls && Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true, lowLatencyMode: true, backBufferLength: 30,
        liveSyncDurationCount: 3, maxLiveSyncPlaybackRate: 1.5,
        manifestLoadingTimeOut: 15000, manifestLoadingMaxRetry: 3,
        levelLoadingTimeOut: 15000, fragLoadingTimeOut: 20000
      });
      hls.on(Hls.Events.MEDIA_ATTACHED, () => hls.loadSource(cfg.hlsUrl));
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {
          showOverlay("TAP PLAY<br>TO START", "Your browser blocked autoplay. Press play on the video.");
          setStatus("TAP TO PLAY");
        });
      });
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (!data.fatal) {
          if (data.details === Hls.ErrorDetails.BUFFER_STALLED_ERROR) setStatus("BUFFERING");
          return;
        }
        fatalCount++;
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR && fatalCount < 3) {
          setStatus("NETWORK RETRY");
          hls.startLoad();
          return;
        }
        if (data.type === Hls.ErrorTypes.MEDIA_ERROR && fatalCount < 3) {
          setStatus("RECOVERING");
          hls.recoverMediaError();
          return;
        }
        showError("Stream error: " + (data.details || data.type || "unknown"));
        scheduleRetry();
      });
      hls.attachMedia(video);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = cfg.hlsUrl;
      video.addEventListener("loadedmetadata", () => video.play().catch(() => setStatus("TAP TO PLAY")), { once: true });
      video.addEventListener("error", () => { showError("Unable to load HLS playlist or media segments."); scheduleRetry(); }, { once: true });
    } else {
      setStatus("UNSUPPORTED");
      showOverlay("BROWSER NOT<br>SUPPORTED", "Please use an updated Chrome, Edge or Safari browser.");
    }
  };

  video.addEventListener("playing", () => { retryDelay = Number(cfg.retryDelayMs) || 5000; clearError(); setStatus("LIVE NOW", true); });
  video.addEventListener("waiting", () => { if (isLive) setStatus("BUFFERING"); });
  video.addEventListener("stalled", () => { if (!retryTimer) setStatus("BUFFERING"); });
  video.addEventListener("error", () => { if (!hls) { showError("Video playback error. Retrying…"); scheduleRetry(); } });
  retryButton.addEventListener("click", connect);
  soundButton.addEventListener("click", () => {
    video.muted = !video.muted;
    soundButton.textContent = video.muted ? "UNMUTE AUDIO" : "MUTE AUDIO";
    if (!video.muted) video.play().catch(() => {});
  });
  window.addEventListener("online", connect);
  window.addEventListener("offline", () => { setStatus("OFFLINE"); showOverlay("INTERNET<br>DISCONNECTED", "Check your internet connection. The player will retry when you are online."); });
  window.addEventListener("pagehide", () => { destroyed = true; clearTimeout(retryTimer); stopHls(); });
  connect();
})();