var CRICZONE_CONF = {
  siteName: "CRICZONE",

  build: "32",
  heroSlideDuration: 4000,
  maxHeroMatches: 8,
  heroButton: { bg: "#ffffff", text: "#0c0e12" },
  cardAccents: ["#38dcff", "#ff943c", "#34d399", "#a78bfa", "#f472b6", "#60a5fa", "#fbbf24", "#2dd4bf", "#f87171", "#a3e635"],
  otherSportsExclude: ["cricket", "football"],
  eventColors: { red:{bg:"#e03131",text:"#ffffff"}, blue:{bg:"#1971c2",text:"#ffffff"}, green:{bg:"#2f9e44",text:"#ffffff"}, orange:{bg:"#ff943c",text:"#2a1200"}, purple:{bg:"#7048e8",text:"#ffffff"}, black:{bg:"#111318",text:"#ffffff"}, white:{bg:"#ffffff",text:"#111318"} },
  defaultEventColor: "white",
  heroFeedUrl: "",
  eventRefreshMs: 300000,

  apis: {
    football:            "https://sonujson-v5.pages.dev/Data/events/football.json",
    cricket:             "https://sonujson-v5.pages.dev/Data/events/cricket.json",
    willow:              "https://sonujson-v7.pages.dev/Data/willow.json",
    willowLive:          "https://sonujson-v5.pages.dev/Data/willow.json",
    willowSnapshot:      "https://sonujson-v5.pages.dev/Data/willow.json",
    fancode:             "https://raw.githubusercontent.com/kajju027/Fancode-Events-Json/refs/heads/main/fancode.json",
    fanCode:             "https://raw.githubusercontent.com/ARYANBHAIcool/ascode/main/data/fancode.json",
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
    willow:      { link: "/cricxzone/watch/willow/",     idMode: "param", idKey: "", viewAllLink: "/cricxzone/watch/willow/"    },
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
    fancodePage:   "/cricxzone/watch/fancode/",
    sonyPlayer:    "/cricxzone/watch/sliv/"
  },

  willowPlayerMode: "stream",

  heroMatches: []
};

window.CRICZONE_CONFIG      = CRICZONE_CONF;
window.CRICZONE_CONFIG = CRICZONE_CONF;

window.CRICZONEHelper = (function () {
  function buildUrl(sectionCfg, eventId) {
    var cfg = window.CRICZONE_CONFIG || window.CRICZONE_CONFIG || {};
    var siteBase = String(cfg.siteBase || "").replace(/\/+$/, "");
    var base = String(sectionCfg && sectionCfg.link || "");
    if (!base) return "";
    var resolved = (base.indexOf("://") === -1 && siteBase) ? (siteBase + base) : base;
    if (!eventId) return resolved;
    var mode = String(sectionCfg.idMode || "param");
    var key  = String(sectionCfg.idKey  || "id");
    if (mode === "path") {
      return resolved.replace(/\/$/, "") + "/" + encodeURIComponent(eventId);
    }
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

if(typeof CRICZONE_CONF!=='undefined'&&CRICZONE_CONF){
  CRICZONE_CONF.heroMatches = [
    {
      "tournament": "sri lanka tour of india 2026",
      "homeTeam": {
        "name": "INDIA ",
        "logo": "https://flagpedia.net/data/flags/w1160/in.webp"
      },
      "awayTeam": {
        "name": "SRI LANKA ",
        "logo": "https://flagpedia.net/data/flags/w1160/lk.webp"
      },
      "poster": "https://i.imgur.com/4QX4A7I.jpeg",
      "date": " 13 - 19 DEC 2026 - 2:00 PM",
      "watchUrl": "/cricxzone/home/live/indvssri.html"
    },
  ];
}
