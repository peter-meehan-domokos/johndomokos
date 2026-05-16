export type FilmItem = {
  id: number;
  title: string;
  client: string;
  image: string;
};

export type FeaturedProject = {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
};

export const navItems = [
  { label: "Films", href: "/films" },
  { label: "Training", href: "/training" },
  { label: "Writing", href: "/writing" },
  // { label: "Photography", href: "/photography" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const films: FilmItem[] = [
  { id: 1, title: "Borderland Testimony", client: "The Guardian", image: "/designs/recentwork.png" },
  { id: 2, title: "State of Silence", client: "Al Jazeera", image: "/designs/homepage.png" },
  { id: 3, title: "Witness to Ashes", client: "BBC", image: "/designs/about.png" },
  { id: 4, title: "Rural Frontline", client: "Channel 4", image: "/designs/recentwork.png" },
  { id: 5, title: "Waterline", client: "Reuters", image: "/designs/homepage.png" },
  { id: 6, title: "After the Flood", client: "The New York Times", image: "/designs/about.png" },
  { id: 7, title: "Voices Under Curfew", client: "The Guardian", image: "/designs/recentwork.png" },
  { id: 8, title: "Broken Rail", client: "DW", image: "/designs/homepage.png" },
  { id: 9, title: "The Last Clinic", client: "PBS", image: "/designs/about.png" },
  { id: 10, title: "On the Perimeter", client: "France 24", image: "/designs/recentwork.png" },
  { id: 11, title: "Unseen Harvest", client: "VICE", image: "/designs/homepage.png" },
  { id: 12, title: "Street Court", client: "NPR", image: "/designs/about.png" },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: 1,
    title: "Shadows on the Border",
    description: "A cross-border documentary on displacement, local resilience, and policy failure.",
    category: "Long-form Documentary",
    image: "/designs/recentwork.png",
  },
  {
    id: 2,
    title: "Witness: City of Smoke",
    description: "Field reporting from industrial zones where public health and labor rights collide.",
    category: "Investigative",
    image: "/designs/homepage.png",
  },
  {
    id: 3,
    title: "Emergency Line",
    description: "Inside volunteer-led emergency response networks operating after flood events.",
    category: "Current Affairs",
    image: "/designs/about.png",
  },
  {
    id: 4,
    title: "Hard Ground",
    description: "A portrait of farming communities adapting to prolonged drought cycles.",
    category: "Environment",
    image: "/designs/recentwork.png",
  },
  {
    id: 5,
    title: "Midnight Route",
    description: "Following night-shift workers who keep urban logistics and transport running.",
    category: "Social Documentary",
    image: "/designs/homepage.png",
  },
  {
    id: 6,
    title: "After the Vote",
    description: "Tracking the daily consequences of political transitions in local communities.",
    category: "Politics",
    image: "/designs/about.png",
  },
];

export const trainingProjects = [
  {
    id: 1,
    title: "Mobile Journalism Field Workshop",
    description: "Intensive practical training on reporting, scripting, and shooting with lightweight kits.",
  },
  {
    id: 2,
    title: "Documentary Story Structure",
    description: "Mentoring editors and producers on narrative arc, factual framing, and visual pacing.",
  },
  {
    id: 3,
    title: "Safety and Ethics in Hostile Environments",
    description: "Case-based newsroom training around verification, trauma-informed interviews, and risk planning.",
  },
];