/** fee: null shows "Fee shared on WhatsApp". Set a string such as "₹0,000" once confirmed. */
export const workshops = [
  { slug: "hydroponics-fundamentals", name: "Hydroponics Fundamentals", image: "wsHydroponics", duration: "1 Day", mode: "Online / On-site",
    tags: ["Hydroponics", "Online", "On-site"], summary: "Systems, crop selection and growing basics.", service: "hydroponics", fee: null },
  { slug: "coconut-farming", name: "Coconut Farming Workshop", image: "wsCoconut", duration: "1 Day", mode: "On-site at the farm",
    tags: ["On-site"], summary: "Practical crop planning and farm practices.", service: "traditional-farming", fee: null, note: "Separate student fee available" },
  { slug: "integrated-farming", name: "Integrated Farming Workshop", image: "wsIntegrated", duration: "2 Days", mode: "On-site",
    tags: ["Integrated Farming", "On-site"], summary: "Connecting crops and allied farm enterprises.", service: "integrated-farming", fee: null },
  { slug: "organic-certification", name: "Organic Farming & Certification", image: "wsOrganic", duration: "1 Day", mode: "Online",
    tags: ["Organic", "Online"], summary: null, service: "organic-farming", fee: null },
  { slug: "microgreens-business", name: "Microgreens Business", image: "wsMicrogreens", duration: "1 Day", mode: "On-site",
    tags: ["On-site"], summary: null, service: "hydroponics", fee: null },
  { slug: "polyhouse-subsidy", name: "Polyhouse & Subsidy Guide", image: "wsPolyhouse", duration: "1 Day", mode: "Online",
    tags: ["Hydroponics", "Online"], summary: null, service: "hydroponics", fee: null },
];
export const workshopFilters = ["All", "Hydroponics", "Organic", "Integrated Farming", "On-site", "Online"];
