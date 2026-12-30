// terroir.guide — wine data
// All content lives here. Update this file to add regions, producers, grapes, pairings.
// Structure: REGIONS → APPELLATIONS → PRODUCERS → WINES

const TERROIR = {

  meta: {
    name: "terroir.guide",
    tagline: "A field guide to French wine",
    version: "1.1.0",
    updated: "2025"
  },

  // ─── REGIONS ────────────────────────────────────────────────────────────────
  regions: {

    champagne: {
      id: "champagne",
      name: "Champagne",
      style: "Sparkling",
      color: "#6d63c8",
      lon: 4.1, lat: 48.75,
      summary: "The world's most celebrated sparkling wine, produced exclusively by méthode champenoise, mostly on chalk subsoil, northeast of Paris. Three main grapes — Pinot Noir, Chardonnay, Pinot Meunier — blended across vintages to maintain house style.",
      climate: "Cool continental. The northernmost major wine region in France, perpetually on the edge of ripening — which produces the high acidity essential for great sparkling wine.",
      soils: "Pure Belemnite chalk (Côte des Blancs), Micraster chalk and clay (Montagne de Reims), clay-limestone (Vallée de la Marne), Kimmeridgian marl and limestone (Côte des Bar). Chalk stores water and reflects heat, regulating vine stress.",
      grapes: ["chardonnay", "pinot_noir", "pinot_meunier"],
      appellations: ["champagne_aoc", "coteaux_champenois", "ratafia"],
      pairings: ["oysters", "sushi", "smoked salmon", "soft cheese", "fried food", "risotto", "caviar", "lobster"],
      vintages: {
        "2019": { rating: 95, notes: "Rich, generous, excellent ripeness. Drink 2024–2040." },
        "2018": { rating: 94, notes: "Warm year, full-bodied style. Drink 2024–2038." },
        "2016": { rating: 96, notes: "Classic, precise, age-worthy. Drink 2024–2045." },
        "2015": { rating: 93, notes: "Rich and opulent. Drink now–2035." },
        "2013": { rating: 92, notes: "Elegant, lean, needs time. Drink 2026–2040." },
        "2012": { rating: 97, notes: "One of the decade's best. Drink 2024–2050." }
      },
      producers: ["egly_ouriet", "pierre_peters", "bereche", "chartogne_taillet", "laherte"]
    },

    alsace: {
      id: "alsace",
      name: "Alsace",
      style: "Aromatic whites",
      color: "#c45a2a",
      lon: 7.4, lat: 48.2,
      summary: "A narrow corridor east of the Vosges mountains — France's driest wine region. Uniquely, wines are labeled by grape variety rather than appellation. Riesling, Gewurztraminer, Pinot Gris, Muscat, Sylvaner, Pinot Blanc.",
      climate: "Semi-continental, rain shadow of the Vosges makes this France's driest wine region. Long warm summers, cold winters. The extended growing season develops intense aromatics.",
      soils: "Extraordinary diversity: granite, volcanic, limestone, clay, sandstone, gneiss. The 51 Grand Cru sites each have distinct geology that expresses through the wine.",
      grapes: ["riesling", "gewurztraminer", "pinot_gris", "muscat", "sylvaner", "pinot_blanc", "pinot_noir"],
      appellations: ["alsace_aoc", "alsace_grand_cru", "cremant_alsace", "vendanges_tardives", "sgn"],
      pairings: ["choucroute", "foie gras", "thai food", "munster cheese", "tarte flambée", "mild curry", "smoked fish", "charcuterie"],
      vintages: {
        "2021": { rating: 93, notes: "Elegant, fresh, excellent Riesling year. Drink 2024–2038." },
        "2019": { rating: 95, notes: "Rich and aromatic, great Gewurz. Drink 2024–2035." },
        "2018": { rating: 94, notes: "Powerful, ripe. Drink now–2032." },
        "2017": { rating: 92, notes: "Classic balance. Drink 2024–2030." },
        "2015": { rating: 96, notes: "Exceptional ripeness, VT/SGN outstanding. Drink 2024–2045." }
      },
      producers: ["josmeyer", "ostertag", "bott_geyl", "jean_paul_schmitt", "weinbach"]
    },

    loire: {
      id: "loire",
      name: "Loire Valley",
      style: "Whites · Reds · Rosé",
      color: "#1a8c68",
      lon: 0.2, lat: 47.0,
      summary: "France's longest river (1,006 km) spans maritime to continental climates. Chenin Blanc dominates the centre, Sauvignon Blanc in the east, Cabernet Franc for reds, and Melon de Bourgogne at the Atlantic mouth.",
      climate: "Varies dramatically west to east. Muscadet sees Atlantic influence (cool, wet). Touraine/Anjou is temperate. Sancerre/Pouilly-Fumé is semi-continental with cold winters.",
      soils: "Muscadet: gneiss and granite (Sèvre et Maine). Anjou: schist, spilite. Touraine: tufa limestone (tuffeau). Sancerre: Kimmeridgian limestone and clay (silex).",
      grapes: ["chenin_blanc", "sauvignon_blanc", "cabernet_franc", "melon_de_bourgogne", "gamay", "pinot_noir"],
      appellations: ["sancerre", "pouilly_fume", "vouvray", "muscadet", "chinon", "bourgueil", "anjou", "savennieres", "quarts_de_chaume", "bonnezeaux", "cremant_de_loire"],
      pairings: ["goat cheese", "mussels", "asparagus", "rillettes", "pike", "salmon", "chicken", "charcuterie"],
      vintages: {
        "2022": { rating: 95, notes: "Outstanding Chenin year, rich and pure. Drink 2025–2045." },
        "2020": { rating: 93, notes: "Warm, ripe reds. Whites lush. Drink 2024–2035." },
        "2019": { rating: 94, notes: "Excellent balance. Drink 2024–2038." },
        "2018": { rating: 96, notes: "Historic Sancerre vintage. Drink 2024–2040." },
        "2017": { rating: 90, notes: "Frost damage reduced yields, concentrated. Drink 2024–2030." }
      },
      producers: ["huet", "clos_rougeard", "baumard", "marionnet", "luneau_papin"]
    },

    burgundy: {
      id: "burgundy",
      name: "Burgundy",
      style: "Pinot Noir · Chardonnay",
      color: "#a8680f",
      lon: 4.4, lat: 47.4,
      summary: "The most terroir-obsessed wine region on earth. Two grapes lead, Pinot Noir for reds and Chardonnay for whites, expressed across hundreds of named lieux-dits. Aligoté, Gamay, Sauvignon Blanc and César play smaller roles. The grand cru / premier cru hierarchy originated here.",
      climate: "Continental with Burgundian nuance. Cold winters, warm summers, but subject to spring frost and harvest hail. The Côte d'Or's east-facing slope catches morning sun and afternoon shade — the ideal aspect for Pinot Noir.",
      soils: "Limestone-marl-clay on the Côte d'Or. Chablis: pure Kimmeridgian limestone (fossilised oyster shells). Mâconnais: limestone. Each village-level appellation has distinct geology.",
      grapes: ["pinot_noir", "chardonnay", "aligote", "gamay"],
      appellations: ["chablis", "chablis_grand_cru", "gevrey_chambertin", "chambolle_musigny", "vosne_romanee", "nuits_saint_georges", "meursault", "puligny_montrachet", "chassagne_montrachet", "pommard", "volnay", "saint_aubin", "bouzeron", "rully", "mercurey", "givry", "montagny", "macon_villages", "pouilly_fuisse"],
      pairings: ["boeuf bourguignon", "coq au vin", "roast duck", "lobster", "époisses", "oysters", "mushrooms", "truffle", "veal"],
      vintages: {
        "2023": { rating: 94, notes: "Elegant and fresh. Outstanding Chablis. Drink 2026–2040." },
        "2022": { rating: 97, notes: "Possibly the vintage of the decade. Rich, pure. Drink 2027–2055." },
        "2021": { rating: 88, notes: "Small crop from frost. Elegant but lean. Drink 2024–2035." },
        "2020": { rating: 95, notes: "Superb ripeness, great balance. Drink 2025–2048." },
        "2019": { rating: 96, notes: "Rich, generous, exceptional. Drink 2025–2050." },
        "2018": { rating: 93, notes: "Warm year, opulent whites. Drink 2024–2040." }
      },
      producers: ["barthod", "fourrier", "roulot", "simon_bize", "rijckaert"]
    },

    beaujolais: {
      id: "beaujolais",
      name: "Beaujolais",
      style: "Gamay",
      color: "#b84870",
      lon: 4.5, lat: 46.1,
      summary: "South of Burgundy on granite and schist soils. Almost all Gamay, with a little Chardonnay for white wine. The ten named Crus — a world away from Nouveau — can age 10–20 years and develop complex truffle and earth notes.",
      climate: "Semi-continental, warmer and drier than Burgundy. Granite soils drain freely, preventing waterlogging. The northern Cru villages sit on more complex geology.",
      soils: "Granite and schist in the northern Crus (Morgon, Moulin-à-Vent, Fleurie). Clay, marl and limestone in the south. Morgon's 'rotten rock' (decomposed schist) gives the wine its distinctive earthy depth.",
      grapes: ["gamay"],
      appellations: ["beaujolais_aoc", "beaujolais_villages", "morgon", "moulin_a_vent", "fleurie", "brouilly", "cote_de_brouilly", "chiroubles", "regnie", "chenas", "julienas", "saint_amour"],
      pairings: ["charcuterie", "roast chicken", "grilled salmon", "bresse poultry", "pizza", "cheeseburger", "mushrooms"],
      vintages: {
        "2022": { rating: 95, notes: "Exceptional year. Crus can age 15+ years. Drink 2025–2040." },
        "2021": { rating: 91, notes: "Elegant, fresh style. Drink 2024–2032." },
        "2020": { rating: 94, notes: "Rich, deep, classic Morgon. Drink 2024–2035." },
        "2019": { rating: 93, notes: "Ripe and generous. Drink now–2030." },
        "2018": { rating: 92, notes: "Warm year, structured. Drink now–2028." }
      },
      producers: ["lapierre", "foillard", "yvon_metras", "chateau_thivin", "dupeuble"]
    },

    bordeaux: {
      id: "bordeaux",
      name: "Bordeaux",
      style: "Cab · Merlot blends",
      color: "#922222",
      lon: -0.4, lat: 44.9,
      summary: "The world's most famous wine region, straddling the Gironde estuary. Gravelly Left Bank (Cabernet Sauvignon dominant) contrasts with clay-limestone Right Bank (Merlot dominant). Also produces world-class dry whites and Sauternes.",
      climate: "Maritime, temperate. The Atlantic moderates extremes. However, spring frost (1991, 2017) and summer drought (2003) create vintage variation. The Gironde estuary acts as a heat reservoir.",
      soils: "Left Bank (Médoc/Graves): gravel and sand over clay — drains fast, forces vines deep. Right Bank (St-Émilion/Pomerol): clay-limestone and clay — retains moisture, suits Merlot. Sauternes: clay-gravel, morning mists promote botrytis.",
      grapes: ["cabernet_sauvignon", "merlot", "cabernet_franc", "petit_verdot", "malbec", "sauvignon_blanc", "semillon"],
      appellations: ["pauillac", "margaux", "saint_julien", "saint_estephe", "pessac_leognan", "graves", "saint_emilion", "pomerol", "fronsac", "castillon", "sauternes", "barsac", "entre_deux_mers"],
      pairings: ["rack of lamb", "côte de boeuf", "duck confit", "aged cheddar", "foie gras", "roquefort", "venison", "truffle"],
      vintages: {
        "2022": { rating: 98, notes: "Century vintage. Perfect balance. Drink 2030–2070." },
        "2021": { rating: 91, notes: "Classic, elegant. Good value. Drink 2026–2045." },
        "2020": { rating: 97, notes: "Exceptional across all appellations. Drink 2028–2060." },
        "2019": { rating: 96, notes: "Great ripeness and freshness. Drink 2027–2055." },
        "2018": { rating: 97, notes: "Powerful and structured. Drink 2028–2060." },
        "2016": { rating: 98, notes: "Classic Left Bank vintage. Drink 2028–2065." }
      },
      producers: ["aiguilhe", "la_dauphine", "clos_jaugueyron", "falfas", "thieuley"]
    },

    rhone: {
      id: "rhone",
      name: "Rhône Valley",
      style: "Syrah · Grenache",
      color: "#4a40a8",
      lon: 4.75, lat: 44.85,
      summary: "Two very different regions share one name. Northern Rhône: steep granite terraces, cool, Syrah only — peppery, violet, smoky. Southern Rhône: broad hot plains, Grenache-dominant blends — warm, herbal, garrigue.",
      climate: "Northern: continental with cold mistral winds, steep slopes concentrate heat. Southern: Mediterranean — hot dry summers, the mistral desiccates grapes and prevents rot, enabling very ripe fruit.",
      soils: "Northern: decomposed granite (Côte-Rôtie), granite and gneiss (Hermitage), decomposed granite (Cornas). Southern: large galets roulés (river stones) at Châteauneuf, sand and clay at Gigondas.",
      grapes: ["syrah", "grenache", "mourvedre", "viognier", "roussanne", "marsanne", "cinsault", "counoise"],
      appellations: ["cote_rotie", "condrieu", "chateau_grillet", "saint_joseph", "hermitage", "crozes_hermitage", "cornas", "saint_peray", "chateauneuf_du_pape", "gigondas", "vacqueyras", "lirac", "tavel", "rasteau", "beaumes_de_venise"],
      pairings: ["grilled lamb", "venison", "cassoulet", "truffle", "scallops", "tapenade", "wild boar", "daube"],
      vintages: {
        "2022": { rating: 96, notes: "Superb across north and south. Drink 2026–2050." },
        "2020": { rating: 95, notes: "Classic vintage, great balance. Drink 2025–2045." },
        "2019": { rating: 97, notes: "Outstanding, especially Hermitage. Drink 2026–2055." },
        "2017": { rating: 93, notes: "Fresh and elegant. Drink 2024–2038." },
        "2016": { rating: 95, notes: "Excellent northern Rhône. Drink 2025–2045." }
      },
      producers: ["allemand", "gonon", "graillot", "vieux_telegraphe", "gramenon"]
    },

    provence: {
      id: "provence",
      name: "Provence",
      style: "Rosé · Mediterranean",
      color: "#0d6048",
      lon: 6.0, lat: 43.7,
      summary: "France's oldest wine region — Greek settlers planted vines near Marseille around 600 BC. Produces 40% of all French rosé. Hot, dry Mediterranean climate moderated by the Mistral.",
      climate: "True Mediterranean: hot dry summers, mild winters, strong Mistral wind from the north. The Mistral desiccates grapes, reducing disease pressure and concentrating flavours. Over 3,000 hours of sunshine per year.",
      soils: "Limestone (Bandol, Cassis, Palette, Les Baux), clay-limestone (Coteaux d'Aix), schist and crystalline rock (Maures hills in the Var). Diversity drives Provence's range of styles.",
      grapes: ["grenache", "cinsault", "mourvedre", "tibouren", "vermentino", "ugni_blanc", "clairette"],
      appellations: ["cotes_de_provence", "bandol", "cassis", "les_baux", "coteaux_aix", "palette", "coteaux_varois", "pierrevert"],
      pairings: ["bouillabaisse", "grilled fish", "ratatouille", "salade niçoise", "lamb", "charcuterie", "anchoïade", "tapenade"],
      vintages: {
        "2022": { rating: 94, notes: "Outstanding Bandol. Drink rosé now, reds 2026–2040." },
        "2021": { rating: 91, notes: "Fresh and elegant rosé. Drink now." },
        "2020": { rating: 95, notes: "Bandol rouge exceptional. Drink reds 2025–2042." },
        "2019": { rating: 93, notes: "Rich year. Drink 2024–2038." },
        "2018": { rating: 94, notes: "Classic vintage. Drink now–2036." }
      },
      producers: ["tempier", "chateau_simone", "clos_cibonne", "begude", "richeaume"]
    },

    languedoc: {
      id: "languedoc",
      name: "Languedoc-Roussillon",
      style: "Value · Variety",
      color: "#8c3415",
      lon: 2.5, lat: 43.3,
      summary: "France's largest wine region by volume — a vast Mediterranean arc from the Rhône delta to the Spanish border. The most diverse region: Syrah, Grenache, Mourvèdre, Carignan, Picpoul. Quality rising sharply.",
      climate: "Mediterranean, hot and dry. Garrigue — scrubland of rosemary, thyme, lavender — imparts herbal notes to wines. Inland areas (Pic Saint-Loup, Terrasses du Larzac) are cooler, adding freshness.",
      soils: "Schist (Faugères, Roussillon), limestone (La Clape, Pic Saint-Loup), clay-limestone (Minervois, coastal Picpoul). The Terrasses du Larzac is notable for its calcaire lacustre (lacustrine limestone).",
      grapes: ["grenache", "syrah", "mourvedre", "carignan", "cinsault", "picpoul", "roussanne", "viognier", "muscat"],
      appellations: ["picpoul_de_pinet", "faugeres", "saint_chinian", "corbieres", "minervois", "la_clape", "fitou", "pic_saint_loup", "terrasses_du_larzac", "banyuls", "rivesaltes", "maury"],
      pairings: ["oysters", "grilled merguez", "tapas", "aioli", "brandade", "chocolate", "magret de canard"],
      vintages: {
        "2022": { rating: 94, notes: "Excellent across the region. Drink 2024–2038." },
        "2021": { rating: 90, notes: "Fresh, aromatic. Drink now–2030." },
        "2020": { rating: 93, notes: "Rich and concentrated. Drink 2024–2035." },
        "2019": { rating: 92, notes: "Good ripeness and balance. Drink now–2032." }
      },
      producers: ["grange_des_peres", "mas_jullien", "leon_barral", "clos_marie", "cal_demoura"]
    },

    sw: {
      id: "sw",
      name: "South-West",
      style: "Indigenous grapes",
      color: "#558818",
      lon: -0.3, lat: 43.9,
      summary: "France's most varied region in terms of grape varieties — many found nowhere else on earth. Malbec (original home: Cahors), Tannat (Madiran), Petit Manseng (Jurançon), Négrette (Fronton).",
      climate: "Atlantic-influenced in the west (Bergerac, Marmandais), becoming more continental inland (Cahors), with Mediterranean influence in Gaillac. Jurançon and Irouléguy are influenced by the Pyrenees — cool nights, warm days.",
      soils: "Cahors: Kimmeridgian limestone on the causses plateau, with alluvial terraces. Madiran: clay, gravel, limestone. Jurançon: steep slopes of clay and pebbles in the Pyrenean foothills.",
      grapes: ["malbec", "tannat", "petit_manseng", "gros_manseng", "negrette", "fer_servadou", "cabernet_franc", "duras"],
      appellations: ["cahors", "madiran", "jurançon", "bergerac", "pecharmant", "monbazillac", "irouleguy", "gaillac", "fronton", "marcillac", "pacherenc"],
      pairings: ["cassoulet", "confit de canard", "roquefort", "charcuterie basque", "garbure", "magret", "black pig"],
      vintages: {
        "2022": { rating: 95, notes: "Excellent Cahors and Madiran. Drink 2026–2042." },
        "2020": { rating: 93, notes: "Great depth. Drink 2024–2038." },
        "2019": { rating: 94, notes: "Classic vintage, rich. Drink 2024–2040." },
        "2018": { rating: 92, notes: "Warm year, opulent. Drink now–2034." }
      },
      producers: ["clos_triguedina", "clos_uroulat", "brumont", "elian_da_ros", "cauhaupe"]
    },

    jura: {
      id: "jura",
      name: "Jura & Savoie",
      style: "Alpine · Oxidative",
      color: "#2878c8",
      lon: 6.1, lat: 46.9,
      summary: "Three small, very different regions. Jura: limestone slopes producing oxidative Vin Jaune from Savagnin, plus Trousseau and Poulsard. Savoie: steep glacier-carved terraces with Jacquère and Altesse. Bugey: best known for Cerdon, a sparkling rosé.",
      climate: "Jura: continental, cold winters, warm summers. The plateau's altitude (250–500m) gives freshness. Savoie: Alpine, very cold winters, warm summers. High altitude sites (up to 700m) produce France's most mineral whites.",
      soils: "Jura: blue and grey marl, limestone, lias. The blue marl of Poulsard vineyards is unique in France. Savoie: glacial moraines, limestone, schist — often very steep and terraced.",
      grapes: ["savagnin", "chardonnay", "poulsard", "trousseau", "pinot_noir", "jacquere", "altesse", "mondeuse"],
      appellations: ["arbois", "cotes_du_jura", "chateau_chalon", "letoile", "vin_jaune", "vin_de_paille", "macvin", "cremant_du_jura", "vin_de_savoie", "roussette_de_savoie", "crepy", "seyssel", "bugey"],
      pairings: ["comté", "morilles", "fondue", "raclette", "charcuterie montagnarde", "perch", "pike"],
      vintages: {
        "2022": { rating: 95, notes: "Superb Vin Jaune. Drink 2030–2070." },
        "2021": { rating: 91, notes: "Classic, precise. Drink 2025–2040." },
        "2020": { rating: 94, notes: "Rich and complex. Drink 2026–2050." },
        "2019": { rating: 93, notes: "Excellent balance. Drink 2025–2045." }
      },
      producers: ["ganevat", "tissot", "renardiere", "ardoisieres", "dupasquier"]
    },

    corsica: {
      id: "corsica",
      name: "Corsica",
      style: "Island · Local grapes",
      color: "#0f7c90",
      lon: 9.1, lat: 42.1,
      summary: "A mountainous island with vineyards mostly along the coast. Local grapes set it apart: Niellucciu for structured reds, Sciaccarellu for pale and spicy ones, and Vermentinu for the whites. Rosé is the most produced colour. Patrimonio, Ajaccio and Muscat du Cap Corse have their own appellations, the other appellation wines are labelled Vin de Corse, and five areas may add their own name.",
      climate: "Mediterranean, with more than 2,500 hours of sun a year. Frequent wind and the breezes from sea and mountains cool the vines. Rain falls mostly in autumn and spring.",
      soils: "Granite in the west and south, schist on Cap Corse, clay and limestone around Patrimonio, alluvial soils on the east coast.",
      grapes: [],
      appellations: ["patrimonio", "corse_cap_corse", "muscat_cap_corse", "corse_calvi", "ajaccio", "corse_sartene", "corse_figari", "corse_porto_vecchio", "vin_de_corse"],
      pairings: ["Corsican charcuterie", "roast lamb", "wild boar stew", "sheep cheese", "brocciu cheese", "grilled fish", "bouillabaisse"],
      // No scores exist for Corsica, so each year has a verdict in words instead of a rating
      vintages: {
        "2026": { verdict: "Very good", notes: "The wettest winter since 1959, then the hottest summer since at least 1947. Early and very large harvest. Fruity, concentrated reds with ripe, silky tannins, and rich, aromatic whites that are low in acidity." },
        "2025": { verdict: "Very successful", notes: "Results differed from area to area, but the year went very well for the island as a whole." },
        "2024": { verdict: "Good, easy to drink", notes: "Drought in the east, then rain from mid August. About 15% less wine than in 2023. Pleasant, round and fresh in all three colours." },
        "2023": { verdict: "Rather good", notes: "A very large crop that ripened unevenly, above all in the south and on the east coast. Fresh whites and rosés, and good potential in the reds." },
        "2022": { verdict: "More than satisfactory", notes: "Drought until August, then rain. Supple reds with good colour and harmonious whites and rosés, though quality varied between estates." },
        "2021": { verdict: "Superb", notes: "April frost in the south and months of drought cut the crop by 10 to 15%. Elegant, concentrated wines in all colours, with ripe tannins in the reds." },
        "2020": { verdict: "Balanced, very promising", notes: "Mildew, leafhoppers and slow ripening made it a hard season. Aromatic whites and rosés, and clean, attractive reds." },
        "2019": { verdict: "Fine, small crop", notes: "A cool May and summer drought cut the crop by 20 to 25%, most of all in the south. Fresh, balanced whites and rosés, and concentrated reds." },
        "2018": { verdict: "Remarkably balanced", notes: "A wet spring with heavy mildew was hard on growers. Silky reds from Niellucciu, supple ones from Sciaccarellu, and clean, aromatic whites." }
      },
      vintage_source: { name: "CRVI de Corse", url: "https://www.crvi.corsica/category/caracterisation-du-millesime/" },
      producers: ["antoine_marie_arena", "alzipratu", "vaccelli", "abbatucci", "canarelli", "clos_venturi"]
    }
  },

  // ─── PRODUCERS ──────────────────────────────────────────────────────────────
  producers: {

    egly_ouriet: {
      id: "egly_ouriet",
      name: "Egly-Ouriet",
      region: "champagne",
      village: "Ambonnay",
      appellations: ["champagne_aoc", "coteaux_champenois"],
      type: "Grower (RM)",
      farming: "Low intervention, no certification found",
      founded: "after 1945",
      winemaker: "Francis Egly",
      bio: "Francis Egly took over from his father Michel in 1982 and now works with his daughter Clémence. The heart of the estate is about 10 hectares of grand cru vines in Ambonnay, Bouzy and Verzenay, mostly Pinot Noir with some Chardonnay. Further vines lie in Vrigny, Bisseuil and Trigny. The wines ferment in barrel without the malolactic step that softens acidity, and most then rest on their yeast for about three to seven years. They are full, dry Champagnes that suit food.",
      hectares: "15 to 20",
      price_tier: "€€€€",
      wines: [
        { name: "Les Prémices Brut", grapes: ["Pinot Noir", "Chardonnay", "Pinot Meunier"], notes: "Apple, pear, lemon and white flowers, then brioche and hazelnut. Creamy but very dry, with a long, salty finish.", drinking: "Now–2031", price: "€59 (disgorged July 2026)" },
        { name: "Grand Cru Extra Brut V.P.", grapes: ["Pinot Noir (mainly)", "Chardonnay"], notes: "V.P. stands for vieillissement prolongé, extended ageing on the yeast. Ripe apple, quince and candied citrus with toasted hazelnut and spice. Dense, creamy and long.", drinking: "Now–2035", price: "€149 (disgorged July 2026)" }
      ],
      sources: [
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/domaine/egly-ouriet.html" },
        { name: "iDealwine", url: "https://www.idealwine.com/en/wine-prices/112062------Bottle-Champagne-Champagne-Grand-Cru-Brut-Egly-Ouriet-sparkling-white" },
        { name: "Skurnik", url: "https://www.skurnik.com/producer/egly-ouriet/" },
        { name: "Wine Anorak", url: "https://wineanorak.com/2025/01/13/egly-ouriet-stunning-grower-champagnes-from-ambonnay/" }
      ],
      unverified: "the match with food. Sources differ on the vineyard area"
    },

    pierre_peters: {
      id: "pierre_peters",
      name: "Pierre Péters",
      region: "champagne",
      village: "Le Mesnil-sur-Oger",
      appellations: ["champagne_aoc"],
      type: "Grower (RM)",
      farming: "HVE environmental label",
      founded: 1919,
      winemaker: "Rodolphe Péters",
      bio: "The Péters family has grown vines in Le Mesnil-sur-Oger since the 19th century and sold the first bottles under its own name in 1919. Pierre took over in 1944, and Rodolphe has been in charge since 2007 or 2008. The vines, almost all Chardonnay, are in the grand cru villages of Le Mesnil, Oger, Avize and Cramant. A perpetual reserve, a blend topped up with each new harvest, goes back to 1988 and gives depth to the wines without a vintage date.",
      hectares: "19 to 20",
      price_tier: "€€€",
      wines: [
        { name: "Cuvée de Réserve Blanc de Blancs", grapes: ["Chardonnay 100%"], notes: "Lemon, pear and green apple. A lively start, then a balance of finesse and roundness, with a salty finish.", drinking: "Now–2030", price: "€49 (no vintage)" },
        { name: "Les Chétillons", grapes: ["Chardonnay 100%"], notes: "From old vines in a single site in Le Mesnil, bottled on its own since 1971. Lemon zest, chalk, dried flowers and mint, full and finely built, with a precise, salty finish.", drinking: "2028–2045", price: "€249 (2018 vintage)" }
      ],
      sources: [
        { name: "Wine with Seth", url: "https://www.winewithseth.com/winewiki/pierre-peters/" },
        { name: "Gault&Millau", url: "https://fr.gaultmillau.com/en/wineries/pierre-peters" },
        { name: "iDealwine", url: "https://www.idealwine.com/en/wine-prices/135649------Bottle-Champagne-Champagne-Grand-Cru-Blanc-de-Blancs-Cuvee-de-Reserve-Grand-Cru-Brut-Pierre-Peters-sparkling-white" },
        { name: "Legros Caviste", url: "https://legroscaviste.com/champagne-brut/6288-cuvee-de-reserve-grand-cru-pierre-peters.html" },
        { name: "Optimus Wine", url: "https://optimuswine.com/champagne-blanc-de-blancs/champagne-pierre-peters-les-chetillons-blanc-de-blancs-grand-cru-2018-75cl.html" }
      ],
      unverified: "the drinking windows"
    },

    bereche: {
      id: "bereche",
      name: "Bérêche & Fils",
      region: "champagne",
      village: "Ludes, Montagne de Reims",
      appellations: ["champagne_aoc"],
      type: "Grower (RM)",
      farming: "No herbicides, no certification found",
      founded: 1847,
      winemaker: "Raphaël Bérêche (cellar) and Vincent Bérêche (vineyard)",
      bio: "The Bérêche family has made Champagne in Ludes since 1847. Brothers Raphaël and Vincent are the fifth generation: Raphaël makes the wine, Vincent looks after the vines. Herbicides were given up in 2004. Each plot is vinified on its own, often in oak, and the wines are mostly dry. Under the label Raphaël et Vincent Bérêche the brothers also sell a separate range from premier and grand cru villages.",
      hectares: "9 to 11",
      price_tier: "€€€",
      wines: [
        { name: "Brut Réserve", grapes: ["Pinot Noir", "Pinot Meunier", "Chardonnay (about a third each)"], notes: "Lemon, pink grapefruit and mimosa with apple, ginger and hazelnut. Ripe peach and apricot on the palate, precise and rich.", drinking: "Now–2030", price: "€39 (shop) to €75 (auction estimate), no vintage" },
        { name: "Reflet d'Antan", grapes: ["Pinot Noir 40%", "Chardonnay 30%", "Pinot Meunier 30% (2019 base)"], notes: "Built on a perpetual reserve started in 1985. Dried and candied fruit, nougat, beeswax, baked apple and warm brioche, velvety with a salty finish.", drinking: "Now–2037", price: "€327 (no vintage, auction estimate)" }
      ],
      sources: [
        { name: "Wine with Seth", url: "https://www.winewithseth.com/winewiki/bereche-et-fils/" },
        { name: "Lay & Wheeler", url: "https://www.laywheeler.com/our-producers/bereche-et-fils?view=list" },
        { name: "Gault&Millau", url: "https://fr.gaultmillau.com/en/wineries/bereche---fils" },
        { name: "iDealwine", url: "https://www.idealwine.com/en/buy-wine/domain-B%C3%A9r%C3%AAche%20et%20Fils?nxtPslug=domain-B%C3%A9r%C3%AAche+et+Fils" },
        { name: "Mundovin", url: "https://mundovin.com/fr/bereche-fils/46957-reflet-d-antan-champagne-bereche-fils" },
        { name: "Vins & Millésimes", url: "https://www.vinsetmillesimes.com/en/bereche/49748-bereche-et-fils-brut-reserve.html" },
        { name: "Pinto Wines", url: "https://www.pintowines.ie/product/bereche-et-fils-brut-reserve/" }
      ],
      unverified: "the drinking windows"
    },

    chartogne_taillet: {
      id: "chartogne_taillet",
      name: "Chartogne-Taillet",
      region: "champagne",
      village: "Merfy",
      appellations: ["champagne_aoc"],
      type: "Grower (RM)",
      farming: "No herbicides, not certified",
      founded: "1683 (first family records)",
      winemaker: "Alexandre Chartogne",
      bio: "The Taillet family is recorded as growing vines in Merfy in 1683, and the double name comes from a marriage in 1920. Alexandre Chartogne worked with Anselme Selosse and took over from his parents in 2006, at the age of 22. Merfy lies north of Reims on the southern slopes of the Saint-Thierry hills, on sand, sandstone and chalk. He ploughs about half the plots with a horse, uses no herbicides and bottles many plots separately.",
      hectares: 11,
      price_tier: "€€€",
      wines: [
        { name: "Sainte Anne Brut", grapes: ["Chardonnay", "Pinot Noir", "Pinot Meunier"], notes: "A blend of plots around Merfy, with about a fifth of older wine in the 2021 base. Light, very dry and fruity. Its proportions change from year to year.", drinking: "Now–2030", price: "€48–56 (2023 base)" },
        { name: "Les Couarres Extra Brut", grapes: ["Chardonnay 60%", "Pinot Noir 40%"], notes: "From a gentle south facing plot with rich, damp soil. Nutty, broad and textured, with fresh acidity behind it.", drinking: "Now–2037", price: "€95–99 (2022 vintage)" }
      ],
      sources: [
        { name: "Vins & Millésimes", url: "https://www.vinsetmillesimes.com/en/6359-chartogne-taillet" },
        { name: "Wine with Seth", url: "https://www.winewithseth.com/winewiki/chartogne-taillet/" },
        { name: "Oenopole", url: "https://oenopole.ca/les-vins-disponibles/fiche/champagne-chartogne-taillet-sainte-anne/" },
        { name: "Jancis Robinson", url: "https://www.jancisrobinson.com/articles/chartogne-taillet-ste-anne-nv-champagne" },
        { name: "La Cave du Château", url: "https://www.lacaveduchateau.com/domaines/champagne-chartogne-taillet-0.html" },
        { name: "iDealwine", url: "https://www.idealwine.com/en/buy-a-wine/2692004-1-bottle-Les-Couarres-Extra-Brut-Chartogne-Taillet-2022-Sparkling-white" },
        { name: "Les Passionnés du Vin", url: "https://en.lespassionnesduvin.com/champagne-chartogne-taillet-les-couarres-2022.html" },
        { name: "Leon & Son", url: "https://leonandsonwine.com/products/2022-chartogne-taillet-les-couarres-extra-brut-champagne-france" }
      ],
      unverified: "the drinking window of Sainte Anne"
    },

    laherte: {
      id: "laherte",
      name: "Laherte Frères",
      region: "champagne",
      village: "Chavot-Courcourt, south of Épernay",
      appellations: ["champagne_aoc"],
      type: "Grower (RM)",
      farming: "Only some plots certified",
      founded: 1889,
      winemaker: "Aurélien Laherte",
      bio: "Jean-Baptiste Laherte founded the estate in 1889. Aurélien, the seventh generation of growers, runs it today. The vines are spread over about 75 small plots, most of them close to Chavot, with others in the Côte des Blancs and the Marne valley. The estate was certified organic from 2010, but gave the label up after treating against mildew in 2016. One importer says seven plots are certified. Most wines ferment in wood.",
      hectares: "10 to 11",
      price_tier: "€€€",
      wines: [
        { name: "Ultradition Extra Brut", grapes: ["Pinot Meunier 60%", "Chardonnay 30%", "Pinot Noir 10%"], notes: "Dried fruit, lime and yellow plum, generous and salty. About 40% of the blend is older wine from barrel. Very dry.", drinking: "Now–2029", price: "€39 (no vintage)" },
        { name: "Les 7", grapes: ["Pinot Meunier", "Chardonnay", "Pinot Noir", "Pinot Blanc", "Petit Meslier", "Fromenteau (Pinot Gris)", "Arbane"], notes: "Seven grape varieties from one plot planted in 2003, blended with a reserve started in 2005. Orchard fruit, citrus blossom, white pepper and almond, with a long, savoury finish.", drinking: "Now–2033", price: "€97 (no vintage)" }
      ],
      sources: [
        { name: "Vine Trail", url: "https://www.vinetrail.co.uk/growers/laherte-freres" },
        { name: "Polaner Selections", url: "https://www.polanerselections.com/?p=24972" },
        { name: "Gault&Millau", url: "https://fr.gaultmillau.com/en/wineries/laherte-freres" },
        { name: "Plus de Bulles", url: "https://www.plus-de-bulles.com/fr/93-champagne-laherte-freres" },
        { name: "Mundovin", url: "https://mundovin.com/fr/laherte-freres/44627-extra-brut-ultradition--champagne-laherte-fr%C3%A8res" },
        { name: "Flatiron Wines", url: "https://sf.flatiron-wines.com/products/laherte-freres-champagne-extra-brut-les-7-nv-750ml" }
      ],
      unverified: "the drinking windows"
    },

    huet: {
      id: "huet",
      name: "Domaine Huet",
      region: "loire",
      village: "Vouvray",
      appellations: ["vouvray"],
      type: "Estate",
      farming: "Biodynamic",
      founded: 1928,
      winemaker: "Benjamin Joliveau (estate run by Sarah and Hugo Hwang)",
      bio: "Victor Huet bought the Le Haut-Lieu vineyard in 1928. His son Gaston added Le Mont and Clos du Bourg, and these three sites still make up the estate. Noël Pinguet tried biodynamic farming with the 1988 vintage and converted all the vines around 1990. The Hwang family bought the estate in 2003 or 2004. Every wine is Chenin Blanc, from dry to very sweet depending on the year.",
      hectares: "30 to 35",
      price_tier: "€€",
      wines: [
        { name: "Vouvray Le Mont Sec", grapes: ["Chenin Blanc 100%"], notes: "Dry. Green apple, lemon and white flowers, with lively acidity, a chalky and almost salty texture and a long finish.", drinking: "2029–2043", price: "€30 (2023 vintage, auction estimate)" },
        { name: "Vouvray Le Mont Moelleux", grapes: ["Chenin Blanc 100%"], notes: "Sweet. Peach in syrup, dried apricot, candied tangerine and honey, satin in texture with a mineral finish. Made for long ageing.", drinking: "2038–2055", price: "€37 (2023 vintage)" }
      ],
      sources: [
        { name: "Lebendige Weine", url: "https://www.lebendigeweine.de/en/huet/" },
        { name: "iDealwine", url: "https://www.idealwine.com/fr/prix-vin/110983-2023-Bouteille-Vallee-de-la-Loire-Vouvray-Le-Mont-Sec-Huet-blanc" },
        { name: "Les Passionnés du Vin", url: "https://en.lespassionnesduvin.com/domaine-huet-vouvray-le-mont-sec-2020.html" },
        { name: "Mundovin", url: "https://mundovin.com/en/domaine-huet/46711-vouvray-le-mont-moelleux-2023-domaine-huet" }
      ]
    },

    barthod: {
      id: "barthod",
      name: "Ghislaine Barthod",
      region: "burgundy",
      village: "Chambolle-Musigny",
      appellations: ["chambolle_musigny"],
      type: "Domaine",
      farming: "No farming label found",
      founded: "late 1920s",
      winemaker: "Clément Boillot-Barthod (son of Ghislaine Barthod)",
      bio: "The Noëllat and Barthod families started the estate in the late 1920s. Ghislaine Barthod learned from her father Gaston in the 1980s and made its name, and her son Clément has now taken over. Nearly everything comes from Chambolle-Musigny, with around nine premiers crus bottled separately, among them Les Charmes, Les Cras, Les Véroilles and Aux Beaux Bruns. The wines spend about 20 months in barrel, 20 to 25% of them new.",
      hectares: "about 6",
      price_tier: "€€€€",
      wines: [
        { name: "Chambolle-Musigny", grapes: ["Pinot Noir 100%"], notes: "Floral and silky with soft red summer fruit, ripe and plump, with just enough freshness.", drinking: "Now–2031", price: "€116 (2023 vintage)" },
        { name: "Chambolle-Musigny 1er Cru Les Charmes", grapes: ["Pinot Noir 100%"], notes: "Very floral and perfumed, round and generous on the palate, typical of the village.", drinking: "Now–2032", price: "€198 (vintage not confirmed, sold out at this shop)" }
      ],
      sources: [
        { name: "Skurnik", url: "https://www.skurnik.com/producer/ghislaine-barthod/" },
        { name: "Winehog", url: "https://winehog.org/?p=57574" },
        { name: "iDealwine", url: "https://www.idealwine.com/en/buy-wine/domain-Ghislaine%20Barthod" },
        { name: "Oenovinia", url: "https://www.oenovinia.com/287_domaine-barthod-ghislaine" },
        { name: "The World of Fine Wine", url: "https://worldoffinewine.com/tasting-notes/chambolle-musigny-2023-burgundy" }
      ],
      unverified: "that Ghislaine Barthod made the name of the estate"
    },

    roulot: {
      id: "roulot",
      name: "Domaine Roulot",
      region: "burgundy",
      village: "Meursault",
      appellations: ["meursault"],
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1830,
      winemaker: "Jean-Marc Roulot",
      bio: "The family estate goes back to around 1830, and one source says to the late 18th century. Guy Roulot began bottling single plots of Meursault separately. He died in 1982, and his son Jean-Marc has run the estate since 1989. The vines have been farmed organically since the 1990s at the latest, then biodynamically, with a Demeter certificate since 2013. The whites age about a year in barrel, 10 to 30% of it new, and then about six months in tank.",
      hectares: "11 to 15.5",
      price_tier: "€€€€",
      wines: [
        { name: "Meursault", grapes: ["Chardonnay 100%"], notes: "Yellow fruit, rich but fine in texture, with a mineral, slightly salty side and a hint of spice.", drinking: "Now–2034", price: "€214 (2022 vintage, auction estimate)" },
        { name: "Meursault 1er Cru Les Perrières", grapes: ["Chardonnay 100%"], notes: "The 2022, tasted by a critic, is floral, with ripe, lime like citrus, large in scale and mouth watering. One Burgundy critic reports that the vintages from 2018 on were held back at the estate.", drinking: "Now–2037", price: "€1,002 (2017 vintage, auction estimate)" }
      ],
      sources: [
        { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Domaine_Roulot" },
        { name: "Vins & Millésimes", url: "https://www.vinsetmillesimes.com/en/4335-jean-marc-roulot" },
        { name: "iDealwine", url: "https://www.idealwine.com/en/buy-wine/domain-Roulot" },
        { name: "Burgundy Report", url: "https://www.burgundy-report.com/?p=108282" }
      ],
      unverified: "the drinking windows. Sources differ on the vineyard area"
    },

    lapierre: {
      id: "lapierre",
      name: "Marcel Lapierre",
      region: "beaujolais",
      village: "Villié-Morgon",
      appellations: ["morgon"],
      type: "Domaine",
      farming: "Organic",
      founded: 1909,
      winemaker: "Mathieu and Camille Lapierre",
      bio: "Marcel Lapierre took over seven hectares from his family in 1973. From 1981 he farmed organically and, inspired by the chemist Jules Chauvet, made wine without added yeast and with little or no sulphur. That made him one of the pioneers of natural wine in France. The organic certificate dates from 2006. He died in 2010, and his children Mathieu and Camille run the estate. The Morgon is sold in two versions, one without added sulphur and one with a small dose at bottling.",
      hectares: "13 to 18",
      price_tier: "€€",
      wines: [
        { name: "Morgon Vieilles Vignes", grapes: ["Gamay 100%"], notes: "Black cherry, violet and liquorice, silky with round tannins and a juicy finish.", drinking: "Now–2031", price: "€24 (2023 vintage)" },
        { name: "Morgon Cuvée Marcel Lapierre", grapes: ["Gamay 100%"], notes: "From vines about 100 years old on the Côte du Py and at Le Douby, described as made only in exceptional years. More concentrated than the Morgon.", drinking: "2027–2035", price: "€46–47 (2024 vintage)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.net/domaine-marcel-lapierre-la-reference-des-grands-vins-nature-du-beaujolais" },
        { name: "Wine with Seth", url: "https://www.winewithseth.com/winewiki/marcel-lapierre/" },
        { name: "Mundovin", url: "https://mundovin.com/fr/551_marcel-lapierre" },
        { name: "Vins & Millésimes", url: "https://www.vinsetmillesimes.com/en/marcel-lapierre/96890-marcel-lapierre-morgon-vieilles-vignes-2023.html" },
        { name: "Biovino", url: "https://www.biovino.fr/produit/cuvee-marcel-lapierre-mmxxiv/" },
        { name: "Les Bons Plans du Vin", url: "https://www.lesbonsplansduvin.com/beaujolais/morgon-cuvee-marcel-lapierre-rouge-domaine-mathieu-et-camille-lapierre.html" }
      ],
      unverified: "the drinking windows and the comparison between the two wines. Sources differ on the vineyard area"
    },

    tempier: {
      id: "tempier",
      name: "Domaine Tempier",
      region: "provence",
      village: "Le Plan du Castellet, Bandol",
      appellations: ["bandol"],
      type: "Domaine",
      farming: "No synthetic chemicals, certification under way",
      founded: 1834,
      winemaker: "Daniel Ravier (for the Peyraud family)",
      bio: "The farmhouse dates from 1834. Lucien Peyraud and his wife Lucie, born Tempier, settled there in 1940 and built their wines around Mourvèdre, the late ripening grape of Bandol. The first rosé was bottled in 1943 and the first red Bandol followed in 1951. Daniel Ravier has managed the estate for the family since 2000. The reds age for about 18 months in large oak casks, and La Migoua, La Tourtine and Cabassaou are bottled by site. The estate has grown, most recently by buying La Laidière in 2016. Sources give its size as 38 or 60 hectares.",
      hectares: "38 to 60",
      price_tier: "€€€",
      wines: [
        { name: "Bandol Rouge Lulu et Lucien", grapes: ["Mourvèdre 75%", "Grenache", "Cinsault", "Carignan", "Syrah"], notes: "The main red, called Cuvée Classique until the 2019 vintage. Fruit with undergrowth, tobacco and old leather as it ages.", drinking: "2027–2038", price: "€39 (2023 vintage)" },
        { name: "Bandol Rouge La Migoua", grapes: ["Mourvèdre 55%", "Cinsault", "Grenache", "Syrah"], notes: "From a single hillside. Wild, with leather, black berries and fine oak. Velvety with ripe, firm tannins. Needs time.", drinking: "2032–2042", price: "€72 (2023 vintage)" },
        { name: "Bandol Rosé", grapes: ["Mourvèdre 50%", "Grenache 28%", "Cinsault 20%", "Carignan 2%"], notes: "Grapefruit, passion fruit and flowers. Concentrated for a rosé, with a pleasant bitter edge.", drinking: "Now–2030", price: "€31–32 (2025 vintage)" }
      ],
      sources: [
        { name: "Wine with Seth", url: "https://www.winewithseth.com/winewiki/domaine-tempier/" },
        { name: "Grape Collective", url: "https://www.grapecollective.com/?p=64143" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/bandol-cuvee-la-migoua-2023-domaine-tempier.html" },
        { name: "Comptoir des Millésimes", url: "https://www.comptoirdesmillesimes.com/en/domaine-tempier/bandol-2023-lulu-et-lucien-domaine-tempier.html" },
        { name: "Cave Pur Jus", url: "https://www.cavepurjus.com/fr/provence/bandol-rose-daniel-ravier-1.html" }
      ]
    },

    grange_des_peres: {
      id: "grange_des_peres",
      name: "Domaine de la Grange des Pères",
      region: "languedoc",
      village: "Aniane, Hérault",
      type: "Domaine",
      farming: "No synthetic chemicals, not certified",
      founded: 1992,
      winemaker: "Bernard Vaillé (brother of the founder Laurent Vaillé)",
      bio: "Laurent Vaillé cleared abandoned land in the hills above Aniane, after working with Trévallon in Provence, Gérard Chave in the northern Rhône and Coche-Dury in Burgundy. His first vintage was 1992. The grape mix did not fit the local appellation rules, so the wines are sold as IGP Pays d'Hérault. Laurent died in April 2021, and his brother Bernard now runs the estate. Quantities are small.",
      hectares: "11 to 15",
      price_tier: "€€€€",
      wines: [
        { name: "Rouge", grapes: ["Syrah", "Mourvèdre", "Cabernet Sauvignon", "Counoise"], notes: "Cherry, cassis and blackberry with spice, liquorice and wild herbs. Fine, smooth tannins. Aged for about two years in barrel.", drinking: "Now–2042", price: "€214 (auction estimate) to €299 (shop), 2022 vintage" },
        { name: "Blanc", grapes: ["Roussanne (80 to 85%)", "Marsanne", "other white grapes"], notes: "A rare, full bodied white, made in much smaller amounts than the red. Sources name different grapes for the small remainder.", drinking: "Now–2036", price: "€234 (2022 vintage, auction estimate)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.com/en/buy-wine/domain-Grange%20des%20P%C3%A8res" },
        { name: "iDealwine blog", url: "https://www.idealwine.net/grange-des-peres-disparition-de-laurent-vaille-createur-du-domaine/" },
        { name: "Vie d'Oc", url: "https://www.vie-d-oc.fr/domaine/128/La-Grange-des-Peres/" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/vin-de-pays-de-lherault-la-grange-des-peres-rouge-2022.html" },
        { name: "Clos des Spiritueux", url: "https://closdesspiritueux.com/30243-pays-de-l-herault-domaine-la-grange-des-peres---blanc-2019.html" }
      ],
      unverified: "the description and drinking window of the white. Sources differ on the vineyard area"
    },

    ganevat: {
      id: "ganevat",
      name: "Domaine Ganevat",
      region: "jura",
      village: "Rotalier, Côtes du Jura",
      appellations: ["cotes_du_jura", "chateau_chalon"],
      type: "Domaine",
      farming: "Certificate unclear, sources differ",
      founded: "1650 (family vines)",
      winemaker: "Jean-François Ganevat",
      bio: "The Ganevat family has grown vines at La Combe, a hamlet of Rotalier, since 1650. Jean-François Ganevat was cellar master at Jean-Marc Morey in Chassagne-Montrachet before he took over at home in 1998. He makes dozens of wines from Jura grapes, many from a single plot and with little or no sulphur, and farms by biodynamic methods. He sold the estate in 2021 and it changed hands again in 2023, when he was still making the wines.",
      hectares: 13,
      price_tier: "€€€€",
      wines: [
        { name: "Cuvée de l'Enfant Terrible", grapes: ["Poulsard 100%"], notes: "A light red from old vines. Red fruit, gentle and easy to drink, best served slightly cool.", drinking: "Now–2030", price: "€94 (2023 vintage)" },
        { name: "Julien en Billat, l'Enfant Terrible du Sud", grapes: ["Pinot Noir", "Poulsard", "Trousseau"], notes: "Strawberry, raspberry and redcurrant with flowers and light spice. Supple and fresh, with very fine tannins. The 2024 is a blend of all the red grapes, because frost cut the harvest.", drinking: "Now–2034", price: "€65–90 (2024 vintage)" }
      ],
      sources: [
        { name: "Wine with Seth", url: "https://www.winewithseth.com/winewiki/domaine-jean-francois-ganevat/" },
        { name: "iDealwine", url: "https://www.idealwine.com/en/buy-wine/domain-Ganevat%20(domaine)" },
        { name: "Mundovin", url: "https://mundovin.com/fr/538_ganevat" },
        { name: "Wine Searcher", url: "https://www.wine-searcher.com/m/2023/11/jura-winerys-assets-seized" },
        { name: "Clos des Spiritueux", url: "https://www.closdesspiritueux.com/domaine-ganevat-julien-en-billat-enfant-terrible-du-sud-2024.html" },
        { name: "Les Grappes", url: "https://www.lesgrappes.com/en/products/julien-en-billat-lenfant-terrible-du-sud-2024" }
      ],
      unverified: "the drinking window of the Enfant Terrible. Sources differ on whether the biodynamic farming is certified"
    },

    // sources = what the facts were checked against; unverified = what rests on reputation or our judgement (both optional)

    josmeyer: {
      id: "josmeyer",
      name: "Domaine Josmeyer",
      region: "alsace",
      village: "Wintzenheim",
      appellations: ["alsace_aoc", "alsace_grand_cru"],
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1854,
      winemaker: "Isabelle Meyer (cellar) and Céline Meyer (vineyards)",
      bio: "Aloyse Meyer founded this family house in 1854, and his descendants Céline and Isabelle now run it as the fifth generation. The 90 plots lie around Wintzenheim, Turckheim and Wettolsheim and include two grands crus: Hengst on limestone marl and Brand on granite. The whole vineyard has been farmed organically and biodynamically since 2000 and certified since 2004. The house is known for dry, precise wines.",
      hectares: 24.4,
      price_tier: "€€",
      wines: [
        { name: "Riesling Le Dragon", grapes: ["Riesling 100%"], notes: "Rocky minerality, aromatic herbs, citrus zest and a strong saline finish. From a warm limestone site.", drinking: "Now–2039", price: "€32 (2024 vintage)" },
        { name: "Riesling Grand Cru Hengst", grapes: ["Riesling 100%"], notes: "Dry grand cru from limestone marl, with a marked saline character.", drinking: "2026–2041", price: "€48 (2021 vintage)" }
      ],
      sources: [
        { name: "Domaine Josmeyer", url: "https://domaine-josmeyer.com/en/pages/notre-vignoble" },
        { name: "iDealwine", url: "https://www.idealwine.net/domaine-josmeyer-meilleur-grande-tradition-alsacienne" }
      ],
      unverified: "the drinking window of the Hengst"
    },

    ostertag: {
      id: "ostertag",
      name: "Domaine Ostertag",
      region: "alsace",
      village: "Epfig",
      appellations: ["alsace_aoc", "alsace_grand_cru"],
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1966,
      winemaker: "Arthur Ostertag",
      bio: "Adolphe Ostertag started in 1966 with a few small parcels, mainly on the Fronholz. His son André took over in 1980 and moved the estate to organic farming in 1997, then to biodynamics. Arthur, the third generation, joined in 2015 and has led it since 2018. About 15 hectares are split into roughly a hundred plots, and Riesling fills nearly half of them. The Pinot varieties are vinified in Burgundy barrels, with new oak avoided.",
      hectares: 15,
      price_tier: "€€",
      wines: [
        { name: "Riesling Les Jardins", grapes: ["Riesling 100%"], notes: "The entry Riesling, in the dry, taut and pure style of the house.", drinking: "Now–2031", price: "€23 (2023 vintage)" },
        { name: "Riesling Grand Cru Muenchberg", grapes: ["Riesling 100%"], notes: "Light and crisp with candied notes and a fine saline finish. From volcanic ash over pink sandstone.", drinking: "2026–2046", price: "€60 (2022 vintage)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.net/domaine-ostertag-quand-lart-et-le-vin-cohabitent-en-alsace/" },
        { name: "Commune of Epfig", url: "https://www.epfig.fr/company/domaine-ostertag/" },
        { name: "Le Gros Caviste", url: "https://legroscaviste.com/brand/1283-ostertag-domaine" }
      ],
      unverified: "the drinking window of Les Jardins"
    },

    bott_geyl: {
      id: "bott_geyl",
      name: "Domaine Bott-Geyl",
      region: "alsace",
      village: "Beblenheim",
      appellations: ["alsace_aoc", "alsace_grand_cru"],
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1795,
      winemaker: "Jean-Christophe Bott",
      bio: "The family traces its winemaking to 1795, and the estate itself grew from the union of two wine families. Jean-Christophe Bott and his wife Valérie have run it since 1993. They moved to organic farming in 2000 and to biodynamics in 2002. The 18 hectares include six grands crus, among them Sonnenglanz, Schlossberg and Schoenenbourg. Grapes are picked by hand and fermented slowly with native yeasts.",
      hectares: 18,
      price_tier: "€€",
      wines: [
        { name: "Riesling Les Eléments", grapes: ["Riesling 100%"], notes: "Dry, mineral and pure, with fine acidity over citrus and flowers.", drinking: "Now–2030", price: "€17 (2023 vintage)" },
        { name: "Gewurztraminer Grand Cru Sonnenglanz", grapes: ["Gewurztraminer 100%"], notes: "Medium sweet, complex and intense: pomelo, pineapple and flowers.", drinking: "Now–2035", price: "€32 (2017 vintage)" }
      ],
      sources: [
        { name: "Domaine Bott-Geyl", url: "https://www.bott-geyl.com/domaine-bott-geyl-2.html" },
        { name: "iDealwine", url: "https://www.idealwine.net/zoom-sur-un-domaine-bott-geyl-lexcellence-dans-la-discretion/" },
        { name: "Caves Direct", url: "https://www.caves-direct.com/domaine-bott-geyl/22043-gewurztraminer-sonnenglanz-domaine-bott-geyl.html" }
      ],
      unverified: "the drinking windows"
    },

    jean_paul_schmitt: {
      id: "jean_paul_schmitt",
      name: "Domaine Jean-Paul Schmitt",
      region: "alsace",
      village: "Scherwiller",
      appellations: ["alsace_aoc"],
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1983,
      winemaker: "Jean-Paul Schmitt",
      bio: "A small estate, listed since 1983, whose vines sit in one piece on the Rittersberg, a hot, dry slope of granite sand below the ruined castle of Ortenbourg. Jean-Paul Schmitt has farmed organically since 2009 and has been certified by Demeter for biodynamics since the 2015 harvest. Yields are kept low, around 38 hectolitres per hectare, and the wines ferment with wild yeasts. The Réserve Personnelle bottlings come from older vines. Only older vintages were found on sale in December 2026, so ask the estate for current prices.",
      hectares: 8.5,
      price_tier: "€€",
      wines: [
        { name: "Riesling Rittersberg Réserve Personnelle", grapes: ["Riesling 100%"], notes: "Dry and rich: delicate flowers, fruit and minerals, with fine acidity and a very long finish.", drinking: "About 10 years from harvest, so these vintages are at or past their peak", price: "€23.50 (2013 to 2015 vintages)" },
        { name: "Pinot Noir Rittersberg Grande Réserve", grapes: ["Pinot Noir 100%"], notes: "The top red from the granite slope. The estate suggests it with roast lamb.", drinking: "No window published", price: "€35 (2012 vintage)" }
      ],
      sources: [
        { name: "Domaine Jean-Paul Schmitt", url: "https://www.vins-schmitt.com/en/" },
        { name: "Alsace Wine Route", url: "https://www.routedesvins.alsace/sit/222004222-earl-domaine-jean-paul-schmitt/" },
        { name: "wein.plus", url: "https://wineguide.wein.plus/domaine-jean-paul-schmitt" },
        { name: "Cour du Vin", url: "https://www.courduvin.nl/domaine-jean-paul-schmitt-riesling-rittersberg-res.html" }
      ]
    },

    weinbach: {
      id: "weinbach",
      name: "Domaine Weinbach",
      region: "alsace",
      village: "Kaysersberg",
      appellations: ["alsace_aoc", "alsace_grand_cru", "vendanges_tardives", "sgn"],
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1898,
      winemaker: "Théo Faller",
      bio: "Monks planted the walled Clos des Capucins in 1612, and the Faller family has owned the estate since 1898. Colette Faller and her daughters Laurence and Catherine led it for decades. Catherine has run it with her sons Eddy and Théo since 2016. The estate is the largest owner on the granite Schlossberg grand cru. Biodynamic farming began on a third of the vines in 1998 and covered all of them by 2005.",
      hectares: 38,
      price_tier: "€€€",
      wines: [
        { name: "Riesling Cuvée Théo", grapes: ["Riesling 100%"], notes: "White flowers over citrus, ripe fruit and fresh acidity. Aged 10 months in old oak casks.", drinking: "Now–2032", price: "€31 (2022 vintage)" },
        { name: "Riesling Grand Cru Schlossberg", grapes: ["Riesling 100%"], notes: "White fruit, beeswax and minerality with a floral finish. From steep, shallow granite soils.", drinking: "2030–2038", price: "€70 (2023 vintage)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.net/une-matinee-au-domaine-weinbach/" },
        { name: "Wine Scholar Guild", url: "https://www.winescholarguild.com/producer-guide/france/alsace/6-domaine-weinbach" },
        { name: "Mundovin", url: "https://mundovin.com/fr/alsace/46359-riesling-schlossberg-2023-grand-cru-domaine-weinbach" },
        { name: "Walter Wine", url: "https://walter-wine.com/weinbach/1589-domaine-weinbach-theo-2022-riesling-.html" }
      ]
    },

    aiguilhe: {
      id: "aiguilhe",
      name: "Château d'Aiguilhe",
      region: "bordeaux",
      village: "Saint-Philippe-d'Aiguille, Castillon",
      appellations: ["castillon"],
      type: "Château",
      farming: "HVE environmental label",
      founded: "13th century",
      winemaker: "Vignobles Comtes von Neipperg",
      bio: "The estate began as a fortified farm in the 13th century. During the Hundred Years' War it stood on the frontier between French and English lands. Stephan von Neipperg bought the estate in late 1998. Vines cover 90 of its 140 hectares, on a limestone plateau with a thin layer of clay. The red ages 15 to 18 months in barrels, up to half of them new. A dry white from Sauvignon Blanc has been made since 2015. The estate holds HVE, the French label for high environmental value.",
      hectares: 90,
      price_tier: "€€",
      wines: [
        { name: "Château d'Aiguilhe", grapes: ["Merlot 90%", "Cabernet Franc 10% (2020 vintage)"], notes: "Blackcurrant, cherry and violet, with a fresh, saline finish and fine tannins.", drinking: "Now–2038", price: "€22–25 (2020 vintage)" },
        { name: "Seigneurs d'Aiguilhe", grapes: ["Merlot 90%", "Cabernet Franc 10% (2020 vintage)"], notes: "The second wine. Fresh red fruit and crushed stone, supple and round.", drinking: "Now–2028", price: "€15.50 (2020 vintage)" }
      ],
      sources: [
        { name: "Vignobles Comtes von Neipperg", url: "https://www.neipperg.com/en/discover/chateau-d-aiguilhe.html" },
        { name: "Saint-Émilion Tourism", url: "https://www.saint-emilion-tourisme.com/en/viticole/fiche/1346" },
        { name: "Millésima", url: "https://www.millesima.fr/chateau-d-aiguilhe-2020.html" },
        { name: "Château Internet", url: "https://www.chateauinternet.com/les-vins/producteur-chateau-d-aiguilhe/" }
      ]
    },

    la_dauphine: {
      id: "la_dauphine",
      name: "Château de La Dauphine",
      region: "bordeaux",
      village: "Fronsac",
      appellations: ["fronsac"],
      type: "Château",
      farming: "Organic",
      founded: 1750,
      winemaker: "Fanny Gizardin (vineyard manager)",
      bio: "The château was built in 1750 on slopes above a bend of the Dordogne. The Halley family renovated it from 2001, and the Labrune family has owned it since December 2015. The vineyard is about 70% Merlot and 30% Cabernet Franc on limestone, clay slopes and sandy foothills. Organic certification came with the 2015 vintage. The wine ages 12 months, with about 30% new oak.",
      hectares: 66,
      price_tier: "€€",
      wines: [
        { name: "Château de La Dauphine", grapes: ["Merlot 90%", "Cabernet Franc 10% (2020 vintage)"], notes: "Red and black fruit with light spice.", drinking: "Now–2035", price: "€20–25 (2020 vintage)" },
        { name: "Delphis de La Dauphine", grapes: ["Merlot 100%"], notes: "The second wine. Black fruit and freshness, made for early drinking.", drinking: "Now–2029", price: "€11 (2023 vintage)" }
      ],
      sources: [
        { name: "Château de La Dauphine", url: "https://www.chateau-dauphine.com/un-terroir-sublime/" },
        { name: "The Wine Cellar Insider", url: "https://www.thewinecellarinsider.com/bordeaux-wine-producer-profiles/bordeaux/satellite-appellations/la-dauphine/" },
        { name: "Château Internet", url: "https://www.chateauinternet.com/chateau-de-la-dauphine-2020" }
      ],
      unverified: "the drinking window of the Delphis"
    },

    clos_jaugueyron: {
      id: "clos_jaugueyron",
      name: "Clos du Jaugueyron",
      region: "bordeaux",
      village: "Arsac, Médoc",
      appellations: ["margaux"],
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1993,
      winemaker: "Michel Théron and Stéphanie Destruhaut",
      bio: "Michel Théron and Stéphanie Destruhaut started this small estate in 1993 with rented vines. It now covers about 8 hectares in Haut-Médoc and Margaux, on gravel and sand. Conversion to biodynamics began in 2008. All grapes are picked by hand, ferment in cement vats with native yeasts and age in oak with little sulphur. About 35,000 bottles a year make it a rarity among Médoc châteaux.",
      hectares: 8,
      price_tier: "€€€",
      wines: [
        { name: "Haut-Médoc", grapes: ["Cabernet Sauvignon 60%", "Merlot 30%", "Petit Verdot 5%", "Cabernet Franc 5%"], notes: "Pure and finely built, in a natural style.", drinking: "Now–2033", price: "€27–30 (2020 vintage)" },
        { name: "Margaux", grapes: ["Cabernet Sauvignon 65%", "Rest of the blend not stated"], notes: "Dense and spicy but slender in build, with real complexity.", drinking: "2026–2034", price: "€62 (2019), €69 (2020)" }
      ],
      sources: [
        { name: "Médoc wine council", url: "https://www.medoc-bordeaux.com/en/medoc-chateaux/clos-du-jaugueyron-2/" },
        { name: "RAW WINE", url: "https://www.rawwine.com/profile/clos-du-jaugueyron/about" },
        { name: "The Wine Cellar Insider", url: "https://thewinecellarinsider.com/bordeaux-wine-producer-profiles/bordeaux/haut-medoc-lesser-appellations/clos-du-jaugueyron-haut-medoc-margaux-bordeaux-wine" },
        { name: "Maison Dubecq", url: "https://www.dubecq.com/fr/catalogue/7902-clos-du-jaugueyron-haut-medoc-2020-la-bouteille-75cl.html" }
      ]
    },

    falfas: {
      id: "falfas",
      name: "Château Falfas",
      region: "bordeaux",
      village: "Bayon-sur-Gironde, Côtes de Bourg",
      type: "Château",
      farming: "Biodynamic",
      founded: 1612,
      winemaker: "Véronique Cochran",
      bio: "A Louis XIII château built in 1612 and named after Gaillard de Falfas, a president of the Parlement of Guyenne, a regional high court. John and Véronique Cochran bought it in 1988 and farmed all of it biodynamically from 1989, among the first in Bordeaux to do so. Véronique is the daughter of François Bouchet, a pioneer of biodynamics in France, and leads the estate today. The vines grow on clay and limestone slopes above the Gironde.",
      hectares: 20,
      price_tier: "€€",
      wines: [
        { name: "Château Falfas", grapes: ["Merlot 55%", "Cabernet Sauvignon 30%", "Cabernet Franc 10%", "Malbec 5%"], notes: "Fruit and oak on the nose, a supple start and a solid structure. Benefits from a few years in bottle.", drinking: "Now–2032", price: "€18–19 (2019 and 2020 vintages)" },
        { name: "Le Chevalier", grapes: ["Cabernet Sauvignon 65%", "Merlot 30%", "Cabernet Franc 5%"], notes: "The top wine, aged in new oak. Toast, vanilla and red berries with powerful tannins.", drinking: "Now–2034", price: "€43 (2019 vintage)" }
      ],
      sources: [
        { name: "Côtes de Bourg growers", url: "https://www.cotes-de-bourg.com/chateaux/chateau-falfas/?lang=en" },
        { name: "Biodyvin", url: "https://www.biodyvin.com/fr/nos-adherents/58-chateau-falfas.html" },
        { name: "Guide Hachette", url: "https://www.hachette-vins.com/guide-vins/producteurs/9091/ch-falfas/" },
        { name: "Vignerons de Nature", url: "https://www.vignerons-de-nature.com/en/bordeaux/chateau-falfas/le-chevalier" },
        { name: "Lebendige Weine", url: "https://www.lebendigeweine.de/en/weingut/chateau-falfas/" }
      ],
      unverified: "the drinking window of the main wine"
    },

    thieuley: {
      id: "thieuley",
      name: "Château Thieuley",
      region: "bordeaux",
      village: "La Sauve, Entre-Deux-Mers",
      appellations: ["entre_deux_mers"],
      type: "Château",
      farming: "Terra Vitis and HVE labels",
      founded: 1950,
      winemaker: "Marie and Sylvie Courselle",
      bio: "André Courselle bought the property in 1950, when it was more farm than vineyard. His son Francis expanded it from 1972 and became known for white wine, with skin contact and a barrel aged white from 1986. Francis's daughters Marie and Sylvie, both oenologists, now run it. They grow 13 grape varieties, including disease resistant ones planted in 2016, and use no chemical fertilisers. Terra Vitis and HVE are French labels for sustainable farming.",
      hectares: 65,
      price_tier: "€",
      wines: [
        { name: "Château Thieuley Blanc", grapes: ["Sémillon 45%", "Sauvignon Blanc 40%", "Sauvignon Gris 15%"], notes: "Citrus, exotic fruit and white flowers. Fleshy and balanced, aged in tank.", drinking: "Now–2029", price: "€9 (2025 vintage)" },
        { name: "Cuvée Francis Courselle Blanc", grapes: ["Sauvignon 50%", "Sémillon 50%"], notes: "Rose and lychee with a fine, lasting texture. Aged 9 months in barrel.", drinking: "Within 5 years of harvest, so look for a younger vintage", price: "€8–11 (2020 vintage)" },
        { name: "Château Thieuley Rouge", grapes: ["Blend not stated"], notes: "Crisp red fruit, above all cherry, with a concentrated palate.", drinking: "Now–2029", price: "€10 (2022 vintage)" }
      ],
      sources: [
        { name: "Château Thieuley", url: "https://www.thieuley.com/en/family-story/" },
        { name: "Guide Hachette", url: "https://www.hachette-vins.com/guide-vins/les-vins/ch-thieuley-2022-2025/202581901/" },
        { name: "Vinothèque de Bordeaux", url: "https://vinotheque-bordeaux.com/bordeaux/15194-124846-chateau-thieuley.html" }
      ],
      unverified: "the drinking window of Château Thieuley Blanc"
    },

    allemand: {
      id: "allemand",
      name: "Domaine Thierry Allemand",
      region: "rhone",
      village: "Cornas",
      appellations: ["cornas"],
      type: "Domaine",
      farming: "No herbicides, not certified",
      founded: 1981,
      winemaker: "Thierry Allemand, with his son Théo",
      bio: "Thierry Allemand, an electrician without a wine background, bought an abandoned plot in Cornas in 1981 and rebuilt its steep granite terraces by hand. He learned the work at Robert Michel's cellar. The vineyard remains tiny, and sources give between 3.4 and 5 hectares. Whole bunches ferment with native yeasts and very little sulphur, and the wines age for about two years in used oak. They are among the most sought after wines of the Rhône.",
      hectares: "3.4 to 5",
      price_tier: "€€€€",
      wines: [
        { name: "Cornas Chaillot", grapes: ["Syrah 100%"], notes: "From the younger vines. When mature, it shows more fruit and vibrancy than Reynard.", drinking: "2028–2040", price: "€140–150 at auction (2018 and 2021 vintages)" },
        { name: "Cornas Reynard", grapes: ["Syrah 100%"], notes: "From old vines. Known for its silky, rich texture.", drinking: "2030–2045", price: "€162–200 at auction (2020 and 2021 vintages)" }
      ],
      sources: [
        { name: "Europvin", url: "https://www.europvin.com/wine-producer/domaine-thierry-allemand/" },
        { name: "Wine Scholar Guild", url: "https://www.winescholarguild.com/producer-guide/france/rhone/512-domaine-thierry-allemand" },
        { name: "Château Monty", url: "https://chateaumonty.com/thierry-allemand" },
        { name: "iDealwine", url: "https://www.idealwine.com/uk/domain/5114-Thierry-Allemand.jsp" }
      ],
      unverified: "the drinking windows"
    },

    gonon: {
      id: "gonon",
      name: "Domaine Pierre Gonon",
      region: "rhone",
      village: "Mauves, Saint-Joseph",
      appellations: ["saint_joseph"],
      type: "Domaine",
      farming: "Organic",
      founded: 1964,
      winemaker: "Pierre and Jean Gonon",
      bio: "The Gonon family owned vines around Mauves early in the 20th century, and in 1964 the father, Pierre, was among the first to bottle Saint-Joseph. His sons Pierre and Jean joined in the late 1980s and made the estate a reference for the appellation. About 10 hectares are farmed organically on granite, gneiss and mica schist. Beside the red there is a white, Les Oliviers, mostly from Marsanne with some Roussanne.",
      hectares: 10,
      price_tier: "€€€€",
      wines: [
        { name: "Saint-Joseph Rouge", grapes: ["Syrah 100%"], notes: "Wild blackberry, cassis, violet, black pepper and black olive. Precise, with fine, powdery tannins.", drinking: "2028–2038", price: "€129 (2023 vintage)" },
        { name: "Les Iles Feray", grapes: ["Syrah 100%"], notes: "The simpler Syrah, sold as IGP Ardèche rather than Saint-Joseph.", drinking: "Now–2030", price: "€78 (2020 vintage)" }
      ],
      sources: [
        { name: "Wine Scholar Guild", url: "https://www.winescholarguild.com/producer-guide/france/rhone/491-domaine-pierre-gonon" },
        { name: "Hameau Albert 1er", url: "https://www.hameaualbert.fr/sites/default/files/2019-09/Pierre%20Gonon.pdf" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/saint-joseph-2023-domaine-pierre-gonon.html" },
        { name: "Vins et Millésimes", url: "https://vinsetmillesimes.com/en/6833-pierre-gonon" }
      ],
      unverified: "the drinking window of Les Iles Feray"
    },

    graillot: {
      id: "graillot",
      name: "Domaine Alain Graillot",
      region: "rhone",
      village: "Pont-de-l'Isère, Crozes-Hermitage",
      appellations: ["crozes_hermitage"],
      type: "Domaine",
      farming: "Organic",
      founded: 1985,
      winemaker: "Maxime Graillot",
      bio: "Alain Graillot, a former engineer, founded the estate in 1985 on rented vines in Crozes-Hermitage. His son Maxime has run it since 2008, and his other son Antoine also joined. Alain died in March 2022. About 22 hectares are farmed organically on pebbles and sand. The Syrah ferments as whole bunches and ages in used Burgundy barrels. La Guiraude is a selection of the best barrels and is made only in some vintages.",
      hectares: 22,
      price_tier: "€€",
      wines: [
        { name: "Crozes-Hermitage Rouge", grapes: ["Syrah 100%"], notes: "Black cherry, plum, forest floor and warm spice, with fine tannins and a lively finish.", drinking: "Now–2032", price: "€30–33 (2022 vintage)" },
        { name: "Crozes-Hermitage La Guiraude", grapes: ["Syrah 100%"], notes: "Dense but elegant: ripe black fruit, spice and liquorice with a long finish.", drinking: "From 2031", price: "€46–48 (2023 vintage)" }
      ],
      sources: [
        { name: "Le Gros Caviste", url: "https://legroscaviste.com/brand/239-graillot-alain" },
        { name: "Cave Coste", url: "https://www.cavecoste.com/producteur-31-alain-graillot.html" },
        { name: "Oenovinia", url: "https://www.oenovinia.com/rhone/9026-crozes-hermitage-la-guiraude-2022-alain-graillot.html" },
        { name: "Comptoir des Millésimes", url: "https://www.comptoirdesmillesimes.com/alain-graillot/crozes-hermitage-rouge-2022-alain-graillot.html" }
      ],
      unverified: "the drinking window of the Crozes-Hermitage Rouge"
    },

    vieux_telegraphe: {
      id: "vieux_telegraphe",
      name: "Domaine du Vieux Télégraphe",
      region: "rhone",
      village: "Bédarrides, Châteauneuf-du-Pape",
      appellations: ["chateauneuf_du_pape"],
      type: "Domaine",
      farming: "Sustainable, not certified",
      founded: 1891,
      winemaker: "Frédéric and Daniel Brunier",
      bio: "The Brunier story began in 1891, when Henri Brunier gave his son Hippolyte land on La Crau, a plateau covered in large pebbles. The name recalls an optical telegraph tower built there in 1821. Frédéric and Daniel, the fifth generation, have led the estate since the 1980s, and the sixth is now at work beside them. The family farms about 100 hectares in Châteauneuf-du-Pape and has deliberately not sought certification.",
      hectares: 100,
      price_tier: "€€€€",
      wines: [
        { name: "Châteauneuf-du-Pape La Crau Rouge", grapes: ["Grenache 65%", "Mourvèdre 15%", "Syrah 15%", "Clairette and others 5%"], notes: "Blackcurrant, black cherry, kirsch and garrigue. Classic and elegant, and able to age for decades.", drinking: "2026–2046", price: "€84 (2021 vintage)" },
        { name: "Châteauneuf-du-Pape Télégramme", grapes: ["Grenache 90%", "Mourvèdre 10%"], notes: "The second wine, mostly from vines around 40 years old. Dark fruit, spice and silky tannins.", drinking: "Now–2032", price: "€40 (2021 and 2023 vintages)" }
      ],
      sources: [
        { name: "Vieux Télégraphe", url: "https://www.vieux-telegraphe.fr/wp-content/uploads/2024/04/brochure_vieux_telegraphe_avril_2024.pdf" },
        { name: "EcophytoPIC", url: "https://ecophytopic.fr/sites/default/files/2021-10/TRAJECTOIRE_PTCA84VI_Viticulture_PACA_0.pdf" },
        { name: "The Wine Cellar Insider", url: "https://www.thewinecellarinsider.com/rhone-wines-cote-rotie-hermitage-chateauneuf-du-pape/chateauneuf-du-pape-wine-producer-profiles/vieux-telegraph-chateauneuf-du-pape-rhone-wine" },
        { name: "Oenovinia", url: "https://www.oenovinia.com/27_domaine-vieux-telegraphe" }
      ],
      unverified: "the drinking window of the Télégramme"
    },

    gramenon: {
      id: "gramenon",
      name: "Domaine Gramenon",
      region: "rhone",
      village: "Montbrison-sur-Lez",
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1978,
      winemaker: "Michèle Aubéry-Laurent and Maxime-François Laurent",
      bio: "Philippe Laurent and Michèle Aubéry bought 12 hectares of old vines in the Drôme in 1978 and released their first bottles a year later. After Philippe's death in 1999 Michèle carried on alone, and their son Maxime-François joined in 2006. The 26 hectares are certified by Demeter and include Grenache vines up to 120 years old. The wines ferment with native yeasts, with little or no added sulphur.",
      hectares: 26,
      price_tier: "€€",
      wines: [
        { name: "Côtes du Rhône Sierra du Sud", grapes: ["Syrah 100%"], notes: "From several plots of vines aged 8 to 40 years, fermented for 15 days in cement.", drinking: "Now–2030", price: "€18–23 (2024 and 2025 vintages)" },
        { name: "Côtes du Rhône La Sagesse", grapes: ["Grenache 100%"], notes: "From vines of 50 to 70 years on three plots. The 2020 vintage aged 12 months in barrels.", drinking: "Now–2033", price: "€25 (2025 vintage)" }
      ],
      sources: [
        { name: "Vinibee", url: "https://www.vinibee.com/vigneron/domaine-gramenon-michele-aubery-laurent/" },
        { name: "La Cave", url: "https://www.lacave.so/465-vins-domaine-gramenon" },
        { name: "75 Centilitres", url: "https://www.75-centilitres.fr/produit/sierra-du-sud-2024-domaine-gramenon/" },
        { name: "Clos des Millésimes", url: "https://www.closdesmillesimes.com/25765-clos-des-millesimes-domaine-gramenon---la-sagesse-2020.html" }
      ],
      unverified: "the drinking windows"
    },

    clos_triguedina: {
      id: "clos_triguedina",
      name: "Clos Triguedina",
      region: "sw",
      village: "Puy-l'Évêque, Cahors",
      appellations: ["cahors"],
      type: "Domaine",
      farming: "HVE environmental label",
      founded: 1830,
      winemaker: "Jean-Luc Baldès, with Sabine and Juliette Baldès",
      bio: "Étienne Baldès planted the first plots in 1830, and the family has farmed here ever since. The Occitan name roughly means \"I can't wait to dine\", after the pilgrims to Santiago who ate at the estate. About 70 hectares lie across four communes west of Cahors, with Malbec on roughly three quarters of them. Merlot and Tannat complete the blends. HVE is the French label for high environmental value.",
      hectares: 70,
      price_tier: "€€",
      wines: [
        { name: "Clos Triguedina", grapes: ["Malbec 85%", "Merlot 10%", "Tannat 5%"], notes: "The classic wine of the estate, from vines over 30 years old, aged 12 months in oak.", drinking: "Depends on the vintage", price: "€27 (vintage not stated)" },
        { name: "Probus", grapes: ["Malbec 100%"], notes: "The top wine, from old vines. Black fruit, prune, undergrowth and spice with fine, velvety tannins.", drinking: "Now–2031", price: "€44 (2021 vintage)" }
      ],
      sources: [
        { name: "Famille Baldès", url: "https://www.jlbaldes.fr/produit/clos-triguedina-le-classique/" },
        { name: "iDealwine", url: "https://www.idealwine.net/clos-triguedina-jean-luc-baldes-ou-lexcellence-de-cahors/" },
        { name: "Mémé du Quercy", url: "https://memeduquercy.com/968-clos-triguedina-probus-2017.html" },
        { name: "Vinello", url: "https://www.vinello.eu/clos-triguedina-cuvee-classique-cahors-aop-jean-luc-baldes" }
      ]
    },

    clos_uroulat: {
      id: "clos_uroulat",
      name: "Clos Uroulat",
      region: "sw",
      village: "Monein, Jurançon",
      appellations: ["jurançon"],
      type: "Domaine",
      farming: "Low input, no certification found",
      founded: 1793,
      winemaker: "Charles and Marie Hours",
      bio: "The estate dates from 1793. Charles Hours, an oenologist and former rugby player, took it over in 1983 with 3.5 hectares, and his daughter Marie joined him in 2005. They now work about 16 hectares of south facing slopes at around 220 metres. No fertiliser is used, and spraying is limited to sulphur and copper. Two thirds of the wine is dry, and the sweet wine comes from grapes left to dry on the vine.",
      hectares: 16,
      price_tier: "€€",
      wines: [
        { name: "Jurançon Sec Cuvée Marie", grapes: ["Mainly Gros Manseng", "Petit Courbu"], notes: "Dry and taut, with passion fruit, pineapple, citrus and bright acidity.", drinking: "Now–2029", price: "€18 (2021 vintage)" },
        { name: "Jurançon Moelleux", grapes: ["Petit Manseng 100%"], notes: "Sweet but fresh: mango, apricot and exotic fruit with a long finish. Aged 10 months in barrel.", drinking: "Now–2031", price: "€23.50 (2021 vintage)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.net/charles-hours-clos-uroulat-la-premiere-ligne-de-jurancon/" },
        { name: "Toulouvin", url: "https://toulouvin.com/en/domaines/clos-uroulat-47" }
      ]
    },

    brumont: {
      id: "brumont",
      name: "Vignobles Alain Brumont",
      region: "sw",
      village: "Maumusson-Laguian, Madiran",
      appellations: ["madiran", "pacherenc"],
      type: "Domaine",
      farming: "No insecticides, no certification found",
      founded: 1980,
      winemaker: "Alain Brumont",
      bio: "Alain Brumont took over the family's Château Bouscassé at the end of the 1970s and bought Château Montus in 1980. He bet on Tannat, and in 1985 made the first Montus Prestige from that grape alone, aged in new barrels. This brought Madiran international attention. Montus lies on steep slopes of large pebbles over clay, Bouscassé on limestone and clay. Each has around 50 hectares.",
      hectares: "about 100",
      price_tier: "€€",
      wines: [
        { name: "Château Montus", grapes: ["Tannat", "Cabernet Franc", "Cabernet Sauvignon"], notes: "Blackberry, blueberry, black pepper and violet, with a velvety palate and smooth, rounded tannins.", drinking: "2027–2036", price: "€29.50 (2020 vintage)" },
        { name: "Château Bouscassé", grapes: ["Tannat 60%", "Cabernet Franc 20%", "Cabernet Sauvignon 20%"], notes: "Full, fresh and fruity, with soft tannins and a fine finish.", drinking: "Now–2032", price: "€21–23 (2020 vintage)" }
      ],
      sources: [
        { name: "Vignobles Brumont", url: "https://brumont.fr/en/presentation" },
        { name: "The Drinks Business", url: "https://www.thedrinksbusiness.com/?p=707131" },
        { name: "1jour1vin", url: "https://www.1jour1vin.com/fr/guide-achat-vin/sud-ouest/vins-madiran/montus/26670-vin-rouge-chateau-montus-2020?shopping=1" },
        { name: "12 Bouteilles", url: "https://www.12bouteilles.com/en/738-chateau-montus" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/brumont-madiran-chateau-bouscasse-2018.html" }
      ]
    },

    elian_da_ros: {
      id: "elian_da_ros",
      name: "Domaine Elian Da Ros",
      region: "sw",
      village: "Cocumont, Côtes du Marmandais",
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1998,
      winemaker: "Elian and Sandrine Da Ros",
      bio: "Elian Da Ros worked for five years with Olivier Humbrecht in Alsace. Back home, he left the local cooperative and began to bottle his own wine in 1998. His wife Sandrine has run the estate with him since 2008. It has been farmed organically since 2000 and biodynamically since 2002. Alongside the Bordeaux grapes he keeps Abouriou, a rare local variety. Extraction is gentle, and the wines ferment with native yeasts.",
      hectares: 21.7,
      price_tier: "€€",
      wines: [
        { name: "Le Vin est une Fête", grapes: ["Merlot", "Cabernet Franc", "Abouriou"], notes: "The easy red of the range, partly from Abouriou.", drinking: "Now–2028", price: "€13 (2024 vintage)" },
        { name: "Clos Baquey", grapes: ["Cabernet Franc 35%", "Merlot 35%", "Abouriou 15%", "Cabernet Sauvignon 15%"], notes: "A single plot, aged 24 months in oak. Dark fruit, liquorice, sweet spice, tobacco and cedar.", drinking: "2026–2036", price: "€36 (2021 vintage)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.net/elian-da-ros-en-premiere-ligne-des-cotes-du-marmandais/" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/domaine-elian-da-ros-igp-des-cotes-marmandaises-clos-baquey-2021.html" },
        { name: "Vpoint", url: "https://www.vpoint.fr/vins/sud-ouest/elian-da-ros" }
      ],
      unverified: "the drinking window of Le Vin est une Fête"
    },

    cauhaupe: {
      id: "cauhaupe",
      name: "Domaine Cauhapé",
      region: "sw",
      village: "Monein, Jurançon",
      appellations: ["jurançon"],
      type: "Domaine",
      farming: "No farming label found",
      founded: 1980,
      winemaker: "Henri Ramonteu",
      bio: "Henri Ramonteu founded the estate in 1980 and still makes the wines, 10 to 12 different ones each vintage. The 47 hectares face southeast between the Pyrenees and the Atlantic. The range runs from crisp dry whites to rich sweet wines. The later the Petit Manseng is picked, from October into December, the sweeter the wine.",
      hectares: 47,
      price_tier: "€€",
      wines: [
        { name: "Jurançon Sec Chant des Vignes", grapes: ["Gros Manseng 60%", "Camaralet 40%"], notes: "Citrus and exotic fruit with white pepper, cinnamon and fennel. Fresh but generous.", drinking: "Within 3 years of harvest, so look for a younger vintage", price: "€13.60 (2021 vintage)" },
        { name: "Jurançon Symphonie de Novembre", grapes: ["Petit Manseng 100%"], notes: "Sweet, picked in early November. Quince, apricot, ripe pineapple and candied fruit with intense freshness.", drinking: "Now–2037", price: "€20–22 (2022 vintage)" }
      ],
      sources: [
        { name: "Domaine Cauhapé", url: "https://www.jurancon-cauhape.com/le-domaine/l-equipe-du-domaine" },
        { name: "Guide Hachette", url: "https://www.hachette-vins.com/guide-vins/producteurs/2095/scea-dom-cauhape/" },
        { name: "Toulouvin", url: "https://toulouvin.com/en/domaines/domaine-cauhape-43" }
      ]
    },

    clos_rougeard: {
      id: "clos_rougeard",
      name: "Clos Rougeard",
      region: "loire",
      village: "Chacé, Saumur-Champigny",
      type: "Domaine",
      farming: "No certificate, by choice",
      founded: "17th century",
      winemaker: "No current winemaker named in our sources, owned by the Bouygues family",
      bio: "Clos Rougeard became the reference for Cabernet Franc in the Loire under the brothers Jean-Louis, known as Charly, and Bernard Foucault, the eighth generation of their family. They avoided chemicals long before this was common and never asked for a certificate. Charly died in 2015, and the Bouygues family bought the estate in 2017. The reds spend 18 to 24 months in barrel. The estate makes only about 20,000 bottles a year, and the prices below come from auctions.",
      hectares: 10,
      price_tier: "€€€€",
      wines: [
        { name: "Saumur-Champigny Le Clos", grapes: ["Cabernet Franc 100%"], notes: "The blend of the estate's plots. Small red berries, ripe pepper and light smoke, silky and long.", drinking: "Now–2030", price: "€137 bid at auction (2017 vintage)" },
        { name: "Saumur-Champigny Les Poyeux", grapes: ["Cabernet Franc 100%"], notes: "From a single plot on sandy soil. Red fruit, full body, refined and well balanced.", drinking: "Now–2030", price: "€189 auction estimate (2017 vintage)" }
      ],
      sources: [
        { name: "Hameau Albert 1er", url: "https://www.hameaualbert.fr/sites/default/files/2019-09/Clos%20Rougeard.pdf" },
        { name: "iDealwine, estate", url: "https://www.idealwine.com/it/tenuta/3023-Clos-Rougeard.jsp" },
        { name: "iDealwine, Les Poyeux", url: "https://www.idealwine.com/en/wine-prices/104868-2017-Bottle-Loire-Valley-Saumur-Champigny-Les-Poyeux-Clos-Rougeard-red" },
        { name: "Vintage and Vine", url: "https://www.vintageandvine.com/producers/loire-valley/clos-rougeard" }
      ],
      unverified: "the drinking windows, which we based on those given for the 2018 and 2019 vintages"
    },

    baumard: {
      id: "baumard",
      name: "Domaine des Baumard",
      region: "loire",
      village: "Rochefort-sur-Loire, Anjou",
      appellations: ["savennieres", "quarts_de_chaume", "cremant_de_loire"],
      type: "Domaine",
      farming: "No herbicides, no farming label found",
      founded: 1955,
      winemaker: "Florent Baumard",
      bio: "The Baumard family has lived in Rochefort-sur-Loire since 1634, and the estate took its present form in the 1950s. Florent Baumard runs it today. It is known for two very different wines from Chenin Blanc, dry Savennières and sweet Quarts de Chaume. Both ferment at low temperature in steel tanks and rest on their lees without any oak. Since the 2005 vintage all still wines have been closed with screw caps, which was unusual in France at the time.",
      hectares: 40,
      price_tier: "€€",
      wines: [
        { name: "Savennières Clos du Papillon", grapes: ["Chenin Blanc 100%"], notes: "Dry, from schist and sand. Orchard fruit, flowers and earthy minerality, rich but with lively acidity.", drinking: "Now–2035", price: "€32.90 (2019 vintage)" },
        { name: "Quarts de Chaume", grapes: ["Chenin Blanc 100%"], notes: "Sweet, picked by hand in several passes. Ripe fruit and honey, full and silky.", drinking: "Now–2032", price: "€57 (2017 vintage)" }
      ],
      sources: [
        { name: "Vintus, estate", url: "https://vintus.com/?p=495" },
        { name: "Vintus, Quarts de Chaume", url: "https://vintus.com/wines/quarts-de-chaume/domaine-des-baumard-quarts-de-chaume-2018/" },
        { name: "Vintus, Clos du Papillon", url: "https://vintus.com/wines/clos-du-papillon/domaine-des-baumard-savennieres-clos-du-papillon-2019/" },
        { name: "Divine Loire", url: "https://divineloire.fr/en/vigneron/domaine-des-baumard/" },
        { name: "Guide Hachette", url: "https://www.hachette-vins.com/guide-vins/producteurs/2213/domaine-des-baumard/" },
        { name: "Vintage and Vine", url: "https://www.vintageandvine.com/producers/loire-valley/baumard" },
        { name: "Clos des Spiritueux", url: "https://www.closdesspiritueux.com/domaine-des-baumard-clos-du-papillon-2019.html" },
        { name: "Cavissima", url: "https://www.cavissima.com/en/products/domaine-des-baumard-2017-quarts-de-chaume" }
      ],
      unverified: "the drinking window of the Clos du Papillon"
    },

    marionnet: {
      id: "marionnet",
      name: "Domaine Henry Marionnet",
      region: "loire",
      village: "Soings-en-Sologne, Touraine",
      type: "Domaine",
      farming: "Organic",
      founded: 1967,
      winemaker: "Jean-Sébastien Marionnet",
      bio: "Henry Marionnet settled in the east of Touraine, at the edge of the Sologne, in the 1960s. In 1990 he began to make wine without added sulphur, long before the idea became popular. His son Jean-Sébastien took over in 2000. About 6 hectares are planted with ungrafted vines, which is rare in France. The estate also looks after a plot of Romorantin that it dates to before phylloxera, the insect that destroyed most French vineyards in the 19th century.",
      hectares: "60 to 63",
      price_tier: "€",
      wines: [
        { name: "Touraine Première Vendange", grapes: ["Gamay 100%"], notes: "Made without added sulphur. Blackberry, black cherry and strawberry, with more colour and body than most Gamay.", drinking: "Now–2027", price: "€13.20 (2023 vintage)" },
        { name: "Provignage", grapes: ["Romorantin 100%"], notes: "Dry white from the oldest vines of the estate, still on their own roots.", drinking: "Now–2032", price: "€77.50 (2020 vintage)" }
      ],
      sources: [
        { name: "Domaine Henry Marionnet", url: "https://henry-marionnet.com/en/products/premiere-vendange/" },
        { name: "Rue des Vignerons", url: "https://www.ruedesvignerons.com/en/domaine/1976/domaine-henry-marionnet" },
        { name: "Guide Hachette", url: "https://www.hachette-vins.com/guide-vins/producteurs/3239/henry-marionnet" },
        { name: "Divine Loire", url: "https://divineloire.fr/en/vigneron/domaine-de-la-charmoise/" }
      ],
      unverified: "the drinking window of the Provignage"
    },

    luneau_papin: {
      id: "luneau_papin",
      name: "Domaine Luneau-Papin",
      region: "loire",
      village: "Le Landreau, Muscadet",
      appellations: ["muscadet"],
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1976,
      winemaker: "Pierre-Marie and Marie Luneau",
      bio: "Luneau-Papin shows how serious Muscadet can be. The estate has bottled its plots separately for more than 40 years, so that each wine reflects its own soil. Pierre-Marie Luneau and his wife Marie took over from his parents, Pierre and Monique. The grapes are picked by hand and the wines rest on their lees for 6 to 42 months. The vineyard is certified organic, and biodynamic since the 2019 vintage. Sources give its size as 27 or about 40 hectares.",
      hectares: "27 to 40",
      price_tier: "€€",
      wines: [
        { name: "Muscadet Sèvre et Maine L d'Or", grapes: ["Melon de Bourgogne 100%"], notes: "The best known wine of the estate, made since 1976. Fresh, fine and able to age.", drinking: "Now–2033", price: "€22 (2023 vintage)" },
        { name: "Muscadet Goulaine Gula Ana", grapes: ["Melon de Bourgogne 100%"], notes: "Aged 22 months on its lees. Candied lemon, baked apple, hazelnut and wet chalk, full and salty.", drinking: "Now–2039", price: "€31.90 (2024 vintage)" }
      ],
      sources: [
        { name: "iDealwine, estate", url: "https://www.idealwine.net/?p=52133" },
        { name: "iDealwine, prices", url: "https://www.idealwine.com/en/buy-wine/domain-Luneau%20Papin" },
        { name: "Becky Wasserman", url: "https://beckywasserman.com/domaine-luneau-papin" },
        { name: "Vintage and Vine", url: "https://www.vintageandvine.com/producers/loire-valley/pierre-de-la-grange" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/luneau-papin-gula-ana-2021-cru-communal-goulaine-muscadet-sevre-et-maine.html" }
      ],
      unverified: "the drinking window of the L d'Or"
    },

    fourrier: {
      id: "fourrier",
      name: "Domaine Fourrier",
      region: "burgundy",
      village: "Gevrey-Chambertin",
      appellations: ["gevrey_chambertin"],
      type: "Domaine",
      farming: "No herbicides, no farming label found",
      founded: 1930,
      winemaker: "Jean-Marie Fourrier",
      bio: "Fernand Pernot began to buy vineyards in Gevrey-Chambertin around 1930. Jean-Marie Fourrier, the third generation, took over from his father Jean-Claude in 1994, aged 23. He had trained with Henri Jayer and at Domaine Drouhin. He keeps old vines, stopped using herbicides in the 1990s and uses no more than 20% new oak, so the wines taste of fruit more than of oak. Fruit from vines under 30 years old does not go into the main wines.",
      hectares: 10,
      price_tier: "€€€€",
      wines: [
        { name: "Gevrey-Chambertin Vieille Vigne", grapes: ["Pinot Noir 100%"], notes: "From old vines, aged mostly in used oak. Intense stone fruit with fine tannins.", drinking: "2027–2039", price: "€115 (2023 vintage)" },
        { name: "Gevrey-Chambertin 1er Cru La Perrière", grapes: ["Pinot Noir 100%"], notes: "Delicate and floral, with fine tannins. Aged about 18 months in barrel.", drinking: "2028–2042", price: "€210 (2022 vintage)" }
      ],
      sources: [
        { name: "Grand Cru Selections", url: "https://grandcruselections.com/domaine-fourrier" },
        { name: "Sotheby's Wine", url: "https://wine.sothebys.com/blogs/producer/the-magnificence-of-domaine-fourrier" },
        { name: "Chais d'œuvre", url: "https://www.chaisdoeuvre.fr/products/gevrey-chambertin-vieille-vigne-2023-domaine-fourrier" },
        { name: "Tandem Fine Wines", url: "https://tandemfinewines.fr/produit/domaine-fourrier-gevrey-chambertin-1er-cru-la-perriere-2022/" }
      ],
      unverified: "the drinking window of La Perrière"
    },

    simon_bize: {
      id: "simon_bize",
      name: "Domaine Simon Bize et Fils",
      region: "burgundy",
      village: "Savigny-lès-Beaune",
      type: "Domaine",
      farming: "No certificate",
      founded: 1890,
      winemaker: "Chisa Bize, with Marielle Grivot-Bize and Hugo Bize",
      bio: "The first Simon Bize planted vines in Savigny-lès-Beaune in 1890. Patrick Bize built the estate's reputation from the 1970s until his sudden death in 2013. His widow Chisa and his sister Marielle continued the work, and his son Hugo has joined them. Chisa has farmed part of the vineyard with biodynamic methods since 2008, without asking for a certificate. Most reds ferment as whole bunches, with little or no new oak. About a third of the wine is white.",
      hectares: 22,
      price_tier: "€€€",
      wines: [
        { name: "Savigny-lès-Beaune Aux Grands Liards", grapes: ["Pinot Noir 100%"], notes: "Juicy black fruit, flowers and a hint of liquorice, fresh with velvety tannins.", drinking: "Now–2034", price: "€61 (2022 vintage)" },
        { name: "Savigny-lès-Beaune 1er Cru Les Vergelesses", grapes: ["Pinot Noir 100%"], notes: "From a steep slope with old vines. Black cherry, raspberry and violet, precise and silky.", drinking: "2028–2042", price: "€88 (2022 vintage)" }
      ],
      sources: [
        { name: "Grand Cru Selections", url: "https://grandcruselections.com/domaine-simone-bize-new" },
        { name: "La Cave du Château", url: "https://www.lacaveduchateau.com/domaines/domaine-simon-bize-et-fils-0.html" },
        { name: "Marée Haute", url: "https://www.mareehaute.vin/en/products/savigny-les-beaune-aux-grands-liards-2022-simon-bize" },
        { name: "Vin Malin", url: "https://www.vin-malin.fr/17839-simon-bize-savigny-les-beaune-1er-cru-les-vergelesses-rouge-2022.html" }
      ],
      unverified: "the drinking window of Aux Grands Liards and the opening year of Les Vergelesses"
    },

    rijckaert: {
      id: "rijckaert",
      name: "Domaine Rijckaert",
      region: "burgundy",
      village: "Leynes, Mâconnais",
      appellations: ["pouilly_fuisse", "arbois", "cotes_du_jura"],
      type: "Domaine and négociant",
      farming: "No farming label found",
      founded: 1998,
      winemaker: "Florent Rouve",
      bio: "Jean Rijckaert, a Belgian who had co-founded the merchant house Verget, started this estate in 1998 with vines in the southern Mâconnais and in the Jura. Florent Rouve took over in 2013, and Rémi Treuvey has looked after the Jura vines since 2018. The estate also buys grapes from other growers in Burgundy. Most of the wines are white. The wines ferment with native yeasts and rest on their lees in barrel, with hardly any new oak.",
      hectares: 9,
      price_tier: "€€",
      wines: [
        { name: "Pouilly-Fuissé Vieilles Vignes", grapes: ["Chardonnay 100%"], notes: "From old vines in the Mâconnais. Aged on the lees with hardly any new oak.", drinking: "Now–2031", price: "€30 (2023 vintage)" },
        { name: "Arbois En Paradis Vieilles Vignes", grapes: ["Chardonnay 100%"], notes: "The Jura side of the estate. White flowers, hazelnut, walnut and a touch of curry, taut and fruity.", drinking: "Now–2036", price: "€24 (2022 vintage)" }
      ],
      sources: [
        { name: "iDealwine, estate", url: "https://www.idealwine.net/le-domaine-rijckaert-du-maconnais-au-jura-lamour-du-chardonnay" },
        { name: "iDealwine, prices", url: "https://www.idealwine.com/uk/domain/4011-Rijckaert.jsp" },
        { name: "iDealwine, En Paradis", url: "https://www.idealwine.com/en/buy-a-wine/B2110128-23777-1-bottle-Arbois-En-Paradis-Chardonnay-Vieilles-Vignes-Rijckaert-2022-White" }
      ],
      unverified: "the drinking window of the Pouilly-Fuissé"
    },

    foillard: {
      id: "foillard",
      name: "Domaine Jean Foillard",
      region: "beaujolais",
      village: "Villié-Morgon",
      appellations: ["morgon", "fleurie", "beaujolais_aoc"],
      type: "Domaine",
      farming: "Estate not certified as a whole",
      founded: 1985,
      winemaker: "Jean Foillard",
      bio: "Jean Foillard made his first vintage with his father in 1981 and set up on his own in 1985. Alongside his neighbour Marcel Lapierre he learned to make Beaujolais with very little sulphur. About 80% of the plots are farmed organically, although the estate as a whole has no certificate. Whole bunches ferment for 10 days to 3 weeks, then the wine spends 6 to 9 months mostly in used barrels. The Côte du Py, a hill in Morgon, gives his best known wine.",
      hectares: 20,
      price_tier: "€€",
      wines: [
        { name: "Morgon Côte du Py", grapes: ["Gamay 100%"], notes: "Cherry, blackcurrant, violet and black pepper, with fine tannins and a long finish.", drinking: "Now–2033", price: "€30–34 (2023 vintage)" },
        { name: "Morgon Corcelette", grapes: ["Gamay 100%"], notes: "Aged in large oak vats. Red fruit and sour cherry with light smoke, fresh with crisp tannins.", drinking: "Now–2033", price: "€32 (2023 vintage)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.net/domaine-jean-foillard-des-morgons-nature-au-sommet-du-beaujolais" },
        { name: "Les Vins de Carole", url: "https://www.lesvinsdecarole.com/en/products/domaine-jean-foillard-cote-du-py-aoc-morgon-rouge-2023" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/domaine-jean-foillard-morgon-cote-du-py-2023.html" },
        { name: "Cave du Pic Vert", url: "https://cavedupicvert.fr/beaujolais/590-morgon-corcelette-2023.html" }
      ],
      unverified: "the end of the drinking window of the Corcelette, which we set a little earlier than the shop does"
    },

    yvon_metras: {
      id: "yvon_metras",
      name: "Domaine Yvon Métras",
      region: "beaujolais",
      village: "Fleurie",
      appellations: ["fleurie", "moulin_a_vent", "chiroubles"],
      type: "Domaine",
      farming: "No farming label",
      founded: 1988,
      winemaker: "Jules Métras, son of Yvon",
      bio: "Yvon Métras took over the family vines in 1988 and became one of the pioneers of natural wine in Beaujolais, inspired by Marcel Lapierre and Jules Chauvet. The heart of the estate is the Grille Midi slope in Fleurie. The vines are farmed on organic and biodynamic principles, without a label. Whole bunches ferment slowly with native yeasts, and sulphur is used mainly in difficult years. His son Jules started his own wines in 2014 and now runs the family estate, with vines in Fleurie, Moulin-à-Vent and Chiroubles. Quantities are small.",
      hectares: "just under 8",
      price_tier: "€€€",
      wines: [
        { name: "Fleurie Le Printemps", grapes: ["Gamay 100%"], notes: "Crunchy red fruit and flowers with a silky texture.", drinking: "Now–2033", price: "€44 auction estimate (2023 vintage)" },
        { name: "Fleurie Vieilles Vignes", grapes: ["Gamay 100%"], notes: "From vines around 40 years old.", drinking: "Now–2035", price: "€67 (2023 vintage)" }
      ],
      sources: [
        { name: "iDealwine, estate", url: "https://www.idealwine.net/yvon-et-jules-metras-des-gamays-dexceptions/" },
        { name: "iDealwine, Le Printemps", url: "https://www.idealwine.com/en/buy-a-wine/2388911-1-bottle-Fleurie-Le-Printemps-Yvon-Metras-2023-Red" },
        { name: "Troppo Giovane", url: "https://troppogiovane.nl/product/yvon-metras-fleurie-vieilles-vignes-2023-750ml/" }
      ],
      unverified: "the drinking windows, which are more cautious than the one from iDealwine (until 2043 for Le Printemps)"
    },

    chateau_thivin: {
      id: "chateau_thivin",
      name: "Château Thivin",
      region: "beaujolais",
      village: "Odenas, Côte de Brouilly",
      appellations: ["cote_de_brouilly", "brouilly", "beaujolais_villages", "beaujolais_aoc"],
      type: "Château",
      farming: "Some wines certified, the rest in conversion",
      founded: 1877,
      winemaker: "Claude-Édouard Geoffray",
      bio: "Zaccharie Geoffray bought the property on Mont Brouilly at auction in 1877, with about 2 hectares of vines. His family has stayed ever since and helped to create the Côte de Brouilly appellation in 1938. Claude-Édouard Geoffray, the sixth generation, trained in New Zealand and with Domaine Chave in the Rhône. More than 16 of the 29 hectares lie on the slopes of the old volcano. Most wines age for 7 to 9 months in large old oak vats. The estate is converting to organic farming.",
      hectares: 29,
      price_tier: "€€",
      wines: [
        { name: "Côte de Brouilly Les Sept Vignes", grapes: ["Gamay 100%"], notes: "A blend of seven plots. Peony, hawthorn and cherry, round with dark fruit and a spicy finish.", drinking: "Now–2030", price: "€20–22 (2024 vintage)" },
        { name: "Côte de Brouilly Cuvée Zaccharie", grapes: ["Gamay 100%"], notes: "The top wine, from the oldest vines and aged in small barrels. Blackcurrant, blackberry, violet and spice.", drinking: "Now–2036", price: "€45 (2023 vintage)" }
      ],
      sources: [
        { name: "Château Thivin", url: "https://www.chateau-thivin.com/en/wine/cote-brouilly-cuvee-zaccharie-4.php" },
        { name: "iDealwine, estate", url: "https://www.idealwine.net/chateau-thivin-au-sommet-du-beaujolais/" },
        { name: "iDealwine, prices", url: "https://www.idealwine.com/en/buy-wine/domain-Ch%C3%A2teau%20Thivin" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/chateau-thivin-les-sept-vignes-cote-de-brouilly-2024.html" },
        { name: "Special Wine", url: "https://www.special-wine.com/fr/grands-crus-du-beaujolais-moulin-a-vent-fleurie-saint-amour/256-cote-de-brouilly-zaccharie-chateau-thivin-2023.html" },
        { name: "Vente à la Propriété", url: "https://www.ventealapropriete.com/en/vins-Beaujolais/Chateau-Thivin/THV0032-Chateau-Thivin-Cote-de-Brouilly-Cuvee-Zaccharie-Rouge-2023" }
      ],
      unverified: "the drinking window of Les Sept Vignes"
    },

    dupeuble: {
      id: "dupeuble",
      name: "Domaine Dupeuble Père et Fils",
      region: "beaujolais",
      village: "Le Breuil, southern Beaujolais",
      appellations: ["beaujolais_aoc"],
      type: "Domaine",
      farming: "HVE environmental label",
      founded: 1512,
      winemaker: "The Dupeuble family",
      bio: "The Dupeuble family traces its estate in the south of Beaujolais back to 1512. Its basic Beaujolais costs very little. The grapes are picked by hand and ferment as whole bunches with native yeasts, without added sulphur at that stage. Many of the Gamay vines are 50 to 100 years old. They grow mostly on granite, although clay and limestone are more common in this part of the region. HVE is a French label for environmental standards on farms. The American importer Kermit Lynch has sold the wines since the late 1980s.",
      hectares: "40 to 45",
      price_tier: "€",
      wines: [
        { name: "Beaujolais Côteau Belle-Vue", grapes: ["Gamay 100%"], notes: "Redcurrant, raspberry and light pepper, with soft tannins and a very fruity finish.", drinking: "Now–2032", price: "€8.50 at the estate (2025 vintage)" },
        { name: "Beaujolais Cuvée 1512", grapes: ["Gamay 100%"], notes: "Made only in certain years and aged in tank for more than a year. Red fruit and light spice, full and round.", drinking: "Now–2033", price: "€24.50 at the estate (2018 vintage)" }
      ],
      sources: [
        { name: "Domaine Dupeuble, Belle-Vue", url: "https://beaujolaisdupeuble.fr/portfolio-item/beaujolais-rouge-coteau-belle-vue-2010/" },
        { name: "Domaine Dupeuble, Cuvée 1512", url: "https://beaujolaisdupeuble.fr/portfolio-item/beaujolais-cuvee-1512-2/" },
        { name: "Kermit Lynch", url: "https://kermitlynch.com/files/dupeuble.pdf" },
        { name: "Guide Hachette", url: "https://www.hachette-vins.com/guide-vins/producteurs/5890/earl-dupeuble-pa-re-et-fils" }
      ]
    },

    chateau_simone: {
      id: "chateau_simone",
      name: "Château Simone",
      region: "provence",
      village: "Meyreuil, Palette",
      appellations: ["palette"],
      type: "Château",
      farming: "Organic",
      founded: 1830,
      winemaker: "The Rougier family",
      bio: "Château Simone is by far the best known name in Palette, a tiny appellation just outside Aix-en-Provence. The Rougier family has owned it since 1830. The vines, some of them around 100 years old, face north on limestone above 200 metres, which protects them from the summer heat. White, red and rosé are all made to age, and the red spends about three years in wood. The vineyard has been certified organic since the 2021 vintage. Sources give its size as 20 to 30 hectares.",
      hectares: "20 to 30",
      price_tier: "€€€",
      wines: [
        { name: "Palette Blanc", grapes: ["Clairette 80%", "Grenache Blanc 10%", "Ugni Blanc 6%", "Bourboulenc 2%", "Muscat 2%"], notes: "White flowers, herbs and flint. Full but fresh, with a precise, salty finish.", drinking: "Now–2034", price: "€50 (2022 vintage)" },
        { name: "Palette Rouge", grapes: ["Grenache 45%", "Mourvèdre 30%", "Cinsault 5%", "Other varieties 20%"], notes: "Black fruit, dense and powerful. The firm tannins need patience.", drinking: "2028–2037", price: "€49–50 (2022 vintage)" }
      ],
      sources: [
        { name: "Cavissima", url: "https://www.cavissima.com/en/products/chateau-simone-chateau-simone-blanc-2022-palette" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/chateau-simone-palette-rouge-2022.html" },
        { name: "La Cave Éclairée", url: "https://lacave-eclairee.fr/en/collections/purchase-wines-chateau-simone" },
        { name: "Philippe Martinet", url: "https://www.martinet-finewines.com/product/2019-chateau-simone-rouge-palette/" },
        { name: "iDealwine", url: "https://www.idealwine.com/en/buy-wine/domain-Ch%C3%A2teau%20Simone" }
      ],
      unverified: "the opening year of the red, which the shop gives as 2025"
    },

    clos_cibonne: {
      id: "clos_cibonne",
      name: "Clos Cibonne",
      region: "provence",
      village: "Le Pradet, Côtes de Provence",
      appellations: ["cotes_de_provence"],
      type: "Domaine",
      farming: "Organic",
      founded: 1797,
      winemaker: "Brigitte and Claude Deforges",
      bio: "The Roux family bought this estate near Toulon at the end of the 18th century, and it is still in family hands. André Roux replanted it with Tibouren, a rare local red grape, from about 1935. The estate is one of the 18 that carry the title Cru Classé in Côtes de Provence, granted in 1955. Its best known wine is a rosé that ages for a year in old oak vats under a thin layer of yeast, which gives it more depth than most rosés.",
      hectares: 15,
      price_tier: "€€",
      wines: [
        { name: "Tibouren Cuvée Tradition Rosé", grapes: ["Tibouren 90%", "Grenache 10%"], notes: "Strawberry, blood orange, thyme and a little smoke. Full, with firm acidity and a salty finish.", drinking: "2027–2034", price: "€26 (2024 vintage)" },
        { name: "Tibouren Cuvée Spéciale Rouge", grapes: ["Tibouren 90%", "Grenache 10%"], notes: "Fresh red fruit, spices and dried herbs, silky with fine tannins.", drinking: "Now–2030", price: "€27.90 (2023 vintage)" }
      ],
      sources: [
        { name: "Mundovin", url: "https://mundovin.com/en/clos-cibonne/47424-cuv%C3%A9e-tradition-ros%C3%A9-2024-clos-cibonne" },
        { name: "Clos des Millésimes", url: "https://www.closdesmillesimes.com/31771-cotes-de-provence-clos-cibonne---tibouren---cuve-spciale-rouge-2023.html" },
        { name: "Temple Wines", url: "https://templewines.eu/en/products/clos-cibonne-cuvee-speciale-tibouren-rouge-2022" }
      ],
      unverified: "the drinking window of the red"
    },

    begude: {
      id: "begude",
      name: "Domaine de la Bégude",
      region: "provence",
      village: "Le Castellet, Bandol",
      appellations: ["bandol"],
      type: "Domaine",
      farming: "Biodynamic since the 2023 vintage",
      founded: 1996,
      winemaker: "Laurent Fortin, with cellar master Nicolas Labat",
      bio: "La Bégude lies at more than 400 metres, the highest point of Bandol. The estate covers 517 hectares, but only 38 are planted with vines. Guillaume and Soledad Tari revived the forgotten property from 1996, and the Roulleau family bought it in 2022. Mourvèdre leads the reds, and the estate keeps a collection of 150 types of this grape. The nights are cooler up here than near the sea, which helps the wines to stay fresh.",
      hectares: 38,
      price_tier: "€€€",
      wines: [
        { name: "Bandol Rouge", grapes: ["Mourvèdre 90%", "Grenache 10%"], notes: "Aged about 18 months in oak. A wine for the cellar.", drinking: "2027–2036", price: "€41.50 (2021 vintage)" },
        { name: "Bandol La Brûlade", grapes: ["Mourvèdre"], notes: "The top red. Pepper, wild herbs, liquorice and black fruit.", drinking: "2027–2040", price: "€75 at the estate (2019 vintage)" }
      ],
      sources: [
        { name: "Domaine de la Bégude", url: "https://domainedelabegude.fr/vin-de-bandol/" },
        { name: "La Cave des Sommeliers", url: "https://la-cave-des-sommeliers.com/acheter-vin/8827-bandol-rouge-2021-domaine-begude-bio" },
        { name: "Vinatis", url: "https://www.vinatis.com/blog-domaine-de-la-begude-bandol-interview-guillaume-tari" },
        { name: "1jour1vin", url: "https://www.1jour1vin.com/fr/guide-achat-vin/provence/vins-bandol/begude/21809-vin-rouge-domaine-de-la-begude-2020" }
      ],
      unverified: "the effect of the cool nights and both drinking windows"
    },

    richeaume: {
      id: "richeaume",
      name: "Domaine Richeaume",
      region: "provence",
      village: "Puyloubier, near Aix-en-Provence",
      type: "Domaine",
      farming: "Organic",
      founded: 1972,
      winemaker: "Sylvain Hoesch",
      bio: "Henning Hoesch and his wife Julia founded Richeaume in 1972 at the foot of the Sainte-Victoire mountain. It was one of the first organic estates in Provence, and their son Sylvain runs it today. The wines are sold as IGP Méditerranée, which leaves more freedom in the choice of grapes. Red wines lead the range, unlike at most estates in this rosé region. Sources give between 20 and 35 hectares of vines.",
      hectares: "20 to 35",
      price_tier: "€€",
      wines: [
        { name: "Cuvée Tradition Rouge", grapes: ["Grenache", "Syrah", "Merlot"], notes: "Blackcurrant, wild berries and wild herbs, with silky tannins.", drinking: "Now–2031", price: "€22 (2023 vintage)" },
        { name: "Cuvée Columelle Rouge", grapes: ["Cabernet Sauvignon", "Syrah", "Merlot"], notes: "Blackberry, violet and spice from ageing in oak. Full and precise, with chalky tannins.", drinking: "Now–2033", price: "€40 (2021 vintage)" }
      ],
      sources: [
        { name: "Vinalia", url: "https://www.vinalia.fr/domaine-richeaume.html" },
        { name: "Le Petit Ballon", url: "https://www.lepetitballon.com/products/domaine-richeaume-columelle-2021-igp-mediterranee-rouge-2021" },
        { name: "Ardoneo", url: "https://www.vin-bio-ardoneo.com/700-domaine-richeaume" }
      ],
      unverified: "the leading role of red wine and the drinking window of the Tradition"
    },

    mas_jullien: {
      id: "mas_jullien",
      name: "Mas Jullien",
      region: "languedoc",
      village: "Jonquières, Terrasses du Larzac",
      appellations: ["terrasses_du_larzac"],
      type: "Domaine",
      farming: "Certificate unclear, sources differ",
      founded: 1985,
      winemaker: "Olivier Jullien",
      bio: "Olivier Jullien founded his estate in 1985 and became one of the leading names of the Terrasses du Larzac, northwest of Montpellier. He works with local grapes and has studied his soils plot by plot. His main red blends about ten sites around the village of Jonquières and ages for two years in large barrels and vats. All sources describe the farming as organic, but they do not agree on whether the estate still has the certificate.",
      hectares: 18,
      price_tier: "€€€",
      wines: [
        { name: "Terrasses du Larzac Autour de Jonquières", grapes: ["Mourvèdre 40%", "Carignan 30%", "Syrah 30%"], notes: "Black fruit, wild herbs, pepper and a little lavender. Powerful, with firm but silky tannins.", drinking: "2028–2038", price: "€41.70 (2022 vintage)" },
        { name: "Terrasses du Larzac Carlan", grapes: ["Grenache 50%", "Carignan 30%", "Cinsault 10%", "Syrah 10%"], notes: "Smoky, bright and long, with a clear structure.", drinking: "Now–2033", price: "€54 (2021 vintage)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.com/en/wine-prices/125613-2021-Bottle-Languedoc-Terrasses-du-Larzac-Autour-de-Jonquieres-Mas-Jullien-red" },
        { name: "Chais d'œuvre", url: "https://www.chaisdoeuvre.fr/products/terrasses-du-larzac-autour-de-jonquieres-vi02252" },
        { name: "Ardoneo", url: "https://www.vin-bio-ardoneo.com/mas-jullien/3036-mas-jullien-terrasses-du-larzac-autour-de-joncquieres-2022.html" },
        { name: "Walter Wine", url: "https://walter-wine.com/mas-jullien/1333-mas-jullien-terrasses-du-larzac-carlan-2021.html" }
      ],
      unverified: "the drinking window of Autour de Jonquières, which we based on the 2020 vintage"
    },

    leon_barral: {
      id: "leon_barral",
      name: "Domaine Léon Barral",
      region: "languedoc",
      village: "Lenthéric, Faugères",
      appellations: ["faugeres"],
      type: "Domaine",
      farming: "Organic",
      founded: "early 1990s",
      winemaker: "Didier Barral",
      bio: "Didier Barral started to bottle wine from his family's vines in the early 1990s. He runs the estate as a mixed farm where biodiversity matters as much as the vines, and he has used biodynamic methods since 1995. The vines grow on steep schist. The wines contain very little sulphur and age for about two years without being filtered. Sources give 25 to 30 hectares.",
      hectares: "25 to 30",
      price_tier: "€€",
      wines: [
        { name: "Faugères", grapes: ["Carignan", "Cinsault", "Grenache"], notes: "Ripe fruit and spice, with good body and a long, fresh finish.", drinking: "Now–2031", price: "€23.50 (2021 vintage)" },
        { name: "Faugères Jadis", grapes: ["Carignan 50%", "Syrah 30%", "Grenache 20%"], notes: "Blackberry, blackcurrant, wild herbs and a slightly gamey note, with plenty of acidity.", drinking: "Now–2034", price: "€37.80 (2021 vintage)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.com/en/buy-wine/domain-Leon%20Barral" },
        { name: "Millésima", url: "https://www.millesima.com/domaine-leon-barral-jadis-2021.html" },
        { name: "Cave du Pic Vert, Faugères", url: "https://cavedupicvert.fr/languedoc/68-faugeres-tradition-2021.html" },
        { name: "Cave du Pic Vert, Valinière", url: "https://cavedupicvert.fr/languedoc/70-valiniere-2021.html" }
      ],
      unverified: "the drinking window of Jadis"
    },

    clos_marie: {
      id: "clos_marie",
      name: "Clos Marie",
      region: "languedoc",
      village: "Lauret, Pic Saint-Loup",
      appellations: ["pic_saint_loup"],
      type: "Domaine",
      farming: "Organic",
      founded: 1995,
      winemaker: "Christophe Peyrus and Françoise Julien",
      bio: "Christophe Peyrus and Françoise Julien founded Clos Marie in 1995 and helped to make Pic Saint-Loup known for reds with freshness as well as sun. They farm a little over 19 hectares organically. The range starts with L'Olivette and rises to Les Glorieuses, and there is also a white called Manon.",
      hectares: 19,
      price_tier: "€€",
      wines: [
        { name: "Pic Saint-Loup L'Olivette", grapes: ["Grenache", "Syrah", "Cinsault"], notes: "Black fruit, spices, wild herbs and black olive. It needs some air when young.", drinking: "Now–2035", price: "€23.90 (2023 vintage)" },
        { name: "Pic Saint-Loup Simon", grapes: ["Grenache 45%", "Syrah 45%", "Mourvèdre 10%"], notes: "Ripe, almost candied fruit, smoke and cocoa. Powerful and balanced, with a long finish.", drinking: "Now–2035", price: "€36.90 (2022 vintage)" }
      ],
      sources: [
        { name: "Mundovin, estate", url: "https://mundovin.com/fr/409_clos-marie" },
        { name: "Mundovin, L'Olivette", url: "https://mundovin.com/fr/clos-marie/46462-l-olivette-2023-pic-saint-loup-clos-marie" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/domaine-clos-marie-languedoc-pic-saint-loup-cuvee-simon-2022.html" }
      ],
      unverified: "the estate's role in the reputation of Pic Saint-Loup and the drinking window of Simon"
    },

    cal_demoura: {
      id: "cal_demoura",
      name: "Mas Cal Demoura",
      region: "languedoc",
      village: "Jonquières, Terrasses du Larzac",
      appellations: ["terrasses_du_larzac"],
      type: "Domaine",
      farming: "Organic",
      founded: "1970 or the early 1990s, sources differ",
      winemaker: "Isabelle and Vincent Goumard",
      bio: "Jean-Pierre Jullien, the father of Olivier Jullien of Mas Jullien, created this estate in the same village. Isabelle and Vincent Goumard took it over in 2004, and Olivier helped them to get started. The 16 hectares have been certified organic since 2010 and are now farmed biodynamically. Most reds blend the classic grapes of the Languedoc, and they are best kept for two to four years before opening.",
      hectares: 16,
      price_tier: "€€",
      wines: [
        { name: "Terrasses du Larzac Terre de Jonquières", grapes: ["Blend of Languedoc varieties"], notes: "Pure black fruit with a light scent of rose.", drinking: "2027–2033", price: "€26.90 (2023 vintage)" },
        { name: "Terrasses du Larzac Les Combariolles", grapes: ["Syrah", "Grenache", "Mourvèdre", "Carignan"], notes: "Red fruit, thyme, pepper and dried flowers, with silky tannins and fresh acidity.", drinking: "Now–2034", price: "€37.50–39.70 (2021 vintage)" }
      ],
      sources: [
        { name: "Mundovin", url: "https://mundovin.com/fr/422_mas-cal-demoura" },
        { name: "Millésima", url: "https://www.millesima.com/mas-cal-demoura-les-combariolles-2021.html" },
        { name: "Oenovinia", url: "https://www.oenovinia.com/389_domaine-mas-cal-demoura" }
      ],
      unverified: "the last year of both drinking windows"
    },

    tissot: {
      id: "tissot",
      name: "Domaine André et Mireille Tissot",
      region: "jura",
      village: "Montigny-lès-Arsures, Arbois",
      appellations: ["arbois", "cotes_du_jura", "chateau_chalon", "cremant_du_jura", "macvin", "vin_jaune"],
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1962,
      winemaker: "Stéphane and Bénédicte Tissot",
      bio: "André and Mireille Tissot founded the estate in 1962. Their son Stéphane joined in the 1990s after working in Australia, South Africa and Burgundy, and most people now know the wines under his name. He converted the vineyard to organic farming in 1999 and to biodynamics in 2004. He makes more than 30 different wines, many of them from a single plot, from crisp Chardonnay and light reds to Vin Jaune, the nutty speciality of the Jura that ages for years under a layer of yeast.",
      hectares: "46 to 50",
      price_tier: "€€€",
      wines: [
        { name: "Arbois Chardonnay Les Bruyères", grapes: ["Chardonnay 100%"], notes: "Yellow plum, peach, candied lemon and hazelnut with a smoky, chalky note. Full, tense and long.", drinking: "Now–2035", price: "€51–54 (2022 vintage)" },
        { name: "Arbois Trousseau Singulier", grapes: ["Trousseau 100%"], notes: "Sour cherry, cherries in brandy and spice, generous with fine, ripe tannins.", drinking: "Now–2033", price: "€36 (2023 vintage)" }
      ],
      sources: [
        { name: "Mundovin", url: "https://mundovin.com/en/597-domaine-andre-et-mireille-tissot" },
        { name: "Nasti", url: "https://www.nasti.vin/domaines/andre-et-mireille-tissot/" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/domaine-stephane-tissot-arbois-chardonnay-les-bruyeres-2022.html" },
        { name: "Walter Wine", url: "https://walter-wine.com/tissot-stephane/1490-stephane-tissot-les-bruyeres-2022.html" },
        { name: "Cave du Moros", url: "https://www.cavedumoros.com/produit/arbois-stephane-tissot-trousseau-singulier-2023" }
      ],
      unverified: "the last year for Les Bruyères, where two shops give 2032 and 2043"
    },

    renardiere: {
      id: "renardiere",
      name: "Domaine de la Renardière",
      region: "jura",
      village: "Pupillin, Arbois",
      appellations: ["arbois", "cremant_du_jura", "macvin", "vin_jaune", "vin_de_paille"],
      type: "Domaine",
      farming: "Organic",
      founded: 1990,
      winemaker: "Jean-Michel Petit and his son Léo",
      bio: "Jean-Michel Petit started in 1990 with 2 hectares from his family and now works with his son Léo. Their vines grow around Pupillin on slopes of clay and limestone that face south and southeast. The estate is certified organic and also uses some biodynamic preparations. It grows all five grapes of the Jura. The wines ferment with native yeasts, with little or no added sulphur.",
      hectares: "6.5 to 7",
      price_tier: "€€",
      wines: [
        { name: "Arbois Pupillin Ploussard", grapes: ["Ploussard (Poulsard) 100%"], notes: "Light red with wild red berries and spice, well balanced.", drinking: "Now–2028", price: "€23.90 (2021 vintage)" },
        { name: "Arbois Pupillin Jurassique", grapes: ["Chardonnay 100%"], notes: "Dried fruit and orange peel with a salty, chalky side. Very lively.", drinking: "Now–2031", price: "€34 (2023 vintage)" }
      ],
      sources: [
        { name: "Par Amour du Vin", url: "https://www.paramourduvin.com/vignerons/domaine-de-la-renardiere-114" },
        { name: "Gallienoteca", url: "https://www.gallienoteca.com/en/6114-arbois-pupillin-jurassique-domaine-de-la-renardiere-2023.html" }
      ],
      unverified: "the drinking windows"
    },

    ardoisieres: {
      id: "ardoisieres",
      name: "Domaine des Ardoisières",
      region: "jura",
      village: "Fréterive and Cevins, Savoie",
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1998,
      winemaker: "Brice Omont",
      bio: "In 1998 Michel Grisard replanted the abandoned steep hillside of Cevins in Savoie. Brice Omont now runs the estate. The name comes from the French word for slate quarries, and the terraces of schist are so steep that much of the work is done by hand or with horses. The wines do not carry the Savoie appellation and are sold as IGP Vin des Allobroges. The names come from soils and minerals, such as Argile (clay) and Améthyste. Sources give 15 to 24 hectares.",
      hectares: "15 to 24",
      price_tier: "€€€",
      wines: [
        { name: "Argile Blanc", grapes: ["Jacquère 40%", "Chardonnay 40%", "Mondeuse Blanche 20%"], notes: "Pear, white peach, green almond and wet stone. Dry and salty.", drinking: "Now–2029", price: "€23–24 (2024 vintage)" },
        { name: "Améthyste", grapes: ["Persan 60%", "Mondeuse 40%"], notes: "The top red. Dark fruit and spice with a firm structure.", drinking: "Now–2032", price: "€65 (2022 vintage)" }
      ],
      sources: [
        { name: "Grands Bourgognes", url: "https://grandsbourgognes.com/en/wine-estates/savoie-et-bugey/domaine-des-ardoisieres-217" },
        { name: "1jour1vin", url: "https://www.1jour1vin.com/fr/guide-achat-vin/savoie/vins-igp-vin-des-allobroges/ardoisieres/26204-vin-rouge-amethyste-domaine-des-ardoisieres-2022" },
        { name: "Uncorked", url: "https://uncorked.fr/2026/06/06/domaine-des-ardoisieres-argile-blanc-2024/" }
      ],
      unverified: "the drinking window of the Argile"
    },

    dupasquier: {
      id: "dupasquier",
      name: "Domaine Dupasquier",
      region: "jura",
      village: "Jongieux, Savoie",
      appellations: ["vin_de_savoie", "roussette_de_savoie"],
      type: "Domaine",
      farming: "HVE environmental label",
      founded: "five generations ago",
      winemaker: "David and Véronique Dupasquier",
      bio: "David Dupasquier and his sister Véronique are the fifth generation on this family estate near the Rhône in western Savoie. Their father Noël still helps. The wines age for about a year on their lees, often in large oak vats, and then rest in the cellar for at least another year before they are sold. The best known one comes from Marestel, a very steep slope that has to be worked by hand. HVE is a French label for environmental standards on farms.",
      hectares: 15,
      price_tier: "€",
      wines: [
        { name: "Roussette de Savoie Marestel", grapes: ["Altesse 100%"], notes: "Pear, yellow fruit and honey, round and well balanced. Known for ageing very well.", drinking: "Now–2033", price: "€19–21.50 (2021 vintage)" },
        { name: "Savoie Mondeuse", grapes: ["Mondeuse 100%"], notes: "Red berries, pepper and flowers. Mulberry and cherry come with age.", drinking: "Now–2029", price: "€13–15.40 (2019 vintage)" }
      ],
      sources: [
        { name: "Sélection Massale", url: "https://www.selectionmassale.com/domaine-dupasquier.html" },
        { name: "Alpvins", url: "https://alpvins.fr/collections/vins-domaine-dupasquier" },
        { name: "Maison Lemaitre", url: "https://www.maisonlemaitre.fr/vins/blancs/secs/savoie-roussette-de-marestel-2020-2/" },
        { name: "Special Wine", url: "https://www.special-wine.com/fr/savoie/417-roussette-de-savoie-marestel-altesse-domaine-dupasquier-2021.html" },
        { name: "Vinothèque de Bordeaux", url: "https://vinotheque-bordeaux.com/nos-regions/9361-81849-domaine-dupasquier-mondeuse.html" },
        { name: "Wineck", url: "https://wineck.fr/brands/domaine-dupasquier/" }
      ],
      unverified: "the drinking windows"
    },

    antoine_marie_arena: {
      id: "antoine_marie_arena",
      name: "Domaine Antoine-Marie Arena",
      region: "corsica",
      village: "Patrimonio",
      type: "Domaine",
      farming: "Organic",
      founded: 2014,
      winemaker: "Antoine-Marie Arena",
      appellations: ["patrimonio"],
      bio: "The Arena family has farmed in Patrimonio since the 18th century, and Antoine Arena made its name one of the best known in Corsica. In 2014 the vineyard was divided. The sons Antoine-Marie and Jean-Baptiste now each bottle their own wines, and their parents kept about 4 hectares. Antoine-Marie had run the family cellar since 2004. He farms the limestone slopes of Carco and Hauts de Carco without chemical treatments and extracts his reds gently.",
      hectares: "6 to 7",
      price_tier: "€€",
      wines: [
        { name: "Patrimonio Carco Rouge", grapes: ["Niellucciu 100%"], notes: "Dark fruit and aromatic herbs. Fresh and fine, with clear tannins that soften with some age.", drinking: "2027–2036", price: "€33 (2023 vintage)" },
        { name: "Patrimonio Hauts de Carco Blanc", grapes: ["Vermentinu 100%"], notes: "Ripe white fruit and a light chalky note. Taut and round at once, with a salty finish. Keeps longer than most whites of the area.", drinking: "Now–2034", price: "€35–37 (2024 vintage)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.net/antoine-marie-arena-la-releve-de-patrimonio" },
        { name: "iDealwine shop", url: "https://www.idealwine.com/en/buy-a-wine/2682613-1-bottle-Patrimonio-Carco-Antoine-Marie-Arena-2023-Red" },
        { name: "Les Passionnés du Vin", url: "https://www.lespassionnesduvin.com/antoine-marie-arena-patrimonio-hauts-de-carco-blanc-2024.html" },
        { name: "La Compagnie des Bonnes Bouteilles", url: "https://lacompagniedesbonnesbouteilles.fr/produit/vin-blanc-antoine-marie-arena-patrimonio-haut-de-carco-blanc-2024-75cl/" },
        { name: "Le Vin dans les Voiles", url: "https://levindanslesvoiles.com/products/hauts-de-carco-domaine-antoine-marie-arena" }
      ],
      unverified: "the opening year of the red"
    },

    alzipratu: {
      id: "alzipratu",
      name: "Domaine d'Alzipratu",
      region: "corsica",
      village: "Zilia, Balagne",
      type: "Domaine",
      farming: "Organic",
      founded: "1960s",
      winemaker: "Pierre Acquaviva",
      appellations: ["corse_calvi"],
      bio: "Baron Henry Louis de La Grange created this estate in the hills behind Calvi in the 1960s. Maurice Acquaviva ran it from 1992, his family took it over in 1996, and Pierre Acquaviva leads it today with his wife Cecilia. The vines grow on granite sand between the sea and mountains of almost 2,000 metres. Fiumeseccu is the fresh, simple range and Pumonte the more serious one. Both come in red, white and rosé.",
      hectares: 40,
      price_tier: "€€",
      wines: [
        { name: "Corse Calvi Fiumeseccu Rouge", grapes: ["Niellucciu", "Sciaccarellu", "Grenache", "Syrah"], notes: "Red fruit, crisp and juicy, with a light peppery finish.", drinking: "Now–2030", price: "€17–20 (2025 vintage)" },
        { name: "Corse Calvi Pumonte Rouge", grapes: ["Mainly Sciaccarellu and Niellucciu"], notes: "Blackberry, blueberry, liquorice, leather and dried herbs. Dense, with velvety tannins.", drinking: "Now–2030", price: "€28 (2023 vintage)" }
      ],
      sources: [
        { name: "Infinivin", url: "https://www.infinivin.com/en/domaines/domaine-d-alzipratu-228" },
        { name: "Infinivin, Fiumeseccu", url: "https://www.infinivin.com/en/alzipratu-fiumeseccu-corse-calvi-red-wine-3772.html" },
        { name: "Comptoir des Millésimes", url: "https://www.comptoirdesmillesimes.com/domaine-alzipratu/pumonte-rouge-2023-domaine-alzipratu.html" },
        { name: "Visit Corsica", url: "https://www.visit-corsica.com/fr/Mon-sejour/Producteurs-et-degustation/Toutes-les-productions/DOMAINE-ALZIPRATU" }
      ],
      unverified: "the drinking window of the Pumonte"
    },

    vaccelli: {
      id: "vaccelli",
      name: "Domaine de Vaccelli",
      region: "corsica",
      village: "Cognocoli-Monticchi, Ajaccio",
      type: "Domaine",
      farming: "Organic",
      founded: 1962,
      winemaker: "Gérard Courrèges",
      appellations: ["ajaccio"],
      bio: "Roger Courrèges, a winegrower from Algeria, bought this land in the Taravo valley in 1962. His grandchildren Gérard and Nathalie have run it since 2000. It has been farmed organically since 2008 and certified since 2019. The vines stand on sandy granite a few kilometres from the sea, and Sciaccarellu gives about 80% of the reds. The oldest vines of the Granit plot were planted in 1973. The single plot wines are made in small amounts and have become expensive.",
      hectares: 20.5,
      price_tier: "€€€",
      wines: [
        { name: "Ajaccio Unu Rouge", grapes: ["Sciaccarellu 100%"], notes: "Light and airy: fresh red berries, sour cherry, mild spice and a hint of wild herbs. Soft tannins.", drinking: "Now–2031", price: "€22–24 (2024 vintage)" },
        { name: "Ajaccio Granit Rouge", grapes: ["Sciaccarellu"], notes: "Blood orange and black fruit, with a slight touch of vanilla from the oak. Dense and complex.", drinking: "Now–2033", price: "€80–90 estimate at auction (2022 vintage)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.net/domaine-vaccelli-licone-corse/" },
        { name: "iDealwine auctions", url: "https://www.idealwine.com/en/buy-a-wine/2675146-1-bottle-Ajaccio-Granit-Vaccelli-2022-Red" },
        { name: "Vins et Millésimes", url: "https://www.vinsetmillesimes.com/en/9630-vaccelli" },
        { name: "Clos des Millésimes", url: "https://www.closdesmillesimes.com/corse-domaine-de-vaccelli-unu-rouge-2024.html" },
        { name: "Mon Caviste", url: "https://www.moncaviste.fr/produit/domaine-vaccelli-ajaccio-rouge-unu-2024/" }
      ]
    },

    abbatucci: {
      id: "abbatucci",
      name: "Domaine Comte Abbatucci",
      region: "corsica",
      village: "Casalabriva, Taravo valley",
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1950,
      winemaker: "Jean-Charles Abbatucci",
      appellations: [],
      bio: "In the 1960s Antoine Abbatucci collected cuttings of old Corsican grapes from abandoned village vineyards and planted them on a single plot, which saved many of them. His son Jean-Charles grafted these varieties onto the estate's vines and has farmed biodynamically since 2000. Sheep graze between the rows in winter. The estate lies within the Ajaccio area, but he disagrees with the rules of the appellation and sells all his wines as Vin de France.",
      hectares: "18 to 21",
      price_tier: "€€€",
      wines: [
        { name: "Faustine Rouge", grapes: ["Sciaccarellu 70%", "Niellucciu 30%"], notes: "Black fruit, wild berries, spice and pepper, with the scent of the maquis. Round and long.", drinking: "Now–2034", price: "€28–29 (2024 vintage)" },
        { name: "Ministre Impérial", grapes: ["Sciaccarellu", "Niellucciu", "Morescola", "Morescono", "Montanaccia", "Carcaghjolu Neru", "Aleatico"], notes: "Redcurrant, blackcurrant, myrtle and a subtle hint of oak. Fine tannins and a long finish.", drinking: "2028–2033", price: "€70 (2023 vintage)" }
      ],
      sources: [
        { name: "Vintage and Vine", url: "https://vintageandvine.com/domaine-comte-abbatucci" },
        { name: "Vinatis", url: "https://www.vinatis.com/maisons/domaine-comte-abbatucci" },
        { name: "Clos des Millésimes", url: "https://closdesmillesimes.com/35267-clos-des-millesimes-domaine-abbatucci---faustine-rouge-2024.html" },
        { name: "Les Grappes, Faustine", url: "https://www.lesgrappes.com/en/collections/nos-vins/products/corse-domaineconteabbatucci-faustine-rouge-2024" },
        { name: "Les Grappes, Ministre Impérial", url: "https://www.lesgrappes.com/en/products/corse-domaineconteabbatucci-ministreimperial-rouge-2023" }
      ]
    },

    canarelli: {
      id: "canarelli",
      name: "Clos Canarelli",
      region: "corsica",
      village: "Figari",
      type: "Domaine",
      farming: "Biodynamic",
      founded: 1993,
      winemaker: "Yves Canarelli",
      appellations: ["corse_figari"],
      bio: "Yves Canarelli took over the family vines in 1993 and brought attention to Figari, at the southern tip of the island. The estate has been certified organic since 2002 and has worked biodynamically since 2006. He replanted local grapes such as Biancu Gentile, Carcaghjolu Neru and Minustellu, and also farms limestone soil near Bonifacio and an old plot of ungrafted vines. The wines ferment with native yeasts, and some of them do so in clay amphorae.",
      hectares: "32 to 40",
      price_tier: "€€€",
      wines: [
        { name: "Corse Figari Rouge", grapes: ["Niellucciu 80%", "Sciaccarellu, Carcaghjolu Neru and Syrah 20%"], notes: "Black fruit with smoky, wild notes. Fine tannins and a long finish.", drinking: "Now–2034", price: "€29–35 (2023 vintage)" },
        { name: "Amphora Blanc", grapes: ["Vermentinu 100%"], notes: "Lime, wild herbs and the scent of the maquis. Powerful but balanced, with a salty finish.", drinking: "Now–2030", price: "€54 (2024 vintage)" }
      ],
      sources: [
        { name: "Vins et Millésimes", url: "https://www.vinsetmillesimes.com/en/7581-clos-canarelli" },
        { name: "Comptoir des Millésimes", url: "https://www.comptoirdesmillesimes.com/clos-canarelli/corse-figari-rouge-2023-clos-canarelli.html" },
        { name: "iDealwine", url: "https://www.idealwine.com/en/buy-a-wine/2670139-1-bottle-Figari-Clos-Canarelli-2023-Red" },
        { name: "Les Passionnés du Vin", url: "https://en.lespassionnesduvin.com/clos-canarelli-amphora-blanc-2024.html" },
        { name: "Cavissima", url: "https://www.cavissima.com/en/collections/corse-clos-canarelli" }
      ],
      unverified: "the drinking window of the white, on which shops differ"
    },

    clos_venturi: {
      id: "clos_venturi",
      name: "Clos Venturi",
      region: "corsica",
      village: "Piedigriggio, central Corsica",
      type: "Domaine",
      farming: "Biodynamic",
      founded: 2005,
      winemaker: "Jean-Marc and Manu Venturi",
      appellations: ["vin_de_corse"],
      bio: "Most Corsican vineyards lie near the coast. Clos Venturi and its sister estate Domaine Vico are in the mountainous centre of the island, with vines between 300 and 500 metres. Jean-Marc Venturi and his son Manu created Clos Venturi in 2005 from the best plots of Vico, which dates from 1901. Horses and sheep help in the vineyard, everything is picked by hand, and the estate has been certified biodynamic since 2020.",
      hectares: 28,
      price_tier: "€€",
      wines: [
        { name: "Corse 1769 Blanc", grapes: ["Mainly Vermentinu"], notes: "The entry white. Fresh, fruity and crisp.", drinking: "Now–2028", price: "€22 (2023 vintage)" },
        { name: "Corse Clos Venturi Rouge", grapes: ["Sciaccarellu", "Niellucciu", "Syrah"], notes: "Black fruit and fine spice, with the structure to age.", drinking: "Now–2034", price: "€32 (2023 vintage)" }
      ],
      sources: [
        { name: "iDealwine", url: "https://www.idealwine.net/le-clos-venturi-cap-sur-les-hauteurs-corsessi-ce-domaine-est-le-plus-eleve-en-altitude-il-est-aussi-le-plus-recent-de-toute-lile-de-beaute-cap-sur-la-corse/" },
        { name: "iDealwine shop", url: "https://www.idealwine.com/en/buy-a-wine/2742378-1-bottle-Vin-de-Corse-Clos-Venturi-2023-Red" },
        { name: "Vins et Millésimes", url: "https://www.vinsetmillesimes.com/en/9628-clos-venturi" },
        { name: "Vente à la Propriété", url: "https://www.ventealapropriete.com/en/vente/ficheproduit/CLV0010" }
      ],
      unverified: "the drinking window of the white"
    }
  },

  // ─── GRAPES ─────────────────────────────────────────────────────────────────
  grapes: {

    chardonnay: {
      id: "chardonnay",
      name: "Chardonnay",
      color: "white",
      origin: "Burgundy, France",
      parent_grapes: ["Pinot Noir", "Gouais Blanc"],
      synonyms: ["Beaunois (Chablis)", "Morillon (Austria)", "Pinot Chardonnay (misnomer)"],
      character: "Chardonnay is among the world's most planted white grapes, and the most malleable. In cool climates (Chablis, Champagne) it produces razor-sharp acidity, saline minerality, and green apple. In temperate climates (Côte de Beaune) it adds texture, hazelnut, and cream. Oak amplifies its natural affinity for butter and vanilla. Its neutrality makes it a vehicle for terroir above almost any other grape.",
      food_affinities: ["Lobster", "Roast chicken with cream sauce", "Veal", "Ripe soft cheeses", "Risotto", "Scallops", "Pasta with truffle"],
      global_presence: "Burgundy (France), Champagne (France), Chablis (France), California, Australia (Yarra Valley, Adelaide Hills), Burgundy-style in New Zealand, South Africa, Chile",
      regional_expression: {
        "Chablis": "Unoaked, pure Kimmeridgian limestone mineral character. Saline, oyster shell, green apple. Austere.",
        "Côte de Beaune (Meursault, Puligny)": "Textured, hazelnut, butter, white flowers, subtle oak. The benchmark oaked style.",
        "Champagne": "High acid, lean, serves as the backbone of blanc de blancs. Chalk-driven, citrus, biscuit.",
        "Mâconnais": "Lighter, floral, approachable. Less mineral than the Côte d'Or.",
        "California": "Riper, more tropical (pineapple, mango), often heavy oak. Very different from Burgundy.",
        "Chablis premier/grand cru": "Develops extraordinary complexity: petrol, honey, lanolin with age."
      }
    },

    pinot_noir: {
      id: "pinot_noir",
      name: "Pinot Noir",
      color: "red",
      origin: "Burgundy, France",
      parent_grapes: ["Pinot (ancient Burgundian variety)"],
      synonyms: ["Spätburgunder (Germany)", "Blauburgunder (Austria, Switzerland)", "Pinot Nero (Italy)"],
      character: "Pinot Noir is the most translucent, fragile, and site-sensitive of all red grapes. Its thin skin produces light-coloured wines that reflect their terroir with exceptional fidelity. At its best it expresses red fruit (cherry, raspberry, strawberry), earth (forest floor, truffle), and a silky, weightless texture that no other grape can replicate. Impossible to hide behind winemaking — it either speaks of its place, or it doesn't.",
      food_affinities: ["Duck", "Salmon", "Mushrooms", "Roast chicken", "Lamb", "Tuna", "Aged goat cheese"],
      global_presence: "Burgundy (France), Champagne (France), Alsace (France), Oregon, California (Sonoma Coast, Santa Barbara), New Zealand (Central Otago, Martinborough), Germany (Baden), Australia (Yarra Valley)",
      regional_expression: {
        "Côte de Nuits (Gevrey, Chambolle, Vosne)": "The benchmark. Earth, truffle, violets, silky tannin. Profound longevity.",
        "Côte de Beaune (Pommard, Volnay)": "Fuller (Pommard) or more delicate (Volnay). Red fruit, floral, slightly more accessible.",
        "Champagne": "Used in Blanc de Noirs and rosé; high acid, red fruit, structure.",
        "Alsace": "Light, often pale, cherry and spice. Rarely serious.",
        "Oregon (Willamette Valley)": "Earthy, Burgundian in style, more affordable. Raspberry, forest floor.",
        "New Zealand (Central Otago)": "Pure, intense red fruit. Less earth than Burgundy but exceptional varietal clarity."
      }
    },

    riesling: {
      id: "riesling",
      name: "Riesling",
      color: "white",
      origin: "Rhine Valley, Germany",
      synonyms: ["Renski Rizling (Slovenia)", "Rajnski Rizling (Croatia)", "Rhine Riesling (Australia)"],
      character: "Germany's greatest grape, and one of the world's noblest. Riesling is defined by its extraordinary acidity — which enables wines to age for 50+ years — and its expression of terroir and climate. In cool sites it produces electric citrus and slate minerality. In warmer years, rich stone fruit and petrol (TDN) emerge with age. It can be bone dry, off-dry, or lusciously sweet, yet always retains a structural spine of acidity.",
      food_affinities: ["Smoked salmon", "Thai food", "Vietnamese cuisine", "Choucroute", "Munster cheese", "Pork", "Sushi", "Spiced dishes"],
      global_presence: "Alsace (France), Germany (Mosel, Rhine), Austria (Wachau, Kamptal), Australia (Clare Valley, Eden Valley), New York (Finger Lakes)",
      regional_expression: {
        "Alsace (dry)": "Powerful, textured, petrol and spice, some residual sugar. Less floral than Germany.",
        "Alsace Grand Cru": "Site-specific, profound mineral complexity. Can be very long-lived.",
        "Mosel (Germany)": "Delicate, slate minerality, low alcohol, pure citrus fruit. Quintessential Riesling.",
        "Rhine (Rheingau, Rheinhessen)": "Fuller than Mosel, apple and peach, more body.",
        "Clare Valley (Australia)": "Dry, lime juice, talc, petrol with age. Very different but excellent.",
        "Wachau (Austria)": "Dry, mineral, pear and stone fruit. Among the world's finest dry expressions."
      }
    },

    cabernet_sauvignon: {
      id: "cabernet_sauvignon",
      name: "Cabernet Sauvignon",
      color: "red",
      origin: "Bordeaux (cross of Cabernet Franc × Sauvignon Blanc)",
      synonyms: ["Bouchet (some Bordeaux)", "Sauvignon Rouge"],
      character: "The world's most planted red grape. Thick-skinned, small-berried, Cabernet Sauvignon gives deeply coloured, tannic wines with remarkable longevity. Cassis, blackcurrant, cedar, graphite, tobacco, dark chocolate — these are its registers. It needs warmth to ripen fully; in cool years it can be herbaceous (green pepper, bell pepper). It is the dominant grape of the Médoc's grand crus and California's finest Napa Valley wines.",
      food_affinities: ["Rack of lamb", "Côte de boeuf", "Venison", "Aged cheddar", "Dark chocolate", "Duck", "Truffle"],
      global_presence: "Bordeaux (France), California (Napa Valley), Chile (Colchagua, Maipo), Australia (Coonawarra, Margaret River), South Africa (Stellenbosch), Tuscany (Super Tuscans)",
      regional_expression: {
        "Pauillac (Bordeaux)": "The noble expression: blackcurrant, cedar, graphite, extraordinary longevity. Latour, Mouton, Lafite.",
        "Margaux": "More feminine than Pauillac. Violets, cassis, silky tannin.",
        "Napa Valley (California)": "Rich, opulent, dark fruit, often higher alcohol. More accessible young than Bordeaux.",
        "Coonawarra (Australia)": "Eucalyptus, mint, blackcurrant. Distinctive 'Terra Rossa' red soil character.",
        "Colchagua (Chile)": "Ripe, fruit-forward, plum and cassis. Excellent value."
      }
    },

    syrah: {
      id: "syrah",
      name: "Syrah / Shiraz",
      color: "red",
      origin: "Northern Rhône Valley, France (Hermitage hill)",
      synonyms: ["Shiraz (Australia, South Africa, sometimes elsewhere)", "Sirac", "Serine (old Côte-Rôtie name)"],
      character: "Syrah is a shape-shifter. In the cool granite of Northern Rhône it produces dark, peppery, violet-scented wines of extraordinary complexity — often lean, austere, needing decades. In warm climates (Southern Rhône, Australia) it becomes plush, jammy, chocolatey. The white pepper note (from rotundone, a compound) is Syrah's signature in cool climates. Olive, smoked meat, and truffle emerge with age.",
      food_affinities: ["Grilled lamb", "Venison", "Cassoulet", "Tapenade", "Truffle dishes", "Wild boar", "Aged hard cheese"],
      global_presence: "Northern Rhône (France), Southern Rhône (France), Languedoc, Australia (Barossa, Hunter Valley, Yarra Valley), Washington State, South Africa",
      regional_expression: {
        "Côte-Rôtie (N. Rhône)": "The pinnacle. Violet, smoked olive, white pepper, iron. Up to 20% Viognier blended in for fragrance.",
        "Hermitage (N. Rhône)": "More structured than Côte-Rôtie. Tar, blackberry, iron. Ages 30–50 years.",
        "Crozes-Hermitage": "More accessible, lighter. Good value expression of Northern Rhône character.",
        "Châteauneuf-du-Pape": "Minor role in blends. Contributes colour and spice.",
        "Barossa Valley (Australia)": "Opulent, full-bodied, dark fruit, chocolate, American oak vanilla. Long-lived.",
        "Yarra Valley (Australia)": "Cool-climate, peppery, more European in character."
      }
    },

    grenache: {
      id: "grenache",
      name: "Grenache / Garnacha",
      color: "red",
      origin: "Aragón, Spain (French adoption: Roussillon, 14th century)",
      synonyms: ["Garnacha (Spain)", "Cannonau (Sardinia)", "Grenache Noir"],
      character: "Grenache is the backbone of Southern France and Spain. High alcohol, low tannin, high pH (low acidity) — properties that demand blending partners for freshness. Yet in great terroirs (Châteauneuf, Priorat, Sardinia) it can stand alone with extraordinary concentration. Raspberry, garrigue, leather, and dried herbs are its signatures. Old vines (80–100+ years) produce complex, wine with the density to age magnificently.",
      food_affinities: ["Roast lamb", "Daube", "Boar stew", "Olives and tapas", "Grilled vegetables", "Charcuterie"],
      global_presence: "Southern Rhône (France), Languedoc-Roussillon (France), Spain (Priorat, Rioja), Sardinia (Cannonau), Australia (Barossa)",
      regional_expression: {
        "Châteauneuf-du-Pape": "Up to 18 varieties permitted, but Grenache dominates. Galets roulés stones. Rich, warm, spiced red fruit.",
        "Gigondas": "More tannic than CdP due to clay soils. Structured, serious.",
        "Priorat (Spain)": "Extreme terroir (llicorella slate). Concentrated, mineral, very high alcohol but structured.",
        "Barossa (Australia)": "Old vine (100+ years) Grenache: extraordinary concentration, dried plum, exotic spice.",
        "Sardinia (Cannonau)": "Claimed to be the same grape. Earthy, rustic, wild berry character."
      }
    },

    chenin_blanc: {
      id: "chenin_blanc",
      name: "Chenin Blanc",
      color: "white",
      origin: "Anjou, Loire Valley, France",
      synonyms: ["Pineau de la Loire", "Steen (South Africa)", "Vouvray (misnomer for the wine, not the grape)"],
      character: "France's most versatile white grape, capable of producing bone-dry mineral wines, off-dry food wines, and the richest sweet wines in the world — all with extraordinary acidity that allows 50–100 years of ageing. Quince, beeswax, lanolin, chamomile, and honey are its hallmarks. South Africa has arguably become Chenin's second home, where old vines produce superb values.",
      food_affinities: ["Salmon with cream sauce", "Scallops", "Asparagus", "Pork", "Ripe cheeses", "Foie gras (sweet styles)", "Asian cuisine"],
      global_presence: "Loire Valley (France: Vouvray, Savennières, Anjou), South Africa (Stellenbosch, Swartland), California (minor), Argentina (minor)",
      regional_expression: {
        "Vouvray (dry)": "Taut, quince, white flowers, lanolin. Needs 10+ years to show fully.",
        "Savennières": "The greatest dry Chenin. Austere, stony, honeyed complexity in age.",
        "Quarts de Chaume / Bonnezeaux (sweet)": "Botrytis-affected. Apricot jam, saffron, infinite acidity. Can age 50+ years.",
        "Anjou": "More commercial styles, off-dry. Also excellent dry Anjou Blanc from top producers.",
        "South Africa (Swartland)": "Rich, waxy, tropical with old vines. More body than Loire."
      }
    },

    gamay: {
      id: "gamay",
      name: "Gamay",
      color: "red",
      origin: "Burgundy (banned from the Côte d'Or by Philip the Bold in 1395)",
      synonyms: ["Gamay Noir à Jus Blanc", "Bourguignon Noir"],
      character: "Gamay found its spiritual home in Beaujolais after being expelled from Burgundy. Light in colour, low in tannin, high in freshness — it produces the most food-versatile red in France. Carbonic maceration (fermenting whole uncrushed berries) amplifies its characteristic red fruit, banana, and bubblegum character. But the serious Crus — made with less or no carbonic maceration — express granite terroir as complex earth, truffle, and dark cherry.",
      food_affinities: ["Charcuterie", "Roast chicken", "Grilled salmon", "Pizza", "Cheeseburger", "Mushroom dishes", "Goat cheese"],
      global_presence: "Beaujolais (France), Loire Valley (Touraine, Anjou), Switzerland (Valais), Savoie",
      regional_expression: {
        "Beaujolais Nouveau": "Carbonic maceration, light, fruity, cherry. Drink within months.",
        "Morgon": "Most serious Cru. Granite, blue stone and decomposed schist. Earth, kirsch, truffle. Ages 10–20 years.",
        "Moulin-à-Vent": "Manganese in soil. Most Burgundian Cru. Dark fruit, structure.",
        "Fleurie": "Most feminine Cru. Roses, raspberry, silky.",
        "Loire (Touraine Gamay)": "Fresh, lighter. Good for summer drinking."
      }
    },

    pinot_meunier: {
      id: "pinot_meunier", name: "Pinot Meunier", color: "red",
      origin: "Champagne, France",
      synonyms: ["Meunier", "Schwarzriesling (Germany)"],
      character: "The workhorse of Champagne, providing fruitiness and approachability to blends. Ripens earlier than Pinot Noir, making it more reliable in the cool Marne valley. Often underrated — in the hands of producers like Laherte it can shine as a varietal wine.",
      food_affinities: ["Champagne food pairings across styles"],
      global_presence: "Champagne (France), minor presence in Germany and Australia",
      regional_expression: { "Vallee de la Marne": "Fruity, early-drinking, red apple and brioche. Backbone of many NV blends." }
    },

    sauvignon_blanc: {
      id: "sauvignon_blanc", name: "Sauvignon Blanc", color: "white",
      origin: "Loire Valley / Bordeaux, France",
      synonyms: ["Fume Blanc (California)", "Muskat-Silvaner (Austria, obsolete)"],
      character: "One of France's most versatile white grapes — producing the minerally dry wines of Sancerre and Pouilly-Fume, the blended whites of Graves and Pessac-Leognan (with Semillon), and the world's most popular easy-drinking white in New Zealand. Signature aromas: cut grass, elderflower, gooseberry, and passion fruit in warmer climates.",
      food_affinities: ["Goat cheese", "Asparagus", "Seafood", "Sushi", "Thai food", "Light salads"],
      global_presence: "Loire Valley (Sancerre, Pouilly-Fume), Bordeaux (Graves), New Zealand (Marlborough), South Africa, Chile, California",
      regional_expression: {
        "Sancerre / Pouilly-Fume": "Mineral, flinty, citrus, and white flower. The classic benchmark.",
        "Graves / Pessac-Leognan": "Blended with Semillon. Richer, waxy, smoke, fig. Ages magnificently.",
        "Marlborough, NZ": "Intensely aromatic, passion fruit, cut grass. Clean and precise.",
        "South Africa (Stellenbosch)": "Fresh citrus, some tropical notes. Very good value."
      }
    },

    merlot: {
      id: "merlot", name: "Merlot", color: "red",
      origin: "Bordeaux, France",
      synonyms: ["Bigney (some old Bordeaux references)"],
      character: "The world's second most planted red wine grape after Cabernet Sauvignon, and Bordeaux's most important by volume. Merlot ripens early, producing softer tannins, higher alcohol, and plummy, approachable wines. On the clay soils of Pomerol and Saint-Emilion it reaches extraordinary complexity. At its best: plum, chocolate, mocha, and velvety texture.",
      food_affinities: ["Duck confit", "Lamb", "Mushroom risotto", "Soft-rind cheeses", "Beef stew", "Pasta with meat sauce"],
      global_presence: "Bordeaux Right Bank (France), California, Chile (Colchagua), Washington State, Italy (Super Tuscans)",
      regional_expression: {
        "Saint-Emilion": "Clay-limestone soils. Plummy, textured, accessible.",
        "Pomerol": "Clay soils. Extraordinary concentration — Petrus is 100% Merlot.",
        "California (Napa)": "Riper, jammy, more alcoholic than Bordeaux.",
        "Chile (Colchagua)": "Plum, dark chocolate, good value."
      }
    }

  },

  // ─── PAIRING DATA ───────────────────────────────────────────────────────────
  // Used by pairing mode: dish keywords → matching wine profiles
  pairings: [
    { dish: "oysters", tags: ["oysters", "seafood"], wines: [
      { region: "champagne", note: "Blanc de Blancs — classic. Chalk and brine echo each other." },
      { region: "loire", appellation: "Muscadet", note: "Textbook pairing. Saline, mineral, perfect weight." },
      { region: "burgundy", appellation: "Chablis", note: "Kimmeridgian limestone (fossilised oysters) mirrors the dish." },
      { region: "languedoc", appellation: "Picpoul de Pinet", note: "Local tradition — Bouzigues oysters with Picpoul." }
    ]},
    { dish: "foie gras", tags: ["foie gras", "liver"], wines: [
      { region: "bordeaux", appellation: "Sauternes", note: "The classic: botrytised sweetness cuts rich fat perfectly." },
      { region: "alsace", appellation: "Pinot Gris VT", note: "Off-dry, rich, spiced — sublime with cold foie gras." },
      { region: "sw", appellation: "Jurançon moelleux", note: "Gascony pairing: Jurançon with local foie gras." },
      { region: "champagne", note: "Rosé Champagne — unconventional but excellent." }
    ]},
    { dish: "roast lamb", tags: ["lamb", "agneau", "rack of lamb"], wines: [
      { region: "bordeaux", appellation: "Pauillac", note: "The canonical pairing. Cabernet's structure with lamb's richness." },
      { region: "rhone", appellation: "Gigondas", note: "Grenache and garrigue mirror the herbed lamb." },
      { region: "languedoc", appellation: "Pic Saint-Loup", note: "Syrah-Grenache with local herb-roasted lamb." },
      { region: "provence", appellation: "Bandol", note: "Mourvèdre loves lamb — the Provençal tradition." }
    ]},
    { dish: "steak", tags: ["steak", "beef", "boeuf", "côte de boeuf", "ribeye"], wines: [
      { region: "bordeaux", appellation: "Saint-Émilion", note: "Merlot's supple tannins match marbled beef." },
      { region: "rhone", appellation: "Hermitage", note: "Northern Rhône Syrah — earthy, structured, classic." },
      { region: "sw", appellation: "Cahors", note: "Malbec from its ancestral home. Earthy, structured, regional." }
    ]},
    { dish: "cheese board", tags: ["cheese", "fromage", "comté", "brie", "roquefort"], wines: [
      { region: "champagne", note: "Champagne handles most soft cheeses — acidity cuts fat." },
      { region: "jura", appellation: "Vin Jaune", note: "Comté with Vin Jaune — the region's own match. Transcendent." },
      { region: "burgundy", appellation: "Meursault", note: "Oaked Chardonnay with ripe bloomy rinds (Brie, Camembert)." },
      { region: "bordeaux", appellation: "Sauternes", note: "Sauternes + Roquefort: sweet meets salty/funky. A revelation." }
    ]},
    { dish: "fish", tags: ["fish", "poisson", "salmon", "sole", "turbot", "sea bass"], wines: [
      { region: "burgundy", appellation: "Chablis", note: "Unoaked Chardonnay — mineral and crisp, won't overpower." },
      { region: "loire", appellation: "Muscadet", note: "Atlantic fish with Atlantic wine. Textbook." },
      { region: "alsace", appellation: "Riesling", note: "Alsace Riesling's structure handles rich fish (salmon)." },
      { region: "champagne", note: "Blanc de Blancs — elegant, saline, works with everything from sea." }
    ]},
    { dish: "bouillabaisse", tags: ["bouillabaisse", "fish stew", "bourride"], wines: [
      { region: "provence", appellation: "Cassis blanc", note: "The traditional Marseille pairing — local dry white." },
      { region: "provence", note: "Provençal rosé — pale, dry, Mediterranean character." },
      { region: "languedoc", appellation: "Picpoul", note: "Citrusy, light, doesn't compete with complex saffron broth." }
    ]},
    { dish: "mushrooms", tags: ["mushrooms", "truffle", "morilles", "champignons"], wines: [
      { region: "burgundy", note: "Aged Pinot Noir — earthy forest floor notes echo mushrooms." },
      { region: "jura", note: "Vin Jaune with morilles à la crème — classic Jura dish." },
      { region: "rhone", appellation: "Hermitage", note: "Northern Rhône Syrah — truffle and earth notes natural match." }
    ]},
    { dish: "charcuterie", tags: ["charcuterie", "jambon", "saucisson", "rillettes", "pâté"], wines: [
      { region: "beaujolais", appellation: "Morgon", note: "The Lyonnais tradition: Beaujolais with charcuterie. Serve chilled." },
      { region: "loire", appellation: "Chinon", note: "Cabernet Franc's earthiness with pork charcuterie." },
      { region: "alsace", appellation: "Pinot Blanc", note: "Fresh, versatile, won't overshadow delicate flavours." }
    ]},
    { dish: "spicy food", tags: ["spicy", "curry", "thai", "vietnamese", "indian", "épicé"], wines: [
      { region: "alsace", appellation: "Gewurztraminer", note: "Aromatic intensity matches aromatic spice. Off-dry cuts heat." },
      { region: "alsace", appellation: "Riesling demi-sec", note: "Slight sweetness soothes chilli heat. Classic pairing." },
      { region: "loire", appellation: "Vouvray demi-sec", note: "Chenin Blanc's texture and sweetness handle spice well." }
    ]}
  ]
};

// ─── WINE VOCABULARY ────────────────────────────────────────────────────────
// Tiered tasting vocabulary, English + French, for the vocabulary tab and
// (future) sommelier quiz. Tiers are additive: Aficionado includes Amateur,
// Expert includes both. Referenced by stable term id for the quiz.
const VOCABULARY = {

  categories: {
    appearance: { en: "Appearance", fr: "Robe" },
    nose:       { en: "Nose",       fr: "Nez" },
    palate:     { en: "Palate & structure", fr: "Bouche et structure" },
    finish:     { en: "Finish",     fr: "Finale" }
  },

  tiers: {
    amateur:    { en: "Amateur",    fr: "Amateur",         order: 1, en_desc: "Everyday words. No training required.", fr_desc: "Des mots simples, accessibles sans formation." },
    aficionado: { en: "Aficionado", fr: "Amateur éclairé",  order: 2, en_desc: "Structural and varietal vocabulary a serious enthusiast reaches for.", fr_desc: "Un vocabulaire structurel et variétal, celui d'un amateur avéré." },
    expert:     { en: "Expert",     fr: "Expert",           order: 3, en_desc: "Sommelier level analysis: precise, technical, terroir aware.", fr_desc: "Une analyse de niveau sommelier : précise, technique, consciente du terroir." }
  },

  terms: {

    // Appearance
    vocab_appearance_intensity: { id: "vocab_appearance_intensity", category: "appearance", tier: "amateur",
      en: { term: "Pale, medium, deep", def: "How much colour the wine shows against a white background. A rough guide to concentration." },
      fr: { term: "Pâle, moyen, soutenu", def: "L'intensité de la couleur observée sur fond blanc. Un indicateur approximatif de la concentration." } },
    vocab_appearance_clarity: { id: "vocab_appearance_clarity", category: "appearance", tier: "amateur",
      en: { term: "Clear or hazy", def: "Whether the wine looks bright and clean in the glass, or cloudy. Haze can be a fault or, in some natural wines, an intentional choice." },
      fr: { term: "Limpide ou trouble", def: "Si le vin paraît brillant et net dans le verre, ou trouble. Le trouble peut être un défaut ou, dans certains vins nature, un choix assumé." } },
    vocab_appearance_hue: { id: "vocab_appearance_hue", category: "appearance", tier: "amateur",
      en: { term: "Ruby, garnet, gold, straw, pink", def: "The basic colour family the wine falls into. A starting point before getting more precise." },
      fr: { term: "Rubis, grenat, or, paille, rose", def: "La famille de couleur générale du vin. Un point de départ avant d'être plus précis." } },
    vocab_appearance_legs: { id: "vocab_appearance_legs", category: "appearance", tier: "amateur",
      en: { term: "Legs / tears", def: "The streaks that run down the glass after swirling. Say more about alcohol and sugar content than about quality." },
      fr: { term: "Jambes / larmes", def: "Les coulures qui descendent le long du verre après avoir fait tourner le vin. Elles renseignent surtout sur la teneur en alcool et en sucre, pas sur la qualité." } },
    vocab_appearance_rim: { id: "vocab_appearance_rim", category: "appearance", tier: "aficionado",
      en: { term: "Rim variation", def: "The colour change at the edge of the wine in the glass, compared to its core. A wide, pale rim on a red often signals age." },
      fr: { term: "Disque (ou ménisque)", def: "Le changement de couleur au bord du vin dans le verre, comparé à son cœur. Un large disque pâle sur un rouge signale souvent l'âge." } },
    vocab_appearance_core: { id: "vocab_appearance_core", category: "appearance", tier: "aficionado",
      en: { term: "Core colour", def: "The deepest colour at the centre of the glass. Comparing it with the rim gives a quick read on age and concentration." },
      fr: { term: "Cœur (couleur au centre)", def: "La couleur la plus dense au centre du verre. La comparer au disque donne une lecture rapide de l'âge et de la concentration." } },
    vocab_appearance_bead: { id: "vocab_appearance_bead", category: "appearance", tier: "aficionado",
      en: { term: "Bead", def: "In sparkling wine, the size and persistence of the bubbles. Fine, long lasting bubbles generally indicate a longer time on lees." },
      fr: { term: "Perlage", def: "Dans un vin effervescent, la taille et la persistance des bulles. Des bulles fines et durables indiquent en général un élevage plus long sur lies." } },
    vocab_appearance_deposit: { id: "vocab_appearance_deposit", category: "appearance", tier: "aficionado",
      en: { term: "Deposit / sediment", def: "Solid particles settled in the bottle, natural in aged or unfined wines. Not a fault, though it changes how you decant and pour." },
      fr: { term: "Dépôt", def: "Des particules solides déposées dans la bouteille, naturelles dans les vins âgés ou non collés. Ce n'est pas un défaut, mais cela change la façon de décanter et de servir." } },
    vocab_appearance_bricking: { id: "vocab_appearance_bricking", category: "appearance", tier: "expert",
      en: { term: "Bricking", def: "An orange or brick tinge replacing a red's youthful purple, caused by pigment change with age." },
      fr: { term: "Tuilé", def: "Une teinte orangée ou brique qui remplace le violet de jeunesse d'un rouge, due à l'évolution des pigments avec l'âge." } },
    vocab_appearance_onionskin: { id: "vocab_appearance_onionskin", category: "appearance", tier: "expert",
      en: { term: "Onion skin", def: "A pale copper or amber tinge seen in some aged rosés and lightly oxidative whites. A precise, recognised descriptor rather than a criticism." },
      fr: { term: "Pelure d'oignon", def: "Une teinte cuivrée ou ambrée pâle observée dans certains rosés âgés et blancs légèrement oxydatifs. Un descripteur précis et reconnu, non un jugement négatif." } },
    vocab_appearance_robe_precision: { id: "vocab_appearance_robe_precision", category: "appearance", tier: "expert",
      en: { term: "Grenat / pourpre", def: "Precise professional colour terms for red wine, distinguishing garnet (grenat) from the more blue toned purple (pourpre) of a very young wine." },
      fr: { term: "Grenat / pourpre", def: "Des termes de couleur professionnels et précis pour le vin rouge, distinguant le grenat du pourpre plus bleuté d'un vin très jeune." } },
    vocab_appearance_limpidity: { id: "vocab_appearance_limpidity", category: "appearance", tier: "expert",
      en: { term: "Limpidity", def: "A finer grade of clarity assessment used in formal tasting, judging brilliance rather than simply clear versus hazy." },
      fr: { term: "Limpidité", def: "Une évaluation plus fine de la clarté utilisée en dégustation formelle, jugeant la brillance plutôt que la simple opposition limpide/trouble." } },

    // Nose
    vocab_nose_fruit: { id: "vocab_nose_fruit", category: "nose", tier: "amateur",
      en: { term: "Fruity", def: "Aromas that read as fresh fruit: berries, citrus, stone fruit, tropical fruit." },
      fr: { term: "Fruité", def: "Des arômes qui évoquent le fruit frais : baies, agrumes, fruits à noyau, fruits exotiques." } },
    vocab_nose_floral: { id: "vocab_nose_floral", category: "nose", tier: "amateur",
      en: { term: "Floral", def: "Aromas reminiscent of flowers such as rose, violet, or acacia. Common in aromatic white grapes and some reds like Pinot Noir." },
      fr: { term: "Floral", def: "Des arômes rappelant les fleurs comme la rose, la violette ou l'acacia. Fréquent dans les cépages blancs aromatiques et certains rouges comme le Pinot Noir." } },
    vocab_nose_oaky: { id: "vocab_nose_oaky", category: "nose", tier: "amateur",
      en: { term: "Oaky", def: "Vanilla, toast, smoke, or coconut notes picked up from barrel ageing rather than the grape itself." },
      fr: { term: "Boisé", def: "Des notes de vanille, de toast, de fumé ou de noix de coco apportées par l'élevage en fût plutôt que par le raisin lui même." } },
    vocab_nose_fault: { id: "vocab_nose_fault", category: "nose", tier: "amateur",
      en: { term: "Off nose", def: "A general sense that something is wrong: wet cardboard usually means a corked bottle, nail polish remover suggests volatile acidity, vinegar means the wine has turned." },
      fr: { term: "Nez défectueux", def: "Une impression générale que quelque chose ne va pas : le carton mouillé indique en général un bouchon défectueux, le dissolvant suggère une acidité volatile élevée, le vinaigre signale un vin tourné." } },
    vocab_nose_primary: { id: "vocab_nose_primary", category: "nose", tier: "aficionado",
      en: { term: "Primary aromas", def: "Aromas from the grape itself, formed before fermentation. Fruit and floral notes typically fall here." },
      fr: { term: "Arômes primaires", def: "Les arômes issus du raisin lui même, formés avant la fermentation. Les notes de fruit et de fleur en font généralement partie." } },
    vocab_nose_secondary: { id: "vocab_nose_secondary", category: "nose", tier: "aficionado",
      en: { term: "Secondary aromas", def: "Aromas created during fermentation and early winemaking: bread, yeast, butter, cream." },
      fr: { term: "Arômes secondaires", def: "Des arômes créés pendant la fermentation et les débuts de la vinification : pain, levure, beurre, crème." } },
    vocab_nose_intensity: { id: "vocab_nose_intensity", category: "nose", tier: "aficionado",
      en: { term: "Nose intensity", def: "How strongly the aromas project from the glass, separate from what those aromas actually are. A wine can be closed, with little showing yet, or expressive." },
      fr: { term: "Intensité aromatique", def: "La force avec laquelle les arômes se dégagent du verre, indépendamment de leur nature. Un vin peut être « fermé », montrant peu pour l'instant, ou expressif." } },
    vocab_nose_complexity: { id: "vocab_nose_complexity", category: "nose", tier: "aficionado",
      en: { term: "Complexity", def: "How many distinct aromas you can pick out, and whether they change as the wine sits in the glass." },
      fr: { term: "Complexité", def: "Le nombre d'arômes distincts que l'on peut identifier, et leur évolution pendant que le vin repose dans le verre." } },
    vocab_nose_reduction: { id: "vocab_nose_reduction", category: "nose", tier: "expert",
      en: { term: "Reduction", def: "Struck match, flint, or cooked cabbage notes from low oxygen exposure during winemaking. Can blow off with air or signal a genuine fault depending on intensity." },
      fr: { term: "Réduction", def: "Des notes d'allumette, de silex ou de chou cuit dues à un faible contact avec l'oxygène pendant la vinification. Peut s'estomper à l'aération ou signaler un véritable défaut selon l'intensité." } },
    vocab_nose_brett: { id: "vocab_nose_brett", category: "nose", tier: "expert",
      en: { term: "Brettanomyces", def: "A wild yeast that produces barnyard, leather, or clove like notes. Some traditions tolerate a light touch as complexity, others treat any presence as a fault." },
      fr: { term: "Brettanomyces", def: "Une levure sauvage qui produit des notes de basse cour, de cuir ou de clou de girofle. Certaines traditions tolèrent une touche légère comme un gage de complexité, d'autres considèrent toute présence comme un défaut." } },
    vocab_nose_petrol: { id: "vocab_nose_petrol", category: "nose", tier: "expert",
      en: { term: "Petrol note", def: "A kerosene like aroma that develops in aged Riesling, from a compound called TDN. Considered a hallmark of maturity by most Riesling drinkers rather than a flaw." },
      fr: { term: "Note de pétrole", def: "Un arôme rappelant le kérosène qui se développe dans les Rieslings âgés, dû à un composé appelé TDN. Considéré par la plupart des amateurs de Riesling comme un signe de maturité plutôt qu'un défaut." } },
    vocab_nose_garrigue: { id: "vocab_nose_garrigue", category: "nose", tier: "expert",
      en: { term: "Garrigue", def: "The scent of Mediterranean scrubland: thyme, rosemary, lavender, and bay. A recognised marker of Provence and southern Rhône terroir." },
      fr: { term: "Garrigue", def: "Le parfum du maquis méditerranéen : thym, romarin, lavande et laurier. Un marqueur reconnu du terroir provençal et du sud de la vallée du Rhône." } },

    // Palate & structure
    vocab_palate_tannin: { id: "vocab_palate_tannin", category: "palate", tier: "amateur",
      en: { term: "Tannin", def: "The drying, gripping sensation on your gums and tongue in red wine, coming from grape skins and seeds." },
      fr: { term: "Tanin", def: "La sensation asséchante et rugueuse sur les gencives et la langue dans un vin rouge, provenant de la peau et des pépins du raisin." } },
    vocab_palate_acidity: { id: "vocab_palate_acidity", category: "palate", tier: "amateur",
      en: { term: "Acidity", def: "The tartness that makes your mouth water. Gives a wine freshness and lift." },
      fr: { term: "Acidité", def: "La sensation vive qui fait saliver. Donne au vin sa fraîcheur et son tonus." } },
    vocab_palate_body: { id: "vocab_palate_body", category: "palate", tier: "amateur",
      en: { term: "Light, medium, or full bodied", def: "How heavy the wine feels in the mouth, closer to skimmed milk or to cream. Driven mainly by alcohol and extract." },
      fr: { term: "Léger, moyen, corsé", def: "La sensation de poids en bouche, plus proche du lait écrémé ou de la crème. Déterminée surtout par l'alcool et l'extrait." } },
    vocab_palate_sweetness: { id: "vocab_palate_sweetness", category: "palate", tier: "amateur",
      en: { term: "Dry to sweet", def: "Where the wine sits on the sugar spectrum, from bone dry through off dry to fully sweet." },
      fr: { term: "Sec à moelleux", def: "La position du vin sur l'échelle du sucre, du sec pur au demi sec puis au moelleux et au liquoreux." } },
    vocab_palate_minerality: { id: "vocab_palate_minerality", category: "palate", tier: "aficionado",
      en: { term: "Minerality", def: "A wet stone, chalk, or saline character, often associated with certain soils, though its actual cause is debated among scientists." },
      fr: { term: "Minéralité", def: "Un caractère de pierre mouillée, de craie ou de sel, souvent associé à certains sols, bien que sa cause réelle fasse débat parmi les scientifiques." } },
    vocab_palate_heat: { id: "vocab_palate_heat", category: "palate", tier: "aficionado",
      en: { term: "Alcohol heat", def: "A warming, almost peppery sensation at the back of the throat from higher alcohol. Pleasant in moderation, unbalancing in excess." },
      fr: { term: "Chaleur alcoolique", def: "Une sensation de chaleur, presque poivrée, à l'arrière de la gorge due à un alcool élevé. Agréable avec modération, déséquilibrante en excès." } },
    vocab_palate_texture: { id: "vocab_palate_texture", category: "palate", tier: "aficionado",
      en: { term: "Texture", def: "The physical feel of the wine beyond simple body: silky, chalky, grippy, or creamy." },
      fr: { term: "Texture", def: "La sensation physique du vin au delà du simple corps : soyeuse, crayeuse, granuleuse ou crémeuse." } },
    vocab_palate_concentration: { id: "vocab_palate_concentration", category: "palate", tier: "aficionado",
      en: { term: "Concentration", def: "How much flavour and material the wine carries, independent of body or alcohol. Related to yield and ripeness at harvest." },
      fr: { term: "Concentration", def: "La quantité de saveur et de matière que porte le vin, indépendamment du corps ou de l'alcool. Liée au rendement et à la maturité à la récolte." } },
    vocab_palate_malolactic: { id: "vocab_palate_malolactic", category: "palate", tier: "expert",
      en: { term: "Malolactic conversion", def: "A secondary fermentation converting sharp malic acid into softer lactic acid, adding a creamy, buttery texture, common in most reds and some whites like Meursault." },
      fr: { term: "Fermentation malolactique", def: "Une seconde fermentation qui convertit l'acide malique, plus vif, en acide lactique, plus doux, apportant une texture crémeuse et beurrée, courante dans la plupart des rouges et certains blancs comme le Meursault." } },
    vocab_palate_phenolic_ripeness: { id: "vocab_palate_phenolic_ripeness", category: "palate", tier: "expert",
      en: { term: "Phenolic ripeness", def: "Whether the tannins and skins have ripened, not just the sugar. Green, unripe tannin can persist even when sugar levels look ready to pick." },
      fr: { term: "Maturité phénolique", def: "Le fait que les tanins et les peaux aient atteint leur maturité, pas seulement le sucre. Des tanins verts et immatures peuvent persister même quand le taux de sucre semble prêt pour la vendange." } },
    vocab_palate_volatile_acidity: { id: "vocab_palate_volatile_acidity", category: "palate", tier: "expert",
      en: { term: "Volatile acidity", def: "Acetic character from bacterial activity, tasted as a vinegar or nail polish edge. A small amount adds lift, too much is a fault." },
      fr: { term: "Acidité volatile", def: "Un caractère acétique dû à une activité bactérienne, perçu comme une note de vinaigre ou de dissolvant. Une petite quantité apporte du tonus, un excès est un défaut." } },
    vocab_palate_dosage: { id: "vocab_palate_dosage", category: "palate", tier: "expert",
      en: { term: "Dosage", def: "The sugar added to sparkling wine after disgorgement, expressed as brut nature, extra brut, brut, or demi sec. Shapes the final style more than most drinkers realise." },
      fr: { term: "Dosage", def: "Le sucre ajouté à un vin effervescent après le dégorgement, exprimé en brut nature, extra brut, brut ou demi sec. Façonne le style final plus que la plupart des buveurs ne le pensent." } },

    // Finish
    vocab_finish_length: { id: "vocab_finish_length", category: "finish", tier: "amateur",
      en: { term: "Short or long finish", def: "How long the flavour lasts after you swallow. Longer generally signals higher quality, though it is not the only measure." },
      fr: { term: "Finale courte ou longue", def: "La durée pendant laquelle les arômes persistent après avoir avalé. Une finale plus longue signale en général une meilleure qualité, sans être le seul critère." } },
    vocab_finish_aftertaste: { id: "vocab_finish_aftertaste", category: "finish", tier: "amateur",
      en: { term: "Aftertaste", def: "The flavour that lingers after swallowing, which can differ from the taste in the mouth." },
      fr: { term: "Arrière goût", def: "La saveur qui persiste après avoir avalé, pouvant différer du goût perçu en bouche." } },
    vocab_finish_clean: { id: "vocab_finish_clean", category: "finish", tier: "amateur",
      en: { term: "Clean finish", def: "An ending with no unwanted flavours lingering. What you want as a baseline before judging anything more subtle." },
      fr: { term: "Finale nette", def: "Une fin sans saveur indésirable qui persiste. Le minimum attendu avant de juger quoi que ce soit de plus subtil." } },
    vocab_finish_bitter: { id: "vocab_finish_bitter", category: "finish", tier: "amateur",
      en: { term: "Bitter finish", def: "A lingering bitterness, common in wines with unripe tannin or heavy extraction, or from certain grape varieties by nature." },
      fr: { term: "Finale amère", def: "Une amertume qui persiste, fréquente dans les vins aux tanins immatures ou à l'extraction poussée, ou propre à certains cépages par nature." } },
    vocab_finish_balance: { id: "vocab_finish_balance", category: "finish", tier: "aficionado",
      en: { term: "Balance", def: "Whether acidity, tannin, alcohol, and fruit sit in proportion, with none dominating the others." },
      fr: { term: "Équilibre", def: "Le fait que l'acidité, les tanins, l'alcool et le fruit soient en proportion, sans qu'aucun ne domine les autres." } },
    vocab_finish_evolution: { id: "vocab_finish_evolution", category: "finish", tier: "aficionado",
      en: { term: "Evolution on the palate", def: "How the flavour changes from the moment the wine enters the mouth to the finish, rather than staying static throughout." },
      fr: { term: "Évolution en bouche", def: "La façon dont la saveur évolue depuis l'entrée en bouche jusqu'à la finale, plutôt que de rester identique du début à la fin." } },
    vocab_finish_dryness: { id: "vocab_finish_dryness", category: "finish", tier: "aficionado",
      en: { term: "Drying finish", def: "A tannin driven grip that lingers on the gums after swallowing, distinct from sweetness or sugar level." },
      fr: { term: "Finale asséchante", def: "Une prise tannique qui persiste sur les gencives après avoir avalé, distincte du niveau de sucre ou de la douceur." } },
    vocab_finish_persistence: { id: "vocab_finish_persistence", category: "finish", tier: "aficionado",
      en: { term: "Persistence", def: "A more deliberate judgement of length than casual aftertaste, tasted for and timed rather than simply noticed." },
      fr: { term: "Persistance", def: "Une évaluation plus rigoureuse de la longueur que le simple arrière goût, recherchée et chronométrée plutôt que simplement remarquée." } },
    vocab_finish_tertiary: { id: "vocab_finish_tertiary", category: "finish", tier: "expert",
      en: { term: "Tertiary development", def: "Aromas that emerge with bottle age: leather, forest floor, dried fruit, tobacco. A marker of maturity, not a fault." },
      fr: { term: "Arômes tertiaires", def: "Les arômes qui apparaissent avec le vieillissement en bouteille : cuir, sous bois, fruits secs, tabac. Un signe de maturité, non un défaut." } },
    vocab_finish_retro_olfaction: { id: "vocab_finish_retro_olfaction", category: "finish", tier: "expert",
      en: { term: "Retro olfaction", def: "Aromas perceived through the back of the throat and nose after swallowing, distinct from what you smell before tasting." },
      fr: { term: "Rétro olfaction", def: "Les arômes perçus par l'arrière gorge et le nez après avoir avalé, distincts de ce que l'on sent avant la dégustation." } },
    vocab_finish_typicity: { id: "vocab_finish_typicity", category: "finish", tier: "expert",
      en: { term: "Typicity", def: "Whether a wine expresses the identity expected of its appellation or grape variety, rather than tasting generic or out of character." },
      fr: { term: "Typicité", def: "Le fait qu'un vin exprime l'identité attendue de son appellation ou de son cépage, plutôt que de paraître générique ou hors caractère." } },
    vocab_finish_caudalie: { id: "vocab_finish_caudalie", category: "finish", tier: "expert",
      en: { term: "Caudalie", def: "The precise unit French sommeliers use to measure finish length, where one caudalie equals one second of flavour lingering after swallowing." },
      fr: { term: "Caudalie", def: "L'unité précise utilisée par les sommeliers français pour mesurer la longueur en bouche, une caudalie équivalant à une seconde de persistance aromatique après avoir avalé." } }

  }
};

// ─── VOCABULARY VARIATIONS ──────────────────────────────────────────────────
// Two concrete variations per term, each with a representative wine or region.
// Eight terms also carry a `tag`, used by the sommelier quiz below.

// Appearance
VOCABULARY.terms.vocab_appearance_intensity.variations = [
  { en: "Pale, light bodied whites and rosés", fr: "Blancs et rosés pâles et légers", example: "Muscadet (Loire), Provence rosé" },
  { en: "Deep, concentrated reds", fr: "Rouges profonds et concentrés", example: "Cahors (Malbec), Bandol (Mourvèdre)" }
];
VOCABULARY.terms.vocab_appearance_clarity.variations = [
  { en: "Bright and star bright clear", fr: "Brillant et parfaitement limpide", example: "Champagne, most classical estate wines" },
  { en: "Naturally hazy, unfined and unfiltered", fr: "Naturellement trouble, non collé et non filtré", example: "Pét nat and natural wine styles across the Loire and Jura" }
];
VOCABULARY.terms.vocab_appearance_hue.variations = [
  { en: "Pale straw to lemon gold", fr: "Paille pâle à or citron", example: "Chablis (Burgundy), Sancerre (Loire)", tag: "pale" },
  { en: "Deep ruby to garnet", fr: "Rubis profond à grenat", example: "Bandol (Provence), Cahors (South West)", tag: "deep" }
];
VOCABULARY.terms.vocab_appearance_legs.variations = [
  { en: "Fine, slow legs", fr: "Jambes fines et lentes", example: "Cool climate wines with moderate alcohol, like Chablis" },
  { en: "Thick, fast running legs", fr: "Jambes épaisses et rapides", example: "Warm climate, high alcohol reds like Châteauneuf du Pape" }
];
VOCABULARY.terms.vocab_appearance_rim.variations = [
  { en: "Narrow, same colour rim", fr: "Disque étroit, même couleur", example: "A young, recently bottled red such as current vintage Morgon" },
  { en: "Wide, pale rim against a darker core", fr: "Large disque pâle contre un cœur plus foncé", example: "A mature red with ten or more years in bottle, such as an aged Gevrey Chambertin" }
];
VOCABULARY.terms.vocab_appearance_core.variations = [
  { en: "Core close to the rim colour", fr: "Cœur proche de la couleur du disque", example: "Young Beaujolais or Loire Cabernet Franc" },
  { en: "Core much deeper than the rim", fr: "Cœur bien plus foncé que le disque", example: "Young, concentrated Bordeaux or Rhône reds" }
];
VOCABULARY.terms.vocab_appearance_bead.variations = [
  { en: "Coarse, quickly fading bubbles", fr: "Bulles grossières qui s'estompent vite", example: "Simple, short lees ageing Crémant" },
  { en: "Fine, persistent, long lasting bead", fr: "Bulles fines et persistantes", example: "Grower Champagne with extended lees ageing, such as Egly Ouriet" }
];
VOCABULARY.terms.vocab_appearance_deposit.variations = [
  { en: "No visible deposit", fr: "Aucun dépôt visible", example: "Most filtered, commercial wines" },
  { en: "Fine natural sediment", fr: "Fin dépôt naturel", example: "Unfiltered, aged Bordeaux or a natural Jura red" }
];
VOCABULARY.terms.vocab_appearance_bricking.variations = [
  { en: "Slight bricking at the rim only", fr: "Léger tuilé au disque seulement", example: "A red around ten years old, still mostly youthful" },
  { en: "Bricking through the whole glass", fr: "Tuilé sur l'ensemble du verre", example: "A fully mature red, twenty years or more, like an old Hermitage" }
];
VOCABULARY.terms.vocab_appearance_onionskin.variations = [
  { en: "Faint copper edge on a young rosé", fr: "Légère pointe cuivrée sur un rosé jeune", example: "An oxidative style rosé, such as some Bandol" },
  { en: "Full amber, onion skin colour", fr: "Ambre complet, couleur pelure d'oignon", example: "An intentionally oxidative white, such as a Jura Savagnin under voile" }
];
VOCABULARY.terms.vocab_appearance_robe_precision.variations = [
  { en: "Pourpre, blue toned purple", fr: "Pourpre, violet à reflets bleutés", example: "A very young, recently released Cahors" },
  { en: "Grenat, garnet with an orange edge", fr: "Grenat, avec un reflet orangé", example: "A Burgundy Pinot Noir with some bottle age" }
];
VOCABULARY.terms.vocab_appearance_limpidity.variations = [
  { en: "Brilliant, polished clarity", fr: "Clarté brillante et polie", example: "A well made, cellar aged Champagne" },
  { en: "Soft, gentle brightness without polish", fr: "Brillance douce, sans éclat marqué", example: "A gently handled, minimal intervention white" }
];

// Nose
VOCABULARY.terms.vocab_nose_fruit.variations = [
  { en: "Fresh, bright red fruit and citrus", fr: "Fruits rouges frais et agrumes", example: "Sancerre (Loire), young Morgon (Beaujolais)", tag: "bright" },
  { en: "Ripe, dark, brooding fruit", fr: "Fruits sombres, mûrs et profonds", example: "Cahors (South West), Châteauneuf du Pape (Rhône)", tag: "dark" }
];
VOCABULARY.terms.vocab_nose_floral.variations = [
  { en: "Delicate white flowers", fr: "Fleurs blanches délicates", example: "Riesling from Alsace, or a fine Condrieu (Rhône Viognier)" },
  { en: "Heady, exotic blossom", fr: "Fleurs exotiques et capiteuses", example: "Gewurztraminer (Alsace), Muscat based wines" }
];
VOCABULARY.terms.vocab_nose_oaky.variations = [
  { en: "Toasted, vanilla, spiced oak", fr: "Boisé toasté, vanillé, épicé", example: "Oaked Meursault (Burgundy), classed growth Bordeaux", tag: "yes" },
  { en: "No oak, pure and unadorned fruit", fr: "Sans bois, fruit pur et sans artifice", example: "Chablis (Burgundy), Muscadet (Loire)", tag: "no" }
];
VOCABULARY.terms.vocab_nose_fault.variations = [
  { en: "Wet cardboard, musty (cork taint)", fr: "Carton mouillé, moisi (goût de bouchon)", example: "A corked bottle from any producer, unrelated to how it was made" },
  { en: "Sharp vinegar or nail polish edge", fr: "Note tranchante de vinaigre ou de dissolvant", example: "An oxidised or bacterially unstable bottle" }
];
VOCABULARY.terms.vocab_nose_primary.variations = [
  { en: "Citrus and green apple", fr: "Agrumes et pomme verte", example: "Sancerre (Loire), Chablis (Burgundy)" },
  { en: "Blackcurrant bud and violet", fr: "Bourgeon de cassis et violette", example: "Chinon (Loire Cabernet Franc)" }
];
VOCABULARY.terms.vocab_nose_secondary.variations = [
  { en: "Bread and brioche from lees ageing", fr: "Pain et brioche issus de l'élevage sur lies", example: "Vintage Champagne, such as Bérêche & Fils" },
  { en: "Butter and cream from malolactic conversion", fr: "Beurre et crème issus de la fermentation malolactique", example: "Oaked Meursault (Burgundy)" }
];
VOCABULARY.terms.vocab_nose_intensity.variations = [
  { en: "Closed, reticent, needs air or time", fr: "Fermé, réservé, a besoin d'air ou de temps", example: "A young, recently bottled Gevrey Chambertin" },
  { en: "Expressive, generous, easy to read", fr: "Expressif, généreux, facile à lire", example: "Alsace Gewurztraminer" }
];
VOCABULARY.terms.vocab_nose_complexity.variations = [
  { en: "Simple, one clear note", fr: "Simple, une note dominante et nette", example: "A straightforward, everyday Beaujolais" },
  { en: "Layered, several aromas at once", fr: "Superposé, plusieurs arômes à la fois", example: "A mature grower Champagne or a fine Hermitage" }
];
VOCABULARY.terms.vocab_nose_reduction.variations = [
  { en: "Light flint or struck match", fr: "Léger silex ou allumette", example: "Chablis or grower Champagne, often blows off with swirling" },
  { en: "Heavier cooked cabbage or rubber", fr: "Chou cuit ou caoutchouc plus marqué", example: "A wine bottled with very little oxygen exposure, often needs decanting" }
];
VOCABULARY.terms.vocab_nose_brett.variations = [
  { en: "A light touch, spice and leather", fr: "Une touche légère, épices et cuir", example: "Some traditional, minimal sulphur Rhône and Languedoc reds" },
  { en: "Dominant, barnyard and sweaty saddle", fr: "Dominant, basse cour et cuir de selle", example: "An older bottle from a producer working with minimal intervention" }
];
VOCABULARY.terms.vocab_nose_petrol.variations = [
  { en: "Early petrol, still mostly fruit", fr: "Pétrole naissant, encore surtout fruité", example: "A five to seven year old Alsace Riesling" },
  { en: "Full kerosene character", fr: "Caractère de kérosène pleinement développé", example: "A fifteen year old or older Alsace or German Riesling" }
];
VOCABULARY.terms.vocab_nose_garrigue.variations = [
  { en: "Thyme and rosemary", fr: "Thym et romarin", example: "Bandol (Provence)" },
  { en: "Lavender and bay leaf", fr: "Lavande et laurier", example: "Châteauneuf du Pape (Rhône)" }
];

// Palate & structure
VOCABULARY.terms.vocab_palate_tannin.variations = [
  { en: "Silky, fine grained tannin", fr: "Tanin soyeux et fin", example: "Volnay (Burgundy Pinot Noir)" },
  { en: "Firm, chewy, structured tannin", fr: "Tanin ferme, mâché, structuré", example: "Pauillac (Bordeaux), young Madiran (South West Tannat)" }
];
VOCABULARY.terms.vocab_palate_acidity.variations = [
  { en: "Crisp, mouthwatering acidity", fr: "Acidité vive, qui fait saliver", example: "Chablis (Burgundy), Sancerre (Loire)", tag: "crisp" },
  { en: "Soft, round acidity", fr: "Acidité souple et ronde", example: "Southern Rhône Grenache, warm vintage Languedoc reds", tag: "soft" }
];
VOCABULARY.terms.vocab_palate_body.variations = [
  { en: "Light, delicate on the palate", fr: "Léger et délicat en bouche", example: "Muscadet (Loire), Beaujolais Cru", tag: "light" },
  { en: "Full, powerful, weighty", fr: "Corsé, puissant, avec du poids", example: "Châteauneuf du Pape (Rhône), classed growth Bordeaux", tag: "full" }
];
VOCABULARY.terms.vocab_palate_sweetness.variations = [
  { en: "Bone dry", fr: "Sec", example: "Most Burgundy, Loire, and Bordeaux table wines", tag: "dry" },
  { en: "A touch of sweetness", fr: "Une pointe de douceur", example: "Alsace Riesling Vendanges Tardives, Vouvray demi sec", tag: "offdry" }
];
VOCABULARY.terms.vocab_palate_minerality.variations = [
  { en: "Wet stone and chalk", fr: "Pierre mouillée et craie", example: "Chablis (Burgundy), on Kimmeridgian limestone" },
  { en: "Saline, almost oyster shell like", fr: "Salin, presque iodé", example: "Muscadet (Loire), grown near the Atlantic coast" }
];
VOCABULARY.terms.vocab_palate_heat.variations = [
  { en: "Barely noticeable warmth", fr: "Chaleur à peine perceptible", example: "A cool climate Alsace Riesling, around 12 percent alcohol" },
  { en: "Noticeable, peppery warmth", fr: "Chaleur marquée, presque poivrée", example: "A ripe, high alcohol Châteauneuf du Pape, often above 15 percent" }
];
VOCABULARY.terms.vocab_palate_texture.variations = [
  { en: "Silky, smooth, round texture", fr: "Texture soyeuse, souple, ronde", example: "Volnay (Burgundy), a well made Loire Chenin Blanc", tag: "silky" },
  { en: "Firm, structured, angular texture", fr: "Texture ferme, structurée, anguleuse", example: "Young Pauillac (Bordeaux), Hermitage (Rhône)", tag: "structured" }
];
VOCABULARY.terms.vocab_palate_concentration.variations = [
  { en: "Light, dilute, easy drinking", fr: "Léger, dilué, facile à boire", example: "A simple, high yield Languedoc value wine" },
  { en: "Dense, concentrated, low yield", fr: "Dense, concentré, issu de faibles rendements", example: "A grand cru Burgundy or classed growth Bordeaux" }
];
VOCABULARY.terms.vocab_palate_malolactic.variations = [
  { en: "Partial, keeps some crisp edge", fr: "Partielle, conserve un peu de vivacité", example: "Some cool climate Chardonnay in Chablis" },
  { en: "Full, creamy and buttery", fr: "Complète, crémeuse et beurrée", example: "Classic oaked Meursault (Burgundy)" }
];
VOCABULARY.terms.vocab_palate_phenolic_ripeness.variations = [
  { en: "Underripe, slightly green tannin", fr: "Sous mûr, tanin légèrement vert", example: "A red picked early in a difficult, rainy vintage" },
  { en: "Fully ripe, sweet, round tannin", fr: "Pleinement mûr, tanin doux et rond", example: "A red from a warm, generous vintage, like 2015 or 2018 Bordeaux" }
];
VOCABULARY.terms.vocab_palate_volatile_acidity.variations = [
  { en: "A faint, pleasant lift", fr: "Une pointe agréable et discrète", example: "Some traditional, low intervention Rhône and Languedoc reds" },
  { en: "Sharp, dominant vinegar note", fr: "Note de vinaigre nette et dominante", example: "A wine with a genuine winemaking fault, not tied to any region" }
];
VOCABULARY.terms.vocab_palate_dosage.variations = [
  { en: "Brut nature, no dosage", fr: "Brut nature, sans dosage", example: "Zero dosage grower Champagne, such as some cuvées from Bérêche & Fils" },
  { en: "Classic brut dosage", fr: "Dosage brut classique", example: "Most standard Champagne house non vintage blends" }
];

// Finish
VOCABULARY.terms.vocab_finish_length.variations = [
  { en: "Short, clean, easy finish", fr: "Finale courte, nette, facile", example: "An everyday Muscadet or simple Languedoc white", tag: "short" },
  { en: "Long finish, flavour lingers for minutes", fr: "Finale longue, la saveur persiste plusieurs minutes", example: "Grand cru Champagne, a fine mature Hermitage", tag: "long" }
];
VOCABULARY.terms.vocab_finish_aftertaste.variations = [
  { en: "Fruit driven aftertaste", fr: "Arrière goût dominé par le fruit", example: "A young, fruit forward Beaujolais" },
  { en: "Savoury, mineral aftertaste", fr: "Arrière goût salin et minéral", example: "Chablis (Burgundy)" }
];
VOCABULARY.terms.vocab_finish_clean.variations = [
  { en: "Clean and precise to the end", fr: "Net et précis jusqu'au bout", example: "A well made, technically sound wine from any region" },
  { en: "Slightly rustic, less polished ending", fr: "Finale légèrement rustique, moins polie", example: "A traditional, minimal intervention farmhouse style wine" }
];
VOCABULARY.terms.vocab_finish_bitter.variations = [
  { en: "A light, appetising bitterness", fr: "Une légère amertume qui ouvre l'appétit", example: "Grenache based reds from the southern Rhône" },
  { en: "Harsh, unripe bitterness", fr: "Amertume dure et sous mûre", example: "A red made from underripe grapes in a difficult vintage" }
];
VOCABULARY.terms.vocab_finish_balance.variations = [
  { en: "Fruit and freshness in balance", fr: "Fruit et fraîcheur en équilibre", example: "A well made Loire Chenin Blanc" },
  { en: "Power and structure in balance", fr: "Puissance et structure en équilibre", example: "A great vintage classed growth Bordeaux" }
];
VOCABULARY.terms.vocab_finish_evolution.variations = [
  { en: "Stays consistent from entry to finish", fr: "Reste constant de l'attaque à la finale", example: "A simple, well made everyday wine" },
  { en: "Changes and builds through the finish", fr: "Évolue et se construit jusqu'à la finale", example: "A great white Burgundy, gaining richness as it opens" }
];
VOCABULARY.terms.vocab_finish_dryness.variations = [
  { en: "Soft, barely drying", fr: "Doux, à peine asséchant", example: "A Loire Cabernet Franc, such as Chinon" },
  { en: "Firmly drying, grips the gums", fr: "Franchement asséchant, prend les gencives", example: "A young Madiran (South West Tannat)" }
];
VOCABULARY.terms.vocab_finish_persistence.variations = [
  { en: "A few seconds, then fades", fr: "Quelques secondes, puis s'efface", example: "A light, everyday Beaujolais" },
  { en: "Persists for a minute or more", fr: "Persiste pendant une minute ou plus", example: "A fine vintage Champagne or grand cru Burgundy" }
];
VOCABULARY.terms.vocab_finish_tertiary.variations = [
  { en: "Early tertiary notes, forest floor", fr: "Premières notes tertiaires, sous bois", example: "A ten year old Gevrey Chambertin" },
  { en: "Full tertiary development, leather and tobacco", fr: "Développement tertiaire complet, cuir et tabac", example: "A mature Pauillac, twenty years or older" }
];
VOCABULARY.terms.vocab_finish_retro_olfaction.variations = [
  { en: "Confirms what the nose promised", fr: "Confirme ce que le nez annonçait", example: "A harmonious, well made wine from any region" },
  { en: "Reveals something the nose missed", fr: "Révèle quelque chose que le nez n'avait pas capté", example: "A wine that seems simple on the nose but opens up in the mouth, common in Chenin Blanc" }
];
VOCABULARY.terms.vocab_finish_typicity.variations = [
  { en: "Textbook example of its appellation", fr: "Exemple d'école de son appellation", example: "A classic Sancerre, tasting exactly as expected" },
  { en: "An outlier, unusual for its appellation", fr: "Atypique pour son appellation", example: "A riper, more exotic Chablis in a very warm vintage" }
];
VOCABULARY.terms.vocab_finish_caudalie.variations = [
  { en: "A handful of caudalies, five to eight", fr: "Quelques caudalies, cinq à huit", example: "An easy drinking, everyday wine" },
  { en: "Fifteen caudalies or more, exceptional", fr: "Quinze caudalies ou plus, exceptionnel", example: "A great vintage Champagne or first growth Bordeaux" }
];
// ─── SOMMELIER QUIZ ──────────────────────────────────────────────────────────
// "This or that", branching. First question sets the style (white, red,
// sparkling, or open to suggestion); every question after that is drawn from
// that branch, so a red drinker gets asked about tannin, not sweetness level,
// and the open branch skips colour entirely and sticks to axes true of any wine.

const QUIZ_INTRO = {
  prompt_en: "What are you in the mood for?",
  prompt_fr: "De quelle humeur êtes vous ?",
  options: [
    { tag: "white",     en: "White",               fr: "Blanc" },
    { tag: "red",       en: "Red",                 fr: "Rouge" },
    { tag: "sparkling", en: "Sparkling",            fr: "Effervescent" },
    { tag: "open",      en: "Open to suggestion",   fr: "Ouvert à la suggestion" }
  ]
};

const QUIZ_BRANCH_STEPS = {

  white: [
    { axis: "fruit_white", prompt_en: "Which fruit character do you reach for?", prompt_fr: "Quel caractère de fruit recherchez vous ?", options: [
      { tag: "citrus",   en: "Crisp citrus and green orchard fruit", fr: "Agrumes vifs et fruits à pépins verts", example: "Chablis (Burgundy), Sancerre (Loire)" },
      { tag: "tropical", en: "Ripe stone fruit and tropical notes",  fr: "Fruits à noyau mûrs et notes exotiques",  example: "Alsace Pinot Gris, Condrieu (Rhône Viognier)" }
    ]},
    { axis: "oak", prompt_en: "Oak, or no oak?", prompt_fr: "Bois, ou sans bois ?", options: [
      { tag: "yes", en: "Toasted, vanilla, spiced oak",       fr: "Boisé toasté, vanillé, épicé",         example: "Oaked Meursault (Burgundy)" },
      { tag: "no",  en: "No oak, pure and unadorned fruit",   fr: "Sans bois, fruit pur et sans artifice", example: "Chablis (Burgundy), Muscadet (Loire)" }
    ]},
    { axis: "acidity", prompt_en: "Crisp, or round?", prompt_fr: "Vif, ou rond ?", options: [
      { tag: "crisp", en: "Crisp, mouthwatering acidity", fr: "Acidité vive, qui fait saliver", example: "Chablis (Burgundy), Sancerre (Loire)" },
      { tag: "soft",  en: "Soft, round acidity",          fr: "Acidité souple et ronde",         example: "Riper, warmer climate whites" }
    ]},
    { axis: "minerality", prompt_en: "What leads: stone, or fruit?", prompt_fr: "Qu'est ce qui domine : la pierre, ou le fruit ?", options: [
      { tag: "mineral", en: "Stony, saline, mineral driven",       fr: "Pierreux, salin, à dominante minérale",   example: "Chablis (Burgundy), Muscadet (Loire)" },
      { tag: "fruity",  en: "Ripe fruit driven, less mineral",     fr: "À dominante fruitée, peu minérale",       example: "Alsace Gewurztraminer" }
    ]},
    { axis: "texture", prompt_en: "Silky, or structured?", prompt_fr: "Soyeux, ou structuré ?", options: [
      { tag: "silky",      en: "Silky, smooth, round texture",       fr: "Texture soyeuse, souple, ronde",        example: "A well made Loire Chenin Blanc" },
      { tag: "structured", en: "Firm, structured, angular texture",  fr: "Texture ferme, structurée, anguleuse",  example: "Jura Savagnin under voile" }
    ]},
    { axis: "sweetness", prompt_en: "Dry, or a touch of sweetness?", prompt_fr: "Sec, ou une pointe de douceur ?", options: [
      { tag: "dry",    en: "Bone dry",              fr: "Sec",                    example: "Most Burgundy and Loire whites" },
      { tag: "offdry", en: "A touch of sweetness",  fr: "Une pointe de douceur",  example: "Alsace Riesling Vendanges Tardives, Vouvray demi sec" }
    ]},
    { axis: "finish", prompt_en: "Short and easy, or long and complex?", prompt_fr: "Courte et facile, ou longue et complexe ?", options: [
      { tag: "short", en: "Short, clean, easy finish",              fr: "Finale courte, nette, facile",                 example: "An everyday Muscadet" },
      { tag: "long",  en: "Long finish, flavour lingers for minutes", fr: "Finale longue, la saveur persiste plusieurs minutes", example: "A fine mature white Burgundy" }
    ]}
  ],

  red: [
    { axis: "fruit_red", prompt_en: "Which fruit character do you reach for?", prompt_fr: "Quel caractère de fruit recherchez vous ?", options: [
      { tag: "red",  en: "Bright red fruit, cherry and redcurrant", fr: "Fruits rouges frais, cerise et groseille", example: "Volnay (Burgundy Pinot Noir), Morgon (Beaujolais)" },
      { tag: "dark", en: "Dark fruit, blackcurrant and plum",       fr: "Fruits sombres, cassis et prune",           example: "Cahors (South West), Châteauneuf du Pape (Rhône)" }
    ]},
    { axis: "oak", prompt_en: "Oak, or no oak?", prompt_fr: "Bois, ou sans bois ?", options: [
      { tag: "yes", en: "Toasted, vanilla, spiced oak",     fr: "Boisé toasté, vanillé, épicé",          example: "Classed growth Bordeaux" },
      { tag: "no",  en: "No oak, pure and unadorned fruit", fr: "Sans bois, fruit pur et sans artifice", example: "A carbonic Beaujolais Cru" }
    ]},
    { axis: "tannin", prompt_en: "Silky, or structured tannin?", prompt_fr: "Tanin soyeux, ou structuré ?", options: [
      { tag: "silky",      en: "Silky, fine grained tannin",      fr: "Tanin soyeux et fin",           example: "Volnay (Burgundy Pinot Noir)" },
      { tag: "structured", en: "Firm, chewy, structured tannin",  fr: "Tanin ferme, mâché, structuré", example: "Pauillac (Bordeaux), young Madiran (South West)" }
    ]},
    { axis: "body", prompt_en: "How much weight do you want in the glass?", prompt_fr: "Quel poids recherchez vous dans le verre ?", options: [
      { tag: "light", en: "Light, delicate on the palate", fr: "Léger et délicat en bouche",  example: "Beaujolais Cru" },
      { tag: "full",  en: "Full, powerful, weighty",       fr: "Corsé, puissant, avec du poids", example: "Châteauneuf du Pape (Rhône), classed growth Bordeaux" }
    ]},
    { axis: "acidity", prompt_en: "Crisp, or round?", prompt_fr: "Vif, ou rond ?", options: [
      { tag: "crisp", en: "Crisp, mouthwatering acidity", fr: "Acidité vive, qui fait saliver", example: "Burgundy Pinot Noir" },
      { tag: "soft",  en: "Soft, round acidity",          fr: "Acidité souple et ronde",         example: "Southern Rhône Grenache" }
    ]},
    { axis: "finish", prompt_en: "Short and easy, or long and complex?", prompt_fr: "Courte et facile, ou longue et complexe ?", options: [
      { tag: "short", en: "Short, clean, easy finish",                fr: "Finale courte, nette, facile",                        example: "A young, everyday Beaujolais" },
      { tag: "long",  en: "Long finish, flavour lingers for minutes", fr: "Finale longue, la saveur persiste plusieurs minutes", example: "A fine mature Hermitage" }
    ]}
  ],

  sparkling: [
    { axis: "dosage", prompt_en: "Very dry, or classic dosage?", prompt_fr: "Très sec, ou dosage classique ?", options: [
      { tag: "bone_dry", en: "Extra brut or brut nature, very dry", fr: "Extra brut ou brut nature, très sec", example: "Zero dosage grower Champagne, such as the Blanc de Blancs Nature from Laherte Frères" },
      { tag: "classic",  en: "Classic brut dosage",        fr: "Dosage brut classique",     example: "Most standard Champagne house blends" }
    ]},
    { axis: "autolysis", prompt_en: "Toasty and vinous, or fresh and fruity?", prompt_fr: "Toasté et vineux, ou frais et fruité ?", options: [
      { tag: "toasty", en: "Long lees ageing, toasty brioche", fr: "Long élevage sur lies, brioche toastée", example: "Grower Champagne, such as Bérêche & Fils" },
      { tag: "fresh",  en: "Fresh, fruit forward, little lees character", fr: "Frais, fruité, peu marqué par les lies", example: "A lighter, fruit driven house style" }
    ]},
    { axis: "fruit", prompt_en: "Which fruit character do you reach for?", prompt_fr: "Quel caractère de fruit recherchez vous ?", options: [
      { tag: "bright", en: "Citrus and orchard fruit", fr: "Agrumes et fruits à pépins", example: "Blanc de Blancs, Chardonnay driven" },
      { tag: "dark",   en: "Red berry and cherry",     fr: "Baies rouges et cerise",     example: "Blanc de Noirs or a structured rosé Champagne" }
    ]},
    { axis: "acidity", prompt_en: "Crisp, or round?", prompt_fr: "Vif, ou rond ?", options: [
      { tag: "crisp", en: "Crisp, mouthwatering acidity", fr: "Acidité vive, qui fait saliver", example: "A cool vintage, chalk driven Champagne" },
      { tag: "soft",  en: "Soft, round acidity",          fr: "Acidité souple et ronde",         example: "A riper, warmer vintage Champagne" }
    ]},
    { axis: "bead", prompt_en: "Coarse and quick, or fine and lasting?", prompt_fr: "Grossière et rapide, ou fine et durable ?", options: [
      { tag: "coarse", en: "Coarse, quickly fading bubbles",     fr: "Bulles grossières qui s'estompent vite", example: "A simple, short lees ageing Crémant" },
      { tag: "fine",   en: "Fine, persistent, long lasting bead", fr: "Bulles fines et persistantes",           example: "Grower Champagne with extended lees ageing" }
    ]},
    { axis: "finish", prompt_en: "Short and easy, or long and complex?", prompt_fr: "Courte et facile, ou longue et complexe ?", options: [
      { tag: "short", en: "Short, clean, easy finish",                fr: "Finale courte, nette, facile",                        example: "An entry level non vintage blend" },
      { tag: "long",  en: "Long finish, flavour lingers for minutes", fr: "Finale longue, la saveur persiste plusieurs minutes", example: "A grand cru vintage Champagne" }
    ]}
  ],

  open: [
    { axis: "fruit", prompt_en: "Which fruit character do you reach for?", prompt_fr: "Quel caractère de fruit recherchez vous ?", options: [
      { tag: "bright", en: "Fresh, bright red fruit and citrus", fr: "Fruits rouges frais et agrumes",  example: "Sancerre (Loire), young Morgon (Beaujolais)" },
      { tag: "dark",   en: "Ripe, dark, brooding fruit",          fr: "Fruits sombres, mûrs et profonds", example: "Cahors (South West), Châteauneuf du Pape (Rhône)" }
    ]},
    { axis: "oak", prompt_en: "Oak, or no oak?", prompt_fr: "Bois, ou sans bois ?", options: [
      { tag: "yes", en: "Toasted, vanilla, spiced oak",     fr: "Boisé toasté, vanillé, épicé",          example: "Oaked Meursault (Burgundy), classed growth Bordeaux" },
      { tag: "no",  en: "No oak, pure and unadorned fruit", fr: "Sans bois, fruit pur et sans artifice", example: "Chablis (Burgundy), Muscadet (Loire)" }
    ]},
    { axis: "minerality", prompt_en: "What leads: stone, or fruit?", prompt_fr: "Qu'est ce qui domine : la pierre, ou le fruit ?", options: [
      { tag: "mineral", en: "Stony, saline, mineral driven",   fr: "Pierreux, salin, à dominante minérale", example: "Chablis (Burgundy), Muscadet (Loire)" },
      { tag: "fruity",  en: "Ripe fruit driven, less mineral", fr: "À dominante fruitée, peu minérale",     example: "Alsace Gewurztraminer, southern Rhône reds" }
    ]},
    { axis: "acidity", prompt_en: "Crisp, or round?", prompt_fr: "Vif, ou rond ?", options: [
      { tag: "crisp", en: "Crisp, mouthwatering acidity", fr: "Acidité vive, qui fait saliver", example: "Chablis (Burgundy), Sancerre (Loire)" },
      { tag: "soft",  en: "Soft, round acidity",          fr: "Acidité souple et ronde",         example: "Southern Rhône Grenache, warm vintage Languedoc reds" }
    ]},
    { axis: "texture", prompt_en: "Silky, or structured?", prompt_fr: "Soyeux, ou structuré ?", options: [
      { tag: "silky",      en: "Silky, smooth, round texture",      fr: "Texture soyeuse, souple, ronde",        example: "Volnay (Burgundy), a well made Loire Chenin Blanc" },
      { tag: "structured", en: "Firm, structured, angular texture", fr: "Texture ferme, structurée, anguleuse",  example: "Young Pauillac (Bordeaux), Hermitage (Rhône)" }
    ]},
    { axis: "sweetness", prompt_en: "Dry, or a touch of sweetness?", prompt_fr: "Sec, ou une pointe de douceur ?", options: [
      { tag: "dry",    en: "Bone dry",             fr: "Sec",                   example: "Most Burgundy, Loire, and Bordeaux table wines" },
      { tag: "offdry", en: "A touch of sweetness", fr: "Une pointe de douceur", example: "Alsace Riesling Vendanges Tardives, Vouvray demi sec" }
    ]},
    { axis: "finish", prompt_en: "Short and easy, or long and complex?", prompt_fr: "Courte et facile, ou longue et complexe ?", options: [
      { tag: "short", en: "Short, clean, easy finish",                fr: "Finale courte, nette, facile",                        example: "An everyday Muscadet or simple Languedoc white" },
      { tag: "long",  en: "Long finish, flavour lingers for minutes", fr: "Finale longue, la saveur persiste plusieurs minutes", example: "Grand cru Champagne, a fine mature Hermitage" }
    ]}
  ]
};

// Simplified signature profiles, one pool per branch. A region can appear in
// more than one pool (Burgundy makes both benchmark whites and reds) with a
// different profile in each, since the two styles taste nothing alike.
const QUIZ_REGION_PROFILES = {

  white: {
    alsace:   { fruit_white: "tropical", oak: "no",  acidity: "crisp", minerality: "fruity",  texture: "silky",      sweetness: "offdry", finish: "long"  },
    loire:    { fruit_white: "citrus",   oak: "no",  acidity: "crisp", minerality: "mineral", texture: "silky",      sweetness: "dry",    finish: "short" },
    burgundy: { fruit_white: "citrus",   oak: "yes", acidity: "crisp", minerality: "mineral", texture: "silky",      sweetness: "dry",    finish: "long"  },
    jura:     { fruit_white: "citrus",   oak: "no",  acidity: "crisp", minerality: "mineral", texture: "structured", sweetness: "dry",    finish: "long"  },
    provence: { fruit_white: "citrus",   oak: "no",  acidity: "crisp", minerality: "fruity",  texture: "silky",      sweetness: "dry",    finish: "short" }
  },

  red: {
    burgundy:   { fruit_red: "red",  oak: "yes", tannin: "silky",      body: "light", acidity: "crisp", finish: "long"  },
    beaujolais: { fruit_red: "red",  oak: "no",  tannin: "silky",      body: "light", acidity: "crisp", finish: "short" },
    bordeaux:   { fruit_red: "dark", oak: "yes", tannin: "structured", body: "full",  acidity: "soft",  finish: "long"  },
    rhone:      { fruit_red: "dark", oak: "yes", tannin: "structured", body: "full",  acidity: "soft",  finish: "long"  },
    languedoc:  { fruit_red: "dark", oak: "no",  tannin: "structured", body: "full",  acidity: "soft",  finish: "short" },
    sw:         { fruit_red: "dark", oak: "yes", tannin: "structured", body: "full",  acidity: "soft",  finish: "long"  }
  },

  open: {
    champagne:  { fruit: "bright", oak: "no",  minerality: "mineral", acidity: "crisp", texture: "silky",      sweetness: "dry",    finish: "long"  },
    alsace:     { fruit: "bright", oak: "no",  minerality: "fruity",  acidity: "crisp", texture: "silky",      sweetness: "offdry", finish: "long"  },
    loire:      { fruit: "bright", oak: "no",  minerality: "mineral", acidity: "crisp", texture: "silky",      sweetness: "dry",    finish: "short" },
    burgundy:   { fruit: "bright", oak: "yes", minerality: "mineral", acidity: "crisp", texture: "silky",      sweetness: "dry",    finish: "long"  },
    beaujolais: { fruit: "bright", oak: "no",  minerality: "fruity",  acidity: "crisp", texture: "silky",      sweetness: "dry",    finish: "short" },
    bordeaux:   { fruit: "dark",   oak: "yes", minerality: "fruity",  acidity: "soft",  texture: "structured", sweetness: "dry",    finish: "long"  },
    rhone:      { fruit: "dark",   oak: "yes", minerality: "fruity",  acidity: "soft",  texture: "structured", sweetness: "dry",    finish: "long"  },
    provence:   { fruit: "bright", oak: "no",  minerality: "fruity",  acidity: "crisp", texture: "silky",      sweetness: "dry",    finish: "short" },
    languedoc:  { fruit: "dark",   oak: "no",  minerality: "fruity",  acidity: "soft",  texture: "structured", sweetness: "dry",    finish: "short" },
    sw:         { fruit: "dark",   oak: "yes", minerality: "fruity",  acidity: "soft",  texture: "structured", sweetness: "dry",    finish: "long"  },
    jura:       { fruit: "bright", oak: "no",  minerality: "mineral", acidity: "crisp", texture: "structured", sweetness: "dry",    finish: "long"  }
  }
};

// Sparkling is handled separately: with only one dedicated sparkling region
// in the dataset, the quiz always lands on Champagne, and uses the dosage and
// autolysis answers to pick which of its five producers fits best.
const QUIZ_SPARKLING_PRODUCER = {
  "bone_dry:toasty": "egly_ouriet",
  "bone_dry:fresh":  "laherte",
  "classic:toasty":  "bereche",
  "classic:fresh":   "pierre_peters"
};

// ── Sub regions ─────────────────────────────────────────────────────────────
// profiles use one scale for all of France, 1 (low) to 5 (high); tannin 0 = none.
// Scores, ageing and price levels are editorial judgement, not official data.
// shared = appellations that cover the whole region and are also made here (optional).
const PROFILE_AXES = { body:'Body', acidity:'Acidity', tannin:'Tannin', sweetness:'Sweetness', oak:'Oak' };

const SUBREGIONS = {
  burgundy: [
    {
      id:'chablis_auxerrois', name:'Chablis & Grand Auxerrois', wines:'Mostly white',
      tagline:'Lean, citrus driven whites and a few fresh reds from the cool north.',
      summary:'The northern outpost of Burgundy, around the town of Chablis and nearby Auxerre. Chardonnay dominates and is usually made without noticeable oak. Irancy adds reds from Pinot Noir, sometimes with a little of the rare local grape César, and Saint-Bris is the one Burgundy village known for Sauvignon Blanc. The Châtillonnais, further east on the border with Champagne, works almost entirely for sparkling Crémant de Bourgogne.',
      climate:'Cool continental, with a real risk of spring frost.',
      soils:'Kimmeridgian marl and limestone, in places rich in small fossilised oysters.',
      hectares:'~7,900 ha', grandsCrus:'1 grand cru, Chablis Grand Cru, with 7 climats',
      grapes:'Chardonnay, Pinot Noir, Sauvignon Blanc, César',
      villages:'Chablis, Irancy, Saint-Bris, Vézelay',
      profiles:[
        {style:'White', grape:'Chardonnay', body:2, acidity:5, tannin:0, sweetness:1, oak:1, aromas:'Lime zest, green apple, pear, a salty oyster shell note'},
        {style:'Red', grape:'Pinot Noir (Irancy)', body:2, acidity:4, tannin:3, sweetness:1, oak:2, aromas:'Sour cherry, violet, a touch of pepper'}
      ],
      choose:'You like crisp, dry white wine and want freshness ahead of richness.',
      pairings:['oysters','grilled fish','goat cheese','charcuterie'],
      ageing:'Village Chablis 3 to 8 years, Grand Cru 8 to 25 years', price:'€€',
      similar:[{id:'sancerre',why:'equally crisp, with Sauvignon Blanc aromas'},{id:'muscadet',why:'lighter and salty, at a lower price'}],
      appellations:['chablis','chablis_grand_cru']
    },
    {
      id:'cote_de_nuits', name:'Côte de Nuits', wines:'Mostly red',
      tagline:'The firmest and longest lived Pinot Noir in Burgundy.',
      summary:'A strip of hillside about 20 km long running south from Dijon, in places only 200 metres wide. It holds 24 of the 33 grands crus of Burgundy and is planted almost entirely with Pinot Noir. The style changes from village to village: Gevrey-Chambertin and Nuits-Saint-Georges are firm, Chambolle-Musigny is the most delicate. White wine is rare. The higher Hautes Côtes behind the slope give lighter wines at lower prices.',
      climate:'Cool continental. East facing slopes catch the morning sun.',
      soils:'Limestone and marl that change every few metres.',
      hectares:'~2,700 ha', grandsCrus:'24 grands crus',
      grapes:'Pinot Noir, a little Chardonnay',
      villages:'Marsannay, Fixin, Gevrey-Chambertin, Morey-Saint-Denis, Chambolle-Musigny, Vougeot, Vosne-Romanée, Nuits-Saint-Georges',
      profiles:[
        {style:'Red', grape:'Pinot Noir', body:3, acidity:4, tannin:3, sweetness:1, oak:4, aromas:'Red and black cherry, raspberry, liquorice; mushroom and game with age'}
      ],
      choose:'You want a serious red with perfume and structure, and you can wait for it.',
      pairings:['boeuf bourguignon','roast duck','mushrooms','époisses'],
      ageing:'Village wines 6 to 20 years, grands crus 15 to 50 years', price:'€€€ to €€€€',
      similar:[{id:'moulin_a_vent',why:'structured Gamay at a much lower price'},{id:'morgon',why:'earthy with age, also Gamay'}],
      appellations:['gevrey_chambertin','chambolle_musigny','vosne_romanee','nuits_saint_georges']
    },
    {
      id:'cote_de_beaune', name:'Côte de Beaune', wines:'White and red',
      tagline:'Rich, oak aged Chardonnay and softer Pinot Noir.',
      summary:'The southern half of the Côte d’Or, around the town of Beaune. Seven of its eight grands crus are known above all for white wine, and Meursault, Puligny-Montrachet and Chassagne-Montrachet set the standard for Chardonnay aged in oak. The reds are usually softer than in the Côte de Nuits, with Pommard as the firm exception and Volnay as the most fragrant.',
      climate:'Cool continental. East and south east facing slopes.',
      soils:'Marl, limestone and clay. Soils rich in marl are often given to Chardonnay.',
      hectares:'~4,800 ha', grandsCrus:'8 grands crus',
      grapes:'Chardonnay, Pinot Noir',
      villages:'Aloxe-Corton, Savigny-lès-Beaune, Beaune, Pommard, Volnay, Meursault, Puligny-Montrachet, Chassagne-Montrachet, Saint-Aubin, Santenay',
      profiles:[
        {style:'White', grape:'Chardonnay', body:4, acidity:4, tannin:0, sweetness:1, oak:4, aromas:'Ripe lemon, golden apple, hazelnut, butter, toasted almond'},
        {style:'Red', grape:'Pinot Noir', body:3, acidity:4, tannin:2, sweetness:1, oak:3, aromas:'Red cherry, raspberry, tobacco; game with age'}
      ],
      choose:'You want a rich white for a special meal, or a gentler red Burgundy.',
      pairings:['lobster','roast chicken','veal','mushrooms in cream'],
      ageing:'Village whites 5 to 12 years, village reds 6 to 15 years', price:'€€€',
      similar:[{id:'pessac_leognan',why:'oak aged white from Sauvignon Blanc and Sémillon'},{id:'cotes_du_jura',why:'Chardonnay with a nutty side'}],
      appellations:['meursault','puligny_montrachet','chassagne_montrachet','pommard','volnay','saint_aubin']
    },
    {
      id:'cote_chalonnaise', name:'Côte Chalonnaise', wines:'White and red',
      tagline:'Five villages with good value in both colours.',
      summary:'About 25 km long and 7 km wide, between the Côte de Beaune and the Mâconnais. Mercurey and Givry are best known for red wine, Rully makes both colours, Montagny is white, and Bouzeron is the one village appellation reserved for the Aligoté grape. There are no grands crus. The area is also regarded as a birthplace of Crémant de Bourgogne.',
      climate:'Continental, slightly cooler than its position suggests.',
      soils:'Limestone mixed with clay or gravel, similar to the Côte de Beaune.',
      hectares:'~2,200 ha', grandsCrus:'None',
      grapes:'Pinot Noir, Chardonnay, Aligoté',
      villages:'Bouzeron, Rully, Mercurey, Givry, Montagny',
      profiles:[
        {style:'White', grape:'Chardonnay', body:3, acidity:4, tannin:0, sweetness:1, oak:2, aromas:'White flowers, citrus, honey'},
        {style:'Red', grape:'Pinot Noir', body:2, acidity:4, tannin:2, sweetness:1, oak:2, aromas:'Red berries, sour cherry, damson, earth'}
      ],
      choose:'You want real village Burgundy without the prices of the Côte d’Or.',
      pairings:['coq au vin','roast chicken','charcuterie','mushrooms'],
      ageing:'Village wines 2 to 8 years, best premiers crus up to 15', price:'€€',
      similar:[{id:'saint_aubin',why:'taut Chardonnay with more depth'},{id:'fleurie',why:'light, fragrant red from Gamay'}],
      appellations:['bouzeron','rully','mercurey','givry','montagny']
    },
    {
      id:'maconnais', name:'Mâconnais', wines:'Mostly white',
      tagline:'Round, ripe Chardonnay for everyday drinking.',
      summary:'The southern end of Burgundy, a band of vines about 35 km long between Sennecey-le-Grand and Saint-Vérand. Chardonnay makes up about 80% of the plantings, and Gamay is the main red grape. Most wines are made to be drunk young, while Pouilly-Fuissé, below the rocks of Solutré and Vergisson, gives fuller wines and has had its own premiers crus since 2020.',
      climate:'The warmest part of Burgundy, which gives riper fruit.',
      soils:'Limestone and clay.',
      hectares:'~6,100 ha', grandsCrus:'None',
      grapes:'Chardonnay, Gamay, Pinot Noir',
      villages:'Mâcon, Pouilly-Fuissé, Pouilly-Loché, Pouilly-Vinzelles, Saint-Véran, Viré-Clessé',
      profiles:[
        {style:'White', grape:'Chardonnay', body:3, acidity:3, tannin:0, sweetness:1, oak:2, aromas:'Yellow apple, white peach, citrus; melon in warm years'}
      ],
      choose:'You want an easy, generous white that is ready to drink now.',
      pairings:['roast chicken','cured pork','river fish','soft cheese'],
      ageing:'Mâcon-Villages 1 to 4 years, Pouilly-Fuissé 3 to 10 years', price:'€ to €€',
      similar:[{id:'saint_aubin',why:'tighter and more mineral Chardonnay'},{id:'cotes_du_jura',why:'Chardonnay with a nutty side'}],
      appellations:['macon_villages','pouilly_fuisse']
    }
  ],
  bordeaux: [
    {
      id:'medoc', name:'Médoc', wines:'Red',
      tagline:'Firm, long lived Cabernet Sauvignon from the Left Bank.',
      summary:'The peninsula north west of Bordeaux, between the Atlantic and the Gironde estuary, with about 16% of the Bordeaux vineyard. Cabernet Sauvignon ripens well on its warm gravel and leads most blends, supported by Merlot. Pauillac is the most powerful village, Margaux the most fragrant, Saint-Julien sits between the two, and Saint-Estèphe is firm because of its clay. Most red wines in the 1855 classification come from here.',
      climate:'Maritime and mild. The estuary softens extremes.',
      soils:'Deep, well drained gravel, with more clay in Saint-Estèphe.',
      hectares:'~13,600 ha for the whole peninsula', grandsCrus:'Home of the 1855 classification',
      grapes:'Cabernet Sauvignon, Merlot, Cabernet Franc, Petit Verdot',
      villages:'Saint-Estèphe, Pauillac, Saint-Julien, Margaux, Moulis, Listrac',
      profiles:[
        {style:'Red', grape:'Cabernet Sauvignon blend', body:4, acidity:4, tannin:5, sweetness:1, oak:4, aromas:'Blackcurrant, cedar, graphite; tobacco and leather with age'}
      ],
      choose:'You want a structured red for a roast, or a bottle to keep for many years.',
      pairings:['rack of lamb','côte de boeuf','venison','aged cheddar'],
      ageing:'Good wines 10 to 25 years, top estates 40 years or more', price:'€€ to €€€€',
      similar:[{id:'madiran',why:'equally firm, from Tannat, at a lower price'},{id:'bandol',why:'powerful and age worthy, from Mourvèdre'}],
      appellations:['saint_estephe','pauillac','saint_julien','margaux']
    },
    {
      id:'graves_leognan', name:'Graves & Pessac-Léognan', wines:'Red and white',
      tagline:'Fresher reds and the best dry whites of Bordeaux.',
      summary:'The vineyards south of the city along the Garonne, named after their gravel. Pessac-Léognan, separated from Graves in 1987, is the more prestigious northern part and home to Château Haut-Brion. The reds are often lighter and fresher than in the Médoc, with a smoky note. The dry whites blend Sauvignon Blanc and Sémillon, and the best are aged in oak.',
      climate:'Maritime. The gravel stores heat by day and returns it at night.',
      soils:'Gravel and pebbles over limestone, clay and iron rich hardpan.',
      hectares:'~5,000 ha', grandsCrus:'Own classification of the Graves estates',
      grapes:'Merlot, Cabernet Sauvignon, Cabernet Franc, Sémillon, Sauvignon Blanc',
      villages:'Pessac, Léognan, Martillac, Portets, Langon',
      profiles:[
        {style:'Red', grape:'Merlot and Cabernet Sauvignon', body:3, acidity:4, tannin:4, sweetness:1, oak:3, aromas:'Red and black fruit, smoke, a hint of pepper'},
        {style:'White', grape:'Sauvignon Blanc and Sémillon', body:3, acidity:4, tannin:0, sweetness:1, oak:3, aromas:'Citrus, white flowers; richer and toasty when aged in oak'}
      ],
      choose:'You want Bordeaux with freshness, or a serious dry white for dinner.',
      pairings:['duck confit','roast lamb','grilled fish','oysters'],
      ageing:'Reds 5 to 25 years, whites 3 to 15 years', price:'€€ to €€€',
      similar:[{id:'meursault',why:'rich, oak aged white from Chardonnay'},{id:'bergerac',why:'same grapes at a lower price'}],
      appellations:['pessac_leognan','graves']
    },
    {
      id:'right_bank', name:'Right Bank', wines:'Red',
      tagline:'Round, velvety Merlot from Saint-Émilion, Pomerol and their neighbours.',
      summary:'The vineyards around Libourne on the right bank of the Dordogne. Merlot leads here, supported by Cabernet Franc, and the wines are rounder and ready earlier than in the Médoc. Pomerol is the richest, Saint-Émilion ranges from firm wines on the limestone plateau to softer ones on lower ground, and Fronsac and Castillon offer a similar style for less money.',
      climate:'Maritime, a little further from the ocean than the Médoc.',
      soils:'Limestone plateau, clay and limestone slopes, clay and gravel with iron in Pomerol.',
      hectares:'~9,300 ha in the four appellations listed here', grandsCrus:'Saint-Émilion has its own classification, Pomerol has none',
      grapes:'Merlot, Cabernet Franc, Cabernet Sauvignon',
      villages:'Saint-Émilion, Pomerol, Fronsac, Castillon-la-Bataille',
      profiles:[
        {style:'Red', grape:'Merlot and Cabernet Franc', body:4, acidity:3, tannin:3, sweetness:1, oak:4, aromas:'Plum, red berries, violet, cocoa; truffle and leather with age'}
      ],
      choose:'You like a full red with soft tannins that is often ready within ten years.',
      pairings:['duck confit','game','roast beef','truffle'],
      ageing:'Most wines 5 to 15 years, top estates 30 years', price:'€€ to €€€€',
      similar:[{id:'pecharmant',why:'structured red from the same grapes, near Bergerac'},{id:'chinon',why:'Cabernet Franc on its own, lighter and fresher'}],
      appellations:['saint_emilion','pomerol','fronsac','castillon']
    },
    {
      id:'sauternes_barsac', name:'Sauternes & Barsac', wines:'Sweet white',
      tagline:'Rich sweet wines made with noble rot.',
      summary:'A small area on the left bank of the Garonne, surrounded by Graves. The cool Ciron river meets the Garonne and brings morning fog, followed by sunny afternoons. These conditions favour noble rot, which concentrates sugar and flavour in Sémillon and Sauvignon Blanc. Château d’Yquem stands alone at the top of the 1855 classification of sweet wines. Barsac is usually lighter and fresher than Sauternes.',
      climate:'Maritime, with autumn fog in the morning and sun in the afternoon.',
      soils:'Sandy gravel mixed with silt and clay, well drained.',
      hectares:'~1,600 ha', grandsCrus:'27 estates classified in 1855',
      grapes:'Sémillon, Sauvignon Blanc, Sauvignon Gris, Muscadelle',
      villages:'Sauternes, Barsac, Bommes, Fargues, Preignac',
      profiles:[
        {style:'Sweet white', grape:'Sémillon and Sauvignon Blanc', body:5, acidity:4, tannin:0, sweetness:5, oak:4, aromas:'Apricot, honey, candied citrus, pineapple; nuts, fig and caramel with age'}
      ],
      choose:'You want a great sweet wine for foie gras, blue cheese or dessert.',
      pairings:['foie gras','roquefort','roast chicken','fruit tart'],
      ageing:'5 to 40 years, the greatest far longer', price:'€€ to €€€€',
      similar:[{id:'monbazillac',why:'same grapes and noble rot, much cheaper'},{id:'quarts_de_chaume',why:'sweet Chenin Blanc with higher acidity'}],
      appellations:['sauternes','barsac']
    },
    {
      id:'entre_deux_mers_area', name:'Entre-Deux-Mers', wines:'Mostly white',
      tagline:'Light, crisp whites for every day.',
      summary:'The wide, hilly land between the Garonne and the Dordogne. The appellation is known for dry whites blended from Sauvignon Blanc, Sémillon and Muscadelle, made to be drunk young. Red wine may also carry the name since 2023. Much of the red from this area is sold as Bordeaux or Bordeaux Supérieur.',
      climate:'Maritime and temperate.',
      soils:'Clay and limestone with varying amounts of gravel.',
      hectares:'~1,800 ha under this appellation', grandsCrus:'No classification',
      grapes:'Sauvignon Blanc, Sémillon, Muscadelle, Sauvignon Gris, Merlot',
      villages:'Créon, Targon, Sauveterre-de-Guyenne, Cadillac',
      profiles:[
        {style:'White', grape:'Sauvignon Blanc blend', body:2, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'Lemon, grapefruit, white flowers'}
      ],
      choose:'You want a fresh, inexpensive white for an aperitif or seafood.',
      pairings:['oysters','grilled fish','salads','goat cheese'],
      ageing:'1 to 4 years', price:'€',
      similar:[{id:'sancerre',why:'more intense Sauvignon Blanc'},{id:'muscadet',why:'equally light, with a salty edge'}],
      appellations:['entre_deux_mers']
    }
  ],
  rhone: [
    {
      id:'northern_rhone', name:'Northern Rhône', wines:'Mostly red',
      tagline:'Peppery Syrah and perfumed whites from steep granite slopes.',
      summary:'A narrow strip between Vienne and Valence, mostly steep, terraced slopes, with flatter land in Crozes-Hermitage. Syrah is the only red grape. It gives firm, spicy wines, from the generous reds of Crozes-Hermitage to the long lived ones of Hermitage, Côte-Rôtie and Cornas. Whites come from Viognier in Condrieu and Château-Grillet, and from Marsanne and Roussanne elsewhere.',
      climate:'Between continental and Mediterranean, with a fairly late harvest.',
      soils:'Mostly granite, with gneiss, clay, sand and some limestone.',
      hectares:'~4,500 ha', grandsCrus:'8 crus',
      grapes:'Syrah, Viognier, Marsanne, Roussanne',
      villages:'Ampuis, Condrieu, Tain-l’Hermitage, Tournon, Cornas, Saint-Péray',
      profiles:[
        {style:'Red', grape:'Syrah', body:4, acidity:4, tannin:4, sweetness:1, oak:3, aromas:'Blackberry, black pepper, violet, olive; leather and smoke with age'},
        {style:'White', grape:'Viognier, or Marsanne and Roussanne', body:4, acidity:2, tannin:0, sweetness:1, oak:3, aromas:'Apricot, honeysuckle, hawthorn, hazelnut'}
      ],
      choose:'You like savoury, spicy reds, or a full white with an intense scent.',
      pairings:['grilled lamb','venison','scallops','mature cheese'],
      ageing:'Crozes-Hermitage and Saint-Joseph 4 to 15 years, Hermitage 10 to 40 years, Condrieu 3 to 8 years', price:'€€ to €€€€',
      similar:[{id:'pic_saint_loup',why:'Syrah led and fresh, at a lower price'},{id:'gevrey_chambertin',why:'firm and savoury, from Pinot Noir'}],
      appellations:['cote_rotie','condrieu','chateau_grillet','saint_joseph','hermitage','crozes_hermitage','cornas','saint_peray']
    },
    {
      id:'southern_rhone', name:'Southern Rhône', wines:'Mostly red',
      tagline:'Warm, generous Grenache blends with Mediterranean herbs.',
      summary:'The wide, sunny plains and hills around Orange and Avignon. Grenache leads the blends, supported by Syrah and Mourvèdre. Châteauneuf-du-Pape is the best known name, followed by Gigondas and Vacqueyras. Tavel makes only rosé, fuller and darker than the rosés of Provence, and Beaumes-de-Venise makes red wine as well as its well known sweet fortified Muscat.',
      climate:'Mediterranean, hot and dry, with the strong Mistral wind.',
      soils:'Large rolled pebbles, sand, clay and limestone.',
      hectares:'~11,400 ha of crus', grandsCrus:'10 crus, 7 of them on this site',
      grapes:'Grenache, Syrah, Mourvèdre, Cinsault, Clairette, Muscat',
      villages:'Châteauneuf-du-Pape, Gigondas, Vacqueyras, Rasteau, Beaumes-de-Venise, Tavel, Lirac',
      profiles:[
        {style:'Red', grape:'Grenache blend', body:5, acidity:2, tannin:3, sweetness:1, oak:2, aromas:'Raspberry, plum, dried herbs, liquorice; leather with age'},
        {style:'Rosé', grape:'Grenache blend (Tavel)', body:3, acidity:3, tannin:1, sweetness:1, oak:1, aromas:'Red berries, orange peel, spice'},
        {style:'Sweet fortified', grape:'Muscat (Beaumes-de-Venise)', body:4, acidity:3, tannin:0, sweetness:5, oak:1, aromas:'Fresh grape, orange blossom, apricot'}
      ],
      choose:'You want a warm, full red for stews and grilled meat.',
      pairings:['daube','grilled lamb','wild boar','ratatouille'],
      ageing:'Most reds 5 to 15 years, top Châteauneuf-du-Pape 25 years, Tavel 2 to 6 years', price:'€€ to €€€',
      similar:[{id:'terrasses_du_larzac',why:'similar grapes, fresher because of altitude'},{id:'bandol',why:'darker and firmer, from Mourvèdre'}],
      appellations:['chateauneuf_du_pape','gigondas','vacqueyras','lirac','tavel','rasteau','beaumes_de_venise']
    }
  ],
  champagne: [
    {
      id:'montagne_de_reims', name:'Montagne de Reims', wines:'Sparkling',
      tagline:'Full, structured Champagne led by Pinot Noir.',
      summary:'The wooded hill between Reims and Épernay, with vines on its slopes. Pinot Noir leads with about 41% of the vines, followed by Meunier and Chardonnay. Nine of the 17 grand cru villages are here. Verzenay and Verzy are firm and fresh, Bouzy and Ambonnay are richer. The wines bring body and structure to many house blends.',
      climate:'Cool, with a long ripening season. Slopes face in several directions.',
      soils:'Mostly chalk, with sand and clay in places.',
      hectares:'~8,000 ha', grandsCrus:'9 grand cru villages',
      grapes:'Pinot Noir, Meunier, Chardonnay',
      villages:'Verzenay, Verzy, Mailly-Champagne, Ambonnay, Bouzy, Louvois',
      profiles:[
        {style:'Sparkling, brut', grape:'Pinot Noir led blend', body:4, acidity:4, tannin:0, sweetness:1, oak:2, aromas:'Red apple, cherry, red berries; brioche and nuts with age'}
      ],
      choose:'You want a Champagne with enough body for a full meal.',
      pairings:['roast chicken','veal','mushrooms','comté'],
      ageing:'Non vintage 2 to 5 years, vintage 8 to 20 years', price:'€€ to €€€€',
      similar:[{id:'cremant_du_jura',why:'fresh sparkling wine at a much lower price'},{id:'chablis_grand_cru',why:'still white with similar depth and freshness'}],
      appellations:[], shared:['champagne_aoc','coteaux_champenois','ratafia']
    },
    {
      id:'vallee_de_la_marne', name:'Vallée de la Marne', wines:'Sparkling',
      tagline:'Round, fruity Champagne led by Meunier.',
      summary:'Vineyards on both banks of the Marne, from the villages around Épernay west to the Aisne. Meunier covers about 59% of the vines, more than anywhere else in Champagne. It gives supple, fruity wines that are pleasant early. Aÿ and Tours-sur-Marne, in the east, are grand cru villages known for Pinot Noir.',
      climate:'Cool, with a risk of spring frost near the river.',
      soils:'Chalk in the east, more clay, marl and sand towards the west.',
      hectares:'~12,100 ha', grandsCrus:'2 grand cru villages',
      grapes:'Meunier, Pinot Noir, Chardonnay',
      villages:'Aÿ, Tours-sur-Marne, Hautvillers, Damery, Dormans, Château-Thierry',
      profiles:[
        {style:'Sparkling, brut', grape:'Meunier led blend', body:3, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'Ripe apple, pear, yellow plum; a light smoky note'}
      ],
      choose:'You like a soft, fruity Champagne to open now.',
      pairings:['charcuterie','salmon','roast poultry','soft cheese'],
      ageing:'Most 2 to 5 years, vintage 5 to 12 years', price:'€€ to €€€',
      similar:[{id:'cremant_alsace',why:'soft orchard fruit at a lower price'},{id:'cremant_de_loire',why:'fresh and easy to drink, good value'}],
      appellations:[], shared:['champagne_aoc','coteaux_champenois','ratafia']
    },
    {
      id:'cote_des_blancs', name:'Côte des Blancs', wines:'Sparkling',
      tagline:'Precise, chalky Chardonnay that ages very well.',
      summary:'A chalk slope running south from Épernay, planted almost entirely with Chardonnay. It is the home of blanc de blancs, Champagne made only from white grapes. Six villages are grand cru: Avize, Chouilly, Cramant, Le Mesnil-sur-Oger, Oger and Oiry. The wines are lean and fresh when young and gain depth with time.',
      climate:'Cool, with slopes that face mostly east.',
      soils:'Pure chalk close to the surface.',
      hectares:'~4,900 ha without Sézanne', grandsCrus:'6 grand cru villages',
      grapes:'Chardonnay, with a little Pinot Noir and Meunier',
      villages:'Cramant, Avize, Oger, Le Mesnil-sur-Oger, Vertus, Chouilly',
      profiles:[
        {style:'Sparkling, blanc de blancs', grape:'Chardonnay', body:2, acidity:5, tannin:0, sweetness:1, oak:1, aromas:'Lemon, green apple, white flowers, chalk; toast and hazelnut with age'}
      ],
      choose:'You like a dry, precise Champagne for seafood, or one to keep.',
      pairings:['oysters','caviar','sushi','grilled fish'],
      ageing:'Non vintage 3 to 7 years, vintage 10 to 25 years', price:'€€ to €€€€',
      similar:[{id:'chablis',why:'still Chardonnay with the same freshness'},{id:'puligny_montrachet',why:'precise still Chardonnay with more body'}],
      appellations:[], shared:['champagne_aoc','coteaux_champenois','ratafia']
    },
    {
      id:'cote_de_sezanne', name:'Côte de Sézanne', wines:'Sparkling',
      tagline:'Riper, rounder Chardonnay from the south of the Marne.',
      summary:'A smaller area south west of the Côte des Blancs, with 12 villages. Chardonnay covers about 75% of the vines. The wines are rounder and riper than in the Côte des Blancs and ready earlier. Much of the crop goes into the blends of large houses, so the name is rarely seen on labels.',
      climate:'Cool, slightly warmer than the Côte des Blancs.',
      soils:'Chalk with more clay and marl.',
      hectares:'~1,400 ha', grandsCrus:'None',
      grapes:'Chardonnay, Pinot Noir, Meunier',
      villages:'Sézanne, Bethon, Barbonne-Fayel, Montgenost',
      profiles:[
        {style:'Sparkling, brut', grape:'Chardonnay led', body:3, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'White peach, ripe apple, citrus'}
      ],
      choose:'You want a Chardonnay led Champagne that is soft and ready to drink.',
      pairings:['scallops','roast chicken','goat cheese','aperitif'],
      ageing:'3 to 8 years', price:'€€',
      similar:[{id:'cremant_du_jura',why:'fresh sparkling wine at a lower price'},{id:'macon_villages',why:'still Chardonnay with ripe fruit'}],
      appellations:[], shared:['champagne_aoc','coteaux_champenois','ratafia']
    },
    {
      id:'cote_des_bar', name:'Côte des Bar', wines:'Sparkling',
      tagline:'Generous Pinot Noir from the south, close to Chablis.',
      summary:'The southern part of Champagne, in the Aube, more than 100 km from Épernay and closer to Chablis. Pinot Noir covers about 84% of the vines. The soil is Kimmeridgian marl and limestone as in Chablis, not chalk. The wines are ripe and full of fruit. Many small growers bottle their own Champagne here. Les Riceys is also known for a rare still rosé.',
      climate:'Cool, a little warmer and more continental than around Reims.',
      soils:'Kimmeridgian marl and limestone.',
      hectares:'~7,900 ha', grandsCrus:'None',
      grapes:'Pinot Noir, Chardonnay, Meunier',
      villages:'Les Riceys, Bar-sur-Seine, Bar-sur-Aube, Celles-sur-Ource, Urville',
      profiles:[
        {style:'Sparkling, blanc de noirs', grape:'Pinot Noir', body:4, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'Red berries, ripe apple, plum, a little spice'}
      ],
      choose:'You want a full, fruity Champagne from a grower at a fair price.',
      pairings:['charcuterie','duck','salmon','chaource'],
      ageing:'2 to 8 years', price:'€€ to €€€',
      similar:[{id:'chablis',why:'same soil, still Chardonnay'},{id:'cremant_de_loire',why:'fresh sparkling wine for less money'}],
      appellations:[], shared:['champagne_aoc','coteaux_champenois','ratafia']
    }
  ],
  alsace: [
    {
      id:'bas_rhin', name:'Bas-Rhin', wines:'Mostly white',
      tagline:'Lighter, fresher whites from the northern half.',
      summary:'The northern half of Alsace, from Marlenheim west of Strasbourg to the area around Sélestat, with a small separate area near Cleebourg. The wines are often a little lighter and fresher than further south. Riesling does well around Andlau and Dambach-la-Ville. Mittelbergheim is known for Sylvaner, which can even be grand cru on the Zotzenberg. Kirchberg de Barr is one of three grands crus that also allow red wine from Pinot Noir.',
      climate:'Semi continental, a little cooler and wetter than the south.',
      soils:'Very varied: granite, schist, sandstone, limestone and marl.',
      hectares:'~6,700 ha', grandsCrus:'14 of the 51 grands crus',
      grapes:'Riesling, Pinot Blanc, Sylvaner, Pinot Gris, Gewurztraminer, Pinot Noir',
      villages:'Marlenheim, Barr, Mittelbergheim, Andlau, Dambach-la-Ville, Cleebourg',
      profiles:[
        {style:'Dry white', grape:'Riesling', body:2, acidity:5, tannin:0, sweetness:1, oak:1, aromas:'Lemon, green apple, white flowers, wet stone'},
        {style:'Light dry white', grape:'Sylvaner or Pinot Blanc', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Apple, fresh herbs, white flowers'},
        {style:'Red', grape:'Pinot Noir', body:2, acidity:4, tannin:2, sweetness:1, oak:2, aromas:'Cherry, raspberry, a little spice'}
      ],
      choose:'You want a fresh, dry white with a clear grape character.',
      pairings:['choucroute','trout','tarte flambée','asparagus'],
      ageing:'Most 2 to 6 years, grand cru Riesling 5 to 20 years', price:'€ to €€',
      similar:[{id:'chablis',why:'equally dry and fresh, from Chardonnay'},{id:'muscadet',why:'light and fresh, with a salty edge'}],
      appellations:[], shared:['alsace_aoc','alsace_grand_cru','cremant_alsace','vendanges_tardives','sgn']
    },
    {
      id:'haut_rhin', name:'Haut-Rhin', wines:'Mostly white',
      tagline:'Fuller, richer whites and most of the grands crus.',
      summary:'The southern half of Alsace, from the area around Bergheim and Ribeauvillé past Colmar to Thann. The Vosges shield it from rain, and it is the drier and sunnier half. Riesling is fuller here, and Gewurztraminer and Pinot Gris become rich and aromatic. Some wines keep a little sugar, so check the sweetness on the label. Warm autumns also allow sweet late harvest wines.',
      climate:'Semi continental, sunny and very dry around Colmar.',
      soils:'Very varied: granite, limestone, marl, sandstone, and volcanic rock at the Rangen in Thann.',
      hectares:'~8,900 ha', grandsCrus:'37 of the 51 grands crus',
      grapes:'Riesling, Gewurztraminer, Pinot Gris, Pinot Blanc, Muscat, Pinot Noir',
      villages:'Ribeauvillé, Riquewihr, Kaysersberg, Turckheim, Eguisheim, Rouffach, Guebwiller, Thann',
      profiles:[
        {style:'Dry white', grape:'Riesling', body:3, acidity:5, tannin:0, sweetness:1, oak:1, aromas:'Lime, peach, wet stone; petrol and honey with age'},
        {style:'Aromatic white', grape:'Gewurztraminer or Pinot Gris', body:4, acidity:2, tannin:0, sweetness:2, oak:1, aromas:'Lychee, rose and ginger from Gewurztraminer; pear, honey and smoke from Pinot Gris'},
        {style:'Sweet white', grape:'Late harvest Gewurztraminer, Pinot Gris or Riesling', body:5, acidity:3, tannin:0, sweetness:4, oak:1, aromas:'Candied fruit, honey, mango, spice'}
      ],
      choose:'You want an intense, aromatic white for spicy food, rich dishes or strong cheese.',
      pairings:['munster cheese','foie gras','thai food','roast pork'],
      ageing:'Most 3 to 8 years, grand cru 8 to 25 years, sweet wines 10 to 40 years', price:'€ to €€€',
      similar:[{id:'condrieu',why:'full and very aromatic, from Viognier'},{id:'jurançon',why:'intense white from the south west, dry or sweet'}],
      appellations:[], shared:['alsace_aoc','alsace_grand_cru','cremant_alsace','vendanges_tardives','sgn']
    }
  ],
  loire: [
    {
      id:'pays_nantais', name:'Pays Nantais', wines:'White',
      tagline:'Light, salty whites for seafood.',
      summary:'The vineyards around Nantes, near the Atlantic. Melon de Bourgogne makes Muscadet, a light and very dry white. Many bottles are marked sur lie, which means the wine rested on its yeast until bottling and gained texture and a slight sparkle. The village wines, such as Clisson and Gorges, stay on the lees for at least 18 to 24 months and are deeper and age better.',
      climate:'Oceanic, with mild winters.',
      soils:'Gneiss, mica schist and granite.',
      hectares:'~6,400 ha of Muscadet, ~5,100 of them Sèvre et Maine', grandsCrus:'None, but village wines such as Clisson and Gorges',
      grapes:'Melon de Bourgogne, Folle Blanche',
      villages:'Clisson, Gorges, Vallet, Le Pallet, Saint-Fiacre-sur-Maine',
      profiles:[
        {style:'White', grape:'Melon de Bourgogne', body:1, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'Lemon, green apple, white flowers, sea salt'}
      ],
      choose:'You want a light, inexpensive white for oysters and mussels.',
      pairings:['oysters','mussels','grilled fish','prawns'],
      ageing:'Most 1 to 5 years, village wines 5 to 10 years', price:'€',
      similar:[{id:'picpoul_de_pinet',why:'equally fresh, from the Mediterranean coast'},{id:'entre_deux_mers',why:'light and dry, with more citrus and herbs'}],
      appellations:['muscadet']
    },
    {
      id:'anjou_saumur', name:'Anjou & Saumur', wines:'White, rosé, red, sweet and sparkling',
      tagline:'Chenin Blanc in every style, from bone dry to very sweet.',
      summary:'The most varied part of the Loire, around Angers and Saumur. Chenin Blanc gives firm dry whites in Savennières and great sweet wines along the Layon, where autumn mist brings noble rot. Quarts de Chaume is the only grand cru of the Loire. Rosé is the largest production in Anjou, mostly off dry. Saumur and Saumur-Champigny make fresh reds from Cabernet Franc, and Saumur is also a centre for sparkling wine.',
      climate:'Oceanic, mild and fairly dry.',
      soils:'Dark schist and volcanic rock in Anjou, pale tuffeau limestone around Saumur.',
      hectares:'~20,450 ha of vines in Maine-et-Loire', grandsCrus:'1 grand cru, Quarts de Chaume',
      grapes:'Chenin Blanc, Cabernet Franc, Cabernet Sauvignon, Grolleau, Gamay',
      villages:'Savennières, Rochefort-sur-Loire, Thouarcé, Brissac, Saumur, Montreuil-Bellay',
      profiles:[
        {style:'Dry white', grape:'Chenin Blanc', body:4, acidity:5, tannin:0, sweetness:1, oak:2, aromas:'Apple, quince, honey, chamomile'},
        {style:'Sweet white', grape:'Chenin Blanc', body:5, acidity:5, tannin:0, sweetness:5, oak:2, aromas:'Acacia honey, apricot, candied fruit, orange peel'},
        {style:'Rosé, off dry', grape:'Grolleau and Cabernet', body:2, acidity:3, tannin:0, sweetness:3, oak:1, aromas:'Strawberry, redcurrant, rose'},
        {style:'Red', grape:'Cabernet Franc', body:3, acidity:4, tannin:3, sweetness:1, oak:2, aromas:'Raspberry, violet, a hint of green pepper'},
        {style:'Sparkling', grape:'Chenin Blanc led blend', body:2, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'Apple, pear, white flowers'}
      ],
      choose:'You want a serious dry white, or a sweet wine that stays fresh.',
      pairings:['pike in butter sauce','rillettes','blue cheese','fruit tart'],
      ageing:'Rosé 1 to 3 years, reds 3 to 8 years, Savennières 8 to 25 years, sweet wines 10 to 40 years', price:'€ to €€€',
      similar:[{id:'sauternes',why:'richer sweet wine with less acidity'},{id:'jurançon',why:'sweet or dry, also with high acidity'}],
      appellations:['anjou','savennieres','quarts_de_chaume','bonnezeaux'], shared:['cremant_de_loire']
    },
    {
      id:'touraine', name:'Touraine', wines:'White, red, rosé and sparkling',
      tagline:'Vouvray for Chenin Blanc, Chinon and Bourgueil for Cabernet Franc.',
      summary:'The vineyards around Tours, on pale tuffeau limestone that was also cut out for cellars. Vouvray makes Chenin Blanc in every style, dry, off dry, sweet and sparkling, so check the label. Chinon and Bourgueil make the best known Cabernet Franc reds of France. Wines from gravel are light and ready early, those from limestone slopes are firmer and age well.',
      climate:'Between oceanic and continental, with mild autumns.',
      soils:'Tuffeau limestone, clay with flint, and gravel terraces near the rivers.',
      hectares:'~6,000 ha in the three appellations listed here', grandsCrus:'None',
      grapes:'Chenin Blanc, Cabernet Franc, Sauvignon Blanc, Gamay',
      villages:'Vouvray, Rochecorbon, Chinon, Cravant-les-Coteaux, Bourgueil, Restigné',
      profiles:[
        {style:'Red', grape:'Cabernet Franc', body:3, acidity:4, tannin:3, sweetness:1, oak:2, aromas:'Raspberry, redcurrant, violet, green pepper; leather and spice with age'},
        {style:'Dry to off dry white', grape:'Chenin Blanc', body:3, acidity:5, tannin:0, sweetness:2, oak:1, aromas:'Apple, quince, white flowers; honey with age'},
        {style:'Sweet white', grape:'Chenin Blanc', body:4, acidity:5, tannin:0, sweetness:5, oak:1, aromas:'Honey, quince paste, candied apricot'},
        {style:'Sparkling', grape:'Chenin Blanc', body:2, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'Apple, pear, white flowers, a little brioche'}
      ],
      choose:'You like a fresh, medium red, or a white with fruit and high acidity.',
      pairings:['goat cheese','roast pork','rillettes','salmon'],
      ageing:'Reds 3 to 10 years, top sites 20 years, dry Vouvray 5 to 15 years, sweet Vouvray 20 to 50 years', price:'€ to €€',
      similar:[{id:'saint_emilion',why:'fuller red, with Cabernet Franc in the blend'},{id:'alsace_aoc',why:'fresh whites, dry or with a little sugar'}],
      appellations:['vouvray','chinon','bourgueil'], shared:['cremant_de_loire']
    },
    {
      id:'centre_loire', name:'Centre Loire', wines:'Mostly white',
      tagline:'The reference for crisp Sauvignon Blanc.',
      summary:'The eastern vineyards of the Loire, closer to Burgundy than to the sea. Sauvignon Blanc from Sancerre and Pouilly-Fumé is dry, precise and fragrant, with a smoky note on flint soils. Sancerre also makes red and rosé from Pinot Noir, about 16% of its sales. Menetou-Salon, Quincy and Reuilly nearby offer a similar style for less money.',
      climate:'Temperate with a continental influence, cold winters and warm summers.',
      soils:'Kimmeridgian marl, stony limestone called caillottes, and flint.',
      hectares:'~6,000 ha', grandsCrus:'None',
      grapes:'Sauvignon Blanc, Pinot Noir',
      villages:'Sancerre, Chavignol, Bué, Pouilly-sur-Loire, Menetou-Salon, Quincy, Reuilly',
      profiles:[
        {style:'White', grape:'Sauvignon Blanc', body:2, acidity:5, tannin:0, sweetness:1, oak:1, aromas:'Grapefruit, lemon, gooseberry, flint'},
        {style:'Red', grape:'Pinot Noir', body:2, acidity:4, tannin:2, sweetness:1, oak:2, aromas:'Cherry, redcurrant, a little spice'}
      ],
      choose:'You want a crisp, fragrant white for goat cheese or fish.',
      pairings:['crottin de Chavignol','grilled fish','asparagus','oysters'],
      ageing:'Most 2 to 8 years, top sites 10 years or more', price:'€€',
      similar:[{id:'entre_deux_mers',why:'lighter Sauvignon Blanc blend at a lower price'},{id:'chablis',why:'similar soil, from Chardonnay'}],
      appellations:['sancerre','pouilly_fume']
    }
  ],
  beaujolais: [
    {
      id:'beaujolais_structured_crus', name:'Structured crus', wines:'Red',
      tagline:'The firm, age worthy side of Gamay.',
      summary:'Five of the ten crus, all from Gamay, with more depth and tannin than the others: Morgon, Moulin-à-Vent, Chénas, Juliénas and Côte de Brouilly. Moulin-à-Vent is the most powerful, Morgon is fleshy with a note of kirsch, Juliénas is spicy. With age they can come close to red Burgundy, for less money. The split into structured and fragrant crus is ours, based on typical style.',
      climate:'Temperate, with continental, oceanic and Mediterranean influences.',
      soils:'Granite, weathered blue stone, schist, with manganese in Moulin-à-Vent.',
      hectares:'~2,750 ha', grandsCrus:'5 of the 10 crus',
      grapes:'Gamay',
      villages:'Villié-Morgon, Romanèche-Thorins, Chénas, Juliénas, Odenas',
      profiles:[
        {style:'Red', grape:'Gamay', body:3, acidity:4, tannin:3, sweetness:1, oak:2, aromas:'Cherry, kirsch, plum, violet, spice; earth and undergrowth with age'}
      ],
      choose:'You want a red with substance that still tastes fresh, or an affordable bottle to keep.',
      pairings:['roast chicken','duck','coq au vin','mushrooms'],
      ageing:'3 to 10 years, the best 15 to 20 years', price:'€ to €€',
      similar:[{id:'mercurey',why:'structured Pinot Noir from nearby Burgundy'},{id:'crozes_hermitage',why:'fresh Syrah with more pepper'}],
      appellations:['morgon','moulin_a_vent','chenas','julienas','cote_de_brouilly']
    },
    {
      id:'beaujolais_fragrant_crus', name:'Fragrant crus', wines:'Red',
      tagline:'Light, floral Gamay with soft tannins.',
      summary:'The other five crus: Fleurie, Chiroubles, Brouilly, Régnié and Saint-Amour. They put scent and fruit before power. Fleurie is floral and silky, Chiroubles has the highest vineyards and the lightest wines, and Brouilly is the largest cru and very fruity. All are pleasant young and can be served slightly cool.',
      climate:'Temperate, fresher in the high vineyards of Chiroubles.',
      soils:'Mostly pink granite and sand, with clay and limestone in places.',
      hectares:'~2,940 ha', grandsCrus:'5 of the 10 crus',
      grapes:'Gamay',
      villages:'Fleurie, Chiroubles, Régnié-Durette, Saint-Lager, Saint-Amour-Bellevue',
      profiles:[
        {style:'Red', grape:'Gamay', body:2, acidity:4, tannin:2, sweetness:1, oak:1, aromas:'Violet, iris, raspberry, strawberry, red cherry'}
      ],
      choose:'You want a light, scented red for a relaxed meal, also in summer.',
      pairings:['charcuterie','roast poultry','salmon','soft cheese'],
      ageing:'1 to 6 years, the best Fleurie up to 8 years', price:'€ to €€',
      similar:[{id:'volnay',why:'scented and fine, from Pinot Noir'},{id:'bourgueil',why:'fresh red with a little more tannin'}],
      appellations:['fleurie','chiroubles','brouilly','regnie','saint_amour']
    },
    {
      id:'beaujolais_villages_hills', name:'Beaujolais-Villages hills', wines:'Mostly red',
      tagline:'Juicy Gamay from granite hills, a step above basic Beaujolais.',
      summary:'The hills around and between the crus, in the northern and central part of the region. The soils are mostly granite and the slopes are steep. The wines have more fruit and structure than plain Beaujolais and cost less than the crus. A little white wine is made from Chardonnay.',
      climate:'Temperate, sheltered from the west by hills.',
      soils:'Granite and other old rocks, very little limestone.',
      hectares:'~2,900 ha', grandsCrus:'None',
      grapes:'Gamay, Chardonnay',
      villages:'Beaujeu, Lantignié, Quincié-en-Beaujolais, Vaux-en-Beaujolais',
      profiles:[
        {style:'Red', grape:'Gamay', body:2, acidity:4, tannin:2, sweetness:1, oak:1, aromas:'Strawberry, blackcurrant, red cherry'}
      ],
      choose:'You want an honest, inexpensive red for a weekday dinner.',
      pairings:['charcuterie','pizza','roast chicken','burgers'],
      ageing:'1 to 5 years', price:'€',
      similar:[{id:'chinon',why:'fresh red with more herbs and tannin'},{id:'marcillac',why:'light and peppery, from Fer Servadou'}],
      appellations:['beaujolais_villages']
    },
    {
      id:'southern_beaujolais', name:'Southern Beaujolais', wines:'Mostly red',
      tagline:'Easy, fruity wines to drink young, also home of Beaujolais Nouveau.',
      summary:'The gentler hills between Villefranche-sur-Saône and Lyon, known for their golden stone villages. Most wine sold simply as Beaujolais comes from here, including Beaujolais Nouveau, released on the third Thursday of November. The soils contain more clay and limestone than in the north, which also suits Chardonnay for a small amount of white.',
      climate:'Temperate and a little warmer than the northern hills.',
      soils:'Clay, marl and limestone, with some sandstone.',
      hectares:'~3,500 ha', grandsCrus:'None',
      grapes:'Gamay, Chardonnay',
      villages:'Le Bois-d’Oingt, Liergues, Bully, Theizé',
      profiles:[
        {style:'Red', grape:'Gamay', body:1, acidity:4, tannin:1, sweetness:1, oak:1, aromas:'Raspberry, redcurrant, banana in Nouveau'},
        {style:'White', grape:'Chardonnay', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Citrus, pear, white flowers'}
      ],
      choose:'You want a simple, cheerful wine to share and open now.',
      pairings:['cold cuts','salads','quiche','pizza'],
      ageing:'1 to 3 years', price:'€',
      similar:[{id:'macon_villages',why:'simple Chardonnay from the next region north'},{id:'cotes_de_provence',why:'another easy choice for summer, as rosé'}],
      appellations:['beaujolais_aoc']
    }
  ],
  provence: [
    {
      id:'provence_coast', name:'Provence Coast', wines:'Red, rosé and white',
      tagline:'Powerful Bandol reds and the seafood whites of Cassis.',
      summary:'Two small appellations by the sea between Marseille and Toulon. Bandol is known for its red wine, made from at least half Mourvèdre and aged in wood for at least 18 months. It is the most age worthy wine of Provence. By volume, though, about 70% of Bandol is rosé, fuller than most in Provence. Cassis is different: about 80% of its wine is dry white.',
      climate:'Mediterranean, very sunny, cooled by the sea.',
      soils:'Thin, stony soils on limestone, sandstone and marl.',
      hectares:'~1,800 ha', grandsCrus:'None',
      grapes:'Mourvèdre, Grenache, Cinsault, Clairette, Marsanne, Ugni Blanc',
      villages:'Bandol, La Cadière-d’Azur, Le Castellet, Sanary-sur-Mer, Cassis',
      profiles:[
        {style:'Red', grape:'Mourvèdre led blend (Bandol)', body:5, acidity:3, tannin:4, sweetness:1, oak:3, aromas:'Blackberry, dried herbs, liquorice, pepper; leather and earth with age'},
        {style:'Rosé', grape:'Mourvèdre, Grenache and Cinsault (Bandol)', body:3, acidity:3, tannin:1, sweetness:1, oak:1, aromas:'Peach, red berries, orange, herbs'},
        {style:'White', grape:'Marsanne and Clairette (Cassis)', body:3, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Citrus, white flowers, fennel, a salty note'}
      ],
      choose:'You want a powerful red to keep, or a dry white for fish soup.',
      pairings:['bouillabaisse','grilled lamb','daube','sea bass'],
      ageing:'Bandol red 8 to 20 years, Bandol rosé 1 to 5 years, Cassis 2 to 6 years', price:'€€ to €€€',
      similar:[{id:'chateauneuf_du_pape',why:'equally powerful, from Grenache'},{id:'chateau_grillet',why:'rare white from the Rhône, richer and much more expensive'}],
      appellations:['bandol','cassis']
    },
    {
      id:'provence_var', name:'Var', wines:'Mostly rosé',
      tagline:'The heartland of pale, dry rosé.',
      summary:'The largest wine area of Provence, from the coast at Saint-Tropez to the hills around Brignoles. Côtes de Provence also reaches west towards Aix. About nine bottles in ten are pale, dry rosé from Grenache, Cinsault and Syrah. Coteaux Varois, between 350 and 500 metres, is cooler and gives fresher wines. Named areas such as Sainte-Victoire and La Londe stand for more character.',
      climate:'Mediterranean and windy, cooler in the hills.',
      soils:'Limestone in the north and west, schist and other crystalline rock in the south and east.',
      hectares:'~23,200 ha', grandsCrus:'No grands crus, but a list of estates classified in 1955',
      grapes:'Grenache, Cinsault, Syrah, Mourvèdre, Tibouren, Rolle',
      villages:'La Londe-les-Maures, Pierrefeu-du-Var, Gassin, Les Arcs, Correns, Brignoles',
      profiles:[
        {style:'Rosé', grape:'Grenache and Cinsault blend', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Peach, melon, citrus, redcurrant'},
        {style:'Red', grape:'Syrah, Grenache and Mourvèdre', body:4, acidity:3, tannin:3, sweetness:1, oak:2, aromas:'Dark berries, dried herbs, pepper'},
        {style:'White', grape:'Rolle (Vermentino)', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Pear, citrus, fennel, white flowers'}
      ],
      choose:'You want a dry, fresh rosé for an aperitif or a summer meal.',
      pairings:['salade niçoise','grilled fish','tapenade','ratatouille'],
      ageing:'Rosé and white 1 to 3 years, reds 3 to 10 years', price:'€ to €€',
      similar:[{id:'tavel',why:'dry rosé with more colour and body'},{id:'irouleguy',why:'mountain rosé and red with more grip'}],
      appellations:['cotes_de_provence','coteaux_varois']
    },
    {
      id:'aix_alpilles', name:'Aix & Alpilles', wines:'Rosé, red and white',
      tagline:'Western Provence, with structured reds from Les Baux and the rarity Palette.',
      summary:'The vineyards around Aix-en-Provence and the rocky Alpilles. Coteaux d’Aix makes mostly rosé, often with some Cabernet Sauvignon in the blend. In Les Baux about half of the wine is red, firm and full of herbs. Palette is tiny, about 50 hectares, and makes long lived reds and whites from many old grape varieties.',
      climate:'Mediterranean, dry and exposed to the Mistral wind.',
      soils:'Stony clay and limestone, with limestone scree in the Alpilles and at Palette.',
      hectares:'~4,300 ha', grandsCrus:'None',
      grapes:'Grenache, Syrah, Cinsault, Cabernet Sauvignon, Mourvèdre, Clairette, Rolle',
      villages:'Aix-en-Provence, Les Baux-de-Provence, Saint-Rémy-de-Provence, Meyreuil, Lambesc',
      profiles:[
        {style:'Rosé', grape:'Grenache led blend', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Red berries, citrus, white flowers'},
        {style:'Red', grape:'Grenache, Syrah and Cabernet Sauvignon', body:4, acidity:3, tannin:4, sweetness:1, oak:2, aromas:'Blackberry, thyme, black olive, spice'},
        {style:'White', grape:'Clairette led blend (Palette)', body:4, acidity:3, tannin:0, sweetness:1, oak:3, aromas:'Honey, pine, citrus, dried flowers'}
      ],
      choose:'You want a red with Mediterranean herbs for lamb, or an unusual bottle from Palette.',
      pairings:['leg of lamb','aubergine','grilled vegetables','goat cheese'],
      ageing:'Rosé 1 to 3 years, Les Baux red 4 to 10 years, Palette 5 to 15 years', price:'€ to €€€',
      similar:[{id:'gigondas',why:'fuller red with similar herbs'},{id:'pic_saint_loup',why:'fresher red led by Syrah'}],
      appellations:['coteaux_aix','palette','les_baux']
    },
    {
      id:'haute_provence', name:'Haute Provence', wines:'Rosé, red and white',
      tagline:'Fresh, light wines from the foothills of the Alps.',
      summary:'Pierrevert, around Manosque, is the northernmost appellation of Provence. The vines grow at about 450 metres on average and the nights are cool. The wines are fresher and lighter than those near the coast. About half is rosé, the rest red and white. Production is small and mostly sold in the area.',
      climate:'Between Mediterranean and alpine, sunny days and cool nights.',
      soils:'Clay and limestone, with pebbles of the Valensole plateau.',
      hectares:'~270 ha', grandsCrus:'None',
      grapes:'Grenache, Syrah, Cinsault, Rolle',
      villages:'Pierrevert, Manosque, Quinson',
      profiles:[
        {style:'Rosé', grape:'Grenache, Syrah and Cinsault', body:2, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'Strawberry, citrus, a hint of herbs'},
        {style:'Red', grape:'Syrah and Grenache', body:3, acidity:4, tannin:3, sweetness:1, oak:1, aromas:'Red berries, pepper, thyme'}
      ],
      choose:'You want a fresh Provence wine for little money.',
      pairings:['grilled lamb','omelette with truffle','goat cheese','vegetable tart'],
      ageing:'Rosé 1 to 2 years, reds 2 to 6 years', price:'€',
      similar:[{id:'coteaux_varois',why:'also from altitude, with more choice'},{id:'vin_de_savoie',why:'light and fresh wines from the Alps'}],
      appellations:['pierrevert']
    }
  ],
  languedoc: [
    {
      id:'languedoc_coast', name:'Languedoc Coast', wines:'White and red',
      tagline:'Crisp Picpoul for oysters and salty wines from La Clape.',
      summary:'Two appellations beside the Mediterranean. Picpoul de Pinet lies next to the Thau lagoon and its oyster farms and makes only dry white from the Piquepoul (or Picpoul) grape. La Clape is a limestone hill near Narbonne that was once an island. About 84% of its wine is red, but its whites from Bourboulenc are the speciality, full and slightly salty.',
      climate:'Mediterranean, sunny and windy, cooled by the sea.',
      soils:'Clay and limestone near the lagoon, hard limestone at La Clape.',
      hectares:'~2,250 ha', grandsCrus:'None',
      grapes:'Piquepoul Blanc, Bourboulenc, Grenache, Syrah, Mourvèdre',
      villages:'Pinet, Mèze, Pomerols, Narbonne, Fleury, Gruissan',
      profiles:[
        {style:'White', grape:'Piquepoul Blanc', body:2, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'Lemon, green apple, white flowers, sea salt'},
        {style:'White', grape:'Bourboulenc blend (La Clape)', body:3, acidity:3, tannin:0, sweetness:1, oak:2, aromas:'Citrus, fennel, honey, sea salt'},
        {style:'Red', grape:'Mourvèdre, Syrah and Grenache (La Clape)', body:4, acidity:3, tannin:3, sweetness:1, oak:2, aromas:'Black fruit, rosemary, olive'}
      ],
      choose:'You want an inexpensive dry white for shellfish.',
      pairings:['oysters','mussels','grilled fish','brandade'],
      ageing:'Picpoul 1 to 3 years, La Clape 4 to 10 years', price:'€',
      similar:[{id:'muscadet',why:'even lighter, also a little salty'},{id:'cassis',why:'coastal white with more body'}],
      appellations:['picpoul_de_pinet','la_clape']
    },
    {
      id:'montpellier_hills', name:'Montpellier Hills', wines:'Mostly red',
      tagline:'Fresh, refined reds from higher ground.',
      summary:'The hills north and west of Montpellier, at the foot of the Cévennes and the Larzac plateau. Nights are cool, so the reds keep freshness and definition. Pic Saint-Loup is led by Syrah and also makes about 10% rosé. Terrasses du Larzac makes only red, always as a blend, and has many small estates. Both are among the best regarded names of the Languedoc.',
      climate:'Mediterranean with cool nights and more rain than the coast.',
      soils:'Limestone, clay and pebbles, with some schist.',
      hectares:'~2,200 ha', grandsCrus:'None',
      grapes:'Syrah, Grenache, Mourvèdre, Carignan, Cinsault',
      villages:'Saint-Mathieu-de-Tréviers, Valflaunès, Aniane, Montpeyroux, Jonquières',
      profiles:[
        {style:'Red', grape:'Syrah and Grenache blend', body:4, acidity:4, tannin:3, sweetness:1, oak:2, aromas:'Blackberry, violet, black pepper, thyme and rosemary'}
      ],
      choose:'You like the northern Rhône but want to spend less.',
      pairings:['grilled lamb','beef stew','duck breast','hard cheese'],
      ageing:'3 to 10 years, top Larzac wines 15 years', price:'€ to €€',
      similar:[{id:'saint_joseph',why:'Syrah on its own, more pepper'},{id:'vacqueyras',why:'warmer and fuller, from Grenache'}],
      appellations:['pic_saint_loup','terrasses_du_larzac']
    },
    {
      id:'languedoc_foothills', name:'Northern Foothills', wines:'Mostly red',
      tagline:'Spicy, herbal reds from schist and limestone slopes.',
      summary:'Slopes at the foot of the mountains north of Béziers and Carcassonne. Faugères lies entirely on schist and gives supple, fragrant reds. Saint-Chinian, the largest of the three, has schist in the north and clay and limestone in the south. Minervois ranges from soft everyday wine to the serious reds of La Livinière.',
      climate:'Mediterranean, with some Atlantic influence in the west.',
      soils:'Schist in Faugères and northern Saint-Chinian, limestone, clay and pebble terraces elsewhere.',
      hectares:'~7,500 ha', grandsCrus:'No grands crus, but higher ranked areas such as La Livinière',
      grapes:'Syrah, Grenache, Carignan, Mourvèdre, Cinsault',
      villages:'Faugères, Saint-Chinian, Roquebrun, Berlou, Minerve, La Livinière',
      profiles:[
        {style:'Red', grape:'Syrah, Grenache and Carignan', body:4, acidity:3, tannin:3, sweetness:1, oak:2, aromas:'Red and black berries, garrigue herbs, pepper, liquorice'},
        {style:'Rosé', grape:'Grenache, Cinsault and Syrah', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Strawberry, citrus, herbs'}
      ],
      choose:'You want a full, spicy red with good value.',
      pairings:['cassoulet','grilled sausages','lamb stew','ratatouille'],
      ageing:'3 to 10 years', price:'€ to €€',
      similar:[{id:'lirac',why:'similar blend from the southern Rhône'},{id:'cotes_de_provence',why:'similar grapes, mostly as rosé'}],
      appellations:['faugeres','saint_chinian','minervois']
    },
    {
      id:'corbieres_fitou_area', name:'Corbières & Fitou', wines:'Mostly red',
      tagline:'Robust southern reds led by Carignan and Grenache.',
      summary:'The rugged hills between Carcassonne, Narbonne and Perpignan. Corbières is one of the largest appellations of the Languedoc, with many different sites, and Boutenac is its best known area for Carignan. Fitou makes only red wine, in two separate parts, one by the sea and one in the hills. The wines are warm and direct, and the best have become much more refined.',
      climate:'Mediterranean, hot, dry and very windy.',
      soils:'Stony clay and limestone, schist, sandstone and pebble terraces.',
      hectares:'~9,400 ha', grandsCrus:'No grands crus, but Corbières-Boutenac is a higher ranked area',
      grapes:'Carignan, Grenache, Syrah, Mourvèdre',
      villages:'Lézignan-Corbières, Boutenac, Lagrasse, Fitou, Tuchan, Leucate',
      profiles:[
        {style:'Red', grape:'Carignan and Grenache blend', body:4, acidity:3, tannin:4, sweetness:1, oak:2, aromas:'Dark berries, dried herbs, pepper, leather'}
      ],
      choose:'You want a hearty red for the barbecue or a winter stew.',
      pairings:['grilled meat','cassoulet','wild boar','hard cheese'],
      ageing:'3 to 12 years', price:'€',
      similar:[{id:'cahors',why:'dark and firm, from Malbec'},{id:'rasteau',why:'rounder and riper, from Grenache'}],
      appellations:['corbieres','fitou']
    },
    {
      id:'roussillon', name:'Roussillon', wines:'Sweet fortified and dry red',
      tagline:'Fortified Grenache for chocolate and blue cheese.',
      summary:'The southernmost vineyards of mainland France, between the Pyrenees, the sea and Spain. The three names here are vins doux naturels: alcohol is added during fermentation, so natural grape sugar remains. Banyuls and Maury come mostly from Grenache on schist. Young versions taste of black fruit, those aged with air taste of nuts, coffee and dried fruit. The region also makes many dry wines, for example Maury Sec and Collioure.',
      climate:'Mediterranean, among the sunniest and windiest of France.',
      soils:'Schist in Banyuls and Maury, clay, limestone and pebbles in the plain.',
      hectares:'~1,900 ha for the three wines listed here', grandsCrus:'Banyuls Grand Cru, with longer ageing',
      grapes:'Grenache Noir, Grenache Gris, Grenache Blanc, Macabeu, Muscat',
      villages:'Banyuls-sur-Mer, Collioure, Port-Vendres, Maury, Tautavel, Rivesaltes',
      profiles:[
        {style:'Young fortified red', grape:'Grenache Noir', body:5, acidity:3, tannin:3, sweetness:5, oak:1, aromas:'Blackberry, cherry, plum, herbs'},
        {style:'Aged fortified', grape:'Grenache', body:5, acidity:3, tannin:1, sweetness:5, oak:4, aromas:'Walnut, fig, prune, coffee, cocoa, orange peel'},
        {style:'Dry red', grape:'Grenache led blend (Maury Sec, Collioure)', body:5, acidity:3, tannin:3, sweetness:1, oak:2, aromas:'Ripe black fruit, dried herbs, spice'}
      ],
      choose:'You want a wine for chocolate dessert, or an alternative to port.',
      pairings:['chocolate cake','roquefort','dried fruit','foie gras'],
      ageing:'Young fortified 2 to 10 years, aged fortified 10 to 40 years, dry red 3 to 10 years', price:'€ to €€€',
      similar:[{id:'beaumes_de_venise',why:'lighter fortified wine from Muscat'},{id:'macvin',why:'sweet fortified wine from the Jura'}],
      appellations:['banyuls','rivesaltes','maury']
    }
  ],
  sw: [
    {
      id:'bergerac_dordogne', name:'Bergerac & Dordogne', wines:'Red, white, rosé and sweet white',
      tagline:'The grapes of Bordeaux at friendlier prices.',
      summary:'The vineyards around Bergerac, just east of Bordeaux and planted with the same grapes. Bergerac covers simple reds, rosés and dry whites. Pécharmant is the most serious red, from gravel and clay over a hard, iron rich layer called tran. Monbazillac makes sweet wine from grapes with noble rot, on slopes that mostly face north towards the Dordogne, where autumn mist helps the rot to develop.',
      climate:'Oceanic, a little warmer and drier in summer than Bordeaux.',
      soils:'Clay and limestone, gravel and sand, iron rich clay in Pécharmant.',
      hectares:'~7,700 ha', grandsCrus:'None',
      grapes:'Merlot, Cabernet Franc, Cabernet Sauvignon, Sémillon, Sauvignon Blanc, Muscadelle',
      villages:'Bergerac, Creysse, Lembras, Monbazillac, Pomport',
      profiles:[
        {style:'Red (Bergerac)', grape:'Merlot led blend', body:3, acidity:3, tannin:3, sweetness:1, oak:2, aromas:'Plum, blackcurrant, cedar, a hint of herbs'},
        {style:'Dry white', grape:'Sauvignon Blanc and Sémillon', body:2, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'Grapefruit, gooseberry, white flowers'},
        {style:'Sweet white', grape:'Sémillon led blend (Monbazillac)', body:4, acidity:3, tannin:0, sweetness:5, oak:2, aromas:'Honey, apricot, acacia, candied orange'}
      ],
      choose:'You like Bordeaux and want to pay less, or need a sweet wine for a special dinner.',
      pairings:['duck confit','roast beef','foie gras','blue cheese'],
      ageing:'Bergerac 2 to 8 years, Pécharmant 4 to 15 years, Monbazillac 3 to 30 years', price:'€ to €€',
      similar:[{id:'saint_emilion',why:'the same grapes with more depth and a higher price'},{id:'sauternes',why:'richer and more expensive than Monbazillac'}],
      appellations:['bergerac','pecharmant','monbazillac']
    },
    {
      id:'lot_aveyron', name:'Lot & Aveyron', wines:'Red',
      tagline:'Dark Malbec from Cahors and light, peppery Marcillac.',
      summary:'Two inland reds with little in common. Cahors is the French home of Malbec, with at least 70% in the blend. Wines from the river terraces are softer, those from the limestone plateau are firmer and last longer. Marcillac is a small area near Rodez on red soils called rougiers. Its Fer Servadou grape gives light reds with pepper and red fruit.',
      climate:'Between oceanic and continental, warm days and cool nights.',
      soils:'River terraces and limestone plateau in Cahors, red clay and sandstone rich in iron in Marcillac.',
      hectares:'~3,200 ha', grandsCrus:'None',
      grapes:'Malbec, Merlot, Tannat, Fer Servadou',
      villages:'Cahors, Puy-l’Évêque, Prayssac, Luzech, Marcillac-Vallon',
      profiles:[
        {style:'Cahors', grape:'Malbec led blend', body:4, acidity:3, tannin:4, sweetness:1, oak:3, aromas:'Blackberry, plum, violet, liquorice; truffle and tobacco with age'},
        {style:'Marcillac', grape:'Fer Servadou', body:2, acidity:4, tannin:2, sweetness:1, oak:1, aromas:'Raspberry, blackcurrant, pepper, a hint of iron'}
      ],
      choose:'You want a dark red for a rich dish, or a light, spicy one for charcuterie.',
      pairings:['duck confit','cassoulet','grilled beef','aligot with sausage'],
      ageing:'Cahors 5 to 15 years, the best 25 years, Marcillac 2 to 6 years', price:'€ to €€',
      similar:[{id:'saint_estephe',why:'even firmer, from Cabernet Sauvignon'},{id:'chinon',why:'for Marcillac fans, fresh and herbal'}],
      appellations:['cahors','marcillac']
    },
    {
      id:'toulouse_tarn', name:'Toulouse & Tarn', wines:'Red, rosé, white and sparkling',
      tagline:'Rare local grapes and wines for every day.',
      summary:'The vineyards closest to Toulouse. Fronton is built on Négrette, a grape hardly grown elsewhere, which gives supple reds and rosés that smell of violet. Gaillac on the Tarn is one of the oldest wine areas in France and makes almost every style, from peppery reds to dry, sweet and sparkling whites from local grapes such as Mauzac and Len de l’El.',
      climate:'Oceanic with Mediterranean influence, dry and windy in autumn.',
      soils:'Gravel, sand and silt terraces, with clay and limestone hills in Gaillac.',
      hectares:'~3,000 ha', grandsCrus:'None',
      grapes:'Négrette, Duras, Braucol (Fer Servadou), Syrah, Mauzac, Len de l’El',
      villages:'Fronton, Villaudric, Gaillac, Cordes-sur-Ciel, Cahuzac-sur-Vère',
      profiles:[
        {style:'Fronton red', grape:'Négrette led blend', body:3, acidity:3, tannin:2, sweetness:1, oak:1, aromas:'Violet, blackcurrant, liquorice, pepper'},
        {style:'Gaillac red', grape:'Duras, Braucol and Syrah', body:3, acidity:3, tannin:3, sweetness:1, oak:2, aromas:'Red and black berries, pepper, spice'},
        {style:'Gaillac dry white', grape:'Mauzac and Len de l’El', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Apple, pear, citrus, white flowers'}
      ],
      choose:'You are curious about grapes you have never tried and want to spend little.',
      pairings:['charcuterie','Toulouse sausage','roast pork','goat cheese'],
      ageing:'1 to 6 years, the best Gaillac reds up to 10 years', price:'€',
      similar:[{id:'saint_joseph',why:'pepper and violet from Syrah, more depth'},{id:'fleurie',why:'floral and supple, from Gamay'}],
      appellations:['gaillac','fronton']
    },
    {
      id:'gascony', name:'Gascony', wines:'Red, dry and sweet white',
      tagline:'Tannat at its most powerful, and lively whites from the same hills.',
      summary:'The hills north of Pau, where one area carries two names. Madiran is the red, with at least 60% Tannat, a grape rich in tannin and colour. It needs time or a rich dish, although modern examples are softer. Pacherenc du Vic-Bilh is the white, made from Petit Manseng, Gros Manseng and Petit Courbu, either dry or sweet from grapes picked late.',
      climate:'Oceanic, wet in spring, with warm and dry autumns.',
      soils:'Clay and limestone slopes, gravel and pebbles on the ridges.',
      hectares:'~1,240 ha', grandsCrus:'None',
      grapes:'Tannat, Cabernet Franc, Cabernet Sauvignon, Petit Manseng, Gros Manseng, Petit Courbu',
      villages:'Madiran, Maumusson-Laguian, Viella, Crouseilles, Aydie',
      profiles:[
        {style:'Red', grape:'Tannat led blend (Madiran)', body:5, acidity:4, tannin:5, sweetness:1, oak:4, aromas:'Blackberry, blackcurrant, liquorice, cocoa, spice'},
        {style:'Dry white', grape:'Manseng and Courbu (Pacherenc)', body:3, acidity:4, tannin:0, sweetness:1, oak:2, aromas:'Grapefruit, pineapple, white peach'},
        {style:'Sweet white', grape:'Petit Manseng led blend (Pacherenc)', body:4, acidity:4, tannin:0, sweetness:4, oak:3, aromas:'Candied citrus, mango, honey, spice'}
      ],
      choose:'You want a powerful red for duck or a steak, and like firm tannins.',
      pairings:['duck breast','cassoulet','rib steak','foie gras'],
      ageing:'Madiran 5 to 20 years, dry Pacherenc 2 to 6 years, sweet Pacherenc 5 to 20 years', price:'€ to €€',
      similar:[{id:'pauillac',why:'equally firm, more elegant and more expensive'},{id:'bandol',why:'powerful red from the Mediterranean'}],
      appellations:['madiran','pacherenc']
    },
    {
      id:'pyrenees', name:'Pyrenees', wines:'Dry and sweet white, red and rosé',
      tagline:'Bright Jurançon whites and the only appellation of the French Basque Country.',
      summary:'Steep vineyards at the foot of the mountains. Jurançon, south of Pau, makes white wine only. Warm autumn wind dries the grapes on the vine, so the sweet wines are rich but keep a strong acidity. The dry version is Jurançon Sec. Irouléguy lies in the Basque Country and makes mostly red from Tannat and Cabernet Franc, with some rosé and white.',
      climate:'Oceanic and rainy, helped in autumn by the warm south wind.',
      soils:'Clay with rounded pebbles in Jurançon, red sandstone, limestone and ophite in Irouléguy.',
      hectares:'~1,630 ha', grandsCrus:'None',
      grapes:'Petit Manseng, Gros Manseng, Courbu, Tannat, Cabernet Franc, Cabernet Sauvignon',
      villages:'Jurançon, Monein, Gan, Lasseube, Saint-Étienne-de-Baïgorry, Irouléguy',
      profiles:[
        {style:'Dry white', grape:'Gros Manseng led blend (Jurançon Sec)', body:3, acidity:5, tannin:0, sweetness:1, oak:2, aromas:'Grapefruit, passion fruit, white flowers'},
        {style:'Sweet white', grape:'Petit Manseng (Jurançon)', body:4, acidity:5, tannin:0, sweetness:4, oak:3, aromas:'Pineapple, mango, honey, candied lemon, cinnamon'},
        {style:'Red', grape:'Tannat and Cabernet Franc (Irouléguy)', body:4, acidity:4, tannin:4, sweetness:1, oak:2, aromas:'Dark berries, spice, violet, earth'}
      ],
      choose:'You find most sweet wines too heavy and want one that stays fresh.',
      pairings:['foie gras','sheep cheese such as Ossau-Iraty','spicy food','roast lamb'],
      ageing:'Jurançon Sec 3 to 8 years, sweet Jurançon 5 to 30 years, Irouléguy red 5 to 10 years', price:'€€',
      similar:[{id:'vouvray',why:'dry to sweet with high acidity, from Chenin'},{id:'sauternes',why:'sweeter and heavier, with noble rot'}],
      appellations:['jurançon','irouleguy']
    }
  ],
  jura: [
    {
      id:'jura_vineyards', name:'Jura', wines:'White, red, rosé, sparkling, vin jaune and sweet wine',
      tagline:'A small region with unusual wines, from nutty vin jaune to pale reds.',
      summary:'A narrow strip of vineyards between Burgundy and Switzerland. The whites come in two styles, so read the label or ask. “Ouillé” wines are fresh and fruity because the barrels are kept full. “Sous voile” wines age under a layer of yeast and taste of walnut and curry. Vin jaune is the most famous of these, aged for at least six years and three months. The reds from Poulsard and Trousseau are light in colour. Crémant is about a quarter of production.',
      climate:'Continental, with cold winters and plenty of rain.',
      soils:'Grey and blue marl and clay, with limestone scree.',
      hectares:'~2,000 ha', grandsCrus:'No grands crus. Château-Chalon is the most famous name for vin jaune',
      grapes:'Chardonnay, Savagnin, Poulsard, Trousseau, Pinot Noir',
      villages:'Arbois, Pupillin, Château-Chalon, L’Étoile, Voiteur, Poligny',
      profiles:[
        {style:'Fresh white (ouillé)', grape:'Chardonnay or Savagnin', body:3, acidity:4, tannin:0, sweetness:1, oak:2, aromas:'Lemon, apple, white flowers, flint'},
        {style:'Vin jaune', grape:'Savagnin', body:4, acidity:5, tannin:0, sweetness:1, oak:3, aromas:'Walnut, curry, dried fruit, green apple'},
        {style:'Red', grape:'Poulsard or Trousseau', body:2, acidity:4, tannin:2, sweetness:1, oak:1, aromas:'Redcurrant, wild strawberry, spice, forest floor'},
        {style:'Sweet (vin de paille)', grape:'Dried Chardonnay, Savagnin and Poulsard', body:5, acidity:4, tannin:0, sweetness:5, oak:3, aromas:'Candied fruit, prune, honey, caramel'}
      ],
      choose:'You want something different, or the classic partner for old Comté.',
      pairings:['Comté cheese','chicken with morels and cream','trout','walnuts'],
      ageing:'Reds and fresh whites 2 to 10 years, vin de paille 10 to 30 years, vin jaune 10 to 50 years', price:'€ to €€€',
      similar:[{id:'meursault',why:'fuller Chardonnay from Burgundy, without the nutty yeast style'},{id:'vouvray',why:'white with high acidity, also dry, sweet and sparkling'}],
      appellations:['arbois','cotes_du_jura','chateau_chalon','letoile'],
      shared:['vin_jaune','vin_de_paille','macvin','cremant_du_jura']
    },
    {
      id:'savoie_vineyards', name:'Savoie', wines:'Mostly white',
      tagline:'Light Alpine whites and peppery Mondeuse.',
      summary:'Scattered vineyards at the foot of the Alps, from Lake Geneva to the south of Chambéry. About 70% of the wine is white. Jacquère, the most planted grape, gives light and very fresh wines, for example Apremont and Abymes. Altesse, the grape of Roussette de Savoie, is fuller and can age. Roussanne makes rich Chignin-Bergeron. The best reds come from Mondeuse, for example in Arbin.',
      climate:'Alpine and continental, softened by the lakes and sunny slopes.',
      soils:'Limestone scree, glacial moraine and marl.',
      hectares:'~2,000 ha', grandsCrus:'No grands crus, but named areas such as Apremont and Arbin',
      grapes:'Jacquère, Altesse, Roussanne, Chasselas, Mondeuse, Gamay',
      villages:'Apremont, Chignin, Arbin, Jongieux, Frangy, Douvaine, Seyssel',
      profiles:[
        {style:'Light white', grape:'Jacquère', body:1, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'Lemon, green apple, white flowers, wet stone'},
        {style:'Fuller white', grape:'Altesse or Roussanne', body:3, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Pear, honey, almond, apricot'},
        {style:'Red', grape:'Mondeuse', body:3, acidity:4, tannin:3, sweetness:1, oak:2, aromas:'Black pepper, violet, blackberry'}
      ],
      choose:'You are making fondue or want a very light, low alcohol white.',
      pairings:['fondue','raclette','lake fish','cured ham'],
      ageing:'Jacquère and Crépy 1 to 2 years, Roussette 3 to 10 years, Mondeuse 3 to 10 years', price:'€ to €€',
      similar:[{id:'muscadet',why:'equally light and dry, from the Atlantic'},{id:'crozes_hermitage',why:'peppery red from Syrah, for Mondeuse fans'}],
      appellations:['vin_de_savoie','roussette_de_savoie','crepy','seyssel']
    },
    {
      id:'bugey_hills', name:'Bugey', wines:'Sparkling, white, red and rosé',
      tagline:'Best known for Cerdon, a lightly sweet sparkling rosé.',
      summary:'Small, scattered vineyards between Lyon, the Jura and Savoie. More than half of the wine is sparkling. The speciality is Cerdon, a sparkling rosé from Gamay and Poulsard made by the ancestral method: the first fermentation continues in the bottle and stops before all the sugar is used, so the wine stays low in alcohol and slightly sweet. There are also fresh whites, mostly Chardonnay, and light reds, with a peppery one from Mondeuse.',
      climate:'Between continental and Alpine, with cool nights.',
      soils:'Limestone, scree and marl.',
      hectares:'~410 ha', grandsCrus:'None',
      grapes:'Gamay, Poulsard, Chardonnay, Altesse, Pinot Noir, Mondeuse',
      villages:'Cerdon, Belley, Montagnieu, Vongnes, Cheignieu-la-Balme',
      profiles:[
        {style:'Sparkling rosé (Cerdon)', grape:'Gamay and Poulsard', body:1, acidity:4, tannin:0, sweetness:3, oak:1, aromas:'Raspberry, strawberry, redcurrant'},
        {style:'White', grape:'Chardonnay led', body:2, acidity:4, tannin:0, sweetness:1, oak:1, aromas:'Citrus, apple, white flowers'},
        {style:'Red', grape:'Pinot Noir, Gamay or Mondeuse', body:2, acidity:4, tannin:2, sweetness:1, oak:1, aromas:'Cherry, raspberry, pepper'}
      ],
      choose:'You want a cheerful, light sparkling wine for an aperitif or a fruit dessert.',
      pairings:['strawberry tart','brunch','charcuterie','lake fish'],
      ageing:'Cerdon within 1 to 2 years, whites 1 to 4 years, the best reds 5 to 10 years', price:'€',
      similar:[{id:'cremant_de_loire',why:'drier sparkling wine with more structure'},{id:'beaujolais_aoc',why:'light Gamay without bubbles'}],
      appellations:['bugey']
    }
  ],
  corsica: [
    {
      id:'patrimonio_cap_corse', name:'Patrimonio & Cap Corse', wines:'Red, white, rosé and sweet Muscat',
      tagline:'The most structured reds of the island, and its sweet Muscat.',
      summary:'The north of the island. Patrimonio was the first Corsican appellation and is known for firm reds from Niellucciu, the same grape as Sangiovese in Tuscany. Its whites are pure Vermentinu. On Cap Corse, the narrow peninsula to the north, a few estates work steep schist terraces. They make elegant whites and Muscat du Cap Corse, a sweet fortified wine.',
      climate:'Mediterranean and very windy, about 200 days a year on Cap Corse.',
      soils:'Clay and limestone around Patrimonio, schist on Cap Corse.',
      hectares:'~480 ha', grandsCrus:'None',
      grapes:'Niellucciu, Vermentinu, Muscat à Petits Grains, Grenache',
      villages:'Patrimonio, Saint-Florent, Oletta, Barbaggio, Farinole, Rogliano, Luri',
      profiles:[
        {style:'Red', grape:'Niellucciu', body:4, acidity:4, tannin:4, sweetness:1, oak:2, aromas:'Red berries, blackcurrant, pepper, spice with age'},
        {style:'White', grape:'Vermentinu', body:3, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Hawthorn, broom, white flowers, exotic fruit'},
        {style:'Sweet white', grape:'Muscat à Petits Grains', body:4, acidity:3, tannin:0, sweetness:5, oak:1, aromas:'Citrus peel, quince, apricot, fresh grapes'}
      ],
      choose:'You like Chianti and want a Mediterranean red with grip, or a Muscat for dessert or blue cheese.',
      pairings:['beef stew','roast lamb','sheep cheese','fruit desserts'],
      ageing:'Patrimonio red 3 to 10 years, whites 1 to 4 years, Muscat 2 to 10 years', price:'€ to €€',
      similar:[{id:'bandol',why:'more powerful and longer lived, from Mourvèdre'},{id:'beaumes_de_venise',why:'sweet Muscat from the Rhône'}],
      appellations:['patrimonio','corse_cap_corse','muscat_cap_corse']
    },
    {
      id:'balagne', name:'Balagne', wines:'Rosé, red and white',
      tagline:'Pale rosés and fresh whites from the hills behind Calvi.',
      summary:'The north west coast between Calvi and L’Île-Rousse, sold as Corse Calvi. It is one of the driest and hottest parts of Corsica, with wind from the sea and high mountains close behind. Rosé is made for early drinking, whites from Vermentinu smell of citrus, and reds are fairly structured. The growers work organically or are converting.',
      climate:'Mediterranean, hot and dry, with sea wind.',
      soils:'Varied, with sandy granite on the higher plateau.',
      hectares:'~260 ha', grandsCrus:'None',
      grapes:'Niellucciu, Sciaccarellu, Grenache, Vermentinu',
      villages:'Calvi, Calenzana, Lumio, L’Île-Rousse, Feliceto, Zilia',
      profiles:[
        {style:'Rosé', grape:'Sciaccarellu and Niellucciu', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Red berries, orange, white flowers, a hint of pepper'},
        {style:'Red', grape:'Niellucciu, Sciaccarellu and Grenache', body:3, acidity:3, tannin:3, sweetness:1, oak:2, aromas:'Cherry, blackberry, spice, herbs'},
        {style:'White', grape:'Vermentinu', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Citrus, white flowers, pear'}
      ],
      choose:'You want a dry rosé with more character than most, or a white for grilled fish.',
      pairings:['grilled fish','salads','charcuterie','goat cheese'],
      ageing:'Rosé within 1 to 2 years, whites 1 to 3 years, reds 3 to 8 years', price:'€ to €€',
      similar:[{id:'cotes_de_provence',why:'pale dry rosé from the mainland'},{id:'cassis',why:'dry white by the sea, from Marsanne and Clairette'}],
      appellations:['corse_calvi']
    },
    {
      id:'ajaccio_hills', name:'Ajaccio hills', wines:'Red, rosé and white',
      tagline:'Pale, spicy reds from Sciaccarellu, grown on granite.',
      summary:'Vineyards on granite slopes around the Gulf of Ajaccio, the sunniest area of Corsica. Sciaccarellu is at home here. It gives reds that are light in colour, with soft tannin and notes of red berries, almond and spice. In style they are closer to Pinot Noir than to the firm reds of Patrimonio. Rosés are spicy and whites from Vermentinu are floral.',
      climate:'Mediterranean, softened by the sea, cooler on the inland slopes.',
      soils:'Poor, sandy soils on granite that drain well.',
      hectares:'~250 ha', grandsCrus:'None',
      grapes:'Sciaccarellu, Grenache, Niellucciu, Vermentinu',
      villages:'Ajaccio, Peri, Cauro, Eccica-Suarella, Sari-d’Orcino, Cognocoli-Monticchi',
      profiles:[
        {style:'Red', grape:'Sciaccarellu led blend', body:2, acidity:3, tannin:2, sweetness:1, oak:2, aromas:'Red berries, blackcurrant, almond, pepper'},
        {style:'Rosé', grape:'Sciaccarellu and Grenache', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Cherry, rose, spice'},
        {style:'White', grape:'Vermentinu', body:3, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'White flowers, citrus, ripe fruit'}
      ],
      choose:'You like light, elegant reds and want something other than Pinot Noir.',
      pairings:['grilled lamb','Corsican charcuterie','roast veal','bouillabaisse with rosé'],
      ageing:'Reds 3 to 8 years, whites 1 to 3 years, rosé within 1 to 2 years', price:'€€ to €€€',
      similar:[{id:'volnay',why:'fine and light red from Pinot Noir'},{id:'fleurie',why:'floral and supple, from Gamay, at a lower price'}],
      appellations:['ajaccio']
    },
    {
      id:'southern_corsica', name:'Southern Corsica', wines:'Red, rosé and white',
      tagline:'Granite, wind and some of the most sought after growers.',
      summary:'Three areas in the far south that add their name to Corse on the label. Sartène, in the south west, makes full and spicy reds led by Sciaccarellu. Figari, at the southern tip, is possibly the oldest wine area of the island, with well structured reds. Porto-Vecchio, on the dry east side, is rounder in style. Several growers here have replanted rare local grapes.',
      climate:'Mediterranean, dry, sunny and very windy.',
      soils:'Mostly granite, poor and dry, with some limestone.',
      hectares:'~480 ha', grandsCrus:'None',
      grapes:'Sciaccarellu, Niellucciu, Grenache, Vermentinu, Biancu Gentile',
      villages:'Sartène, Propriano, Figari, Pianottoli-Caldarello, Porto-Vecchio, Bonifacio',
      profiles:[
        {style:'Red', grape:'Sciaccarellu and Niellucciu', body:3, acidity:3, tannin:3, sweetness:1, oak:2, aromas:'Red and black berries, spice, Mediterranean herbs'},
        {style:'Rosé', grape:'Sciaccarellu and Niellucciu', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Strawberry, citrus, white flowers'},
        {style:'White', grape:'Vermentinu', body:3, acidity:3, tannin:0, sweetness:1, oak:2, aromas:'White flowers, exotic fruit, a mineral note'}
      ],
      choose:'You want to know what Corsica does best today and accept a higher price for it.',
      pairings:['grilled lamb','wild boar','seafood','sheep cheese'],
      ageing:'Reds 3 to 10 years, whites 1 to 4 years, rosé within 1 to 2 years', price:'€€ to €€€',
      similar:[{id:'gigondas',why:'fuller and warmer, from Grenache'},{id:'les_baux',why:'red with Mediterranean herbs, from Provence'}],
      appellations:['corse_sartene','corse_figari','corse_porto_vecchio']
    },
    {
      id:'eastern_plain', name:'Eastern plain', wines:'Rosé, red and white',
      tagline:'The largest area, good for simple wines at fair prices.',
      summary:'The only real plain of the island, on the coast between Bastia and Solenzara, with mountains behind it. Around 95% of the regional appellation Vin de Corse comes from here, part of it made by cooperatives. More than half is pale, dry rosé. Reds are soft and fruity, whites from Vermentinu are fresh. Most are meant to be drunk young.',
      climate:'Mediterranean, warm, with mountain breezes at night.',
      soils:'Alluvial soils, clay and sand.',
      hectares:'~1,590 ha', grandsCrus:'None',
      grapes:'Niellucciu, Sciaccarellu, Grenache, Syrah, Vermentinu',
      villages:'Aléria, Ghisonaccia, Linguizzetta, Aghione',
      profiles:[
        {style:'Rosé', grape:'Niellucciu, Sciaccarellu and Grenache', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'Strawberry, wild rose, a hint of pepper'},
        {style:'Red', grape:'Niellucciu led blend', body:3, acidity:3, tannin:2, sweetness:1, oak:1, aromas:'Red berries, liquorice, leather'},
        {style:'White', grape:'Vermentinu', body:2, acidity:3, tannin:0, sweetness:1, oak:1, aromas:'White flowers, citrus, exotic fruit'}
      ],
      choose:'You want an easy wine for summer without spending much.',
      pairings:['salads','grilled meat','pizza','goat cheese'],
      ageing:'Rosé and white within 1 to 2 years, reds 2 to 5 years', price:'€',
      similar:[{id:'coteaux_varois',why:'rosé from Provence at a similar price'},{id:'corbieres',why:'fuller everyday red from the Languedoc'}],
      appellations:['vin_de_corse']
    }
  ]
};

// Source line per region (HTML), shown at the foot of each sub region page.
const SUBREGION_SOURCES = {
  burgundy: 'Sources: Bourgogne Wine Board (BIVB), INAO, and <a href="https://wine-wiki.com/wine-regions/burgundy/" target="_blank" rel="noopener" style="color:inherit">wine-wiki.com</a> as a supplement, rewritten in our own words.',
  bordeaux: 'Sources: Bordeaux Wine Council (CIVB), Médoc wine council and wine guides, rewritten in our own words.',
  rhone: 'Sources: Inter Rhône, INAO and wine guides, rewritten in our own words.',
  champagne: 'Sources: Comité Champagne, Union des Maisons de Champagne and wine guides, rewritten in our own words.',
  alsace: 'Sources: INAO, the regional agriculture office (DRAAF Grand Est) and wine guides, rewritten in our own words.',
  loire: 'Sources: InterLoire, Centre Loire wine council (BIVC), INAO, the regional agriculture office (DRAAF) and wine guides, rewritten in our own words.',
  beaujolais: 'Sources: Inter Beaujolais, 2024 harvest declarations and wine guides, rewritten in our own words.',
  provence: 'Sources: Vins de Provence wine council (CIVP), 2024 harvest declarations and wine guides, rewritten in our own words.',
  languedoc: 'Sources: Languedoc wine council (CIVL), Roussillon wine council (CIVR), 2024 harvest declarations and wine guides, rewritten in our own words.',
  sw: 'Sources: INAO, South West growers’ associations, harvest declarations 2022 to 2024 and wine guides, rewritten in our own words.',
  jura: 'Sources: INAO, French agricultural statistics 2024, Jura, Savoie and Bugey growers’ associations and wine guides, rewritten in our own words.',
  corsica: 'Sources: Corsican wine council (CIV Corse), INAO, the Corsican agricultural agency (ODARC) and wine guides, rewritten in our own words.'
};
