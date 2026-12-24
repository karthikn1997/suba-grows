export const services = [
  {
    slug: "hydroponics", image: "hydroponics", short: "Hydroponics & CEA",
    name: "Hydroponics & CEA Protected Cultivation", note: null, core: true,
    description: "Polyhouse and indoor CEA design, NFT, Dutch bucket and grow-slab systems, nutrient and climate programmes, crop SOPs.",
    points: ["Feasibility, crop selection and ROI model", "Polyhouse and indoor CEA design", "Nutrient, climate and irrigation programmes", "Subsidy and construction coordination", "Crop SOPs and team training"],
  },
  {
    slug: "integrated-farming", image: "integrated", short: "Integrated Farming",
    name: "Integrated Farming Systems", note: "Aquaculture, Poultry, Livestock & More", core: true,
    description: "One plan for the whole land, so income comes from several sources instead of a single harvest.",
    points: ["Land, road and irrigation planning with water reuse", "Aquaculture, duckery, poultry and goat units", "Crop blocks, orchards and boundary trees", "Phase-wise budget and income projection"],
  },
  {
    slug: "traditional-farming", image: "traditional", short: "Traditional Farming",
    name: "Traditional Farming", note: null, core: true,
    description: "Better yield and lower cost from the crops you already grow.",
    points: ["Soil and water testing", "Crop and variety selection", "Nutrient, irrigation and pest schedules", "Harvest and market linkage"],
  },
  {
    slug: "organic-farming", image: "organic", short: "Organic Farming",
    name: "Organic Farming", note: "With Complete Certification Process", core: true,
    description: "From conversion to certificate, prepared the way an inspector will check it.",
    points: ["Choosing NPOP, PGS-India or buyer standards", "Conversion and input plan", "Records, registers and traceability", "Mock internal audit and inspection support"],
  },
  {
    slug: "landscaping", image: "landscaping", short: "Landscaping",
    name: "Landscaping", note: "Farm, Residential & Commercial", core: true,
    description: "Landscapes for farms, farm stays and estates that look good and stay easy to maintain.",
    points: ["Master plan and planting plan", "Avenue and boundary trees", "Gardens, lawns and water features", "Maintenance schedule"],
  },
  {
    slug: "project-planning", image: "planning", short: "Project Planning & DPR",
    name: "Project Planning & DPR", note: "Technical & Financial", core: false,
    description: "Bankable project reports and clear technical plans for loans, subsidies and investors.",
    points: ["Detailed project reports (DPR)", "Technical layout and costing", "Financial projections and payback", "Subsidy and scheme guidance"],
  },
];
export const coreServices = services.filter((s) => s.core);
