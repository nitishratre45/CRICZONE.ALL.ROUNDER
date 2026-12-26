var CRICZONE_CONF = {
  siteName: "CRICZONE",

  build: "36",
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
    cricket:             "https://allrounderlive.live/api/cricket.json",
    cricketFallback:     "https://raw.githubusercontent.com/sm-monirulislam/Upcoming-and-Live-Sports-Data/main/Sports_data.json",
    willow:              "https://sonujson-v7.pages.dev/Data/willow.json",
    willowLive:          "https://sonujson-v7.pages.dev/Data/willow.json",
    willowSnapshot:      "",
    fancode:             "https://sportlink-fancode10.pages.dev/fan.json",
    fanCode:             "https://sportlink-fancode10.pages.dev/fan.json",
    fancodeSnapshot:     "",
    fanCodeSnapshot:     "",
    worldSports:         "https://matchdekho.in/api/world-sports.json",
    worldSportsSnapshot: "https://sonujson-v6.pages.dev/Data/events/allinone.json",
    otherSports:         "https://matchdekho.in/api/world-sports.json",
    otherSportsSnapshot: "https://sonujson-v6.pages.dev/Data/events/allinone.json",
    sonyLiv:             "https://cdn.jsdelivr.net/gh/kajju027/SonyLiv-Events-Json@main/sonyliv.json",
    sony:                "https://cdn.jsdelivr.net/gh/kajju027/SonyLiv-Events-Json@main/sonyliv.json"
  },

  sections: {
    football:    { link: "/cricxzone/watch/football/",   idMode: "param", idKey: "id", viewAllLink: "/cricxzone/watch/football/"  },
    cricket:     { link: "/cricxzone/watch/cricket/",    idMode: "param", idKey: "id", viewAllLink: "/cricxzone/watch/cricket/"   },
    willow:      { link: "/cricxzone/watch/willow/",     idMode: "param", idKey: "", viewAllLink: "/cricxzone/watch/willow/"    },
    fancode:     { link: "/cricxzone/watch/fancode/", playerLink: "/cricxzone/watch/fancode/player/", idMode: "param", idKey: "id", viewAllLink: "/cricxzone/watch/fancode/" },
    worldSports: { link: "/cricxzone/#worldSportsSection", playerLink: "/cricxzone/watch/wwsports/", idMode: "param", idKey: "id", viewAllLink: "/cricxzone/#worldSportsSection" },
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
    fancodePlayer: "/cricxzone/watch/fancode/player/",
    fancodePage:   "/cricxzone/watch/fancode/",
    sonyPlayer:    "/cricxzone/watch/sliv/"
  },

  willowPlayerMode: "stream",

  heroMatches: []
};

window.CRICZONE_CONFIG = CRICZONE_CONF;

window.CRICZONEHelper = (function () {
  function buildUrl(sectionCfg, eventId) {
    var cfg = window.CRICZONE_CONFIG || {};
    var section = sectionCfg && typeof sectionCfg === "object" ? sectionCfg : {};
    var siteBase = String(cfg.siteBase || "").replace(/\/+$/, "");
    var base = String(section.link || "");
    if (!base) return "";
    var resolved = (base.indexOf("://") === -1 && siteBase) ? (siteBase + base) : base;
    if (!eventId) return resolved;

    var mode = String(section.idMode || "param");
    if (mode === "path") {
      var hashIndex = resolved.indexOf("#");
      var hash = hashIndex >= 0 ? resolved.slice(hashIndex) : "";
      var path = hashIndex >= 0 ? resolved.slice(0, hashIndex) : resolved;
      return path.replace(/\/$/, "") + "/" + encodeURIComponent(eventId) + hash;
    }

    // An explicitly empty idKey means this section does not use event IDs.
    var key = section.idKey === "" ? "" : String(section.idKey || "id");
    if (!key) return resolved;

    // Add query parameters before a URL fragment so the browser sends them to the server.
    var fragmentIndex = resolved.indexOf("#");
    var fragment = fragmentIndex >= 0 ? resolved.slice(fragmentIndex) : "";
    var target = fragmentIndex >= 0 ? resolved.slice(0, fragmentIndex) : resolved;
    var separator = target.indexOf("?") >= 0 ? "&" : "?";
    return target + separator + encodeURIComponent(key) + "=" + encodeURIComponent(eventId) + fragment;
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
      "tournament": "New Zealand Tour of Australia 2026-27 · 2nd Test · Day 1",
      "homeTeam": {
        "name": "Australia",
        "logo": "https://flagpedia.net/data/flags/w1160/au.webp"
      },
      "awayTeam": {
        "name": "New Zealand",
        "logo": "https://flagpedia.net/data/flags/w1160/nz.webp"
      },
      "poster": "https://imgh.in/host/nfj8gf",
      "date": "17 December 2026",
      "colors": "green",
      "watchUrl": "/cricxzone/home/live/aus-vs-nz.html"
    },
    {
      "tournament": "Sri Lanka Tour of India 2026 - T20I & ODI",
      "homeTeam": {
        "name": "India",
        "logo": "https://flagpedia.net/data/flags/w1160/in.webp"
      },
      "awayTeam": {
        "name": "Sri Lanka",
        "logo": "https://flagpedia.net/data/flags/w1160/lk.webp"
      },
      "poster": "https://i.imgur.com/AVzk0ul.jpeg",
      "date": " ",
      "colors": "orange",
      "watchUrl": "/cricxzone/home/live/ind-vs-sl.html"
    },
    {
      "tournament": " ",
      "homeTeam": {
        "name": "Big Bash League 2026-27",
        "logo": ""
      },
      "awayTeam": {
        "name": "LEAGUE MATCHES",
        "logo": ""
      },
      "poster": "https://i.imgur.com/3PQcPmf.jpeg",
      "date": "Dec 12 - Jan 26 -  2027",
      "colors": "orange",
      "watchUrl": "/cricxzone/watch/cricket/"
      }    ];
}
