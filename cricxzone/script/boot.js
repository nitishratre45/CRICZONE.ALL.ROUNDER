(function () {
  "use strict";

  var STAMP = String(Date.now());
  var FILE_MODE = location.protocol === "file:";

  var FILES = [
    "app.js",
    "live-events.js",
    "willow-live.js",
    "fancode.js",
    "world-sports.js",
    "sony-liv.js",
    "platform-status.js",
    "scroll-anim.js",
    "landing-news.js"
  ];

  var STARTED = false;

  var FALLBACK = {
    siteName: "CRICZONE",
    heroSlideDuration: 4000,
    heroButton: { bg: "#ffffff", text: "#0c0e12" },
    cardAccents: ["#38dcff", "#ff943c", "#34d399", "#a78bfa", "#f472b6", "#60a5fa", "#fbbf24", "#2dd4bf", "#f87171", "#a3e635"],
    otherSportsExclude: ["cricket", "football"],
    eventColors: { red:{bg:"#e03131",text:"#ffffff"}, blue:{bg:"#1971c2",text:"#ffffff"}, green:{bg:"#2f9e44",text:"#ffffff"}, orange:{bg:"#ff943c",text:"#2a1200"}, purple:{bg:"#7048e8",text:"#ffffff"}, black:{bg:"#111318",text:"#ffffff"}, white:{bg:"#ffffff",text:"#111318"} },
    defaultEventColor: "white",
    maxHeroMatches: 8,
    heroFeedUrl: "",
    apis: {
      football:            "https://sonujson-v5.pages.dev/Data/events/football.json",
      cricket:             "https://sonujson-v5.pages.dev/Data/events/cricket.json",
      willow:              "https://sonujson-v7.pages.dev/Data/willow.json",
      willowLive:          "https://sonujson-v7.pages.dev/Data/willow.json",
      willowSnapshot:      "https://sonujson-v5.pages.dev/Data/willow.json",
      fancode:             "https://raw.githubusercontent.com/kajju027/Fancode-Events-Json/refs/heads/main/fancode.json",
      fanCode:             "https://raw.githubusercontent.com/kajju027/Fancode-Events-Json/refs/heads/main/fancode.json",
      fancodeSnapshot:     "",
      fanCodeSnapshot:     "",
      worldSports:         "https://matchdekho.in/api/world-sports.json",
      worldSportsSnapshot: "",
      otherSports:         "https://sonujson-v6.pages.dev/Data/events/allinone.json",
      otherSportsSnapshot: "",
      sonyLiv:             "https://raw.githubusercontent.com/kajju027/SonyLiv-Events-Json/refs/heads/main/sonyliv.json",
      sony:                "https://raw.githubusercontent.com/kajju027/SonyLiv-Events-Json/refs/heads/main/sonyliv.json"
    },
    sections: {
      football:    { link: "/cricxzone/watch/football/",   idMode: "param", idKey: "id", viewAllLink: "/cricxzone/watch/football/"  },
      cricket:     { link: "/cricxzone/watch/cricket/",    idMode: "param", idKey: "id", viewAllLink: "/cricxzone/watch/cricket/"   },
      willow:      { link: "/cricxzone/watch/willow/",     idMode: "param", idKey: "id", viewAllLink: "/cricxzone/watch/willow/"    },
      fancode:     { link: "/fancodeweb/fc-play.html", idMode: "param", idKey: "id", viewAllLink: "/cricxzone/watch/fancode/" },
      worldSports: { link: "/cricxzone/watch/wwsports/",   idMode: "param", idKey: "id", viewAllLink: "/cricxzone/watch/wwsports/"  },
      sonyLiv:     { link: "/cricxzone/watch/sliv/",       idMode: "param", idKey: "id", viewAllLink: "/cricxzone/watch/sliv/"      }
    },
    cardLimit: 10,
    upcomingClickable: true,
    siteBase: "",
    labels: {
      watchNow:   "Watch Now",
      comingSoon: "Coming Soon",
      viewAll:    "View All Events"
    },
    playerBase: "",
    routes: {
      willowPlayer:  "/cricxzone/watch/willow/",
      fancodePlayer: "/fancodeweb/fc-play.html",
      fancodePage: "/cricxzone/watch/fancode/",
      sonyPlayer:    "/cricxzone/watch/sliv/"
    },
    willowPlayerMode: "stream",
    heroMatches: []
  };

  function load(url) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      var finished = false;
      var timeout;

      function finish(error) {
        if (finished) return;
        finished = true;
        window.clearTimeout(timeout);
        s.onload  = null;
        s.onerror = null;
        if (error) reject(error); else resolve();
      }

      s.src     = url;
      s.onload  = function () { finish(); };
      s.onerror = function () { finish(new Error("Script failed to load: " + url)); };
      timeout   = window.setTimeout(function () {
        finish(new Error("Script timed out: " + url));
      }, 8000);
      document.head.appendChild(s);
    });
  }

  function startScripts() {
    if (STARTED) return;
    STARTED = true;
    FILES.forEach(function (name) {
      var s   = document.createElement("script");
      s.src   = "script/" + name + (FILE_MODE ? "" : "?t=" + STAMP);
      s.async = false;
      document.head.appendChild(s);
    });
  }

  function boot() {
    var cfg = window.CRICZONE_CONFIG || window.CRICZONE_CONFIG;
    if (!cfg || typeof cfg !== "object") cfg = FALLBACK;
    window.CRICZONE_CONFIG      = cfg;
    window.CRICZONE_CONFIG = cfg;

    if (!window.CRICZONEHelper) {
      window.CRICZONEHelper = (function () {
        function buildUrl(sectionCfg, eventId) {
          var c = window.CRICZONE_CONFIG || window.CRICZONE_CONFIG || {};
          var siteBase = String(c.siteBase || "").replace(/\/+$/, "");
          var base = String(sectionCfg && sectionCfg.link || "");
          if (!base) return "";
          var resolved = (base.indexOf("://") === -1 && siteBase) ? (siteBase + base) : base;
          if (!eventId) return resolved;
          var mode = String(sectionCfg.idMode || "param");
          var key  = String(sectionCfg.idKey  || "id");
          if (mode === "path") return resolved.replace(/\/$/, "") + "/" + encodeURIComponent(eventId);
          var sep = resolved.indexOf("?") > -1 ? "&" : "?";
          return resolved + sep + encodeURIComponent(key) + "=" + encodeURIComponent(eventId);
        }
        function extractId(item) {
          if (!item || typeof item !== "object") return "";
          return String(item.id || item.matchId || item.match_id || item.matchID || item.stream_id || "");
        }
        function toTitleCase(str) {
          return String(str || "").replace(/\b\w/g, function (c) { return c.toUpperCase(); });
        }
        return { buildUrl: buildUrl, extractId: extractId, toTitleCase: toTitleCase };
      })();
    }

    startScripts();
  }

  load("script/config.js" + (FILE_MODE ? "" : "?t=" + STAMP))
    .then(boot)
    .catch(function () {
      if (window.console && console.warn) {
        console.warn("[boot] config.js did not load, using built-in defaults");
      }
      boot();
    });
})();
