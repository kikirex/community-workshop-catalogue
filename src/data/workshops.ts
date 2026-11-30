import type { Workshop } from "../types/workshop.js";

export const workshops: Workshop[] = [
  {
    id: 1,
    title: "Introduction to TypeScript",
    venue: "Tech Studio Academy, Ikeja",
    isFree: true,
  },
  {
    id: 2,
    title: "Building REST APIs with Node.js",
    venue: "Community Hall, Lagos",
    isFree: false,
  },
  {
    id: 3,
    title: "Git and GitHub Workshop",
    venue: "Online (Zoom)",
    isFree: true,
  },
];