import type { LocalizedString } from "@/types";

export interface SkillCategory {
  id: string;
  name: LocalizedString;
  skills: { name: string; level: number }[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    name: { pt: "Linguagens", en: "Languages" },
    skills: [
      { name: "Python", level: 90 },
      { name: "R", level: 75 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    id: "analysis",
    name: { pt: "Análise", en: "Analysis" },
    skills: [
      { name: "Pandas", level: 90 },
      { name: "NumPy", level: 85 },
      { name: "SciPy", level: 80 },
    ],
  },
  {
    id: "ml",
    name: { pt: "ML / IA", en: "ML / AI" },
    skills: [
      { name: "Scikit-learn", level: 85 },
      { name: "TensorFlow", level: 70 },
      { name: "PyTorch", level: 65 },
    ],
  },
  {
    id: "viz",
    name: { pt: "Visualização", en: "Visualization" },
    skills: [
      { name: "Matplotlib", level: 85 },
      { name: "Plotly", level: 90 },
      { name: "Power BI", level: 80 },
      { name: "Tableau", level: 75 },
    ],
  },
  {
    id: "data",
    name: { pt: "Dados", en: "Data" },
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 70 },
      { name: "Spark", level: 65 },
      { name: "Airflow", level: 70 },
    ],
  },
  {
    id: "tools",
    name: { pt: "Ferramentas", en: "Tools" },
    skills: [
      { name: "Git", level: 85 },
      { name: "Docker", level: 70 },
      { name: "Jupyter", level: 90 },
      { name: "VS Code", level: 95 },
    ],
  },
];
