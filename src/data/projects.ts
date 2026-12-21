export function getProjects(t: (pt: string, en: string) => string) {
  const projects = [
    [
      "BetterMacro",
      "Better-Macro",
      "Python · Flet",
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
  ];
  return projects;
}
