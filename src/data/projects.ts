import type { LocalizedString } from "@/types";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  title: LocalizedString;
  summary: LocalizedString;
  tags: string[];
  image: string;
  context: LocalizedString;
  approach: LocalizedString;
  results: LocalizedString[];
  gallery: string[];
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    slug: "churn-prediction",
    title: {
      pt: "Predição de Churn",
      en: "Churn Prediction",
    },
    summary: {
      pt: "Modelo de machine learning para prever cancelamento de clientes em empresa de telecomunicações, com AUC de 0.92.",
      en: "Machine learning model to predict customer churn in a telecommunications company, achieving 0.92 AUC.",
    },
    tags: ["ML", "Python", "Scikit-learn"],
    image: "/projects/churn-prediction.svg",
    context: {
      pt: "Uma empresa de telecomunicações enfrentava alta taxa de cancelamento de clientes (churn), impactando diretamente a receita recorrente. O desafio era identificar clientes em risco de cancelamento com antecedência suficiente para ações de retenção.",
      en: "A telecommunications company faced a high customer churn rate, directly impacting recurring revenue. The challenge was to identify at-risk customers early enough for retention actions.",
    },
    approach: {
      pt: "Coletei e tratei dados de 50.000 clientes incluindo histórico de uso, pagamentos e interações com suporte. Apliquei feature engineering para criar variáveis comportamentais, testei múltiplos algoritmos (Random Forest, XGBoost, Logistic Regression) e utilizei validação cruzada estratificada para seleção do modelo final.",
      en: "I collected and processed data from 50,000 customers including usage history, payments, and support interactions. Applied feature engineering to create behavioral variables, tested multiple algorithms (Random Forest, XGBoost, Logistic Regression), and used stratified cross-validation for final model selection.",
    },
    results: [
      {
        pt: "AUC-ROC de 0.92 no conjunto de teste",
        en: "0.92 AUC-ROC on the test set",
      },
      {
        pt: "Redução de 23% no churn após implementação das ações de retenção",
        en: "23% churn reduction after implementing retention actions",
      },
      {
        pt: "Identificação dos 5 fatores mais preditivos de cancelamento",
        en: "Identification of the top 5 churn predictors",
      },
      {
        pt: "Dashboard de monitoramento em tempo real para equipe comercial",
        en: "Real-time monitoring dashboard for the sales team",
      },
    ],
    gallery: [
      "/projects/churn-prediction.svg",
      "/projects/churn-prediction.svg",
      "/projects/churn-prediction.svg",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/seu-usuario/churn-prediction" },
      { label: "Notebook", url: "https://github.com/seu-usuario/churn-prediction" },
    ],
  },
  {
    slug: "sales-dashboard",
    title: {
      pt: "Dashboard de Vendas",
      en: "Sales Dashboard",
    },
    summary: {
      pt: "Dashboard interativo de vendas com KPIs em tempo real, análise de tendências e drill-down por região e produto.",
      en: "Interactive sales dashboard with real-time KPIs, trend analysis, and drill-down by region and product.",
    },
    tags: ["Dashboard", "Plotly", "SQL"],
    image: "/projects/sales-dashboard.svg",
    context: {
      pt: "A equipe comercial precisava de uma visão consolidada das vendas para tomar decisões rápidas. Os relatórios existentes eram estáticos, desatualizados e não permitiam exploração interativa dos dados.",
      en: "The sales team needed a consolidated view of sales for quick decision-making. Existing reports were static, outdated, and didn't allow interactive data exploration.",
    },
    approach: {
      pt: "Desenvolvi um pipeline ETL com Python e SQL para consolidar dados de múltiplas fontes (ERP, CRM, e-commerce). Criei visualizações interativas com Plotly Dash incluindo filtros dinâmicos, comparação período a período e alertas automáticos para metas.",
      en: "Built an ETL pipeline with Python and SQL to consolidate data from multiple sources (ERP, CRM, e-commerce). Created interactive visualizations with Plotly Dash including dynamic filters, period-over-period comparison, and automatic goal alerts.",
    },
    results: [
      {
        pt: "Redução de 70% no tempo de geração de relatórios",
        en: "70% reduction in report generation time",
      },
      {
        pt: "12 KPIs monitorados em tempo real",
        en: "12 KPIs monitored in real time",
      },
      {
        pt: "Adoção por 100% da equipe comercial em 2 semanas",
        en: "100% adoption by the sales team within 2 weeks",
      },
      {
        pt: "Identificação de oportunidade de R$ 2M em vendas não realizadas",
        en: "Identification of $400K in missed sales opportunities",
      },
    ],
    gallery: [
      "/projects/sales-dashboard.svg",
      "/projects/sales-dashboard.svg",
      "/projects/sales-dashboard.svg",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/seu-usuario/sales-dashboard" },
      { label: "Demo", url: "https://github.com/seu-usuario/sales-dashboard" },
    ],
  },
  {
    slug: "etl-pipeline",
    title: {
      pt: "Pipeline ETL",
      en: "ETL Pipeline",
    },
    summary: {
      pt: "Pipeline automatizado de ingestão e transformação de dados com Apache Airflow, processando 10M+ registros diários.",
      en: "Automated data ingestion and transformation pipeline with Apache Airflow, processing 10M+ daily records.",
    },
    tags: ["ETL", "Airflow", "Python"],
    image: "/projects/etl-pipeline.svg",
    context: {
      pt: "A empresa acumulava dados de diversas fontes (APIs, bancos legados, arquivos CSV) sem padronização. Processos manuais causavam atrasos, erros e inconsistências nos relatórios analíticos.",
      en: "The company accumulated data from various sources (APIs, legacy databases, CSV files) without standardization. Manual processes caused delays, errors, and inconsistencies in analytical reports.",
    },
    approach: {
      pt: "Arquitetei um pipeline ETL com Apache Airflow orquestrando extração de 8 fontes, transformações com Pandas e PySpark, e carga em data warehouse PostgreSQL. Implementei monitoramento, retry automático e alertas via Slack para falhas.",
      en: "Architected an ETL pipeline with Apache Airflow orchestrating extraction from 8 sources, transformations with Pandas and PySpark, and loading into a PostgreSQL data warehouse. Implemented monitoring, automatic retry, and Slack alerts for failures.",
    },
    results: [
      {
        pt: "Processamento de 10M+ registros por dia de forma automatizada",
        en: "10M+ records processed daily in an automated way",
      },
      {
        pt: "Redução de 95% nos erros de dados",
        en: "95% reduction in data errors",
      },
      {
        pt: "Tempo de disponibilidade dos dados reduzido de 48h para 2h",
        en: "Data availability time reduced from 48h to 2h",
      },
      {
        pt: "Documentação completa e testes automatizados para cada etapa",
        en: "Complete documentation and automated tests for each stage",
      },
    ],
    gallery: [
      "/projects/etl-pipeline.svg",
      "/projects/etl-pipeline.svg",
      "/projects/etl-pipeline.svg",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/seu-usuario/etl-pipeline" },
      { label: "Docs", url: "https://github.com/seu-usuario/etl-pipeline" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
