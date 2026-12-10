// 작성자: 최준혁
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FaEnvelope, FaGithub, FaInstagram, FaPhone } from "react-icons/fa6";
import { experiences, profile, skills, workingStyles } from "./content";
import type { Project } from "./content";
import { ProjectDialog, Projects } from "./Projects";
import { SectionNav } from "./SiteHeader";
import { SectionHeading } from "./SectionHeading";
import { TerminalIntro } from "./TerminalIntro";
import { useScrollReveal } from "./useScrollReveal";

function SocialLink({ icon: Icon, label, href }: { icon: IconType; label: string; href?: string }) {
  if (!href) {
    const pendingLabel = label + " 주소 입력 예정";
    return (
      <span className="hero-social-link" role="link" aria-disabled="true" aria-label={pendingLabel} title={pendingLabel}>
        <Icon aria-hidden="true" />
      </span>
    );
  }

  return (
    <a
      className="hero-social-link"
      href={href}
      aria-label={label}
      title={label}
      target="_blank"
      rel="noopener"
    >
      <Icon aria-hidden="true" />
    </a>
  );
}

function Hero() {
  const [copyMessage, setCopyMessage] = useState("");
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  async function copyContact(value: string, label: string) {
    let message: string;

    try {
      await navigator.clipboard.writeText(value);
      message = `${label}가 복사되었습니다`;
    } catch {
      message = `${label}를 직접 선택해 복사해 주세요`;
    }

    setCopyMessage(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setCopyMessage(""), 3000);
  }

  const contacts = [
    { icon: FaEnvelope, label: "이메일 주소", value: profile.email },
    { icon: FaPhone, label: "전화번호", value: profile.phone },
  ];

  return (
    <section className="hero-band" id="top" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="container hero">
        <header className="hero-heading">
          <h1 id="hero-title" lang="en">
            <span>{profile.firstName}</span>{" "}<span className="hero-surname">{profile.lastName}</span>
          </h1>
        </header>
        <div className="hero-copy">
          <p className="hero-description">{profile.introduction}</p>
          <div className="hero-actions" lang="en">
            <a className="button button-primary" href="#projects">Projects <span aria-hidden="true">↘</span></a>
          </div>
          <div className="hero-contact">
            <div className="hero-contact-methods">
              {contacts.map(({ icon: Icon, label, value }) => value && (
                <button
                  key={label}
                  type="button"
                  className="contact-copy"
                  aria-label={`${label} 복사: ${value}`}
                  title={`${label} 복사`}
                  onClick={() => void copyContact(value, label)}
                >
                  <span className="contact-copy-prefix" aria-hidden="true">
                    <Icon /> <span>:</span>
                  </span>
                  <span className="contact-copy-value">{value}</span>
                </button>
              ))}
            </div>
            <ul className="contact-list" aria-label="소셜 링크">
              <li><SocialLink icon={FaGithub} label="GitHub 프로필" href={profile.githubUrl} /></li>
              <li><SocialLink icon={FaInstagram} label="인스타그램" href={profile.instagramUrl} /></li>
            </ul>
          </div>
        </div>

        {profile.image && (
          <img className="hero-portrait" src={profile.image.src} alt={profile.image.alt} width="496" height="638" />
        )}
      </div>
      <div className="contact-toast" role="status" aria-atomic="true">
        {copyMessage && <span>{copyMessage}</span>}
      </div>
    </section>
  );
}

function DevelopmentExperience() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-heading">
          <h2 className="section-title" id="about-title" lang="en">Development Experience</h2>
        </div>
        <div className="development-copy">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkingStyle() {
  return (
    <section className="section" id="work-style" aria-labelledby="work-style-title">
      <div className="container">
        <SectionHeading id="work-style-title" title="How I Work" />
        <ul className="value-list">
          {workingStyles.map(({ title, description, icon: Icon }) => (
            <li className="value-item" key={title}>
              <strong lang="en">
                <Icon className="item-icon" aria-hidden="true" />
                <span>{title}</span>
              </strong>
              <span className="value-description">{description}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Experience() {
  const itemInterval = 95;

  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading id="experience-title" title="Experience" />
        <ol className="timeline" aria-label="경험 연대표"
          style={{ "--timeline-duration": `${experiences.length * itemInterval + 270}ms` } as CSSProperties}>
          {experiences.map(({ period, title, description, icon: Icon }, index) => (
            <li className="timeline-item" key={title}
              style={{ "--timeline-delay": `${index * itemInterval}ms` } as CSSProperties}>
              <span className="timeline-period">{period}</span>
              <span className="timeline-marker" aria-hidden="true" />
              <div className="timeline-content">
                <Icon className="item-icon" aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section className="section" id="tech-stack" aria-labelledby="tech-stack-title">
      <div className="container">
        <SectionHeading id="tech-stack-title" title="Tech Stack" />
        <div className="skill-grid">
          {skills.map(({ title, items, icon: Icon }) => (
            <div className="skill-group" key={title}>
              <h3 lang="en">
                <Icon className="item-icon" aria-hidden="true" />
                <span>{title}</span>
              </h3>
              <ul className="tag-list">
                {items.map((skill) => <li className="tag" key={skill}>{skill}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function App() {
  const main = useRef<HTMLElement>(null);
  const lastDetailButton = useRef<HTMLButtonElement>(null);
  const [showIntro, setShowIntro] = useState(() => (
    !window.location.hash && window.scrollY === 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ));
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  useScrollReveal(main);

  const finishIntro = useCallback(() => {
    const restoreFocus = document.activeElement?.closest(".terminal-screen");
    setShowIntro(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => document.getElementById("top")?.focus({ preventScroll: true }));
    }
  }, []);

  function openProject(project: Project, button: HTMLButtonElement) {
    lastDetailButton.current = button;
    setSelectedProject(project);
  }

  function closeProject() {
    setSelectedProject(null);
    lastDetailButton.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="ambient-background" aria-hidden="true">
        <div className="ambient-grid" />
      </div>
      <a className="skip-link" href="#top" lang="en" onClick={finishIntro}>Skip to content</a>
      {showIntro ? <TerminalIntro onFinish={finishIntro} /> : <SectionNav />}
      <main id="main-content" ref={main} tabIndex={-1} inert={showIntro}>
        <Hero />
        <DevelopmentExperience />
        <WorkingStyle />
        <Experience />
        <TechStack />
        <Projects onOpen={openProject} />
      </main>
      <footer className="site-footer" inert={showIntro}>
        <div className="container footer-inner">
          <span>© 2026 {profile.name}</span>
          <a href="#top" lang="en">Back to Top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
      <ProjectDialog project={selectedProject} onClose={closeProject} />
    </>
  );
}
