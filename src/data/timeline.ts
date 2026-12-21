type Entry = {
  date: string;
  type: "work" | "course" | "study" | "project";
  title: string;
  text: string;
  tags: string[];
  challenge?: string;
  solution?: string;
  image?: string;
  project?: string;
};
export function timeline(t: (pt: string, en: string) => string): Entry[] {
  const current = t("2026 — Atualmente", "2026 — Present");
  return [
    {
      date: "2023",
      type: "work",
      title: t(
        "Renault | Aprendiz Administrativo",
        "Renault | Administrative Apprentice",
      ),
      text: t(
        "Minha trajetória profissional começou na Renault, onde desenvolvi meus primeiros dashboards em Excel. Foi através da organização, análise e visualização de dados que descobri meu interesse por tecnologia e inteligência de negócios.",
        "I started my career at Renault, where I built my first Excel dashboards. Organizing, analyzing and visualizing data sparked my interest in technology and business intelligence.",
      ),
      tags: ["Excel", "Dashboards", "Data Analysis"],
    },
    {
      date: "2024",
      type: "study",
      title: t("Engenharia de Software", "Software Engineering"),
      text: t(
        "Iniciei minha graduação em Engenharia de Software na Universidade Positivo, aprofundando meus conhecimentos em lógica de programação, algoritmos, banco de dados e desenvolvimento de sistemas.",
        "I started my Software Engineering degree at Universidade Positivo, studying programming logic, algorithms, databases and systems development.",
      ),
      tags: ["Software Engineering", "Algorithms", "Programming"],
    },
    {
      date: "2024",
      type: "course",
      title: t(
        "Automação com Python | Hashtag Treinamentos",
        "Python Automation | Hashtag Treinamentos",
      ),
      text: t(
        "Descobri o potencial do Python para automatizar tarefas repetitivas, controlar interações com o computador e desenvolver soluções capazes de simplificar atividades do dia a dia.",
        "I learned how to use Python to automate repetitive tasks, control mouse and keyboard actions and simplify everyday work.",
      ),
      tags: ["Python", "PyAutoGUI", "Automation"],
    },
    {
      date: "2024",
      type: "work",
      title: t(
        "Renault | Estagiário de Supply Chain",
        "Renault | Supply Chain Intern",
      ),
      text: t(
        "Identifiquei oportunidades de melhoria em processos manuais e desenvolvi automações utilizando Python e VBA. Com o PyAutoGUI, criei robôs capazes de executar tarefas diretamente na interface do computador, simulando interações humanas.",
        "I identified ways to improve manual processes and automated them with Python and VBA. Using PyAutoGUI, I built bots that interacted with desktop interfaces by simulating user actions.",
      ),
      tags: ["Python", "VBA", "PyAutoGUI", "RPA"],
    },
    {
      date: "2024 — 2025",
      type: "work",
      title: t("Volvo | Estagiário de Tesouraria", "Volvo | Treasury Intern"),
      text: t(
        "Ampliei minha experiência no setor financeiro, trabalhando com processos de tesouraria, análise de dados e desenvolvimento de soluções tecnológicas para otimizar atividades operacionais e atender às necessidades de diferentes áreas.",
        "I expanded my experience in finance by working on treasury processes, analyzing data and building tools to streamline operations across departments.",
      ),
      tags: ["Finance", "Data Analysis", "Process Automation"],
    },
    {
      date: "2024 — 2025",
      type: "project",
      project: "gerador-de-contratos",
      title: t("Automação de Contratos | Volvo", "Contract Automation | Volvo"),
      text: t(
        "Participei do desenvolvimento de um sistema para automatizar a geração de contratos de financiamento. Trabalhei diretamente com a área responsável, levantando requisitos e transformando regras de negócio em funcionalidades do sistema.",
        "I helped build a system to automate the creation of financing contracts. I worked directly with the team responsible for the contracts to gather requirements and translate business rules into software features.",
      ),
      tags: ["Automation", "Business Rules", "Financial Systems"],
    },
    {
      date: current,
      type: "work",
      title: t(
        "Renault | Estagiário de Estudos Econômicos",
        "Renault | Economic Studies Intern",
      ),
      text: t(
        "Retornei à Renault para atuar com análises de rentabilidade, indicadores financeiros e desenvolvimento de soluções digitais. Hoje, combino engenharia de software, análise de dados e inteligência artificial para apoiar decisões estratégicas.",
        "I returned to Renault to analyze profitability, track financial indicators and build digital tools. Today I combine software engineering, data analysis and AI to support strategic decisions.",
      ),
      tags: ["Business Intelligence", "Finance", "AI", "Automation"],
    },
    {
      date: current,
      type: "project",
      title: "Better Macro",
      project: "Better-Macro",
      text: t(
        "Inspirado nas limitações das macros tradicionais, estou desenvolvendo uma aplicação desktop para centralizar automações financeiras, processar grandes volumes de dados e integrar rotinas de Excel, Power Query e tabelas dinâmicas.",
        "The limitations of traditional macros inspired me to build a desktop app that centralizes financial automation, processes large datasets and integrates Excel workflows, Power Query and pivot tables.",
      ),
      tags: ["Python", "Flet", "SQLite", "Excel", "Power Query"],
    },
    {
      date: current,
      type: "project",
      title: "Renault Performance Intelligence — RPI",
      project: "RPI",
      text: t(
        "A necessidade de tornar apresentações financeiras mais dinâmicas deu origem ao RPI. Estou desenvolvendo essa plataforma web interativa para explorar indicadores de performance, comparar mercados e analisar resultados financeiros em diferentes períodos.",
        "I started RPI to make financial presentations more interactive. I’m building a web platform to explore performance metrics, compare markets and analyze financial results across reporting periods.",
      ),
      tags: ["React", "TypeScript", "FastAPI", "Python", "Analytics"],
    },
  ];
}
