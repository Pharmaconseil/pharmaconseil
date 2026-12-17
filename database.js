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
indications: [],
dosage: null,
contraindications: [],
precautions: [],
interactions: [],
scientificSources: [],
validationStatus: "À vérifier"
},

{
id: "vitamin-d",
name: "Vitamine D",
category: "Vitamines et minéraux",
forms: [
"Cholécalciférol (D3)",
"Ergocalciférol (D2)"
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

