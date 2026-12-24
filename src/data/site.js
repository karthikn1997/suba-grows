import { services } from "./services";
import { workshops } from "./workshops";

/**
 * Homepage figures.
 * The client's own numbers (null) stay hidden until a real value is entered.
 */
export const stats = [
  { value: services.length, label: "Consultancy services" },
  { value: workshops.length, label: "Workshop programmes" },
  { value: 40, suffix: "+", label: "Crop guides" },
  { value: null, suffix: "+", label: "Consultations" },
  { value: null, suffix: "+", label: "Farm projects" },
  { value: null, suffix: "+", label: "Learners trained" },
  { text: "End-to-end", label: "Certification support" },
];

/** video: a YouTube/Vimeo embed URL or an .mp4 path. Leave null to show the "coming soon" state. */
export const testimonials = [
  { id: 1, video: null, name: null, project: null, location: null, image: "filmOne" },
  { id: 2, video: null, name: null, project: null, location: null, image: "filmTwo" },
  { id: 3, video: null, name: null, project: null, location: null, image: "filmThree" },
];

export const consultant = {
  name: "Subalakshmi",
  role: "Founder & Lead Consultant",
  portrait: null, // e.g. "/images/subalakshmi.jpg"
  bio: [
    "Agriculture from AC&RI, Madurai\nGeneral Business Management from IIM Trichy",
    "We bring experience in organic auditing and crop science, and have consulted for leading companies like WayCool and startups like Racost. At Suba Grows, we provide agricultural consultancy, farm development and training.",
  ],
  education: [
    { title: "AC&RI, Madurai", text: "Agriculture" },
    { title: "IIM Trichy", text: "General Business Management" },
  ],
  experience: [
    { title: "Organic auditing" },
    { title: "Crop science" },
    { title: "WayCool and Racost", text: "Consulted for leading companies and startups" },
  ],
};
