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
    willow:      { link: "/cricxzone/watch/willow/",     idMode: "param", idKey: "", viewAllLink: "/cricxzone/watch/willow/"    },
    fancode:     { link: "/cricxzone/watch/fancode/", idMode: "param", idKey: "id", viewAllLink: "/cricxzone/watch/fancode/" },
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
      "tournament": "New Zealand Tour of Australia 2026-27 · 1st Test · Day 5",
      "homeTeam": {
        "name": "Australia",
        "logo": "https://flagpedia.net/data/flags/w1160/au.webp"
      },
      "awayTeam": {
        "name": "New Zealand",
        "logo": "https://flagpedia.net/data/flags/w1160/nz.webp"
      },
      "poster": "https://imgh.in/host/nfj8gf",
      "date": "13 December 2026 · Day 5 · 7:50 AM IST",
      "colors": "green",
      "watchUrl": "/cricxzone/home/live/aus-vs-nz.html"
    },
    {
      "tournament": "Sri Lanka Tour of India 2026 · 1st ODI",
      "homeTeam": {
        "name": "India",
        "logo": "https://flagpedia.net/data/flags/w1160/in.webp"
      },
      "awayTeam": {
        "name": "Sri Lanka",
        "logo": "https://flagpedia.net/data/flags/w1160/lk.webp"
      },
      "poster": "https://imgh.in/host/t5kjkj",
      "date": "13 December 2026 · 2:00 PM IST",
      "colors": "orange",
      "watchUrl": "/cricxzone/home/live/ind-vs-sl.html"
    },
    {
      "tournament": "DP World ILT20 Season 5 · Match 28",
      "homeTeam": {
        "name": "MI Emirates",
        "logo": ""
      },
      "awayTeam": {
        "name": "Dubai Capitals",
        "logo": ""
      },
      "poster": "https://www.fancode.com/skillup-uploads/cms-media/4251076_53162_MIE_DC_FC-APP.jpg",
      "date": "13 December 2026 · 3:30 PM IST · Zayed Cricket Stadium, Abu Dhabi",
      "colors": {
        "bg": "#fbbf24",
        "text": "#2a1a00"
      },
      "watchUrl": "/cricxzone/watch/cricket/"
    },
    {
      "tournament": "Bangladesh Tour of South Africa 2026 · 3rd T20I",
      "homeTeam": {
        "name": "South Africa",
        "logo": "https://flagpedia.net/data/flags/w1160/za.webp"
      },
      "awayTeam": {
        "name": "Bangladesh",
        "logo": "https://flagpedia.net/data/flags/w1160/bd.webp"
      },
      "poster": "https://images.fancode.com/skillup-uploads/cms-media/Cricket_FC-App-v2123.png",
      "date": "13 December 2026 · 6:00 PM IST · SuperSport Park, Centurion",
      "colors": {
        "bg": "#38dcff",
        "text": "#04222b"
      },
      "watchUrl": "/cricxzone/home/live/sa-vs-ban.html"
    },
    {
      "tournament": "DP World ILT20 Season 5 · Match 29",
      "homeTeam": {
        "name": "Gulf Giants",
        "logo": ""
      },
      "awayTeam": {
        "name": "Desert Vipers",
        "logo": ""
      },
      "poster": "https://www.fancode.com/skillup-uploads/cms-media/4251076_53162_MIE_DC_FC-APP.jpg",
      "date": "13 December 2026 · 8:00 PM IST · Dubai International Cricket Stadium, Dubai",
      "colors": {
        "bg": "#fbbf24",
        "text": "#2a1a00"
      },
      "watchUrl": "/cricxzone/watch/cricket/"
    }
  ];
}
