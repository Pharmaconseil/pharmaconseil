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
"Bisglycinate de fer"
],
indications: [],
dosage: null,
contraindications: [],
precautions: [],
interactions: [],
scientificSources: [],
validationStatus: "À vérifier"
},

{
id: "vitamin-b12",
name: "Vitamine B12",
category: "Vitamines et minéraux",
forms: [
"Cyanocobalamine",
"Méthylcobalamine"
],
indications: [],
dosage: null,
contraindications: [],
precautions: [],
interactions: [],
scientificSources: [],
validationStatus: "À vérifier"
},

{
id: "zinc",
name: "Zinc",
category: "Vitamines et minéraux",
forms: [
"Gluconate",
"Citrate",
"Bisglycinate"
],
indications: [],
dosage: null,
contraindications: [],
precautions: [],
interactions: [],
scientificSources: [],
validationStatus: "À vérifier"
},

{
id: "vitamin-c",
name: "Vitamine C",
category: "Vitamines et minéraux",
forms: [
"Acide ascorbique",
"Ascorbate de calcium"
],
indications: [],
dosage: null,
contraindications: [],
precautions: [],
interactions: [],
scientificSources: [],
validationStatus: "À vérifier"
},

{
id: "calcium",
name: "Calcium",
category: "Vitamines et minéraux",
forms: [
"Carbonate de calcium",
"Citrate de calcium"
],
indications: [],
dosage: null,
contraindications: [],
precautions: [],
interactions: [],
scientificSources: [],
validationStatus: "À vérifier"
}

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
interactions: [],

// 4. CONTRE-INDICATIONS
contraindications: [],

// 5. PATHOLOGIES ET FACTEURS DE RISQUE
conditions: [],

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

