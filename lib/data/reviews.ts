export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  service: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: "Sarah M.",
    rating: 5,
    text: "Hugo's team was professional, clean, and the finish was flawless. Highly recommend!",
    service: "Interior Painting",
  },
  {
    id: 2,
    name: "John D.",
    rating: 5,
    text: "Best painting service in Phoenix. On time, fair price, amazing results.",
    service: "Exterior Painting",
  },
  {
    id: 3,
    name: "Maria L.",
    rating: 5,
    text: "They repaired our stucco and painted beautifully. Home looks brand new!",
    service: "Stucco Repair",
  },
];
