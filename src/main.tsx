import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { getProjects } from "./data/projects";
import { Timeline } from "./components/Timeline";
import { Greeting } from "./components/Greeting";
import GradientASCII from "./components/bits/GradientASCII";
import { createRoot } from "react-dom/client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Mail,
  ArrowUp,
  Menu,
  X,
  Terminal,
} from "lucide-react";
import "@fontsource-variable/geist";
import Silk from "./components/bits/Silk";
import ProfileCard from "./components/bits/ProfileCard";
import resumeUrl from "./assets/curriculo.pdf";
import photo from "./assets/gabriel.png";
import br from "flag-icons/flags/4x3/br.svg";
import us from "flag-icons/flags/4x3/us.svg";
import "./styles/site.css";

const gh = "https://github.com/Pedroso7900";
const mail = "mailto:gabriel.pedroso7900@gmail.com";
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
function Git() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .6a12 12 0 00-3.8 23.3c.6.1.8-.3.8-.6V21c-3.4.7-4.1-1.5-4.1-1.5-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.8 1.4 3.5 1.1.1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.3-5.5-6A4.7 4.7 0 015.5 8.4a4.4 4.4 0 01.1-3.2S6.6 4.9 9 6.4a11.4 11.4 0 016 0c2.4-1.5 3.4-1.2 3.4-1.2a4.4 4.4 0 01.1 3.2 4.7 4.7 0 011.2 3.2c0 4.7-2.8 5.7-5.5 6 .5.4.8 1.2.8 2.2v3.5c0 .3.2.7.8.6A12 12 0 0012 .6" />
    </svg>
  );
}
function Art({ repo }: { repo: string }) {
  if (repo === "RPI")
    return (
      <svg className="art" viewBox="0 0 500 210" aria-hidden="true">
        {[40, 56, 42, 73, 86, 69, 95, 112, 100, 130].map((h, i) => (
          <rect
            key={i}
            x={94 + i * 32}
            y={180 - h}
            width="23"
            height={h}
            rx="4"
            fill="#b6efdf"
            opacity={0.18 + i * 0.05}
          />
        ))}
        <path
          d="M104 122 L136 106 168 120 200 89 232 76 264 93 296 67 328 50 360 62 392 32"
          stroke="#c4ffee"
          fill="none"
          strokeWidth="3"
        />
      </svg>
    );
  if (repo === "gerador-de-contratos")
    return (
      <svg className="art" viewBox="0 0 500 210" aria-hidden="true">
        {[-13, 0, 13].map((angle) => (
          <g
            key={angle}
            transform={`rotate(${angle} 250 200)`}
            stroke="#efdbc1"
          >
            <rect
              x="194"
              y="30"
              width="112"
              height="150"
              rx="9"
              fill="#413832"
            />
            <path
              d="M212 57h40 M212 80h76 M212 92h76 M212 104h50 M212 152h76 M236 150q38 -55 18 -16t19 0"
              fill="none"
              strokeWidth="2"
            />
          </g>
        ))}
      </svg>
    );
  const music = repo === "maestrohubProject";
  return (
    <svg className="art" viewBox="0 0 500 210" aria-hidden="true">
      {music
        ? Array.from({ length: 38 }, (_, i) => (
            <path
              key={i}
              d={`M-10 135 Q100 ${i * 5} 175 115 T290 ${55 + i * 3} T510 90`}
              fill="none"
              stroke="#b6c0fc"
              opacity=".58"
            />
          ))
        : [58, 29, 0].map((y) => (
            <g
              key={y}
              transform={`translate(250 ${75 + y}) scale(1 .48) rotate(45)`}
              stroke="#a2e7d9"
              strokeWidth="1.6"
            >
              <rect
                x="-85"
                y="-85"
                width="170"
                height="170"
                rx="15"
                fill="#203c40"
                fillOpacity=".84"
              />
              {[-42, 0, 42].map((x) => (
                <path key={x} d={`M${x} -85v170M-85 ${x}h170`} opacity=".55" />
              ))}
            </g>
          ))}
    </svg>
  );
}
function App() {
  const [en, set] = useState(() => localStorage.lang === "en");
  const [menu, toggle] = useState(false);
  const [active, select] = useState(0);
  const [project, choose] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const t = (a, b) => (en ? b : a);
  const resume = (
    <a className="resume" href={resumeUrl} download="Gabriel-Pedroso-CV.pdf">
      <Download size={16} /> {t("Baixar currículo", "Download CV")}
    </a>
  );
  const labels = [
    t("Início", "Home"),
    t("Projetos", "Projects"),
    t("Trajetória", "Background"),
    t("Contato", "Contact"),
  ];
  const ids = ["inicio", "projetos", "trajetoria", "contato"];
  const projects = getProjects(t);
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.092,
      smoothWheel: true,
      anchors: { offset: -90 },
      prevent: (node) => node.tagName === "DIALOG",
    });
    return () => lenis.destroy();
  }, []);
  const role = t("Desenvolvedor de software", "Software Developer");
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "pt-BR";
    document.title = "Gabriel Pedroso • " + role;
  }, [en]);
  useEffect(() => {
    function scroll() {
      select(
        window.innerHeight + scrollY >= document.body.offsetHeight - 3
          ? 3
          : ids.reduce(
              (a, id, i) =>
                document.getElementById(id)!.getBoundingClientRect().top < 180
                  ? i
                  : a,
              0,
            ),
      );
    }
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <div id="inicio">
      <div className="silk">
        <Silk
          speed={1.1}
          color="#767f89"
          rotation={0.55}
          paused={reduced}
          intro={false}
          clickRipple={false}
        />
      </div>
      <header>
        <div className="wrap bar">
          <a href="#inicio" aria-label="Gabriel Pedroso">
            <svg
              width="59"
              height="36"
              viewBox="0 0 62 36"
              fill="none"
              stroke="white"
              strokeWidth="5"
            >
              <path d="M30 6H17A12 12 0 0 0 17 30H26V18H16M35 33V6H49A7 7 0 0 1 49 20H41" />
            </svg>
          </a>
          <nav className={menu ? "open" : ""}>
            {labels.map((l, i) => (
              <a
                key={i}
                className={active === i ? "active" : ""}
                href={"#" + ids[i]}
                onClick={() => toggle(false)}
              >
                {l}
              </a>
            ))}
          </nav>
          <div className="tools">
            <div className={"langs " + (en ? "en" : "")}>
              {[br, us].map((flag, i) => (
                <button
                  key={i}
                  aria-pressed={+en === i}
                  aria-label={i ? "English" : "Português"}
                  onClick={() => {
                    localStorage.lang = i ? "en" : "pt";
                    set(!!i);
                    document.body.className = i ? "usa" : "bra";
                  }}
                >
                  <img src={flag} alt="" />
                </button>
              ))}
            </div>
            <a target="_blank" rel="noopener noreferrer" href={gh}>
              <Git /> GitHub <ArrowUpRight size={16} />
            </a>
            <button
              className="mobile"
              aria-expanded={menu}
              aria-label="Menu"
              onClick={() => toggle(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        <section className="hero">
          <div key={role} className="copy">
            <small>
              <Terminal size={18} /> <Greeting en={en} reduced={reduced} />
            </small>
            <h1>
              Gabriel Pedroso<span>.</span>
            </h1>
            <h2>{role}</h2>
            <p>
              {t(
                "Desenvolvo sistemas back-end e automações que simplificam tarefas complexas, com interfaces fáceis de usar.",
                "I build back-end systems and automations that simplify complex tasks with easy-to-use interfaces.",
              )}
            </p>
            <div className="actions">
              <a className="primary" href="#projetos">
                {t("Ver projetos", "View projects")} <ArrowDown size={17} />
              </a>
              <a href="#contato">
                <Mail size={18} />
                {t("Contato", "Contact")}
              </a>
            </div>
          </div>
          <div className="portrait">
            <ProfileCard
              profileUrl={gh}
              resume={resume}
              name=""
              title=""
              avatarUrl={photo}
              handle="Pedroso7900"
              status=""
              contactText=""
              holo={0.11}
              glare={0.5}
              parallax={3}
              enableTilt={!reduced}
              intro={!reduced}
            />
          </div>
        </section>
        <section id="projetos">
          <div className="row">
            <h2>{t("Projetos em destaque", "Featured projects")}</h2>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={gh + "?tab=repositories"}
            >
              {t("Todos no GitHub", "All on GitHub")} <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="grid">
            {projects.map(([name, , stack, desc], i) => (
              <button
                id={projects[i][1]}
                className="item"
                key={name}
                onClick={() => {
                  choose(i);
                  document.body.style.overflow = "hidden";
                  dialog.current?.showModal();
                }}
              >
                <Art repo={projects[i][1]} />
                <div className="row">
                  {name}
                  <ArrowUpRight />
                </div>
                <p>{desc}</p>
                <small>{stack}</small>
              </button>
            ))}
          </div>
        </section>
        <section id="trajetoria">
          <h2>{labels[2]}</h2>
          <Timeline projects={projects} t={t} gh={gh} />
        </section>
      </main>
      <footer id="contato">
        {!reduced && (
          <div aria-hidden="true" className="ascii">
            <GradientASCII
              colors={["#537f79", "#95dcca", "#516677", "#91b4b3"]}
              speed={0.46}
              intro={false}
            />
          </div>
        )}
        <div className="wrap">
          <small>GP / {labels[3].toUpperCase()}</small>
          <h2>{t("Vamos conversar?", "Let’s talk.")}</h2>
          <div className="actions">
            <a target="_blank" rel="noopener noreferrer" href={mail}>
              <Mail size={18} /> E-mail
            </a>
            <a target="_blank" rel="noopener noreferrer" href={gh}>
              <Git /> GitHub
            </a>
            {resume}
            <a href="#inicio" aria-label={labels[0]}>
              <ArrowUp />
            </a>
          </div>
        </div>
      </footer>
      <dialog
        onClose={() => (document.body.style.overflow = "")}
        ref={dialog}
        aria-label={projects[project][0]}
      >
        <div className="row">
          <h2>{projects[project][0]}</h2>
          <button
            aria-label={t("Fechar", "Close")}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <p>{projects[project][4]}</p>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={gh + "/" + projects[project][1]}
        >
          {t("Ver código no GitHub", "View code on GitHub")}
          <ArrowUpRight />
        </a>
      </dialog>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
