import type { LocalizedString } from "@/types";

export interface EducationItem {
  id: string;
  institution: LocalizedString;
  degree: LocalizedString;
  period: string;
  description: LocalizedString;
}

export const education: EducationItem[] = [
  {
    id: "msc",
    institution: {
      pt: "Universidade Exemplo",
      en: "Example University",
    },
    degree: {
      pt: "Mestrado em Ciência de Dados",
      en: "Master's in Data Science",
    },
    period: "2022 — 2024",
    description: {
      pt: "Foco em machine learning, big data e métodos estatísticos avançados. TCC sobre predição de churn em telecomunicações.",
      en: "Focus on machine learning, big data, and advanced statistical methods. Thesis on churn prediction in telecommunications.",
    },
  },
  {
    id: "bsc",
    institution: {
      pt: "Universidade Exemplo",
      en: "Example University",
    },
    degree: {
      pt: "Bacharelado em Estatística",
      en: "Bachelor's in Statistics",
    },
    period: "2018 — 2022",
    description: {
      pt: "Formação sólida em probabilidade, inferência estatística e modelagem. Participação em projetos de pesquisa em análise de séries temporais.",
      en: "Solid foundation in probability, statistical inference, and modeling. Participation in time series analysis research projects.",
    },
  },
  {
    id: "cert",
    institution: {
      pt: "Plataforma Online",
      en: "Online Platform",
    },
    degree: {
      pt: "Certificação em Machine Learning",
      en: "Machine Learning Certification",
    },
    period: "2023",
    description: {
      pt: "Curso intensivo cobrindo algoritmos de classificação, regressão, clustering e deep learning com projetos práticos.",
      en: "Intensive course covering classification, regression, clustering algorithms, and deep learning with hands-on projects.",
    },
  },
];
