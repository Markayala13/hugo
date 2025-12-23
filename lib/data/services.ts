// Services Data

export interface Service {
  id: number;
  icon: string; // Lucide icon name
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: 1,
    icon: "Home",
    title: "Interior Painting",
    description: "Transform your indoor spaces with flawless finishes and attention to detail.",
  },
  {
    id: 2,
    icon: "Home",
    title: "Exterior Painting",
    description: "Protect and beautify your home's exterior with weather-resistant coatings.",
  },
  {
    id: 3,
    icon: "Paintbrush",
    title: "Brush & Roll",
    description: "Expert hand application for superior coverage and smooth results.",
  },
  {
    id: 4,
    icon: "Wrench",
    title: "Stucco Repair",
    description: "Restore and seal stucco surfaces before painting for lasting durability.",
  },
  {
    id: 5,
    icon: "Hammer",
    title: "Drywall Repair",
    description: "Fix cracks, holes, and imperfections for a perfect paint surface.",
  },
  {
    id: 6,
    icon: "Droplet",
    title: "Power Washing",
    description: "Deep clean surfaces to ensure optimal paint adhesion and longevity.",
  },
];
