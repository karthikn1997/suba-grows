/** body: add an array of paragraphs when the client supplies the article; the page renders it. */
export const articles = [
  { slug: "start-a-polyhouse-farm-tamil-nadu", title: "How to Start a Polyhouse Farm in Tamil Nadu: 7 Steps", category: "Polyhouse", image: "artPolyhouse", featured: true, service: "hydroponics",
    summary: "Soil and water tests, crop and buyer, structure, growing system, budget, subsidies and your first crop plan.",
    outline: ["Soil and water tests", "Crop and buyer", "Structure", "Growing system", "Budget", "Subsidies", "Your first crop plan"], body: [] },
  { slug: "hydroponics-vs-soil-farming", title: "Hydroponics vs Soil Farming: Cost, Yield and Risk", category: "Hydroponics", image: "artHydroSoil", service: "hydroponics", outline: ["Cost", "Yield", "Risk"], body: [] },
  { slug: "npop-pgs-globalgap", title: "NPOP vs PGS vs GLOBALG.A.P.: Which One Fits?", category: "Organic", image: "artStandards", service: "organic-farming", outline: ["NPOP", "PGS", "GLOBALG.A.P."], body: [] },
  { slug: "fish-poultry-ducks-water-reuse", title: "Fish, Poultry and Ducks on One Farm: Water Reuse Done Right", category: "Integrated farming", image: "artDucks", service: "integrated-farming", outline: ["Fish", "Poultry", "Ducks"], body: [] },
  { slug: "soil-and-water-tests-first", title: "Why Soil and Water Tests Come Before Every Farm Plan", category: "Traditional", image: "artSoil", service: "traditional-farming", outline: ["Soil tests", "Water tests"], body: [] },
  { slug: "trees-that-need-less-water", title: "Trees That Look Good and Need Less Water", category: "Landscaping", image: "artTrees", service: "landscaping", outline: [], body: [] },
  { slug: "microgreens-costs-and-setup", title: "Microgreens Business: Real Costs and Setup", category: "Microgreens", image: "artMicrogreens", service: "hydroponics", outline: ["Real costs", "Setup"], body: [] },
];
export const articleFilters = ["All", ...new Set(articles.map((a) => a.category))];
