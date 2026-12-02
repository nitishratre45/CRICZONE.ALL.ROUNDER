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
  let hls = null, retryTimer = null, watchdog = null, stallTimer = null;
  let retryDelay = Number(cfg.retryDelayMs) || 5000;
  let destroyed = false, isLive = false, fatalCount = 0, manifestReady = false;

  video.controls = true;
  video.playsInline = true;
  video.preload = "auto";
  video.setAttribute("controlsList", "nodownload noplaybackrate");
  video.disablePictureInPicture = false;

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
  const clearStall = () => { clearTimeout(stallTimer); stallTimer = null; };
  const stopHls = () => {
    clearTimeout(watchdog); clearStall();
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
  const tryPlay = () => {
    clearError();
    if (!manifestReady) {
      showOverlay("CONNECTING TO<br>THE LIVE FEED", "Still loading the live stream. Please wait.");
      setStatus("CONNECTING");
      return;
    }
    video.muted = true;
    video.play().then(() => {
      overlay.hidden = true;
      setStatus("STARTING");
    }).catch(error => {
      console.warn("[SMAT] User-initiated play failed:", error);
      showOverlay("PLAYBACK BLOCKED", "Tap play on the video controls to try again.");
      showError("Play failed: " + (error.message || error.name));
      setStatus("PLAY ERROR");
    });
  };
  const recoverStall = () => {
    clearStall();
    if (!manifestReady || video.paused || destroyed) return;
    stallTimer = setTimeout(() => {
      if (!video.paused && video.readyState < 3) {
        console.warn("[SMAT] Playback stalled; attempting recovery.");
        setStatus("RECOVERING");
        if (hls) {
          try {
            if (hls.media && hls.media.error) hls.recoverMediaError();
            else hls.startLoad(-1);
          } catch (error) { console.warn("[SMAT] Recovery attempt failed:", error); }
        } else if (video.currentTime > 0) {
          try { video.currentTime = Math.max(0, video.currentTime - 0.5); } catch (_) {}
          video.load();
        }
      }
    }, 9000);
  };
  const connect = () => {
    if (destroyed) return;
    clearTimeout(retryTimer); retryTimer = null;
    clearError(); stopHls(); fatalCount = 0; manifestReady = false;
    retryButton.textContent = "RETRY STREAM";
    if (!/^https:\/\//i.test(cfg.hlsUrl || "") || cfg.hlsUrl.includes("YOUR-")) {
      setStatus("SETUP REQUIRED");
      showOverlay("STREAM URL<br>NOT CONFIGURED", "Add a valid public HTTPS HLS playlist URL in config.js.");
      return;
    }
    setStatus("CONNECTING");
    showOverlay("CONNECTING TO<br>THE LIVE FEED", "Loading the live playlist. Please wait.");
    watchdog = setTimeout(() => {
      if (!manifestReady && !isLive) {
        showError("The player is taking too long to load the playlist. Please retry.");
        setStatus("STREAM STALLED");
      }
    }, 18000);

    if (window.Hls && Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        backBufferLength: 20,
        maxBufferLength: 24,
        maxMaxBufferLength: 36,
        maxBufferHole: 0.8,
        liveSyncDurationCount: 3,
        liveMaxLatencyDurationCount: 10,
        maxLiveSyncPlaybackRate: 1.15,
        manifestLoadingTimeOut: 20000,
        manifestLoadingMaxRetry: 5,
        manifestLoadingRetryDelay: 1000,
        levelLoadingTimeOut: 20000,
        levelLoadingMaxRetry: 5,
        fragLoadingTimeOut: 30000,
        fragLoadingMaxRetry: 6,
        startLevel: -1
      });
      hls.on(Hls.Events.MEDIA_ATTACHED, () => console.info("[SMAT] Media attached"));
      hls.on(Hls.Events.MANIFEST_LOADING, () => console.info("[SMAT] Loading manifest:", cfg.hlsUrl));
      hls.on(Hls.Events.MANIFEST_PARSED, (_event, data) => {
        manifestReady = true;
        clearTimeout(watchdog);
        console.info("[SMAT] Manifest parsed. Levels:", data.levels?.length || 0);
        setStatus("READY TO PLAY");
        showOverlay("TAP PLAY<br>TO START", "The stream is loaded. Tap PLAY LIVE to start playback.");
        retryButton.textContent = "PLAY LIVE";
        video.muted = true;
        video.play().catch(error => console.info("[SMAT] Autoplay blocked; waiting for user:", error));
      });
      hls.on(Hls.Events.FRAG_LOADED, (_event, data) => console.info("[SMAT] Segment loaded:", data.frag?.url || ""));
      hls.on(Hls.Events.ERROR, (_event, data) => {
        console.error("[SMAT] HLS error:", data.type, data.details, data);
        if (!data.fatal) {
          if (data.details === Hls.ErrorDetails.BUFFER_STALLED_ERROR) {
            setStatus("BUFFERING");
            recoverStall();
          }
          return;
        }
        fatalCount++;
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR && fatalCount < 4) {
          setStatus("NETWORK RETRY");
          setTimeout(() => { if (hls && !destroyed) hls.startLoad(-1); }, 1200);
          return;
        }
        if (data.type === Hls.ErrorTypes.MEDIA_ERROR && fatalCount < 4) {
          setStatus("RECOVERING");
          hls.recoverMediaError();
          return;
        }
        showError("HLS " + data.type + ": " + data.details);
        scheduleRetry();
      });
      hls.loadSource(cfg.hlsUrl);
      hls.attachMedia(video);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = cfg.hlsUrl;
      video.load();
      video.addEventListener("loadedmetadata", () => {
        manifestReady = true; clearTimeout(watchdog);
        setStatus("READY TO PLAY");
        showOverlay("TAP PLAY<br>TO START", "The stream is loaded. Tap PLAY LIVE to start playback.");
        retryButton.textContent = "PLAY LIVE";
        video.play().catch(() => {});
      }, { once: true });
      video.addEventListener("error", () => {
        showError("Native HLS playback failed. Check the playlist and media segments.");
        scheduleRetry();
      }, { once: true });
    } else {
      clearTimeout(watchdog);
      setStatus("UNSUPPORTED");
      showOverlay("BROWSER NOT<br>SUPPORTED", "Please use an updated Chrome, Edge or Safari browser.");
    }
  };

  video.addEventListener("playing", () => {
    retryDelay = Number(cfg.retryDelayMs) || 5000;
    clearError(); clearStall(); retryButton.textContent = "RETRY STREAM";
    setStatus("LIVE NOW", true);
  });
  video.addEventListener("waiting", () => {
    if (manifestReady) { setStatus("BUFFERING"); recoverStall(); }
  });
  video.addEventListener("stalled", () => {
    if (!retryTimer) { setStatus("BUFFERING"); recoverStall(); }
  });
  video.addEventListener("canplay", clearStall);
  video.addEventListener("timeupdate", clearStall);
  video.addEventListener("error", () => {
    const e = video.error;
    if (e) showError("Video error " + e.code + ": " + (e.message || "media decode/playback failure"));
  });
  retryButton.addEventListener("click", () => {
    if (manifestReady && video.paused) tryPlay();
    else connect();
  });
  soundButton.addEventListener("click", () => {
    video.muted = !video.muted;
    soundButton.textContent = video.muted ? "UNMUTE AUDIO" : "MUTE AUDIO";
    if (!video.muted) video.play().catch(() => {});
  });
  window.addEventListener("online", connect);
  window.addEventListener("offline", () => {
    setStatus("OFFLINE");
    showOverlay("INTERNET<br>DISCONNECTED", "Check your internet connection. The player will retry when you are online.");
  });
  window.addEventListener("pagehide", () => {
    destroyed = true; clearTimeout(retryTimer); stopHls();
  });
  connect();
})();