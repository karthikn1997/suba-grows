export const plans = [
  { slug: "basic", name: "Basic Advisory", price: "₹1,500", duration: "30 minutes", mode: "Online",
    includes: ["General guidance", "Crop and system selection", "Q&A session"] },
  { slug: "detailed", name: "Detailed Consultation", price: "Based on scope", duration: "60 minutes", mode: "Online or On-site", featured: true,
    includes: ["Farm design and planning", "Crop schedule", "Cost estimation", "Execution roadmap"] },
  { slug: "project", name: "Project Consultation", price: "Priced by project", duration: null, mode: "Online or On-site",
    includes: ["End-to-end project discussion", "Technical and financial planning", "Implementation support", "Follow-up review"] },
];
export const steps = [
  { title: "Submit your details", text: "We read your requirement before the call." },
  { title: "Pay and choose a slot", text: "UPI, card or net banking." },
  { title: "Meet your consultant", text: "Video call or site visit, with a written summary." },
];
