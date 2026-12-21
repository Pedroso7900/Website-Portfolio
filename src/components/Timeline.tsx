import { useState } from "react";
import {
  BriefcaseBusiness,
  GraduationCap,
  BookOpen,
  Code2,
  RotateCw,
  ArrowUpRight,
} from "lucide-react";
import { timeline } from "../data/timeline";
import FlipCard from "./bits/FlipCard";
import "../styles/timeline.css";

type Entry = ReturnType<typeof timeline>[number];
type Props = {
  t: Parameters<typeof timeline>[0];
  gh: string;
  projects: string[][];
};

function Cover({ type }: { type: Entry["type"] }) {
  const shape = {
    work: "M-112 0 A112 56 0 1 0 112 0 A112 56 0 1 0 -112 0",
    project: "M0 -72 L121 0 0 72 -121 0 Z",
    course: "M-120 -50 Q0 150 120 -50 Q0 45 -120 -50Z",
    study: "M0 -100 L87 50 -87 50 Z",
  }[type];
  return (
    <svg className="cover" viewBox="0 0 340 230" aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) => (
        <path
          key={i}
          d={shape}
          transform={`translate(170 ${type === "project" ? 80 + i * 2.3 : 115}) rotate(${type === "project" ? 0 : i * 3})`}
          fill="none"
          stroke="currentColor"
          strokeWidth=".85"
          opacity={0.25 + i * 0.019}
        />
      ))}
    </svg>
  );
}

function Moment({ entry, t, projects, gh }: Props & { entry: Entry }) {
  const [back, flip] = useState(false);
  const [Icon, label] = (
    {
      work: [BriefcaseBusiness, t("Experiência", "Experience")],
      project: [Code2, t("Projeto", "Project")],
      course: [BookOpen, t("Curso", "Course")],
      study: [GraduationCap, t("Formação", "Education")],
    } as const
  )[entry.type];
  const project = projects.find((p) => p[1] === entry.project);
  const action = back ? t("Voltar", "Go back") : t("Virar cartão", "Flip card");
  return (
    <li className={entry.type}>
      <span className="year">{entry.date}</span>
      <div className="moment">
        <FlipCard
          flipped={back}
          onFlipChange={flip}
          tiltMax={5}
          hoverScale={1.015}
          background="#111416"
          glareOpacity={0.14}
          ariaLabel={action + " · " + entry.title}
          front={
            <div className="front">
              {entry.image ? (
                <img loading="lazy" src={entry.image} alt="" />
              ) : (
                <Cover type={entry.type} />
              )}
              <small>
                <Icon size={16} />
                {label}
              </small>
              <h3>{entry.title}</h3>
              <span>
                {action}
                <RotateCw size={16} />
              </span>
            </div>
          }
          back={
            <div className="story">
              <h3>{entry.title}</h3>
              <p>{entry.text}</p>
              <div className="skills">
                {entry.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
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
              <span>
                {action}
                <RotateCw size={16} />
              </span>
            </div>
          }
        />
        {back && project && (
          <div className="links">
            <a href={"#" + entry.project}>{project[0]} ↑</a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={gh + "/" + entry.project}
            >
              GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </div>
    </li>
  );
}
export function Timeline(props: Props) {
  return (
    <ol className="timeline">
      {timeline(props.t).map((entry, i) => (
        <Moment key={i} {...props} entry={entry} />
      ))}
    </ol>
  );
}
