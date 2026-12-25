/*
PHARMAVITAMINE
Base de données des principes actifs et produits.

IMPORTANT :
Cette base est une structure de développement.
Elle ne contient pas encore de recommandations cliniques validées.
*/

const pharmaDatabase = {

// 1. PRINCIPES ACTIFS
activeIngredients: [

{
id: "magnesium",
name: "Magnésium",
category: "Vitamines et minéraux",
forms: [
"Bisglycinate",
"Citrate",
"Oxyde",
"Glycérophosphate",
"Chlorure"
],
indications: [
"Correction d'un apport insuffisant en magnésium",
"Prise en charge d'une carence documentée"
],
dosage: null,
contraindications: [
"Ne pas utiliser sans avis médical en cas d'insuffisance rénale sévère"
],
precautions: [
"Adapter la prise au produit et à la quantité de magnésium élémentaire",
"Un excès peut provoquer diarrhées, nausées et douleurs abdominales",
"Risque d'accumulation en cas d'insuffisance rénale",
"Ne pas déduire une carence à partir des seuls symptômes"
],
interactions: [
"Tétracyclines : diminution possible de l'absorption. Espacer les prises selon le médicament",
"Fluoroquinolones : diminution possible de l'absorption. Espacer les prises selon le médicament",
"Bisphosphonates oraux : diminution possible de l'absorption. Espacer les prises",
"IPP au long cours : peuvent favoriser une hypomagnésémie",
"Diurétiques : peuvent modifier les pertes urinaires de magnésium"
],
scientificSources: [
"https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/",
"https://www.cbip.be/"
],
validationStatus: "À valider"
},


{
id: "vitamin-d",
name: "Vitamine D",
category: "Vitamines et minéraux",
forms: [
"Cholécalciférol (D3)",
"Ergocalciférol (D2)"
],
indications: [
"Prévention ou traitement d'une carence en vitamine D",
"Prévention du rachitisme chez l'enfant selon les recommandations",
"Situations à risque de déficit selon avis médical"
],
dosage: null,
contraindications: [
"Hypercalcémie",
"Hypervitaminose D"
],
precautions: [
"Éviter le cumul de plusieurs produits contenant de la vitamine D",
"Prudence en cas d'insuffisance rénale ou de calculs rénaux",
"Surveiller la calcémie dans les situations à risque",
"Ne pas proposer de fortes doses sans indication médicale"
],
interactions: [
"Diurétiques thiazidiques : risque accru d'hypercalcémie",
"Digoxine : une hypercalcémie peut augmenter le risque de troubles du rythme",
"Antiépileptiques inducteurs enzymatiques : diminution possible de l'effet de la vitamine D",
"Orlistat : diminution possible de l'absorption de la vitamine D",
"Corticoïdes au long cours : peuvent diminuer l'effet de la vitamine D"
],
scientificSources: [
"https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/",
"https://www.anses.fr/",
"https://www.vidal.fr/"
],
validationStatus: "À valider"
},


{
  id: "iron",
  name: "Fer",
  category: "Vitamines et minéraux",
  forms: [
    "Sulfate ferreux",
    "Fumarate ferreux",
    "Gluconate ferreux",
    "Bisglycinate de fer"
  ],
  indications: [
    "Traitement d'une carence en fer documentée",
    "Traitement d'une anémie ferriprive selon avis médical"
  ],
  dosage: null,
  contraindications: [
    "Surcharge en fer",
    "Hémochromatose"
  ],
  precautions: [
    "Rechercher la cause d'une carence en fer",
    "Ne pas supplémenter systématiquement sans bilan adapté",
    "Risque de troubles digestifs et de coloration foncée des selles",
    "Tenir hors de portée des enfants : risque d'intoxication grave"
  ],
  interactions: [
    "Lévothyroxine : diminution de l'absorption, espacer les prises",
    "Tétracyclines : diminution possible de l'absorption",
    "Fluoroquinolones : diminution possible de l'absorption",
    "Bisphosphonates oraux : diminution possible de l'absorption",
    "Calcium : peut diminuer l'absorption du fer"
  ],
  scientificSources: [
    "https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/",
    "https://www.anses.fr/",
    "https://www.vidal.fr/"
  ],
  validationStatus: "À valider"
},

{
  id: "vitamin-b12",
  name: "Vitamine B12",
  category: "Vitamines et minéraux",
  forms: [
    "Cyanocobalamine",
    "Méthylcobalamine",
    "Hydroxocobalamine"
  ],
  indications: [
    "Prévention ou traitement d'une carence en vitamine B12",
    "Carence liée à une malabsorption",
    "Carence liée à une alimentation pauvre en vitamine B12"
  ],
  dosage: null,
  contraindications: [],
  precautions: [
    "Rechercher la cause d'une carence",
    "Ne pas retarder la prise en charge d'une anémie ou de signes neurologiques",
    "Adapter la voie d'administration à la cause de la carence",
    "Une supplémentation peut modifier certains résultats biologiques"
  ],
  interactions: [
    "Metformine : peut diminuer le taux de vitamine B12 à long terme",
    "Inhibiteurs de la pompe à protons : peuvent diminuer son absorption",
    "Antagonistes des récepteurs H2 : peuvent diminuer son absorption"
  ],
  scientificSources: [
    "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/",
    "https://www.anses.fr/"
  ],
  validationStatus: "À valider"
},

{
  id: "zinc",
  name: "Zinc",
  category: "Vitamines et minéraux",
  forms: [
    "Gluconate de zinc",
    "Sulfate de zinc",
    "Citrate de zinc",
    "Bisglycinate de zinc",
    "Oxyde de zinc"
  ],
  indications: [
    "Prévention ou correction d'un apport insuffisant en zinc",
    "Traitement d'une carence en zinc documentée"
  ],
  dosage: null,
  contraindications: [],
  precautions: [
    "Un excès prolongé peut entraîner une carence en cuivre",
    "Peut provoquer des nausées et des troubles digestifs",
    "Ne pas multiplier les produits contenant du zinc",
    "Ne pas déduire une carence à partir des seuls symptômes"
  ],
  interactions: [
    "Tétracyclines : diminution possible de l'absorption",
    "Fluoroquinolones : diminution possible de l'absorption",
    "Pénicillamine : diminution possible de l'absorption"
  ],
  scientificSources: [
    "https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/",
    "https://www.anses.fr/",
    "https://www.vidal.fr/"
  ],
  validationStatus: "À valider"
},

{
  id: "vitamin-c",
  name: "Vitamine C",
  category: "Vitamines et minéraux",
  forms: [
    "Acide ascorbique",
    "Ascorbate de sodium",
    "Ascorbate de calcium"
  ],
  indications: [
    "Prévention ou correction d'un apport insuffisant en vitamine C",
    "Traitement d'une carence en vitamine C documentée"
  ],
  dosage: null,
  contraindications: [],
  precautions: [
    "Des doses élevées peuvent provoquer des troubles digestifs",
    "Prudence en cas d'antécédents de calculs rénaux",
    "Prudence en cas de surcharge en fer",
    "Ne pas multiplier les produits contenant de la vitamine C"
  ],
  interactions: [
    "Fer oral : la vitamine C peut augmenter son absorption",
    "Certains traitements anticancéreux : vérifier avec l'équipe médicale avant toute supplémentation à forte dose"
  ],
  scientificSources: [
    "https://ods.od.nih.gov/factsheets/VitaminC-HealthProfessional/",
    "https://www.anses.fr/",
    "https://www.vidal.fr/"
  ],
  validationStatus: "À valider"
},

{
  id: "calcium",
  name: "Calcium",
  category: "Vitamines et minéraux",
  forms: [
    "Carbonate de calcium",
    "Citrate de calcium"
  ],
  indications: [
    "Prévention ou correction d'un apport alimentaire insuffisant",
    "Traitement d'une carence en calcium documentée",
    "Prévention ou traitement de l'ostéoporose selon avis médical"
  ],
  dosage: null,
  contraindications: [
    "Hypercalcémie",
    "Hypercalciurie"
  ],
  precautions: [
    "Évaluer les apports alimentaires avant de proposer une supplémentation",
    "Prudence en cas d'antécédents de calculs rénaux",
    "Un excès peut favoriser des troubles digestifs et une hypercalcémie",
    "Tenir compte du calcium déjà présent dans les autres produits"
  ],
  interactions: [
    "Lévothyroxine : diminution possible de l'absorption",
    "Tétracyclines : diminution possible de l'absorption",
    "Fluoroquinolones : diminution possible de l'absorption",
    "Bisphosphonates oraux : diminution possible de l'absorption",
    "Fer oral : diminution possible de l'absorption"
  ],
  scientificSources: [
    "https://ods.od.nih.gov/factsheets/Calcium-HealthProfessional/",
    "https://www.anses.fr/",
    "https://www.vidal.fr/"
  ],
  validationStatus: "À valider"
},

],

// 2. PRODUITS COMMERCIALISÉS
products: [

/*
Chaque produit devra être documenté :
- Nom commercial
- Fabricant
- Composition exacte
- Quantité par unité
- Posologie fabricant
- Prix et conditionnement
- Contre-indications
- Sources et date de vérification
*/

],

// 3. INTERACTIONS
interactions: [
  {
    id: "levothyroxine-calcium",
    medication: "Lévothyroxine",
    supplement: "Calcium",
    severity: "orange",
    effect: "Diminution possible de l'absorption de la lévothyroxine.",
    advice: "Espacer les prises d'au moins 4 heures."
  },
  {
  id: "amlodipine-millepertuis",
  medication: "Amlodipine",
  supplement: "Millepertuis",
  severity: "orange",
  effect: "Le millepertuis peut modifier la concentration sanguine de l'amlodipine et potentiellement diminuer son effet antihypertenseur.",
  advice: "Surveiller la pression artérielle. Demander l'avis du médecin ou du pharmacien avant toute association et ne pas modifier le traitement seul."
},
  {
    id: "levothyroxine-iron",
    medication: "Lévothyroxine",
    supplement: "Fer",
    severity: "orange",
    effect: "Diminution possible de l'absorption de la lévothyroxine.",
    advice: "Espacer les prises d'au moins 4 heures."
  },
  {
    id: "iron-calcium",
    medication: "Fer",
    supplement: "Calcium",
    severity: "orange",
    effect: "Le calcium peut diminuer l'absorption du fer.",
    advice: "Éviter la prise simultanée."
  },
  {
    id: "magnesium-tetracyclines",
    medication: "Tétracyclines",
    supplement: "Magnésium",
    severity: "orange",
    effect: "Diminution possible de l'absorption de l'antibiotique.",
    advice: "Respecter l'espacement indiqué dans le RCP du médicament."
  },
  {
    id: "zinc-quinolones",
    medication: "Fluoroquinolones",
    supplement: "Zinc",
    severity: "orange",
    effect: "Diminution possible de l'absorption de l'antibiotique.",
    advice: "Respecter l'espacement indiqué dans le RCP du médicament."
  }
],

// 4. CONTRE-INDICATIONS
contraindications: [
  {
    id: "vitamin-d-hypercalcemia",
    supplement: "Vitamine D",
    condition: "Hypercalcémie",
    severity: "red",
    message: "La supplémentation en vitamine D peut aggraver l'hypercalcémie.",
    advice: "Ne pas proposer sans avis médical."
  },
  {
    id: "iron-hemochromatosis",
    supplement: "Fer",
    condition: "Hémochromatose",
    severity: "red",
    message: "Le fer peut aggraver la surcharge en fer.",
    advice: "Ne pas supplémenter sans avis médical."
  },
  {
    id: "calcium-hypercalcemia",
    supplement: "Calcium",
    condition: "Hypercalcémie",
    severity: "red",
    message: "Un apport supplémentaire en calcium peut aggraver l'hypercalcémie.",
    advice: "Éviter la supplémentation sans avis médical."
  },
  {
    id: "magnesium-renal",
    supplement: "Magnésium",
    condition: "Insuffisance rénale sévère",
    severity: "red",
    message: "Risque d'accumulation du magnésium.",
    advice: "Demander un avis médical avant toute supplémentation."
  }
],

// 5. PATHOLOGIES ET FACTEURS DE RISQUE
conditions: [
  "Insuffisance rénale",
  "Insuffisance rénale sévère",
  "Hypercalcémie",
  "Hypercalciurie",
  "Hémochromatose",
  "Anémie",
  "Carence en fer",
  "Carence en vitamine B12",
  "Ostéoporose",
  "Calculs rénaux",
  "Grossesse",
  "Allaitement",
  "Troubles thyroïdiens",
  "Diabète",
  "Hypertension artérielle"
],

// 6. SOURCES SCIENTIFIQUES
scientificSources: [],

// 7. CATÉGORIES
categories: [
"Vitamines et minéraux",
"Sommeil et stress",
"Fatigue et vitalité",
"Digestion et microbiote",
"Articulations",
"Immunité",
"Cheveux et peau",
"Ménopause et confort féminin",
"Rhume et infections hivernales"
],

// 8. STATUT DE VALIDATION
validation: {
status: "DEVELOPPEMENT",
clinicalUseAllowed: false,
message: "Données à documenter et valider avant toute utilisation clinique."
}

};

