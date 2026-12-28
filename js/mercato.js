/* Vue Mercato : choix d'une ligue puis d'une équipe (boutons, filtre immédiat), composition 2026 (data/2026.js) et 2027 (data/2027.js), rubrique rosters, et mouvements (data/mercato.js).
   Aucun appel réseau. Textes : lang/<code>.js, rubrique mercato (repli : anglais, puis français). */
(function () {
  "use strict";

  var TEAMS = window.LOL_TEAMS || {};
  var MERCATO = window.LOL_MERCATO || {};
  var I18N = window.LOL_I18N || {};
  var YEARS = (window.LOL_DATA && window.LOL_DATA.years) || {};
  var R26 = (YEARS[2026] && YEARS[2026].rosters) || {};
  var R27 = (YEARS[2027] && YEARS[2027].rosters) || {};
  var ORDER = ["TOP", "JNG", "MID", "ADC", "SUP"];
  /* Valeurs des données (français) -> clés des libellés traduits */
  var TYPE_KEY = { "arrivée": "arrival", "départ": "departure", "prolongation": "extension", "fin de contrat": "expiry" };
  var STATUS_KEY = { "officiel": "official", "rumeur": "rumor", "confirmé": "confirmed" };
  var REASON_KEY = { "retraite": "retirement", "accord": "verbal", "rachat": "buyout" };
  /* Ligues : champ lg de data/teams.js ; ordre des boutons, puis les autres, puis « Autres » (équipes sans lg) */
  var LEAGUE_ORDER = ["LEC", "LCK", "LPL", "LCS", "CBLOL", "LCP", "LFL"];
  var OTHER = "_";
  var sel = { lg: "", team: "" };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function lang() { var s = document.getElementById("langSel"); return (s && s.value) || "fr"; }
  function T(k, sub) {
    var c = [I18N[lang()], I18N.en, I18N.fr];
    for (var i = 0; i < c.length; i++) {
      var m = c[i] && c[i].mercato;
      if (!m) continue;
      if (sub === undefined && m[k] !== undefined) return m[k];
      if (sub !== undefined && m[k] && m[k][sub] !== undefined) return m[k][sub];
    }
    return sub === undefined ? k : sub;
  }
  function teamName(code) { return (TEAMS[code] && TEAMS[code].n) || code; }
  function hasData(code) { return !!((MERCATO[code] && MERCATO[code].length) || R26[code] || R27[code]); }
  function leagueOf(code) { return (TEAMS[code] && TEAMS[code].lg) || OTHER; }
  function leagueLabel(lg) { return lg === OTHER ? T("other") : lg; }
  /* Ligues ayant au moins une équipe suivie, dans l'ordre LEAGUE_ORDER, puis les autres, « Autres » en dernier */
  function leagues() {
    var seen = {};
    Object.keys(TEAMS).filter(hasData).forEach(function (c) { seen[leagueOf(c)] = 1; });
    return Object.keys(seen).sort(function (a, b) {
      if (a === OTHER || b === OTHER) return (a === OTHER) - (b === OTHER);
      var ia = LEAGUE_ORDER.indexOf(a), ib = LEAGUE_ORDER.indexOf(b);
      if (ia < 0 && ib < 0) return a < b ? -1 : a > b ? 1 : 0;
      if (ia < 0) return 1;
      if (ib < 0) return -1;
      return ia - ib;
    });
  }
  function teamsOf(lg) {
    return Object.keys(TEAMS).filter(function (c) { return hasData(c) && leagueOf(c) === lg; })
      .sort(function (a, b) { return teamName(a).localeCompare(teamName(b)); });
  }
  function button(attr, value, label, pressed) {
    return '<button type="button" class="btn" aria-pressed="' + (pressed ? "true" : "false") + '" ' + attr + '="' + esc(value) + '">' + esc(label) + "</button>";
  }
  function drawFilters() {
    document.getElementById("mercatoLeagues").innerHTML = leagues().map(function (lg) {
      return button("data-lg", lg, leagueLabel(lg), sel.lg === lg);
    }).join("");
    var row = document.getElementById("mercatoTeamRow");
    row.hidden = !sel.lg;
    document.getElementById("mercatoTeams").innerHTML = sel.lg ? teamsOf(sel.lg).map(function (c) {
      return button("data-team", c, teamName(c), sel.team === c);
    }).join("") : "";
  }
  /* Une équipe choisie (boutons ou liens) fixe aussi sa ligue */
  function selectTeam(code) {
    sel.team = code;
    sel.lg = leagueOf(code);
  }
  function byRole(list) {
    return list.slice().sort(function (a, b) { return ORDER.indexOf(a.role) - ORDER.indexOf(b.role); });
  }
  function status(st) {
    var k = STATUS_KEY[st] || st;
    return '<span class="mer-st mer-st-' + esc(k) + '">' + esc(T("statuts", k)) + "</span>";
  }
  /* Note de performance (0 à 100), calculée à l'affichage à partir de data/stats-lec-2026.js (valeurs brutes).
     Périmètre : joueurs LEC de la composition 2026 ayant des statistiques, au moins MIN_GAMES parties.
     Pour chaque indicateur, rang du joueur parmi les joueurs LEC du même rôle (0 = le dernier, 1 = le premier) ;
     la note est la moyenne de ces rangs, sur 100. Il faut au moins deux joueurs du même rôle. */
  var STATS = (window.LOL_STATS && window.LOL_STATS.players) || [];
  var PERF_METRICS = ["kda", "kp", "dmg", "dpm", "gpm", "cs", "vs"];
  var MIN_GAMES = 10;
  var PERF = null;
  function norm(s) { return String(s).replace(/\s+/g, "").toLowerCase(); }
  function perfKey(code, joueur) { return code + "|" + joueur; }
  function perfScores() {
    if (PERF) return PERF;
    PERF = {};
    var byName = {}, items = [];
    STATS.forEach(function (s) { byName[norm(s.p)] = s; });
    Object.keys(R26).forEach(function (code) {
      if (leagueOf(code) !== "LEC") return;
      (R26[code] || []).forEach(function (e) {
        var s = byName[norm(e.joueur)];
        if (s && e.role && s.g >= MIN_GAMES) items.push({ key: perfKey(code, e.joueur), role: e.role, s: s });
      });
    });
    items.forEach(function (it) {
      var peers = items.filter(function (o) { return o.role === it.role; });
      if (peers.length < 2) return;
      var sum = 0;
      PERF_METRICS.forEach(function (m) {
        var below = peers.filter(function (o) { return o.s[m] < it.s[m]; }).length;
        sum += below / (peers.length - 1);
      });
      PERF[it.key] = Math.round((sum / PERF_METRICS.length) * 100);
    });
    return PERF;
  }
  function perfOf(code, joueur) {
    var v = perfScores()[perfKey(code, joueur)];
    return v === undefined ? null : v;
  }
  function players(list, withStatus, code) {
    return '<ul class="mer-list">' + byRole(list).map(function (p) {
      var perf = code ? perfOf(code, p.joueur) : null;
      return '<li><span class="mer-role">' + esc(p.role ? T("roles", p.role) : "") + "</span> <b>" + esc(p.joueur) + "</b>" +
        (perf !== null ? ' <span class="mer-perf" title="' + esc(T("perf")) + '">' + perf + "</span>" : "") +
        (withStatus && p.statut ? " " + status(p.statut) : "") + "</li>";
    }).join("") + "</ul>";
  }

  var LATEST = 10;
  function teamLink(code) {
    var n = esc(teamName(code));
    return TEAMS[code] ? '<a href="#mercato" class="mer-team" data-team="' + esc(code) + '">' + n + "</a>" : n;
  }
  /* Dernières rumeurs toutes équipes confondues : un transfert écrit sur deux équipes n'apparaît qu'une fois */
  function latestRumors() {
    var all = [];
    Object.keys(MERCATO).forEach(function (code) {
      (MERCATO[code] || []).forEach(function (m) { if (m.statut === "rumeur") all.push({ code: code, m: m }); });
    });
    all.sort(function (a, b) {
      if (a.m.date !== b.m.date) return a.m.date < b.m.date ? 1 : -1;
      return (b.m.type === "arrivée") - (a.m.type === "arrivée");
    });
    var seen = {}, out = [];
    all.forEach(function (e) {
      var k = e.m.joueur + "|" + e.m.date + "|" + (e.m.source || "");
      if (seen[k]) return;
      seen[k] = 1; out.push(e);
    });
    return out.slice(0, LATEST);
  }
  function latestHtml() {
    var list = latestRumors();
    if (!list.length) return '<p class="mer-empty">' + esc(T("latestEmpty")) + "</p>";
    return '<ul class="mer-list">' + list.map(function (e) {
      var m = e.m, path;
      if (m.type === "arrivée") path = (m.clubSource ? teamLink(m.clubSource) + " → " : "→ ") + teamLink(e.code);
      else if (m.type === "départ") path = teamLink(e.code) + (m.clubDestination ? " → " + teamLink(m.clubDestination) : "");
      else path = '<span class="tag">' + esc(T("types", TYPE_KEY[m.type] || m.type)) + "</span> " + teamLink(e.code);
      var why = m.commentaire ? T("reasons", REASON_KEY[m.commentaire] || m.commentaire) : "";
      return '<li><span class="mer-m">' + esc(m.date) + "</span> " + status(m.statut) + "<b>" + esc(m.joueur) + "</b>" +
        (m.role ? ' <span class="mer-m">' + esc(T("roles", m.role)) + "</span>" : "") +
        ' <span class="mer-m">' + path + "</span>" +
        (why ? ' <span class="mer-m">(' + esc(why) + ")</span>" : "") +
        (m.source ? ' · <a href="' + esc(m.source) + '" target="_blank" rel="noopener">' + esc(T("source")) + "</a>" : "") + "</li>";
    }).join("") + "</ul>";
  }

  function render() {
    drawFilters();
    var code = sel.team;
    var box = document.getElementById("mercatoBody");
    if (!code) {
      box.innerHTML = '<p class="mer-empty">' + esc(T("pickTeam")) + "</p><h3>" + esc(T("latest")) + "</h3>" + latestHtml();
      return;
    }
    var r26 = R26[code] || [], r27 = R27[code] || [];
    var mv = (MERCATO[code] || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    var h = "<h3>" + esc(T("roster")) + "</h3>";
    h += r26.length ? players(r26, false, code) : '<p class="mer-empty">' + esc(T("rosterEmpty")) + "</p>";
    if (r26.some(function (p) { return perfOf(code, p.joueur) !== null; })) h += '<p class="mer-empty">' + esc(T("perfNote")) + "</p>";
    h += "<h3>" + esc(T("roster27")) + "</h3>";
    h += r27.length ? players(r27, true) : '<p class="mer-empty">' + esc(T("roster27Empty")) + "</p>";
    h += "<h3>" + esc(T("moves")) + "</h3>";
    h += mv.length
      ? '<ul class="mer-list">' + mv.map(function (m) {
        var club = m.type === "arrivée" ? (m.clubSource ? "← " + teamName(m.clubSource) : "") :
          m.type === "départ" ? (m.clubDestination ? "→ " + teamName(m.clubDestination) : "") : "";
        var why = m.commentaire ? T("reasons", REASON_KEY[m.commentaire] || m.commentaire) : "";
        return '<li><span class="mer-m">' + esc(m.date) + '</span> <span class="tag">' + esc(T("types", TYPE_KEY[m.type] || m.type)) + "</span> " +
          status(m.statut) + "<b>" + esc(m.joueur) + "</b>" +
          (m.role ? ' <span class="mer-m">' + esc(T("roles", m.role)) + "</span>" : "") +
          (club ? ' <span class="mer-m">' + esc(club) + "</span>" : "") +
          (why ? ' <span class="mer-m">(' + esc(why) + ")</span>" : "") +
          (m.source ? ' · <a href="' + esc(m.source) + '" target="_blank" rel="noopener">' + esc(T("source")) + "</a>" : "") + "</li>";
      }).join("") + "</ul>"
      : '<p class="mer-empty">' + esc(T("movesEmpty")) + "</p>";
    box.innerHTML = h;
  }

  function labels() {
    document.getElementById("mercatoLink").textContent = T("nav");
    document.getElementById("mercatoTitle").textContent = T("title");
    document.getElementById("mercatoLbl").textContent = T("league");
    document.getElementById("mercatoTeamLbl").textContent = T("team");
    document.getElementById("mercatoNote").textContent = T("note");
    document.getElementById("mercatoBack").textContent = T("back");
    render();
  }

  /* Affiche la vue si le hash vaut #mercato, sinon le calendrier */
  function apply() {
    var on = location.hash === "#mercato";
    document.getElementById("mercatoView").hidden = !on;
    document.querySelector(".ctrls").style.display = on ? "none" : "";
    Array.prototype.forEach.call(document.querySelector(".wrap").children, function (el) {
      if (el.id === "mercatoView" || el.tagName === "HEADER" || el.tagName === "FOOTER" || el.classList.contains("lang-pick")) return;
      el.style.display = on ? "none" : "";
    });
    if (on) render();
  }

  function init() {
    var wrap = document.querySelector(".wrap");
    var link = document.createElement("a");
    link.className = "btn"; link.id = "mercatoLink"; link.href = "#mercato";
    document.querySelector(".ctrls").appendChild(link);
    var v = document.createElement("section");
    v.id = "mercatoView"; v.className = "mercato"; v.hidden = true;
    v.innerHTML = '<h2 id="mercatoTitle"></h2>' +
      '<div class="mer-pick"><span class="lbl" id="mercatoLbl"></span><div class="mer-bar" id="mercatoLeagues"></div></div>' +
      '<div class="mer-pick" id="mercatoTeamRow" hidden><span class="lbl" id="mercatoTeamLbl"></span><div class="mer-bar" id="mercatoTeams"></div></div>' +
      '<div id="mercatoBody"></div><p class="mer-note" id="mercatoNote"></p><p><a href="#" id="mercatoBack"></a></p>';
    wrap.insertBefore(v, wrap.querySelector("footer"));
    /* Filtre immédiat : chaque clic sur une ligue ou une équipe met la vue à jour ; un second clic sur le bouton actif le retire */
    document.getElementById("mercatoLeagues").addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("button[data-lg]");
      if (!b) return;
      var lg = b.getAttribute("data-lg");
      sel.lg = sel.lg === lg ? "" : lg;
      sel.team = "";
      render();
    });
    document.getElementById("mercatoTeams").addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("button[data-team]");
      if (!b) return;
      var code = b.getAttribute("data-team");
      if (sel.team === code) sel.team = ""; else selectTeam(code);
      render();
    });
    document.getElementById("mercatoBody").addEventListener("click", function (ev) {
      var a = ev.target.closest && ev.target.closest("a[data-team]");
      if (!a) return;
      ev.preventDefault();
      selectTeam(a.getAttribute("data-team"));
      render();
    });
    document.getElementById("langSel").addEventListener("change", labels);
    window.addEventListener("hashchange", apply);
    labels();
    apply();
  }

  init();
})();
