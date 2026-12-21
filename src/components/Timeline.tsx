import {
  BriefcaseBusiness,
  GraduationCap,
  BookOpen,
  Code2,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import { timeline } from "../data/timeline";
export function Timeline({ t, gh, projects }) {
  const kinds = {
    work: [BriefcaseBusiness, t("Experiência", "Experience")],
    course: [BookOpen, t("Curso", "Course")],
    study: [GraduationCap, t("Formação", "Education")],
    project: [Code2, t("Projeto", "Project")],
  };
  return (
    <ol className="timeline">
      {timeline(t).map((entry) => {
        const [Icon, label] = kinds[entry.type];
        const project = projects.find((p) => p[1] === entry.project);
        return (
          <li key={entry.title}>
            <span>{entry.date}</span>
            <details
              onPointerMove={(e) => {
                const box = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--x",
                  e.clientX - box.left + "px",
                );
                e.currentTarget.style.setProperty(
                  "--y",
                  e.clientY - box.top + "px",
                );
              }}
            >
              <summary>
                <Icon />
                <div>
                  <small>{label}</small>
                  {entry.title}
                </div>
                <Plus />
              </summary>
              <div className="story">
                {entry.image && <img src={entry.image} alt={entry.title} />}
                <p>{entry.text}</p>
                {entry.challenge && (
                  <>
                    <b>{t("Desafio", "Challenge")}</b>
                    <p>{entry.challenge}</p>
                  </>
                )}
                {entry.solution && (
                  <>
                    <b>{t("Solução", "Solution")}</b>
                    <p>{entry.solution}</p>
                  </>
                )}
                {project && (
                  <div className="links">
                    <a href={"#" + entry.project}>{project[0]} ↑</a>
                    <a href={gh + "/" + entry.project}>
                      GitHub <ArrowUpRight size={16} />
                    </a>
                  </div>
                )}
              </div>
            </details>
          </li>
        );
      })}
    </ol>
  );
}
