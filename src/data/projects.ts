export function getProjects(t: (pt: string, en: string) => string) {
  const projects = [
    [
      "Better Macro",
      "Better-Macro",
      "Python · Flet · SQLite",
      t(
        "Automação de rotinas em planilhas.",
        "Spreadsheet workflow automation.",
      ),
      t(
        "A primeira consolidação levou dois dias. Criei uma central desktop para reunir as etapas e orientar quem executa a rotina, inclusive na primeira vez.",
        "The first consolidation took two days. I built a desktop hub that brings each step together and guides first-time users through the workflow.",
      ),
    ],
    [
      "MaestroHub",
      "maestrohubProject",
      "Python · API",
      t("Ferramentas digitais para maestros.", "Digital tools for conductors."),
      t(
        "A proposta é reunir tarefas de preparação de ensaios em uma API Python, começando pela separação de partituras individuais a partir de um único PDF.",
        "The goal is to bring rehearsal preparation tasks together in a Python API, starting with extracting individual parts from a single PDF.",
      ),
    ],
    [
      "RPI",
      "RPI",
      "React · TypeScript · FastAPI · Python",
      t(
        "Comparação de desempenho financeiro entre mercados.",
        "Financial performance across markets.",
      ),
      t(
        "Renault Performance Intelligence é uma plataforma web em desenvolvimento para explorar indicadores econômicos de veículos, comparar mercados e acompanhar a rentabilidade em diferentes períodos.",
        "Renault Performance Intelligence is a web platform in development for exploring vehicle economics, comparing markets and tracking profitability over time.",
      ),
    ],
    [
      t("Gerador de contratos", "Contract generator"),
      "gerador-de-contratos",
      "Python · Flet · Word",
      t(
        "Geração de contratos de financiamento para a Volvo.",
        "Financing contract generation for Volvo.",
      ),
      t(
        "Participei da criação de um aplicativo que gera contratos em Word a partir de regras de negócio e dados locais. A equipe pode atualizar os modelos de contrato sem alterar o código.",
        "I helped build an application that generates Word contracts from business rules and local data. The team can update contract templates without changing the code.",
      ),
    ],
  ];
  return projects;
}
