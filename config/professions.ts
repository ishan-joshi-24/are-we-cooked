import type { ProfessionCategory } from "@/lib/types";

export interface ProfessionConfig {
  name: string;
  category: ProfessionCategory;
}

export const PROFESSIONS: ProfessionConfig[] = [
  // Software & Tech
  { name: "Junior Software Developer", category: "Software & Tech" },
  { name: "Senior Software Engineer", category: "Software & Tech" },
  { name: "DevOps / SRE", category: "Software & Tech" },
  { name: "QA / Test Engineer", category: "Software & Tech" },
  { name: "Data Scientist", category: "Software & Tech" },
  { name: "Product Manager", category: "Software & Tech" },
  { name: "UI/UX Designer", category: "Software & Tech" },
  { name: "Technical Writer", category: "Software & Tech" },

  // Creative & Media
  { name: "Graphic Designer", category: "Creative & Media" },
  { name: "Copywriter", category: "Creative & Media" },
  { name: "Journalist", category: "Creative & Media" },
  { name: "Video Editor", category: "Creative & Media" },
  { name: "Photographer", category: "Creative & Media" },
  { name: "Music Producer", category: "Creative & Media" },
  { name: "Voice Actor", category: "Creative & Media" },
  { name: "Translator / Interpreter", category: "Creative & Media" },

  // Finance & Business
  { name: "Financial Analyst", category: "Finance & Business" },
  { name: "Accountant", category: "Finance & Business" },
  { name: "Management Consultant", category: "Finance & Business" },
  { name: "Insurance Underwriter", category: "Finance & Business" },
  { name: "Bank Teller", category: "Finance & Business" },
  { name: "Actuary", category: "Finance & Business" },

  // Healthcare
  { name: "Radiologist", category: "Healthcare" },
  { name: "Primary Care Physician", category: "Healthcare" },
  { name: "Nurse", category: "Healthcare" },
  { name: "Medical Coder", category: "Healthcare" },
  { name: "Pharmacist", category: "Healthcare" },

  // Legal
  { name: "Lawyer (Corporate)", category: "Legal" },
  { name: "Paralegal", category: "Legal" },
  { name: "Contract Attorney", category: "Legal" },

  // Education
  { name: "K-12 Teacher", category: "Education" },
  { name: "University Professor", category: "Education" },
  { name: "Corporate Trainer", category: "Education" },

  // Science & Research
  { name: "Research Scientist", category: "Science & Research" },
  { name: "Lab Technician", category: "Science & Research" },

  // Trades & Labor
  { name: "Electrician", category: "Trades & Labor" },
  { name: "Plumber", category: "Trades & Labor" },
  { name: "Construction Worker", category: "Trades & Labor" },
  { name: "HVAC Technician", category: "Trades & Labor" },

  // Transportation
  { name: "Truck Driver", category: "Transportation" },
  { name: "Taxi / Rideshare Driver", category: "Transportation" },
  { name: "Delivery Driver", category: "Transportation" },

  // Administrative
  { name: "Administrative Assistant", category: "Administrative" },
  { name: "Data Entry Clerk", category: "Administrative" },
  { name: "Receptionist", category: "Administrative" },
  { name: "Customer Service Rep", category: "Administrative" },

  // Sales & Marketing
  { name: "Real Estate Agent", category: "Sales & Marketing" },
  { name: "Marketing Manager", category: "Sales & Marketing" },
  { name: "Sales Rep (Inside)", category: "Sales & Marketing" },
  { name: "SEO Specialist", category: "Sales & Marketing" },
  { name: "Social Media Manager", category: "Sales & Marketing" },

  // Government & Policy
  { name: "Policy Analyst", category: "Government & Policy" },
  { name: "Government Clerk", category: "Government & Policy" },
];

export const CATEGORIES: ProfessionCategory[] = [
  "Software & Tech",
  "Creative & Media",
  "Finance & Business",
  "Healthcare",
  "Legal",
  "Education",
  "Science & Research",
  "Trades & Labor",
  "Transportation",
  "Administrative",
  "Sales & Marketing",
  "Government & Policy",
];
