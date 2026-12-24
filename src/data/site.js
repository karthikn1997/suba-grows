import { services } from "./services";
import { workshops } from "./workshops";
import { crops } from "./crops";

/**
 * Homepage figures.
 * The first three count what is on this website, so they are always true.
 * The client's own numbers (null) stay hidden until a real value is entered.
 */
export const stats = [
  { value: services.length, label: "Consultancy services" },
  { value: workshops.length, label: "Workshop programmes" },
  { value: crops.length, label: "Crop guides" },
  { value: null, suffix: "+", label: "Consultations" },
  { value: null, suffix: "+", label: "Farm projects" },
  { value: null, suffix: "+", label: "Learners trained" },
  { text: "Full", label: "Certification support" },
];

/** video: a YouTube/Vimeo embed URL or an .mp4 path. Leave null to show the "coming soon" state. */
export const testimonials = [
  { id: 1, video: null, name: null, project: null, location: null, image: "filmOne" },
  { id: 2, video: null, name: null, project: null, location: null, image: "filmTwo" },
  { id: 3, video: null, name: null, project: null, location: null, image: "filmThree" },
];

export const consultant = {
  name: "Subalakshmi",
  role: "Agronomist and Agribusiness Consultant",
  portrait: null, // e.g. "/images/subalakshmi.jpg"
  bio: [
    "Agronomist from the Agricultural College and Research Institute (AC&RI), Madurai, and agribusiness consultant from IIM Trichy.",
    "My work spans organic inspection, crop science and agribusiness. I have served as an organic inspector and crop scientist, built Microhive Pvt. Ltd., and consulted for WayCool and Racost.",
  ],
  education: [
    { title: "AC&RI, Madurai", text: "Agronomist, Agricultural College and Research Institute" },
    { title: "IIM Trichy", text: "Agribusiness consultant" },
  ],
  experience: [
    { title: "Organic inspector" },
    { title: "Crop scientist" },
    { title: "Microhive Pvt. Ltd.", text: "Built by Subalakshmi" },
    { title: "WayCool and Racost", text: "Consulted for both" },
  ],
};
