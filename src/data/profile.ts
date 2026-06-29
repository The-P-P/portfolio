import type { LocalizedString } from "@/types";

export const profile = {
  name: "Pedro Amorim",
  initials: "PA",
  title: {
    pt: "Analista / Cientista de Dados",
    en: "Data Analyst / Data Scientist",
  } satisfies LocalizedString,
  bio: {
    pt: [
      "Sou apaixonado por transformar dados complexos em insights claros e acionáveis. Com experiência em análise estatística, machine learning e visualização de dados, ajudo empresas a tomar decisões baseadas em evidências.",
      "Minha abordagem combina rigor técnico com comunicação clara, garantindo que os resultados sejam compreensíveis tanto para equipes técnicas quanto para stakeholders de negócio.",
      "Estou sempre explorando novas ferramentas e metodologias para extrair o máximo valor dos dados disponíveis.",
    ],
    en: [
      "I'm passionate about transforming complex data into clear, actionable insights. With experience in statistical analysis, machine learning, and data visualization, I help companies make evidence-based decisions.",
      "My approach combines technical rigor with clear communication, ensuring results are understandable for both technical teams and business stakeholders.",
      "I'm always exploring new tools and methodologies to extract maximum value from available data.",
    ],
  },
  email: "pedropauloamorim.neves@gmail.com",
  github: "https://github.com/seu-usuario",
  linkedin: "https://linkedin.com/in/seu-usuario",
};
