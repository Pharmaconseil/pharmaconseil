/*
PHARMAVITAMINE
Base documentaire des principes actifs, sans noms commerciaux.

IMPORTANT :
Cette base est une structure de développement.
Elle ne contient pas encore de recommandations cliniques validées.
*/

window.pharmaDatabase = {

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
  galenicForms: ["Gélule", "Comprimé", "Poudre", "Solution buvable"],
  amountPerUnit: "À renseigner en mg de magnésium élémentaire par unité (ne pas utiliser le poids du sel).",
  referenceIntake: "ANSES : 300 mg/j chez la femme adulte et 380 mg/j chez l'homme adulte (apports totaux, alimentation comprise).",
  safetyLimit: "ANSES/EFSA : limite supérieure de sécurité de 250 mg/j provenant des compléments et aliments enrichis pour le magnésium dissociable/oxyde ; ne concerne pas le magnésium naturellement présent dans les aliments.",
  dosageRecommendations: [{context:"Carence documentée", dose:"Pas de posologie thérapeutique universelle validée pour toutes les formes. Individualiser selon le déficit, la fonction rénale, la tolérance et la teneur en magnésium élémentaire.", duration:"Pas de durée standard ; réévaluation clinique/biologique selon la cause."}],
  durationGuidance: "Aucune durée standard de supplémentation ne peut être fixée pour tous les patients.",
  doseSources: ["https://www.anses.fr/fr/content/les-references-nutritionnelles-en-vitamines-et-mineraux", "https://www.anses.fr/system/files/NUT2020SA0105.pdf", "https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/"] ,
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
  galenicForms: ["Gouttes / solution buvable", "Capsule molle", "Comprimé"],
  amountPerUnit: "À renseigner en µg et en UI par unité (1 µg = 40 UI).",
  referenceIntake: "ANSES : 15 µg/j (600 UI/j) chez l'adulte, apport total de référence.",
  safetyLimit: "ANSES/EFSA : limite supérieure de sécurité de 100 µg/j (4 000 UI/j) chez l'adulte ; ce n'est pas une dose cible ni une posologie de traitement.",
  dosageRecommendations: [{context:"Prévention / apport nutritionnel adulte", dose:"Référence nutritionnelle : 15 µg/j (600 UI/j) d'apport total. Ne constitue pas automatiquement une prescription de supplément.", duration:"Pas de durée universelle ; dépend du contexte et du risque."},{context:"Carence confirmée", dose:"Dose thérapeutique à individualiser selon le taux de 25-OH-vitamine D, le terrain, la formulation et le RCP du médicament choisi. Éviter les fortes doses ou bolus sans prescription.", duration:"Réévaluation selon le protocole médical et le contrôle biologique."}],
  durationGuidance: "Pas de durée unique ; la poursuite dépend du facteur de risque, du résultat biologique et du suivi.",
  doseSources: ["https://www.anses.fr/fr/content/les-references-nutritionnelles-en-vitamines-et-mineraux", "https://www.ameli.fr/laboratoire-danalyses-medicales/exercice-liberal/memos/dosage-vitamine", "https://base-donnees-publique.medicaments.gouv.fr/medicament/67563301/extrait"],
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
  galenicForms: ["Comprimé", "Gélule", "Solution buvable"],
  amountPerUnit: "À renseigner en mg de fer élémentaire par unité (et préciser le sel utilisé).",
  referenceIntake: "ANSES : RNP adulte 11 mg/j chez l'homme et chez la femme aux pertes menstruelles faibles à modérées ; 16 mg/j chez la femme aux pertes menstruelles élevées. Apports alimentaires totaux, pas dose de traitement.",
  safetyLimit: "ANSES : valeurs d'apport sans risque (EFSA 2024) 40 mg/j chez l'adulte ; ne pas confondre avec une dose thérapeutique prescrite.",
  dosageRecommendations: [{context:"Anémie ferriprive confirmée – exemple de RCP français d'un médicament oral au sulfate ferreux 80 mg", dose:"80 à 160 mg/j de fer élémentaire chez l'adulte selon le RCP du médicament cité en source. Cette posologie est propre à cette spécialité et ne doit pas être transposée automatiquement à tout sel ou complément.", duration:"3 à 6 mois selon la déplétion des réserves ; suivi biologique et recherche/traitement de la cause indispensables."}],
  durationGuidance: "Pour l'anémie ferriprive, le RCP cité prévoit généralement 3 à 6 mois selon les réserves ; durée individualisée avec contrôle biologique.",
  doseSources: ["https://www.anses.fr/fr/content/les-references-nutritionnelles-en-vitamines-et-mineraux", "https://base-donnees-publique.medicaments.gouv.fr/medicament/68269288/extrait", "https://www.ameli.fr/assure/sante/themes/anemie-par-carence-en-fer/soins-prescrits"],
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
  galenicForms: ["Comprimé", "Solution buvable", "Solution injectable"],
  amountPerUnit: "À renseigner en µg par unité ; préciser la forme de B12 et la voie d'administration.",
  referenceIntake: "ANSES : apport satisfaisant de 4 µg/j chez l'adulte (5 µg/j en allaitement). Il s'agit d'un repère nutritionnel, pas d'un traitement de carence.",
  safetyLimit: "Aucune limite supérieure de sécurité n'est établie par l'ANSES pour la vitamine B12.",
  dosageRecommendations: [{context:"Carence d'apport alimentaire chez végétalien strict depuis plus de 4 ans – indication précise du RCP de cyanocobalamine orale 250 µg", dose:"1 comprimé de 250 µg par jour en traitement d'attaque.", duration:"15 jours à 1 mois, puis entretien : 1 comprimé tous les 10 jours selon le RCP cité."},{context:"Carence par malabsorption, anémie importante ou signes neurologiques", dose:"Ne pas appliquer le schéma oral ci-dessus. La dose, la voie (souvent injectable selon cause/sévérité) et le suivi relèvent d'une prise en charge médicale spécifique.", duration:"Selon étiologie, réponse biologique et clinique ; parfois traitement prolongé."}],
  durationGuidance: "Le schéma 15 jours à 1 mois puis tous les 10 jours ne concerne que l'indication étroite du RCP cité ; les autres causes nécessitent un protocole distinct.",
  doseSources: ["https://www.anses.fr/fr/content/les-references-nutritionnelles-en-vitamines-et-mineraux", "https://base-donnees-publique.medicaments.gouv.fr/medicament/61247741/extrait", "https://www.msdmanuals.com/fr/professional/troubles-nutritionnels/carence-d%C3%A9pendance-et-toxicit%C3%A9-des-vitamines/carence-en-vitamine-b12"],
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
  galenicForms: ["Gélule", "Comprimé", "Solution buvable"],
  amountPerUnit: "À renseigner en mg de zinc élémentaire par unité (et préciser le sel).",
  referenceIntake: "ANSES : RNP adulte 9,4 mg/j chez l'homme et 7,5 mg/j chez la femme lorsque les apports en phytates sont faibles (valeurs plus élevées si apports en phytates élevés).",
  safetyLimit: "ANSES : limite supérieure de sécurité de 25 mg/j chez l'adulte, tous apports confondus.",
  dosageRecommendations: [{context:"Acné inflammatoire – indication médicamenteuse spécifique (RCP de médicaments au gluconate de zinc 15 mg)", dose:"30 mg/j de zinc élémentaire en une prise.", duration:"3 mois, puis 15 mg/j en entretien selon le RCP. Ne pas extrapoler à une supplémentation générale ni à une carence non documentée ; schéma médical encadré."},{context:"Carence en zinc documentée hors indication d'acné", dose:"Pas de posologie universelle à appliquer : dépend de la cause, du degré de déficit, de l'âge et du statut en cuivre.", duration:"À déterminer avec suivi clinique/biologique."}],
  durationGuidance: "Le schéma de 3 mois puis entretien concerne l'acné sous médicament spécifique, pas une supplémentation générale.",
  doseSources: ["https://www.anses.fr/fr/content/les-references-nutritionnelles-en-vitamines-et-mineraux", "https://base-donnees-publique.medicaments.gouv.fr/medicament/68584280/extrait", "https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/"],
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
  galenicForms: ["Comprimé", "Comprimé effervescent", "Poudre", "Solution buvable"],
  amountPerUnit: "À renseigner en mg de vitamine C par unité ou dose mesurée.",
  referenceIntake: "ANSES : RNP 110 mg/j chez l'adulte (apports totaux).",
  safetyLimit: "Pas de limite supérieure de sécurité européenne établie dans la fiche ANSES consultée ; éviter les doses élevées non justifiées, notamment en cas de risque lithiasique ou de surcharge en fer.",
  dosageRecommendations: [{context:"Apport nutritionnel / prévention d'un apport insuffisant", dose:"Se référer à la RNP de 110 mg/j chez l'adulte ; privilégier l'alimentation. Cette valeur n'est pas une dose de traitement.", duration:"Pas de durée de supplémentation standard."},{context:"Carence sévère / scorbut", dose:"Traitement médical spécifique ; les sources consultées ne permettent pas de définir une posologie universelle applicable à tous les adultes.", duration:"Selon la sévérité et la correction clinique/biologique."}],
  durationGuidance: "Pas de durée universelle de supplémentation ; en cas de scorbut suspecté ou confirmé, prise en charge médicale.",
  doseSources: ["https://www.anses.fr/fr/content/les-references-nutritionnelles-en-vitamines-et-mineraux", "https://ods.od.nih.gov/factsheets/VitaminC-HealthProfessional/"],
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
  galenicForms: ["Comprimé", "Comprimé à croquer", "Poudre", "Solution buvable"],
  amountPerUnit: "À renseigner en mg de calcium élémentaire par unité (ne pas confondre avec le poids du carbonate/citrate).",
  referenceIntake: "ANSES : RNP 1 000 mg/j entre 18 et 24 ans et 950 mg/j à partir de 25 ans (apports totaux, alimentation comprise).",
  safetyLimit: "ANSES : limite supérieure de sécurité de 2 500 mg/j chez l'adulte (apports totaux).",
  dosageRecommendations: [{context:"Apports alimentaires insuffisants", dose:"Compléter uniquement l'écart entre les apports alimentaires estimés et la référence nutritionnelle ; aucune dose fixe ne convient à tous. Fractionner les apports complémentaires selon la quantité et la forme.", duration:"Réévaluer les apports alimentaires et le besoin ; pas de durée standard."},{context:"Ostéoporose", dose:"Apport total alimentaire + supplémentation à individualiser selon l'âge, les apports et le traitement de l'ostéoporose.", duration:"Selon indication et suivi médical ; réévaluation périodique."}],
  durationGuidance: "Pas de durée universelle : supplémenter seulement si les apports alimentaires ne couvrent pas les besoins et réévaluer régulièrement.",
  doseSources: ["https://www.anses.fr/fr/content/les-references-nutritionnelles-en-vitamines-et-mineraux", "https://ods.od.nih.gov/factsheets/calcium-HealthProfessional/", "https://www.aporose.fr/acceptabilite/trait_calcium.php"],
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

// 2. PAS DE PRODUITS COMMERCIAUX : BASE CENTRÉE SUR LES PRINCIPES ACTIFS
products: [],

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

