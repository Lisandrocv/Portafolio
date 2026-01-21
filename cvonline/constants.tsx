
import { Experience, Skill } from './types';

export const PERSONAL_INFO = {
  name: "Lisandro Ferrer Valencia",
  title: "Ingeniero Industrial | Innovación | Power BI | Automatización",
  location: "Santiago, Chile",
  email: "lisandroferrerv@gmail.com",
  phone: "+56941819856",
  linkedin: "https://www.linkedin.com/in/lisandroferrerv",
  whatsapp: "https://wa.me/56941819856",
  extract: "Ingeniero industrial con experiencia en proyectos de innovación, automatización y robotización de procesos en diferentes sectores, como minería, riesgo crédito, tecnología y SAC. He liderado y participado en equipos multidisciplinares que han implementado soluciones basadas en Azure, Power BI, Power Apps, AI y Machine Learning, mejorando la eficiencia, la calidad y la rentabilidad de las operaciones. Me defino como una persona comunicativa, innovadora, emprendedora y positiva, que busca constantemente nuevos desafíos y oportunidades de aprendizaje."
};

export const EDUCATION = [
  {
    institution: "Santiago Mariño",
    degree: "Ingeniería Industrial, Gestión de proyectos",
    period: "2008 - 2013"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Conekta Consultores",
    role: "Ingeniero de Datos y Gestión",
    period: "Marzo 2022 - Diciembre 2024 (2 años 10 meses)",
    description: [
      "Gestión de proyectos y documentación en entornos Azure, aplicando metodologías ágiles.",
      "Levantamiento, análisis y optimización de procesos empresariales.",
      "Automatización avanzada de tareas y flujos de trabajo con n8n, Make (Integromat) y RPA.",
      "Diseño e implementación de flujos automáticos en CRM, integrando sistemas y APIs.",
      "Desarrollo de aplicaciones con Power Apps para soluciones personalizadas.",
      "Creación de dashboards y reportes automáticos en Power BI, con análisis en tiempo real.",
      "Aplicación de IA y automatización inteligente para optimizar procesos y toma de decisiones.",
      "Robotización de tareas repetitivas y procesos críticos, aumentando eficiencia y productividad.",
      "Integración de herramientas de negocio y datos para reportería automática y analítica estratégica."
    ],
    tags: ["Azure", "n8n", "Make", "Power BI", "Power Apps", "AI", "RPA", "Agile"]
  },
  {
    company: "Empresas La Polar S.A.",
    role: "Analista de Riesgos de Crédito",
    period: "Junio 2019 - Abril 2022 (2 años 11 meses)",
    description: [
      "Análisis de tarjetas presencial, onboarding, productos como avance, aumento de cupo, renegociaciones y refinanciamiento.",
      "Programar el motor de decisiones y automatizar procesos (Beclever), para el cumplimiento de las políticas de la empresa definidas por el negocio.",
      "Levantamiento de procesos, mejora e innovación, incluyendo modelado de procesos en Bizagi.",
      "Gestión y seguimiento de políticas, con reportería automática en Power BI.",
      "Análisis de gestión de personal en central de riesgo, brindando apoyo a tiendas Retail financiero.",
      "Gestión de proyectos utilizando Jira y documentación en Confluence, incluyendo diseño y visualización de flujos con Draw.io."
    ],
    tags: ["Risk Credit", "Beclever", "Bizagi", "Power BI", "Jira", "Draw.io"]
  },
  {
    company: "Empresas La Polar S.A.",
    role: "Analista de Procesos",
    period: "Enero 2018 - Junio 2019 (1 año 6 meses)",
    description: [
      "Análisis de datos y gestión de indicadores clave (KPI), generando reportes a gerencia para toma de decisiones estratégicas.",
      "Extracción y procesamiento de datos, elaborando paneles y dashboards para decisiones rápidas y precisas.",
      "Automatización de procesos manuales, optimizando tiempos y recursos, controlando la gestión y mejorando la eficiencia operacional.",
      "Levantamiento, documentación y optimización de procesos, incluyendo modelado en Bizagi y visualización con Draw.io.",
      "Implementación de mejoras en procesos internos, estandarizando procedimientos y generando reportes automáticos."
    ],
    tags: ["KPIs", "Process Optimization", "Excel Macro", "Dashboards", "Efficiency"]
  },
  {
    company: "Empresas La Polar S.A.",
    role: "Analista de Servicio y Atención al Cliente",
    period: "Periodo Inicial",
    description: [
      "Experiencia en call center, seguros, gestión de reclamos, presupuestos y mejora continua de procesos manuales.",
      "Análisis de datos y gestión de indicadores clave (KPI).",
      "Automatización de procesos manuales, optimizando tiempos y recursos.",
      "Levantamiento, documentación y optimización de procesos en Bizagi y Draw.io.",
      "Implementación de mejoras en procesos internos y generación de reportes automáticos."
    ],
    tags: ["Customer Service", "SAC", "Call Center", "Reporting", "Service Levels"]
  }
];

export const SKILLS: Skill[] = [
  { name: "Power BI", category: "Data", level: 98 },
  { name: "n8n / Make", category: "Automation", level: 95 },
  { name: "Azure / SQL", category: "Dev", level: 90 },
  { name: "Power Apps", category: "Dev", level: 88 },
  { name: "Python / AI", category: "Data", level: 85 },
  { name: "Bizagi / RPA", category: "Automation", level: 92 },
  { name: "Machine Learning", category: "Data", level: 80 },
  { name: "Metodologías Ágiles", category: "Management", level: 90 }
];

export const RADAR_DATA = [
  { subject: 'Data Analysis', A: 145, fullMark: 150 },
  { subject: 'Automation', A: 148, fullMark: 150 },
  { subject: 'Innovation', A: 142, fullMark: 150 },
  { subject: 'Process Design', A: 144, fullMark: 150 },
  { subject: 'AI Integration', A: 138, fullMark: 150 },
  { subject: 'Risk Management', A: 140, fullMark: 150 },
];
