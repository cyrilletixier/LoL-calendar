/* Mercato : mouvements de joueurs par équipe. Clé = sigle de data/teams.js.
   Alimenté à la main par Claude à partir de sources publiques : aucune récupération d'actualités en direct.
   Entrée : { date: "AAAA-MM-JJ" (ou "AAAA-MM"), type: "arrivée" | "départ" | "prolongation" | "fin de contrat",
   statut: "officiel" | "rumeur", joueur, role: "TOP" | "JNG" | "MID" | "ADC" | "SUP" ("" si inconnu),
   clubSource (arrivée) ou clubDestination (départ, sigle de data/teams.js ou nom), commentaire: "" ou clé traduite
   (retraite, accord, rachat), source (adresse) }. Champ inconnu : "".
   N'ajouter que des mouvements dont la source est vérifiable. État au 19 décembre 2026. */
window.LOL_MERCATO = {
  "BFX": [
    {"date": "2026-11-20", "type": "arrivée", "statut": "officiel", "joueur": "Vincenzo", "role": "JNG", "clubSource": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-20", "type": "prolongation", "statut": "officiel", "joueur": "VicLa", "role": "MID", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-12-03", "type": "départ", "statut": "officiel", "joueur": "Clear", "role": "", "clubDestination": "SR", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-11-26", "type": "arrivée", "statut": "officiel", "joueur": "Thanatos", "role": "TOP", "clubSource": "C9", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-bnk-fearx-rapatrie-thanatos-en-pour-verrouiller-sa-toplane_137739"},
    {"date": "2026-11-20", "type": "arrivée", "statut": "officiel", "joueur": "Noah", "role": "ADC", "clubSource": "GX", "commentaire": "", "source": "https://x.com/Sheep_Esports/status/2123688881136562530"},
    {"date": "2026-11-20", "type": "départ", "statut": "officiel", "joueur": "Kellin", "role": "SUP", "clubDestination": "KT", "commentaire": "", "source": "https://x.com/Sheep_Esports/status/2123721774613594147"},
    {"date": "2026-11-19", "type": "départ", "statut": "officiel", "joueur": "Raptor", "role": "JNG", "clubDestination": "KT", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-12-03", "type": "arrivée", "statut": "officiel", "joueur": "Quantum", "role": "SUP", "clubSource": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-26", "type": "départ", "statut": "officiel", "joueur": "Taeyoon", "role": "ADC", "clubDestination": "KT", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-les-premieres-annonces-tombent-du-cote-des-equipes-coreennes_137656"}
  ],
  "BLG": [
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Bin", "role": "TOP", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Viper", "role": "ADC", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-12-04", "type": "départ", "statut": "officiel", "joueur": "Viper", "role": "ADC", "clubDestination": "KRX", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"}
  ],
  "TES": [
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "369", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Tian", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Creme", "role": "MID", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "JackeyLove", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Zhuo", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"}
  ],
  "IG": [
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "TheShy", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Wei", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "JiaQi", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Assum", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Meiko", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"}
  ],
  "JDG": [
    {"date": "2026-11-25", "type": "départ", "statut": "rumeur", "joueur": "GALA", "role": "", "clubDestination": "WBG", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Xiaoxu", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "JunJia", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "xiaofeng", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "HongQ", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "GALA", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"}
  ],
  "WBG": [
    {"date": "2026-11-25", "type": "arrivée", "statut": "rumeur", "joueur": "GALA", "role": "", "clubSource": "JDG", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Zika", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Xiaohao", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Xiaohu", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Elk", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Jwei", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Moham", "role": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"}
  ],
  "AL": [
    {"date": "2026-11-24", "type": "arrivée", "statut": "rumeur", "joueur": "Monki", "role": "", "clubSource": "Team WE", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"},
    {"date": "2026-11-17", "type": "fin de contrat", "statut": "officiel", "joueur": "Shanks", "role": "MID", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lpl-les-premieres-rumeurs-agitent-la-ligue-chinoise_137690"}
  ],
  "BRO": [
    {"date": "2026-11-18", "type": "arrivée", "statut": "officiel", "joueur": "SeTab", "role": "MID", "clubSource": "NS Academy", "commentaire": "", "source": "https://x.com/Sheep_Esports/status/2122985267858419974"},
    {"date": "2026-10-28", "type": "prolongation", "statut": "officiel", "joueur": "Teddy", "role": "ADC", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-hanjin-brion-officialise-la-prolongation-de-son-cinq-de-depart-pour-2027_137404"},
    {"date": "2026-10-28", "type": "prolongation", "statut": "officiel", "joueur": "Roamer", "role": "MID", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-hanjin-brion-officialise-la-prolongation-de-son-cinq-de-depart-pour-2027_137404"},
    {"date": "2026-10-28", "type": "prolongation", "statut": "officiel", "joueur": "Namgung", "role": "SUP", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-hanjin-brion-officialise-la-prolongation-de-son-cinq-de-depart-pour-2027_137404"},
    {"date": "2026-10-28", "type": "prolongation", "statut": "officiel", "joueur": "Gideon", "role": "JNG", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-hanjin-brion-officialise-la-prolongation-de-son-cinq-de-depart-pour-2027_137404"},
    {"date": "2026-10-28", "type": "prolongation", "statut": "officiel", "joueur": "Casting", "role": "TOP", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-hanjin-brion-officialise-la-prolongation-de-son-cinq-de-depart-pour-2027_137404"}
  ],
  "C9": [
    {"date": "2026-11-27", "type": "départ", "statut": "officiel", "joueur": "Tactical", "role": "ADC", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-cloud9-officialise-les-departs-de-thanatos-tactical-et-vulcan_137763"},
    {"date": "2026-12-01", "type": "départ", "statut": "officiel", "joueur": "Vulcan", "role": "SUP", "clubDestination": "SR", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-11-26", "type": "départ", "statut": "officiel", "joueur": "Thanatos", "role": "TOP", "clubDestination": "BFX", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-bnk-fearx-rapatrie-thanatos-en-pour-verrouiller-sa-toplane_137739"},
    {"date": "2026-12-01", "type": "arrivée", "statut": "officiel", "joueur": "Frog", "role": "TOP", "clubSource": "KRX", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-01", "type": "arrivée", "statut": "officiel", "joueur": "Yeon", "role": "ADC", "clubSource": "TL", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-01", "type": "arrivée", "statut": "officiel", "joueur": "CoreJJ", "role": "SUP", "clubSource": "TL", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-10-21", "type": "départ", "statut": "officiel", "joueur": "Zven", "role": "ADC", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-cloud9-se-separerait-dapa-et-zven-apres-son-echec-aux-worlds-2026_137358"},
    {"date": "2026-10-21", "type": "départ", "statut": "officiel", "joueur": "APA", "role": "MID", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-cloud9-se-separerait-dapa-et-zven-apres-son-echec-aux-worlds-2026_137358"}
  ],
  "DIG": [
    {"date": "2026-12-06", "type": "départ", "statut": "officiel", "joueur": "FBI", "role": "ADC", "clubDestination": "TL", "commentaire": "", "source": "https://www.strafe.com/news/read/team-liquid-sign-fbi-as-their-new-adc-for-the-2027-lcs-season/"},
    {"date": "2026-09-24", "type": "départ", "statut": "officiel", "joueur": "Palafox", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-dignitas-poursuit-sa-refonte-et-se-separe-de-palafox-et-ignar_137134"},
    {"date": "2026-09-24", "type": "départ", "statut": "officiel", "joueur": "Ignar", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-dignitas-poursuit-sa-refonte-et-se-separe-de-palafox-et-ignar_137134"},
    {"date": "2026-09-18", "type": "prolongation", "statut": "officiel", "joueur": "Denathor", "role": "TOP", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-dignitas-prolonge-denathor-jusquen-2028-lequipe-entame-sa-reconstruction_137108"},
    {"date": "2026-09-13", "type": "départ", "statut": "officiel", "joueur": "Dardoch", "role": "JNG", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/breve/mercato-lol-lcs-dardoch-quitte-dignitas-au-terme-dune-saison-2026-catastrophique_137062"}
  ],
  "DK": [
    {"date": "2026-11-23", "type": "départ", "statut": "officiel", "joueur": "Career", "role": "SUP", "clubDestination": "HLE", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-23", "type": "arrivée", "statut": "officiel", "joueur": "Delight", "role": "SUP", "clubSource": "HLE", "commentaire": "", "source": "https://www.invenglobal.com/articles/28981/dk-completes-5-man-roster-with-final-piece-delight-yoo-hwan-joong"},
    {"date": "2026-11-24", "type": "départ", "statut": "officiel", "joueur": "Siwoo", "role": "TOP", "clubDestination": "GEN", "commentaire": "", "source": "https://www.invenglobal.com/articles/29049/geng-completes-2027-roster-with-signings-of-siwoo-sharvel-and-cloud"},
    {"date": "2026-12-03", "type": "départ", "statut": "officiel", "joueur": "Lucid", "role": "JNG", "clubDestination": "KRX", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-20", "type": "arrivée", "statut": "officiel", "joueur": "Kanavi", "role": "JNG", "clubSource": "HLE", "commentaire": "", "source": "https://x.com/DplusKia/status/2123746641744482355"},
    {"date": "2026-11-20", "type": "arrivée", "statut": "officiel", "joueur": "Doran", "role": "TOP", "clubSource": "T1", "commentaire": "", "source": "https://x.com/DplusKia/status/2123745977987473551"},
    {"date": "2026-11-19", "type": "prolongation", "statut": "officiel", "joueur": "Smash", "role": "ADC", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-19", "type": "prolongation", "statut": "officiel", "joueur": "ShowMaker", "role": "MID", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
  ],
  "DNS": [
    {"date": "2026-11-24", "type": "départ", "statut": "officiel", "joueur": "Sharvel", "role": "JNG", "clubDestination": "GEN", "commentaire": "", "source": "https://www.invenglobal.com/articles/29049/geng-completes-2027-roster-with-signings-of-siwoo-sharvel-and-cloud"},
    {"date": "2026-11-20", "type": "prolongation", "statut": "officiel", "joueur": "deokdam", "role": "ADC", "commentaire": "", "source": "https://x.com/Sheep_Esports/status/2123731260141142403"},
    {"date": "2026-11-17", "type": "arrivée", "statut": "officiel", "joueur": "Cuzz", "role": "JNG", "clubSource": "KT", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-les-premieres-annonces-tombent-du-cote-des-equipes-coreennes_137656"},
    {"date": "2026-11-16", "type": "prolongation", "statut": "officiel", "joueur": "DuDu", "role": "TOP", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11", "type": "arrivée", "statut": "officiel", "joueur": "Ucal", "role": "MID", "clubSource": "KRX", "commentaire": "", "source": "https://rostermania.lol/fr"},
    {"date": "2026-11-19", "type": "arrivée", "statut": "officiel", "joueur": "Bluffing", "role": "SUP", "clubSource": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"}
  ],
  "FLY": [
    {"date": "2026-12", "type": "départ", "statut": "officiel", "joueur": "Gakgos", "role": "TOP", "clubDestination": "VIT", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-12-02", "type": "départ", "statut": "officiel", "joueur": "Quad", "role": "MID", "clubDestination": "SR", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-11-18", "type": "arrivée", "statut": "rumeur", "joueur": "Zven", "role": "ADC", "clubSource": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-17", "type": "arrivée", "statut": "rumeur", "joueur": "Yukino", "role": "JNG", "clubSource": "KCB", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-yukino-quitterait-la-karmine-corp-blue-et-la-lfl-pour-rejoindre-flyquest_137661"},
    {"date": "2026-12-02", "type": "départ", "statut": "officiel", "joueur": "Massu", "role": "ADC", "clubDestination": "SR", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-11-30", "type": "départ", "statut": "officiel", "joueur": "Gryffinn", "role": "JNG", "clubDestination": "SR", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"}
  ],
  "FNC": [
    {"date": "2026-12-10", "type": "départ", "statut": "officiel", "joueur": "Razork", "role": "JNG", "clubDestination": "TH", "commentaire": "", "source": "https://www.strafe.com/news/read/razork-returns-to-team-heretics-after-five-seasons-with-fnatic/"},
    {"date": "2026-12-18", "type": "départ", "statut": "officiel", "joueur": "Lospa", "role": "SUP", "clubDestination": "SK", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-11-20", "type": "départ", "statut": "officiel", "joueur": "Upset", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-11-19", "type": "départ", "statut": "officiel", "joueur": "Lospa", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://x.com/FNATIC/status/2123415716074295744"},
    {"date": "2026-11-18", "type": "départ", "statut": "officiel", "joueur": "Razork", "role": "JNG", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-fnatic-annonce-le-depart-de-razork-et-accelere-sa-refonte_137660"},
    {"date": "2026-11-17", "type": "prolongation", "statut": "rumeur", "joueur": "Soboro", "role": "TOP", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-fnatic-prolongerait-soboro-sur-la-toplane_137666"},
    {"date": "2026-11-17", "type": "arrivée", "statut": "rumeur", "joueur": "Doggo", "role": "ADC", "clubSource": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-fnatic-bouclerait-son-effectif-avec-larrivee-de-doggo-sur-la-botlane_137664"},
    {"date": "2026-11-12", "type": "arrivée", "statut": "rumeur", "joueur": "Yike", "role": "JNG", "clubSource": "KC", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-remplace-par-skewmond-yike-quitterait-la-karmine-corp-pour-fnatic_137598"},
    {"date": "2026-11-12", "type": "prolongation", "statut": "rumeur", "joueur": "Vladi", "role": "MID", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-fnatic-prolongerait-vladi-pour-mener-son-nouveau-projet-en-2027_137594"},
    {"date": "2026-11-09", "type": "arrivée", "statut": "rumeur", "joueur": "Labrov", "role": "SUP", "clubSource": "G2", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-malgre-loffre-de-g2-esports-labrov-aurait-choisi-de-rejoindre-fnatic-pour-la-saison-2027_137564"}
  ],
  "FUR": [
    {"date": "2026-11-13", "type": "prolongation", "statut": "rumeur", "joueur": "Tatu", "role": "JNG", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"}
  ],
  "G2": [
    {"date": "2026-11-23", "type": "départ", "statut": "officiel", "joueur": "SkewMond", "role": "JNG", "clubDestination": "KC", "commentaire": "rachat", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-g2-esports-officialise-le-depart-de-skewmond_137729"},
    {"date": "2026-11-30", "type": "arrivée", "statut": "officiel", "joueur": "Rooster", "role": "TOP", "clubSource": "SHF", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-11-16", "type": "départ", "statut": "officiel", "joueur": "Labrov", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-labrov-quitte-officiellement-g2-esports-au-milieu-dun-remaniement-massif-de-leffectif_137646"},
    {"date": "2026-11-16", "type": "prolongation", "statut": "officiel", "joueur": "Hans sama", "role": "ADC", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-11-30", "type": "arrivée", "statut": "officiel", "joueur": "Mikyx", "role": "SUP", "clubSource": "SK", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-12-01", "type": "départ", "statut": "officiel", "joueur": "BrokenBlade", "role": "TOP", "clubDestination": "MKOI", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-11-30", "type": "arrivée", "statut": "officiel", "joueur": "Lyncas", "role": "JNG", "clubSource": "VIT", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-11-30", "type": "prolongation", "statut": "officiel", "joueur": "Caps", "role": "MID", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"}
  ],
  "GEN": [
    {"date": "2026-11-24", "type": "départ", "statut": "officiel", "joueur": "Duro", "role": "SUP", "clubDestination": "KRX", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-24", "type": "arrivée", "statut": "officiel", "joueur": "Sharvel", "role": "JNG", "clubSource": "DNS", "commentaire": "", "source": "https://www.invenglobal.com/articles/29049/geng-completes-2027-roster-with-signings-of-siwoo-sharvel-and-cloud"},
    {"date": "2026-11-24", "type": "arrivée", "statut": "officiel", "joueur": "Cloud", "role": "SUP", "clubSource": "", "commentaire": "", "source": "https://www.invenglobal.com/articles/29049/geng-completes-2027-roster-with-signings-of-siwoo-sharvel-and-cloud"},
    {"date": "2026-11-24", "type": "arrivée", "statut": "officiel", "joueur": "Siwoo", "role": "TOP", "clubSource": "DK", "commentaire": "", "source": "https://www.invenglobal.com/articles/29049/geng-completes-2027-roster-with-signings-of-siwoo-sharvel-and-cloud"},
    {"date": "2026-11-26", "type": "départ", "statut": "officiel", "joueur": "Kiin", "role": "TOP", "clubDestination": "HLE", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-les-premieres-annonces-tombent-du-cote-des-equipes-coreennes_137656"},
    {"date": "2026-11-24", "type": "départ", "statut": "officiel", "joueur": "Canyon", "role": "JNG", "clubDestination": "HLE", "commentaire": "", "source": "https://esportnow.gg/lol/news/canyon-officially-joins-hanwha-life-esports-for-2027-lck-season"}
  ],
  "GL": [
    {"date": "2026-12-03", "type": "arrivée", "statut": "rumeur", "joueur": "Carry", "role": "SUP", "clubSource": "Bushido Wildcats", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-galions-aurait-boucle-son-roster-pour-la-saison-2027_137777"},
    {"date": "2026-12-03", "type": "arrivée", "statut": "rumeur", "joueur": "Ruep", "role": "ADC", "clubSource": "Bushido Wildcats", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-galions-aurait-boucle-son-roster-pour-la-saison-2027_137777"},
    {"date": "2026-12-17", "type": "prolongation", "statut": "officiel", "joueur": "Carlsen", "role": "TOP", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-galions-officialise-la-prolongation-de-carlsen-pour-2027_137890"},
    {"date": "2026-12-16", "type": "départ", "statut": "officiel", "joueur": "Harpoon", "role": "ADC", "clubDestination": "GX", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-son-roster-complet-pour-2027_137894"},
    {"date": "2026-12-16", "type": "départ", "statut": "officiel", "joueur": "Thayger", "role": "JNG", "clubDestination": "GX", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-son-roster-complet-pour-2027_137894"},
    {"date": "2026-11-19", "type": "départ", "statut": "officiel", "joueur": "Harpoon", "role": "ADC", "clubDestination": "", "commentaire": "", "source": "https://x.com/Galions_/status/2123462853223158158"},
    {"date": "2026-11-18", "type": "départ", "statut": "officiel", "joueur": "Zoelys", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-05", "type": "arrivée", "statut": "rumeur", "joueur": "Skeanz", "role": "JNG", "clubSource": "SK", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-skeanz-ferait-route-vers-galions-pour-la-saison-2027_137522"},
    {"date": "2026-10-22", "type": "arrivée", "statut": "rumeur", "joueur": "Serin", "role": "MID", "clubSource": "TH", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-serin-ferait-un-retour-chez-galions-pour-2027_137373"}
  ],
  "GX": [
    {"date": "2026-12-16", "type": "arrivée", "statut": "officiel", "joueur": "Piero", "role": "SUP", "clubSource": "SLY", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-son-roster-complet-pour-2027_137894"},
    {"date": "2026-11-14", "type": "départ", "statut": "officiel", "joueur": "Lot", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-11-14", "type": "départ", "statut": "officiel", "joueur": "Oscarinin", "role": "TOP", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-les-departs-doscarinin-et-flakked_137642"},
    {"date": "2026-12-16", "type": "arrivée", "statut": "officiel", "joueur": "Harpoon", "role": "ADC", "clubSource": "GL", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-son-roster-complet-pour-2027_137894"},
    {"date": "2026-11-14", "type": "départ", "statut": "officiel", "joueur": "Flakked", "role": "ADC", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-les-departs-doscarinin-et-flakked_137642"},
    {"date": "2026-11-13", "type": "départ", "statut": "officiel", "joueur": "Noah", "role": "ADC", "clubDestination": "BFX", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-les-departs-de-jun-lot-noah-et-isma_137607"},
    {"date": "2026-11-13", "type": "départ", "statut": "officiel", "joueur": "Jun", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-les-departs-de-jun-lot-noah-et-isma_137607"},
    {"date": "2026-11-13", "type": "départ", "statut": "officiel", "joueur": "Isma", "role": "JNG", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-les-departs-de-jun-lot-noah-et-isma_137607"},
    {"date": "2026-12-16", "type": "arrivée", "statut": "officiel", "joueur": "Myrwn", "role": "TOP", "clubSource": "MKOI", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-son-roster-complet-pour-2027_137894"},
    {"date": "2026-11-12", "type": "départ", "statut": "officiel", "joueur": "Jackies", "role": "MID", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-pressenti-chez-team-heretics-jackies-fait-ses-adieux-a-giantx_137595"},
    {"date": "2026-12-16", "type": "arrivée", "statut": "officiel", "joueur": "Thayger", "role": "JNG", "clubSource": "GL", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-son-roster-complet-pour-2027_137894"},
    {"date": "2026-12-16", "type": "arrivée", "statut": "officiel", "joueur": "Feisty", "role": "MID", "clubSource": "LOS", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-son-roster-complet-pour-2027_137894"}
  ],
  "HLE": [
    {"date": "2026-11-23", "type": "départ", "statut": "officiel", "joueur": "Delight", "role": "SUP", "clubDestination": "DK", "commentaire": "", "source": "https://www.invenglobal.com/articles/28981/dk-completes-5-man-roster-with-final-piece-delight-yoo-hwan-joong"},
    {"date": "2026-11-25", "type": "départ", "statut": "officiel", "joueur": "Zeus", "role": "TOP", "clubDestination": "T1", "commentaire": "", "source": "https://www.invenglobal.com/articles/29114/zeus-choi-woo-je-returns-to-t1"},
    {"date": "2026-11-19", "type": "départ", "statut": "officiel", "joueur": "Kanavi", "role": "JNG", "clubDestination": "DK", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-26", "type": "arrivée", "statut": "officiel", "joueur": "Kiin", "role": "TOP", "clubSource": "GEN", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-les-premieres-annonces-tombent-du-cote-des-equipes-coreennes_137656"},
    {"date": "2026-11-24", "type": "arrivée", "statut": "officiel", "joueur": "Canyon", "role": "JNG", "clubSource": "GEN", "commentaire": "", "source": "https://esportnow.gg/lol/news/canyon-officially-joins-hanwha-life-esports-for-2027-lck-season"},
    {"date": "2026-11-23", "type": "arrivée", "statut": "officiel", "joueur": "Career", "role": "SUP", "clubSource": "DK", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"}
  ],
  "KC": [
    {"date": "2026-11-18", "type": "départ", "statut": "officiel", "joueur": "Yike", "role": "JNG", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-23", "type": "arrivée", "statut": "officiel", "joueur": "SkewMond", "role": "JNG", "clubSource": "G2", "commentaire": "rachat", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-g2-esports-officialise-le-depart-de-skewmond_137729"},
    {"date": "2026-11-12", "type": "prolongation", "statut": "officiel", "joueur": "Kyeahoo", "role": "MID", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-la-karmine-corp-officialise-la-prolongation-de-kyeahoo-pour-2027_137593"},
    {"date": "2026-11-12", "type": "prolongation", "statut": "officiel", "joueur": "Caliste", "role": "ADC", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"}
  ],
  "KCB": [
    {"date": "2026-11-21", "type": "départ", "statut": "officiel", "joueur": "Prime", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-la-karmine-corp-blue-officialise-les-departs-de-yukino-kamiloo-prime-et-fara_137714"},
    {"date": "2026-11-21", "type": "départ", "statut": "officiel", "joueur": "Kamiloo", "role": "MID", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-la-karmine-corp-blue-officialise-les-departs-de-yukino-kamiloo-prime-et-fara_137714"},
    {"date": "2026-11-21", "type": "départ", "statut": "officiel", "joueur": "Yukino", "role": "JNG", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-la-karmine-corp-blue-officialise-les-departs-de-yukino-kamiloo-prime-et-fara_137714"},
    {"date": "2026-11-17", "type": "départ", "statut": "rumeur", "joueur": "Yukino", "role": "JNG", "clubDestination": "FLY", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-yukino-quitterait-la-karmine-corp-blue-et-la-lfl-pour-rejoindre-flyquest_137661"},
    {"date": "2026-11-08", "type": "prolongation", "statut": "rumeur", "joueur": "Looki", "role": "ADC", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"}
  ],
  "KRX": [
    {"date": "2026-12-04", "type": "arrivée", "statut": "officiel", "joueur": "Haetae", "role": "TOP", "clubSource": "T1 Academy", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-12-04", "type": "arrivée", "statut": "officiel", "joueur": "Viper", "role": "ADC", "clubSource": "BLG", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-19", "type": "arrivée", "statut": "officiel", "joueur": "Scout", "role": "MID", "clubSource": "NS", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-17", "type": "départ", "statut": "officiel", "joueur": "Rich", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-17", "type": "départ", "statut": "officiel", "joueur": "Frog", "role": "TOP", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-17", "type": "départ", "statut": "officiel", "joueur": "Willer", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-17", "type": "départ", "statut": "officiel", "joueur": "Aiming", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-17", "type": "départ", "statut": "officiel", "joueur": "Andil", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-17", "type": "départ", "statut": "officiel", "joueur": "Vincenzo", "role": "JNG", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-12-03", "type": "arrivée", "statut": "officiel", "joueur": "Lucid", "role": "JNG", "clubSource": "DK", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-24", "type": "arrivée", "statut": "officiel", "joueur": "Duro", "role": "SUP", "clubSource": "GEN", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-12-01", "type": "départ", "statut": "officiel", "joueur": "Frog", "role": "TOP", "clubDestination": "C9", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-11", "type": "départ", "statut": "officiel", "joueur": "Ucal", "role": "MID", "clubDestination": "DNS", "commentaire": "", "source": "https://rostermania.lol/fr"}
  ],
  "KT": [
    {"date": "2026-11-20", "type": "départ", "statut": "officiel", "joueur": "Effort", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-20", "type": "départ", "statut": "officiel", "joueur": "Jiwoo", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-16", "type": "départ", "statut": "officiel", "joueur": "Ghost", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.invenglobal.com/articles/28694/kt-rolster-part-ways-with-ghost-and-effort"},
    {"date": "2026-11-20", "type": "arrivée", "statut": "officiel", "joueur": "Kellin", "role": "SUP", "clubSource": "BFX", "commentaire": "", "source": "https://x.com/Sheep_Esports/status/2123721774613594147"},
    {"date": "2026-11-19", "type": "arrivée", "statut": "officiel", "joueur": "Raptor", "role": "JNG", "clubSource": "BFX", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-17", "type": "départ", "statut": "officiel", "joueur": "Cuzz", "role": "JNG", "clubDestination": "DNS", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-les-premieres-annonces-tombent-du-cote-des-equipes-coreennes_137656"},
    {"date": "2026-11-26", "type": "arrivée", "statut": "officiel", "joueur": "Taeyoon", "role": "ADC", "clubSource": "BFX", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-les-premieres-annonces-tombent-du-cote-des-equipes-coreennes_137656"},
    {"date": "2026-10-09", "type": "prolongation", "statut": "officiel", "joueur": "PerfecT", "role": "TOP", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-kt-rolster-securise-perfect-et-bdd-jusquen-2028_137260"},
    {"date": "2026-10-09", "type": "prolongation", "statut": "officiel", "joueur": "Bdd", "role": "MID", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-kt-rolster-securise-perfect-et-bdd-jusquen-2028_137260"}
  ],
  "LOS": [
    {"date": "2026-12-10", "type": "départ", "statut": "officiel", "joueur": "Ackerman", "role": "SUP", "clubDestination": "TL", "commentaire": "", "source": "https://www.strafe.com/news/read/team-liquid-signs-ackerman-to-replace-corejj-for-the-2027-lcs-season/"},
    {"date": "2026-12-16", "type": "départ", "statut": "officiel", "joueur": "Feisty", "role": "MID", "clubDestination": "GX", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-son-roster-complet-pour-2027_137894"},
    {"date": "2026-11-14", "type": "départ", "statut": "rumeur", "joueur": "Zest", "role": "TOP", "clubDestination": "NAVI", "commentaire": "", "source": "https://www.strafe.com/news/read/cblol-2026-champion-zest-reportedly-agrees-to-join-navi-for-lec-2027/"},
    {"date": "2026-11-20", "type": "arrivée", "statut": "rumeur", "joueur": "FIESTA", "role": "MID", "clubSource": "VIT", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"}
  ],
  "LYON": [
    {"date": "2026-12", "type": "départ", "statut": "officiel", "joueur": "Isles", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-lyon-officialise-impact-au-poste-de-support-et-boucle-son-cinq-pour-2027_137886"},
    {"date": "2026-12", "type": "départ", "statut": "officiel", "joueur": "Dhokla", "role": "TOP", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-lyon-officialise-impact-au-poste-de-support-et-boucle-son-cinq-pour-2027_137886"},
    {"date": "2026-12-14", "type": "arrivée", "statut": "officiel", "joueur": "Impact", "role": "SUP", "clubSource": "SEN", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-lyon-officialise-impact-au-poste-de-support-et-boucle-son-cinq-pour-2027_137886"},
    {"date": "2026-11-17", "type": "prolongation", "statut": "rumeur", "joueur": "Saint", "role": "MID", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-12-10", "type": "arrivée", "statut": "officiel", "joueur": "Naak Nako", "role": "TOP", "clubSource": "VIT", "commentaire": "", "source": "https://www.ginx.tv/en/lyon-signs-naak-nako-2027-lcs"}
  ],
  "MKOI": [
    {"date": "2026-12-16", "type": "départ", "statut": "officiel", "joueur": "Myrwn", "role": "TOP", "clubDestination": "GX", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-son-roster-complet-pour-2027_137894"},
    {"date": "2026-11-17", "type": "départ", "statut": "officiel", "joueur": "Supa", "role": "ADC", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-17", "type": "prolongation", "statut": "officiel", "joueur": "Elyoya", "role": "JNG", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-11-14", "type": "départ", "statut": "officiel", "joueur": "Myrwn", "role": "TOP", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-movistar-koi-annonce-le-depart-de-myrwn_137622"},
    {"date": "2026-12-01", "type": "arrivée", "statut": "officiel", "joueur": "Carzzy", "role": "ADC", "clubSource": "VIT", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-12-01", "type": "arrivée", "statut": "officiel", "joueur": "BrokenBlade", "role": "TOP", "clubSource": "G2", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-09-23", "type": "prolongation", "statut": "officiel", "joueur": "Jojopyun", "role": "MID", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-movistar-koi-verrouille-jojopyun-jusquen-2027-avant-son-envol-pour-les-worlds_137164"},
    {"date": "2026-12-01", "type": "prolongation", "statut": "officiel", "joueur": "Alvaro", "role": "SUP", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"}
  ],
  "NAVI": [
    {"date": "2026-11-19", "type": "arrivée", "statut": "rumeur", "joueur": "Karis", "role": "MID", "clubSource": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-le-midlaner-coreen-karis-completerait-le-roster-de-navi-pour-2027_137687"},
    {"date": "2026-11-17", "type": "départ", "statut": "officiel", "joueur": "SamD", "role": "ADC", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-14", "type": "arrivée", "statut": "rumeur", "joueur": "Zest", "role": "TOP", "clubSource": "LOS", "commentaire": "", "source": "https://www.strafe.com/news/read/cblol-2026-champion-zest-reportedly-agrees-to-join-navi-for-lec-2027/"},
    {"date": "2026-11-12", "type": "arrivée", "statut": "rumeur", "joueur": "Supa", "role": "ADC", "clubSource": "MKOI", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-supa-rejoindrait-navi-pour-la-saison-2027_137601"},
    {"date": "2026-11-12", "type": "prolongation", "statut": "rumeur", "joueur": "Parus", "role": "SUP", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-parus-honorerait-son-contrat-chez-navi-pour-la-saison-2027_137606"},
    {"date": "2026-10-29", "type": "prolongation", "statut": "rumeur", "joueur": "Rhilech", "role": "JNG", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-navi-preparerait-2027-en-reconstruisant-son-equipe-autour-de-rhilech_137464"}
  ],
  "NS": [
    {"date": "2026-11-19", "type": "arrivée", "statut": "officiel", "joueur": "Pyosik", "role": "JNG", "clubSource": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-19", "type": "arrivée", "statut": "officiel", "joueur": "Andil", "role": "SUP", "clubSource": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-19", "type": "prolongation", "statut": "officiel", "joueur": "Kingen", "role": "TOP", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-19", "type": "prolongation", "statut": "officiel", "joueur": "Calix", "role": "MID", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-19", "type": "départ", "statut": "officiel", "joueur": "Lehends", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-19", "type": "départ", "statut": "officiel", "joueur": "Scout", "role": "", "clubDestination": "KRX", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-19", "type": "départ", "statut": "officiel", "joueur": "Diable", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-19", "type": "départ", "statut": "officiel", "joueur": "Sponge", "role": "", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lck-2027-transfer-market-tracker-all-moves/"},
    {"date": "2026-11-19", "type": "arrivée", "statut": "officiel", "joueur": "Deft", "role": "ADC", "clubSource": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-nongshim-redforce-officialise-le-recrutement-de-deft-pour-la-saison-2027_137686"}
  ],
  "SHF": [
    {"date": "2026-11-25", "type": "arrivée", "statut": "rumeur", "joueur": "Daglas", "role": "JNG", "clubSource": "TH", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-shifters-bouclerait-son-effectif-2027-avec-le-recrutement-de-daglas-comme-jungler_137736"},
    {"date": "2026-11-25", "type": "arrivée", "statut": "rumeur", "joueur": "Adam", "role": "TOP", "clubSource": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-shifters-bouclerait-son-effectif-2027-avec-le-recrutement-de-daglas-comme-jungler_137736"},
    {"date": "2026-11-20", "type": "arrivée", "statut": "rumeur", "joueur": "SamD", "role": "ADC", "clubSource": "NAVI", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-shifters-lancerait-sa-reconstruction-avec-le-recrutement-de-samd_137699"},
    {"date": "2026-11-20", "type": "arrivée", "statut": "rumeur", "joueur": "Kamiloo", "role": "MID", "clubSource": "KCB", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-shifters-ferait-revenir-kamiloo-sur-la-midlane-pour-le-lec-2027_137700"},
    {"date": "2026-11-20", "type": "arrivée", "statut": "rumeur", "joueur": "Fleshy", "role": "SUP", "clubSource": "VIT", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-shifters-verrouillerait-fleshy-au-poste-de-support-pour-2027_137703"},
    {"date": "2026-11-18", "type": "départ", "statut": "rumeur", "joueur": "Sheo", "role": "JNG", "clubDestination": "VIT", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-sheo-sengagerait-avec-team-vitality_137681"},
    {"date": "2026-11-30", "type": "départ", "statut": "officiel", "joueur": "Rooster", "role": "TOP", "clubDestination": "G2", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-09-29", "type": "départ", "statut": "officiel", "joueur": "Stend", "role": "SUP", "clubDestination": "", "commentaire": "retraite", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-stend-revoit-ses-plans-et-annonce-son-depart-a-la-retraite_137197"},
    {"date": "2026-08-24", "type": "départ", "statut": "officiel", "joueur": "nuc", "role": "MID", "clubDestination": "", "commentaire": "retraite", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-nuc-annonce-son-retrait-de-la-competition-apres-le-summer-split_136924"}
  ],
  "SK": [
    {"date": "2026-12-18", "type": "prolongation", "statut": "officiel", "joueur": "SlowQ", "role": "MID", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-12-17", "type": "départ", "statut": "officiel", "joueur": "Jopa", "role": "ADC", "clubDestination": "VIT", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-team-vitality-officialise-le-retour-de-jopa-au-poste-dad-carry_137900"},
    {"date": "2026-11-16", "type": "départ", "statut": "officiel", "joueur": "Wunder", "role": "TOP", "clubDestination": "", "commentaire": "", "source": "https://x.com/SKGamingLeague/status/2122352896175985025"},
    {"date": "2026-11-16", "type": "départ", "statut": "officiel", "joueur": "Skeanz", "role": "JNG", "clubDestination": "", "commentaire": "", "source": "https://x.com/SKGamingLeague/status/2122352896175985025"},
    {"date": "2026-11-16", "type": "départ", "statut": "officiel", "joueur": "Mikyx", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://x.com/SKGamingLeague/status/2122352896175985025"},
    {"date": "2026-11-16", "type": "départ", "statut": "officiel", "joueur": "LIDER", "role": "MID", "clubDestination": "", "commentaire": "", "source": "https://x.com/SKGamingLeague/status/2122352896175985025"},
    {"date": "2026-11-16", "type": "départ", "statut": "officiel", "joueur": "Jopa", "role": "ADC", "clubDestination": "", "commentaire": "", "source": "https://x.com/SKGamingLeague/status/2122352896175985025"},
    {"date": "2026-12-18", "type": "arrivée", "statut": "officiel", "joueur": "Kryze", "role": "TOP", "clubSource": "SLY", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-12-18", "type": "arrivée", "statut": "officiel", "joueur": "Zicssi", "role": "JNG", "clubSource": "SLY", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-12-18", "type": "arrivée", "statut": "officiel", "joueur": "Lospa", "role": "SUP", "clubSource": "FNC", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-12-18", "type": "arrivée", "statut": "officiel", "joueur": "3XA", "role": "ADC", "clubSource": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"}
  ],
  "SLY": [
    {"date": "2026-11-25", "type": "arrivée", "statut": "officiel", "joueur": "Maynter", "role": "TOP", "clubSource": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lfl-lfl-maynter-rejoindrait-solary-pour-boucler-leffectif-2027_137731"},
    {"date": "2026-12-18", "type": "départ", "statut": "officiel", "joueur": "Zicssi", "role": "JNG", "clubDestination": "SK", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-12-18", "type": "départ", "statut": "officiel", "joueur": "Kryze", "role": "TOP", "clubDestination": "SK", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-12-16", "type": "départ", "statut": "officiel", "joueur": "Piero", "role": "SUP", "clubDestination": "GX", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-giantx-officialise-son-roster-complet-pour-2027_137894"},
    {"date": "2026-11-18", "type": "arrivée", "statut": "officiel", "joueur": "Toffe", "role": "MID", "clubSource": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-18", "type": "arrivée", "statut": "officiel", "joueur": "Thumb", "role": "SUP", "clubSource": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-18", "type": "arrivée", "statut": "officiel", "joueur": "Cypher", "role": "ADC", "clubSource": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-18", "type": "arrivée", "statut": "officiel", "joueur": "Boukada", "role": "JNG", "clubSource": "SHF", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-10", "type": "départ", "statut": "officiel", "joueur": "Kryze", "role": "TOP", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-solary-officialise-le-depart-de-son-cinq-de-depart-et-prepare-un-remaniement-massif-pour-2027_137569"},
    {"date": "2026-11-08", "type": "départ", "statut": "officiel", "joueur": "Zicssi", "role": "JNG", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-solary-officialise-le-depart-de-son-cinq-de-depart-et-prepare-un-remaniement-massif-pour-2027_137569"},
    {"date": "2026-11-07", "type": "départ", "statut": "officiel", "joueur": "Jool", "role": "MID", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-solary-officialise-le-depart-de-son-cinq-de-depart-et-prepare-un-remaniement-massif-pour-2027_137569"},
    {"date": "2026-11-05", "type": "départ", "statut": "officiel", "joueur": "Piero", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-solary-officialise-le-depart-de-son-cinq-de-depart-et-prepare-un-remaniement-massif-pour-2027_137569"},
    {"date": "2026-11-05", "type": "départ", "statut": "officiel", "joueur": "Aetinoth", "role": "ADC", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lfl-solary-officialise-le-depart-de-son-cinq-de-depart-et-prepare-un-remaniement-massif-pour-2027_137569"}
  ],
  "SR": [
    {"date": "2026-12-07", "type": "départ", "statut": "officiel", "joueur": "Contractz", "role": "JNG", "clubDestination": "DSG", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-03", "type": "arrivée", "statut": "officiel", "joueur": "Clear", "role": "TOP", "clubSource": "BFX", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-01", "type": "arrivée", "statut": "officiel", "joueur": "Vulcan", "role": "SUP", "clubSource": "C9", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-02", "type": "arrivée", "statut": "officiel", "joueur": "Massu", "role": "ADC", "clubSource": "FLY", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-02", "type": "arrivée", "statut": "officiel", "joueur": "Quad", "role": "MID", "clubSource": "FLY", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-11-30", "type": "arrivée", "statut": "officiel", "joueur": "Gryffinn", "role": "JNG", "clubSource": "FLY", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"}
  ],
  "T1": [
    {"date": "2026-11-19", "type": "départ", "statut": "officiel", "joueur": "Doran", "role": "TOP", "clubDestination": "DK", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lck-t1-officialise-le-depart-de-son-toplaner-doran_137684"},
    {"date": "2026-11-25", "type": "arrivée", "statut": "officiel", "joueur": "Zeus", "role": "TOP", "clubSource": "HLE", "commentaire": "", "source": "https://www.invenglobal.com/articles/29114/zeus-choi-woo-je-returns-to-t1"}
  ],
  "TH": [
    {"date": "2026-11-25", "type": "départ", "statut": "rumeur", "joueur": "Daglas", "role": "JNG", "clubDestination": "SHF", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-shifters-bouclerait-son-effectif-2027-avec-le-recrutement-de-daglas-comme-jungler_137736"},
    {"date": "2026-11-18", "type": "départ", "statut": "officiel", "joueur": "Daglas", "role": "JNG", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-11-06", "type": "départ", "statut": "officiel", "joueur": "Way", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-team-heretics-officialise-le-depart-de-son-support-way_137540"},
    {"date": "2026-11-03", "type": "prolongation", "statut": "officiel", "joueur": "Tracyn", "role": "TOP", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-team-heretics-prolonge-son-troplaner-tracyn-jusquen-2028_137500"},
    {"date": "2026-11-03", "type": "départ", "statut": "officiel", "joueur": "Serin", "role": "MID", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-team-heretics-acte-le-depart-de-serin-et-lance-sa-reconstruction_137436"},
    {"date": "2026-11-02", "type": "prolongation", "statut": "rumeur", "joueur": "Hype", "role": "ADC", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-team-heretics-conserverait-hype-comme-botlaner-pour-la-saison-2027_137497"},
    {"date": "2026-12-10", "type": "arrivée", "statut": "officiel", "joueur": "Razork", "role": "JNG", "clubSource": "FNC", "commentaire": "", "source": "https://www.strafe.com/news/read/razork-returns-to-team-heretics-after-five-seasons-with-fnatic/"},
    {"date": "2026-09-20", "type": "arrivée", "statut": "rumeur", "joueur": "Jackies", "role": "MID", "clubSource": "GX", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-jackies-ferait-route-vers-team-heretics-en-prevision-de-la-saison-2027_137144"}
  ],
  "TL": [
    {"date": "2026-12-10", "type": "arrivée", "statut": "officiel", "joueur": "Ackerman", "role": "SUP", "clubSource": "LOS", "commentaire": "", "source": "https://www.strafe.com/news/read/team-liquid-signs-ackerman-to-replace-corejj-for-the-2027-lcs-season/"},
    {"date": "2026-12-06", "type": "arrivée", "statut": "officiel", "joueur": "FBI", "role": "ADC", "clubSource": "DIG", "commentaire": "", "source": "https://www.strafe.com/news/read/team-liquid-sign-fbi-as-their-new-adc-for-the-2027-lcs-season/"},
    {"date": "2026-12-01", "type": "départ", "statut": "officiel", "joueur": "CoreJJ", "role": "SUP", "clubDestination": "C9", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-01", "type": "départ", "statut": "officiel", "joueur": "Yeon", "role": "ADC", "clubDestination": "C9", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-08-03", "type": "prolongation", "statut": "officiel", "joueur": "Morgan", "role": "TOP", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-team-liquid-verrouille-son-toplaner-morgan-jusquen-2028_136789"}
  ],
  "VIT": [
    {"date": "2026-12", "type": "arrivée", "statut": "officiel", "joueur": "Gakgos", "role": "TOP", "clubSource": "FLY", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-11-17", "type": "départ", "statut": "officiel", "joueur": "Fiesta", "role": "MID", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/"},
    {"date": "2026-11-20", "type": "départ", "statut": "rumeur", "joueur": "FIESTA", "role": "MID", "clubDestination": "LOS", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/le-mercato-league-of-legends-de-lintersaison-2026-2027-tous-les-transferts-toutes-les-rumeurs_137145"},
    {"date": "2026-12-14", "type": "arrivée", "statut": "officiel", "joueur": "Targamas", "role": "SUP", "clubSource": "", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-team-vitality-officialise-larrivee-de-targamas-au-poste-de-support_137884"},
    {"date": "2026-11-18", "type": "arrivée", "statut": "rumeur", "joueur": "Sheo", "role": "JNG", "clubSource": "SHF", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-sheo-sengagerait-avec-team-vitality_137681"},
    {"date": "2026-12-10", "type": "départ", "statut": "officiel", "joueur": "Naak Nako", "role": "TOP", "clubDestination": "LYON", "commentaire": "", "source": "https://www.ginx.tv/en/lyon-signs-naak-nako-2027-lcs"},
    {"date": "2026-12-16", "type": "arrivée", "statut": "officiel", "joueur": "Guti", "role": "MID", "clubSource": "T1 Academy", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-team-vitality-officialise-le-retour-de-jopa-au-poste-dad-carry_137900"},
    {"date": "2026-11-16", "type": "départ", "statut": "officiel", "joueur": "Fleshy", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://x.com/TeamVitalityLOL/status/2122366838302491015"},
    {"date": "2026-12-17", "type": "arrivée", "statut": "officiel", "joueur": "Jopa", "role": "ADC", "clubSource": "SK", "commentaire": "", "source": "https://team-aaa.com/fr/actualite/mercato-lol-lec-team-vitality-officialise-le-retour-de-jopa-au-poste-dad-carry_137900"},
    {"date": "2026-11-13", "type": "départ", "statut": "officiel", "joueur": "Carzzy", "role": "ADC", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-team-vitality-officialise-le-depart-de-carzzy_137617"},
    {"date": "2026-11-11", "type": "départ", "statut": "officiel", "joueur": "Lyncas", "role": "JNG", "clubDestination": "", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lec-pressenti-pour-rejoindre-g2-lyncas-quitte-team-vitality_137587"}
  ],
  "SEN": [
    {"date": "2026-12-04", "type": "arrivée", "statut": "officiel", "joueur": "Horder", "role": "TOP", "clubSource": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-14", "type": "départ", "statut": "officiel", "joueur": "Impact", "role": "TOP", "clubDestination": "LYON", "commentaire": "", "source": "https://www.team-aaa.com/fr/actualite/mercato-lol-lcs-lyon-officialise-impact-au-poste-de-support-et-boucle-son-cinq-pour-2027_137886"}
  ],
  "DSG": [
    {"date": "2026-12-07", "type": "arrivée", "statut": "officiel", "joueur": "Mixtsure", "role": "SUP", "clubSource": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-07", "type": "arrivée", "statut": "officiel", "joueur": "Yakkey", "role": "ADC", "clubSource": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-07", "type": "arrivée", "statut": "officiel", "joueur": "Phymini", "role": "MID", "clubSource": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-07", "type": "arrivée", "statut": "officiel", "joueur": "Contractz", "role": "JNG", "clubSource": "SR", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-07", "type": "départ", "statut": "officiel", "joueur": "Lyonz", "role": "SUP", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-07", "type": "départ", "statut": "officiel", "joueur": "Sajed", "role": "ADC", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-07", "type": "départ", "statut": "officiel", "joueur": "callme", "role": "MID", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"},
    {"date": "2026-12-07", "type": "départ", "statut": "officiel", "joueur": "KryRa", "role": "JNG", "clubDestination": "", "commentaire": "", "source": "https://www.strafe.com/news/read/lcs-2027-transfer-market-tracker-all-roster-moves-so-far/"}
  ]
};
