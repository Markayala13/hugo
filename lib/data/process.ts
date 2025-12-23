export interface ProcessStep {
  id: number;
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    number: "01",
    title: "Call/Text",
    description: "Reach out via phone or text to discuss your project needs.",
  },
  {
    id: 2,
    number: "02",
    title: "Free Estimate",
    description: "Receive a detailed, no-obligation quote for your painting project.",
  },
  {
    id: 3,
    number: "03",
    title: "Prep & Protect",
    description: "We carefully prepare surfaces and protect your furniture and floors.",
  },
  {
    id: 4,
    number: "04",
    title: "Paint & Clean Finish",
    description: "Expert application and thorough cleanup for a pristine result.",
  },
];
