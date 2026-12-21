type Entry = {
  date: string;
  type: "work" | "course" | "study" | "project";
  title: string;
  text: string;
  challenge?: string;
  solution?: string;
  image?: string;
  project?: string;
};
export function timeline(t: (pt: string, en: string) => string): Entry[] {
  // Anos ilustrativos. Substitua pelos períodos reais.
  return [
    {
      date: "2025",
      type: "work",
      title: "Volvo",
      text: t(
        "Espaço para descrever a equipe, o período e minhas responsabilidades.",
        "Add team, dates and responsibilities here.",
      ),
      challenge: t(
        "Qual etapa manual tomava mais tempo?",
        "Which manual step took the most time?",
      ),
      solution: t(
        "Descreva a automação e o que mudou para a equipe.",
        "Describe the automation and its impact on the team.",
      ),
    },
    {
      date: "2024",
      type: "project",
      title: "BetterMacro",
      project: "Better-Macro",
      text: t(
        "A ideia nasceu de uma consolidação de dados que levou dois dias.",
        "The idea came from a data consolidation task that took two days.",
      ),
      challenge: t(
        "O processo dependia de várias intervenções manuais, mesmo com macros.",
        "Even with macros, the process required several manual steps.",
      ),
      solution: t(
        "Reuni as etapas em uma interface desktop com Python e Flet.",
        "I brought the steps together in a Python and Flet desktop interface.",
      ),
    },
    {
      date: "2023",
      type: "course",
      title: t(
        "Automação · Hashtag Treinamentos",
        "Automation · Hashtag Treinamentos",
      ),
      text: t(
        "Adicione as aulas de Python e VBA e um exemplo de aplicação.",
        "Add Python and VBA lessons and a practical example.",
      ),
    },
    {
      date: "2022",
      type: "study",
      title: t("Projeto de startup na faculdade", "University startup project"),
      text: t(
        "Conte como surgiu a ideia, qual foi sua contribuição e o que aprendeu.",
        "Describe the idea, your contribution and what you learned.",
      ),
    },
  ];
}
