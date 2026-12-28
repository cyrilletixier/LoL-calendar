/* Données 2027 connues au 28 décembre 2026 (format décrit dans data/2026.js).
   Calendrier officiel des patchs (Riot), débuts du LEC, de la LCS et du CBLOL annoncés ; pour les compétitions
   internationales, seuls les lieux et quelques dates provisoires sont connus : elles restent planned (annoncé)
   et approx (dates approximatives) tant que Riot n'a pas publié le calendrier.
   Lieux et précisions : lang/fr.js et lang/en.js, sous items[2027]. */
(function () {
  window.LOL_DATA = window.LOL_DATA || { years: {} };
  window.LOL_DATA.years[2027] = {
    /* Composition 2027 par sigle d'équipe (vue Mercato), état au 28 décembre 2026. statut : "confirmé" (annonce officielle
       ou contrat en cours donné sans balise rumeur) ou "rumeur". Les postes non pourvus ou inconnus sont absents. */
    rosters: {
      "FNC": [{ joueur: "Soboro", role: "TOP", statut: "rumeur" }, { joueur: "Yike", role: "JNG", statut: "rumeur" }, { joueur: "Vladi", role: "MID", statut: "rumeur" }, { joueur: "Doggo", role: "ADC", statut: "rumeur" }, { joueur: "Labrov", role: "SUP", statut: "rumeur" }],
      "G2": [{ joueur: "Rooster", role: "TOP", statut: "confirmé" }, { joueur: "Lyncas", role: "JNG", statut: "confirmé" }, { joueur: "Caps", role: "MID", statut: "confirmé" }, { joueur: "Hans sama", role: "ADC", statut: "confirmé" }, { joueur: "Mikyx", role: "SUP", statut: "confirmé" }],
      "GX": [{ joueur: "Myrwn", role: "TOP", statut: "confirmé" }, { joueur: "Thayger", role: "JNG", statut: "confirmé" }, { joueur: "Feisty", role: "MID", statut: "confirmé" }, { joueur: "Harpoon", role: "ADC", statut: "confirmé" }, { joueur: "Piero", role: "SUP", statut: "confirmé" }],
      "TH": [{ joueur: "Tracyn", role: "TOP", statut: "confirmé" }, { joueur: "Razork", role: "JNG", statut: "confirmé" }, { joueur: "Jackies", role: "MID", statut: "confirmé" }, { joueur: "Hype", role: "ADC", statut: "confirmé" }, { joueur: "Jun", role: "SUP", statut: "confirmé" }],
      "KC": [{ joueur: "Canna", role: "TOP", statut: "confirmé" }, { joueur: "SkewMond", role: "JNG", statut: "confirmé" }, { joueur: "Kyeahoo", role: "MID", statut: "confirmé" }, { joueur: "Caliste", role: "ADC", statut: "confirmé" }, { joueur: "Busio", role: "SUP", statut: "confirmé" }],
      "MKOI": [{ joueur: "BrokenBlade", role: "TOP", statut: "confirmé" }, { joueur: "Elyoya", role: "JNG", statut: "confirmé" }, { joueur: "Jojopyun", role: "MID", statut: "confirmé" }, { joueur: "Carzzy", role: "ADC", statut: "confirmé" }, { joueur: "Alvaro", role: "SUP", statut: "confirmé" }],
      "NAVI": [{ joueur: "Zest", role: "TOP", statut: "confirmé" }, { joueur: "Rhilech", role: "JNG", statut: "confirmé" }, { joueur: "Karis", role: "MID", statut: "confirmé" }, { joueur: "Supa", role: "ADC", statut: "confirmé" }, { joueur: "Parus", role: "SUP", statut: "confirmé" }],
      "SHF": [{ joueur: "Adam", role: "TOP", statut: "confirmé" }, { joueur: "Daglas", role: "JNG", statut: "confirmé" }, { joueur: "Kamiloo", role: "MID", statut: "confirmé" }, { joueur: "SamD", role: "ADC", statut: "confirmé" }, { joueur: "Fleshy", role: "SUP", statut: "confirmé" }],
      "SK": [{ joueur: "Kryze", role: "TOP", statut: "confirmé" }, { joueur: "Zicssi", role: "JNG", statut: "confirmé" }, { joueur: "SlowQ", role: "MID", statut: "confirmé" }, { joueur: "3XA", role: "ADC", statut: "confirmé" }, { joueur: "Lospa", role: "SUP", statut: "confirmé" }],
      "VIT": [{ joueur: "Gakgos", role: "TOP", statut: "confirmé" }, { joueur: "Sheo", role: "JNG", statut: "confirmé" }, { joueur: "Guti", role: "MID", statut: "confirmé" }, { joueur: "Jopa", role: "ADC", statut: "confirmé" }, { joueur: "Targamas", role: "SUP", statut: "confirmé" }],
      "BFX": [{ joueur: "Thanatos", role: "TOP", statut: "confirmé" }, { joueur: "Vincenzo", role: "JNG", statut: "confirmé" }, { joueur: "VicLaLee", role: "MID", statut: "confirmé" }, { joueur: "Noah", role: "ADC", statut: "confirmé" }, { joueur: "Quantum", role: "SUP", statut: "confirmé" }],
      "BRO": [{ joueur: "Casting", role: "TOP", statut: "confirmé" }, { joueur: "Gideon", role: "JNG", statut: "confirmé" }, { joueur: "SeTab", role: "MID", statut: "confirmé" }, { joueur: "Teddy", role: "ADC", statut: "confirmé" }, { joueur: "Namgung", role: "SUP", statut: "confirmé" }],
      "DK": [{ joueur: "Doran", role: "TOP", statut: "confirmé" }, { joueur: "Kanavi", role: "JNG", statut: "confirmé" }, { joueur: "ShowMaker", role: "MID", statut: "confirmé" }, { joueur: "Smash", role: "ADC", statut: "confirmé" }, { joueur: "Delight", role: "SUP", statut: "confirmé" }],
      "DNS": [{ joueur: "DuDu", role: "TOP", statut: "confirmé" }, { joueur: "Cuzz", role: "JNG", statut: "confirmé" }, { joueur: "Ucal", role: "MID", statut: "confirmé" }, { joueur: "deokdam", role: "ADC", statut: "confirmé" }, { joueur: "Bluffing", role: "SUP", statut: "confirmé" }],
      "KRX": [{ joueur: "Haetae", role: "TOP", statut: "confirmé" }, { joueur: "Lucid", role: "JNG", statut: "confirmé" }, { joueur: "Scout", role: "MID", statut: "confirmé" }, { joueur: "Viper", role: "ADC", statut: "confirmé" }, { joueur: "Duro", role: "SUP", statut: "confirmé" }],
      "GEN": [{ joueur: "Siwoo", role: "TOP", statut: "confirmé" }, { joueur: "Sharvel", role: "JNG", statut: "confirmé" }, { joueur: "Chovy", role: "MID", statut: "confirmé" }, { joueur: "Ruler", role: "ADC", statut: "confirmé" }, { joueur: "Cloud", role: "SUP", statut: "confirmé" }],
      "HLE": [{ joueur: "Kiin", role: "TOP", statut: "confirmé" }, { joueur: "Canyon", role: "JNG", statut: "confirmé" }, { joueur: "Zeka", role: "MID", statut: "confirmé" }, { joueur: "Gumayusi", role: "ADC", statut: "confirmé" }, { joueur: "Career", role: "SUP", statut: "confirmé" }],
      "KT": [{ joueur: "PerfecT", role: "TOP", statut: "confirmé" }, { joueur: "Raptor", role: "JNG", statut: "confirmé" }, { joueur: "Bdd", role: "MID", statut: "confirmé" }, { joueur: "Taeyoon", role: "ADC", statut: "confirmé" }, { joueur: "Kellin", role: "SUP", statut: "confirmé" }],
      "NS": [{ joueur: "Kingen", role: "TOP", statut: "confirmé" }, { joueur: "Pyosik", role: "JNG", statut: "confirmé" }, { joueur: "Calix", role: "MID", statut: "confirmé" }, { joueur: "Deft", role: "ADC", statut: "confirmé" }, { joueur: "Andil", role: "SUP", statut: "confirmé" }],
      "T1": [{ joueur: "Zeus", role: "TOP", statut: "confirmé" }, { joueur: "Oner", role: "JNG", statut: "confirmé" }, { joueur: "Faker", role: "MID", statut: "confirmé" }, { joueur: "Peyz", role: "ADC", statut: "confirmé" }, { joueur: "Keria", role: "SUP", statut: "confirmé" }],
      "C9": [{ joueur: "Frog", role: "TOP", statut: "confirmé" }, { joueur: "Blaber", role: "JNG", statut: "rumeur" }, { joueur: "Loki", role: "MID", statut: "rumeur" }, { joueur: "Yeon", role: "ADC", statut: "confirmé" }, { joueur: "CoreJJ", role: "SUP", statut: "confirmé" }],
      "FLY": [{ joueur: "Zamudo", role: "TOP", statut: "rumeur" }, { joueur: "Yukino", role: "JNG", statut: "rumeur" }, { joueur: "HHwichan", role: "MID", statut: "rumeur" }, { joueur: "Zven", role: "ADC", statut: "rumeur" }, { joueur: "Cryogen", role: "SUP", statut: "rumeur" }],
      "LYON": [{ joueur: "Naak Nako", role: "TOP", statut: "confirmé" }, { joueur: "Inspired", role: "JNG", statut: "confirmé" }, { joueur: "Saint", role: "MID", statut: "confirmé" }, { joueur: "Berserker", role: "ADC", statut: "confirmé" }, { joueur: "Impact", role: "SUP", statut: "confirmé" }],
      "SR": [{ joueur: "Clear", role: "TOP", statut: "confirmé" }, { joueur: "Gryffinn", role: "JNG", statut: "confirmé" }, { joueur: "Quad", role: "MID", statut: "confirmé" }, { joueur: "Massu", role: "ADC", statut: "confirmé" }, { joueur: "Vulcan", role: "SUP", statut: "confirmé" }],
      "TL": [{ joueur: "Morgan", role: "TOP", statut: "confirmé" }, { joueur: "Josedeodo", role: "JNG", statut: "confirmé" }, { joueur: "Quid", role: "MID", statut: "confirmé" }, { joueur: "FBI", role: "ADC", statut: "confirmé" }, { joueur: "Ackerman", role: "SUP", statut: "confirmé" }],
      "DSG": [{ joueur: "Srtty", role: "TOP", statut: "confirmé" }, { joueur: "Contractz", role: "JNG", statut: "confirmé" }, { joueur: "Phymini", role: "MID", statut: "confirmé" }, { joueur: "Yakkey", role: "ADC", statut: "confirmé" }, { joueur: "Mixtsure", role: "SUP", statut: "confirmé" }],
      "SLY": [{ joueur: "Maynter", role: "TOP", statut: "confirmé" }, { joueur: "Boukada", role: "JNG", statut: "confirmé" }, { joueur: "Toffe", role: "MID", statut: "confirmé" }, { joueur: "Cypher", role: "ADC", statut: "confirmé" }, { joueur: "Thumb", role: "SUP", statut: "confirmé" }],
      "GL": [{ joueur: "Carlsen", role: "TOP", statut: "confirmé" }, { joueur: "Skeanz", role: "JNG", statut: "rumeur" }, { joueur: "Serin", role: "MID", statut: "rumeur" }, { joueur: "Ruep", role: "ADC", statut: "rumeur" }, { joueur: "Carry", role: "SUP", statut: "rumeur" }],
      "KCB": [{ joueur: "TaoXu", role: "TOP", statut: "rumeur" }, { joueur: "Oleg", role: "JNG", statut: "rumeur" }, { joueur: "PandaHamza", role: "MID", statut: "rumeur" }, { joueur: "Looki", role: "ADC", statut: "rumeur" }, { joueur: "Myrtus", role: "SUP", statut: "rumeur" }],
      "PAIN": [{ joueur: "Boal", role: "TOP", statut: "confirmé" }, { joueur: "STEPZ", role: "JNG", statut: "confirmé" }, { joueur: "Namiru", role: "MID", statut: "confirmé" }, { joueur: "Rabelo", role: "ADC", statut: "confirmé" }, { joueur: "Trymbi", role: "SUP", statut: "confirmé" }],
      "IG": [{ joueur: "TheShy", role: "TOP", statut: "confirmé" }, { joueur: "Zika", role: "TOP", statut: "confirmé" }, { joueur: "Wei", role: "JNG", statut: "confirmé" }, { joueur: "Rookie", role: "MID", statut: "confirmé" }, { joueur: "Elk", role: "ADC", statut: "confirmé" }, { joueur: "chesterbb", role: "ADC", statut: "confirmé" }, { joueur: "Meiko", role: "SUP", statut: "confirmé" }],
      "WBG": [{ joueur: "HOYA", role: "TOP", statut: "rumeur" }, { joueur: "Guwon", role: "JNG", statut: "rumeur" }, { joueur: "Xiaohu", role: "MID", statut: "confirmé" }, { joueur: "GALA", role: "ADC", statut: "confirmé" }, { joueur: "Later", role: "ADC", statut: "confirmé" }, { joueur: "Ming", role: "SUP", statut: "confirmé" }]
    },
    items: [
      /* Fin de la Saison 3 de 2026 (5 janvier 2027) */
      { id: "s3-26", lane: "season", kind: "season", tpl: "season", n: 3, name: "Classic", color: "s3", d0: "2026-07-29", d1: "01-05" },

      /* Patchs : calendrier officiel de Riot (support.riotgames.com, Patch Schedule), dates susceptibles de bouger */
      { id: "p01", lane: "patch", kind: "patch", s: "27.01", d0: "01-06", key: true },
      { id: "p02", lane: "patch", kind: "patch", s: "27.02", d0: "01-26" },
      { id: "p03", lane: "patch", kind: "patch", s: "27.03", d0: "02-09" },
      { id: "p04", lane: "patch", kind: "patch", s: "27.04", d0: "02-23" },
      { id: "p05", lane: "patch", kind: "patch", s: "27.05", d0: "03-09" },
      { id: "p06", lane: "patch", kind: "patch", s: "27.06", d0: "03-23" },
      { id: "p07", lane: "patch", kind: "patch", s: "27.07", d0: "04-06" },
      { id: "p08", lane: "patch", kind: "patch", s: "27.08", d0: "04-20" },
      { id: "p09", lane: "patch", kind: "patch", s: "27.09", d0: "05-04" },
      { id: "p10", lane: "patch", kind: "patch", s: "27.10", d0: "05-18" },
      { id: "p11", lane: "patch", kind: "patch", s: "27.11", d0: "06-01" },
      { id: "p12", lane: "patch", kind: "patch", s: "27.12", d0: "06-15" },
      { id: "p13", lane: "patch", kind: "patch", s: "27.13", d0: "06-29" },
      { id: "p14", lane: "patch", kind: "patch", s: "27.14", d0: "07-20" },
      { id: "p15", lane: "patch", kind: "patch", s: "27.15", d0: "08-03" },
      { id: "p16", lane: "patch", kind: "patch", s: "27.16", d0: "08-17" },
      { id: "p17", lane: "patch", kind: "patch", s: "27.17", d0: "08-31" },
      { id: "p18", lane: "patch", kind: "patch", s: "27.18", d0: "09-14" },
      { id: "p19", lane: "patch", kind: "patch", s: "27.19", d0: "09-28" },
      { id: "p20", lane: "patch", kind: "patch", s: "27.20", d0: "10-12" },
      { id: "p21", lane: "patch", kind: "patch", s: "27.21", d0: "10-26" },
      { id: "p22", lane: "patch", kind: "patch", s: "27.22", d0: "11-09" },
      { id: "p23", lane: "patch", kind: "patch", s: "27.23", d0: "11-22" },
      { id: "p24", lane: "patch", kind: "patch", s: "27.24", d0: "12-07" },

      /* LEC : début du Winter Split annoncé le 15 janvier 2027 (fin non annoncée) */
      { id: "lec-v", lane: "LEC", kind: "league", tpl: "lane", sp: "Winter", d0: "01-15", planned: true,
        links: [["news", "https://lolesports.com/{le}/news/2027-lec-a-look-at-the-year-ahead"]] },

      /* LCS : Lock-In du 23 janvier au 14 mars 2027 (annonce LoL Esports du 11 décembre 2026) */
      { id: "lcs-li", lane: "LCS", kind: "league", t: "LCS Lock-In", s: "Lock-In", d0: "01-23", d1: "03-14",
        links: [["news", "https://lolesports.com/{le}/news/lcs-2027-split-1-updates"]] },

      /* CBLOL : Copa CBLOL du 23 janvier au 14 mars 2027 (calendrier annoncé par Riot le 18 décembre 2026) */
      { id: "cb-cup", lane: "CBLOL", kind: "league", t: "CBLOL Cup", s: "CBLOL Cup", d0: "01-23", d1: "03-14" },

      /* International */
      { id: "i-fst",     lane: "intl", kind: "intl", t: "First Stand 2027", s: "First Stand", d0: "03-15", d1: "03-21", approx: true, planned: true },
      { id: "i-msi",     lane: "intl", kind: "intl", t: "Mid-Season Invitational 2027", s: "MSI", d0: "06-26", d1: "07-11", approx: true, planned: true },
      { id: "i-worlds",  lane: "intl", kind: "intl", t: "Worlds 2027", s: "Worlds", d0: "10-15", d1: "11-13", approx: true, planned: true },
      { id: "i-w-final", lane: "intl", kind: "intl", tpl: "worldsFinal", d0: "11-14", approx: true, planned: true },
      { id: "i-enc",     lane: "intl", kind: "intl", t: "Esports Nations Cup 2027", s: "Esports Nations Cup", d0: "11-01", d1: "11-30", approx: true, planned: true }
    ]
  };
})();
