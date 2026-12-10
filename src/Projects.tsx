// 작성자: 최준혁
import { useEffect, useRef, useState } from "react";
import { FaBolt, FaChevronLeft, FaChevronRight, FaGithub, FaMagnifyingGlassPlus, FaUser, FaUsers, FaXmark } from "react-icons/fa6";
import {
  collaborationProjects,
  hackathonProjects,
  personalProjects,
} from "./content";
import type { PortfolioImage, Project } from "./content";
import { SectionHeading } from "./SectionHeading";

type OpenProject = (project: Project, trigger: HTMLButtonElement) => void;

function isOutsideDialog(dialog: HTMLDialogElement, x: number, y: number) {
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  return x < left || x >= right || y < top || y >= bottom;
}

function ProjectGithub({ project }: { project: Project }) {
  if (!project.githubUrl) return null;

  const label = project.title + " on GitHub";
  return (
    <a className="project-github icon-link" href={project.githubUrl}
      target="_blank" rel="noopener" aria-label={label} title={label} lang="en">
      <FaGithub aria-hidden="true" />
    </a>
  );
}

function ProjectActions({ project, onOpen }: { project: Project; onOpen: OpenProject }) {
  return (
    <div className="project-actions">
      <button
        className="detail-button"
        type="button"
        aria-haspopup="dialog"
        aria-label={"View details for " + project.title}
        lang="en"
        onClick={(event) => onOpen(project, event.currentTarget)}
      >
        <span className="detail-button-label">View Details</span>
        <span className="detail-button-arrow" aria-hidden="true">→</span>
      </button>
      <ProjectGithub project={project} />
    </div>
  );
}

function ProjectPreview({ project, className }: { project: Project; className: string }) {
  return (
    <div className={className} data-project={project.id}>
      {project.thumbnail ? (
        <div className="project-image-frame">
          <img
            className="project-thumbnail"
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            width={project.thumbnail.width}
            height={project.thumbnail.height}
            loading="lazy"
          />
        </div>
      ) : (
        <div className="project-graphic" aria-hidden="true"><span /><span /><span /></div>
      )}
    </div>
  );
}

function ProjectInfo({ project }: { project: Project }) {
  const entries = [
    ["Duration", project.period],
    ["Category", project.category],
    ["Team Size", project.team],
    ["Role", project.role],
    ["Award", project.result],
  ].filter(([, value]) => value && value !== "—");

  if (!entries.length) return null;

  return (
    <section className="detail-project-info">
      <h3 lang="en">Project Info</h3>
      <dl className="detail-info">
        {entries.map(([label, value]) => (
          <div key={label}>
            <dt lang="en">{label}</dt>
            <dd>{label === "Award" ? <strong className="project-award">{value}</strong> : value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: OpenProject }) {
  const metadata = [
    ["Period", project.period],
    ["Category", project.category],
    ["Team", project.team],
    ["Role", project.role],
    ["Stack", project.technology],
    ["Award", project.result],
  ].filter(([, value]) => value && value !== "—");

  return (
    <article className="project-card">
      <ProjectPreview project={project} className="project-preview" />
      <div className="project-info">
        <h4 lang="en">{project.title}</h4>
        <p>{project.summary}</p>
        {metadata.length > 0 && <dl className="project-meta">
          {metadata.map(([label, value]) => (
            <div key={label}>
              <dt lang="en">{label}</dt>
              <dd>{label === "Award" ? <strong className="project-award">{value}</strong> : value}</dd>
            </div>
          ))}
        </dl>}
        <ProjectActions project={project} onOpen={onOpen} />
      </div>
    </article>
  );
}

export function Projects({ onOpen }: { onOpen: OpenProject }) {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading id="projects-title" title="Projects" />

        <div className="project-block" role="region" aria-labelledby="collaboration-title">
          <div className="project-category">
            <h3 id="collaboration-title" lang="en">
              <FaUsers className="item-icon" aria-hidden="true" />
              Team Projects
            </h3>
          </div>
          <div className="project-list">
            {collaborationProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={onOpen} />
            ))}
          </div>
        </div>

        <div className="project-block">
          <div className="project-category">
            <h3 lang="en">
              <FaUser className="item-icon" aria-hidden="true" />
              Personal Projects
            </h3>
          </div>
          <div className="project-list">
            {personalProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={onOpen} />
            ))}
          </div>
        </div>

        <div className="project-block">
          <div className="project-category">
            <h3 lang="en">
              <FaBolt className="item-icon" aria-hidden="true" />
              Hackathons
            </h3>
          </div>
          <div className="hackathon-list">
            {hackathonProjects.map((project) => (
              <article className="hackathon-item" key={project.id}>
                <div className="hackathon-copy">
                  {project.category && <span className="hackathon-event">{project.category}</span>}
                  <div className="hackathon-heading">
                    <h4 className="hackathon-title" lang="en">{project.title}</h4>
                    {project.result && <strong className="project-award hackathon-award">{project.result}</strong>}
                  </div>
                  <p className="hackathon-description">{project.summary}</p>
                </div>
                <ProjectActions project={project} onOpen={onOpen} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectScreenshots({ images }: { images: readonly PortfolioImage[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const viewerRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pressedBackdrop = useRef(false);
  const selected = selectedIndex === null ? null : images[selectedIndex];
  const canNavigate = images.length > 1;

  useEffect(() => {
    if (selectedIndex !== null && viewerRef.current && !viewerRef.current.open) viewerRef.current.showModal();
  }, [selectedIndex]);

  function moveImage(direction: number) {
    setSelectedIndex((index) => index === null ? null : (index + direction + images.length) % images.length);
  }

  return (
    <>
      <div className="capture-grid">
        {images.map((image, index) => (
          <figure key={image.src}>
            <button
              className="capture-frame"
              type="button"
              aria-haspopup="dialog"
              aria-label={`${image.caption ?? image.alt} 확대 보기`}
              onClick={({ currentTarget }) => {
                triggerRef.current = currentTarget;
                pressedBackdrop.current = false;
                setSelectedIndex(index);
              }}
            >
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} />
              <span className="capture-zoom" aria-hidden="true"><FaMagnifyingGlassPlus /></span>
            </button>
            <figcaption lang={image.caption ? undefined : "en"}>{image.caption ?? `Screen ${index + 1}`}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={viewerRef}
        className="capture-viewer"
        aria-label="실행 화면 확대 보기"
        onClose={() => {
          setSelectedIndex(null);
          triggerRef.current?.focus({ preventScroll: true });
        }}
        onKeyDown={(event) => {
          if (!canNavigate || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          moveImage(event.key === "ArrowLeft" ? -1 : 1);
        }}
        onPointerDown={({ target, currentTarget, clientX, clientY }) => {
          pressedBackdrop.current = target === currentTarget && isOutsideDialog(currentTarget, clientX, clientY);
        }}
        onClick={({ target, currentTarget, clientX, clientY }) => {
          if (pressedBackdrop.current && target === currentTarget && isOutsideDialog(currentTarget, clientX, clientY)) {
            currentTarget.close();
          }
          pressedBackdrop.current = false;
        }}
      >
        {selected && (
          <>
            <header className="capture-viewer-header">
              <span aria-live="polite">{selected.caption ?? selected.alt}</span>
              <button className="detail-close" type="button" aria-label="확대 이미지 닫기" onClick={() => viewerRef.current?.close()}>
                <FaXmark aria-hidden="true" />
              </button>
            </header>
            <div className="capture-viewer-stage">
              {canNavigate && (
                <button className="capture-nav" type="button" aria-label="이전 실행 화면" onClick={() => moveImage(-1)}>
                  <FaChevronLeft aria-hidden="true" />
                </button>
              )}
              <img src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} />
              {canNavigate && (
                <button className="capture-nav" type="button" aria-label="다음 실행 화면" onClick={() => moveImage(1)}>
                  <FaChevronRight aria-hidden="true" />
                </button>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pressedBackdrop = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog || dialog.open) return;

    pressedBackdrop.current = false;
    dialog.showModal();
    closeButtonRef.current?.focus({ preventScroll: true });
    dialog.scrollTop = 0;
  }, [project]);

  const screenshots = project?.screenshots?.slice(0, 2) ?? [];
  const problemCases = project?.problemCases ?? [{
    title: undefined,
    problem: project?.problem,
    solution: project?.solution,
    outcome: project?.outcome,
  }];

  return (
    <dialog
      className="project-dialog"
      aria-labelledby="project-detail-title"
      ref={dialogRef}
      onClose={({ target, currentTarget }) => {
        if (target === currentTarget) onClose();
      }}
      onPointerDown={({ target, currentTarget, clientX, clientY }) => {
        pressedBackdrop.current = target === currentTarget && isOutsideDialog(currentTarget, clientX, clientY);
      }}
      onClick={({ target, currentTarget, clientX, clientY }) => {
        if (pressedBackdrop.current && target === currentTarget && isOutsideDialog(currentTarget, clientX, clientY)) {
          currentTarget.close();
        }
        pressedBackdrop.current = false;
      }}
    >
      {project && (
        <>
          <header className="detail-header">
            <h2 id="project-detail-title">{project.title}</h2>
            <div className="detail-header-actions">
              <ProjectGithub project={project} />
              <form method="dialog">
                <button ref={closeButtonRef} className="detail-close" type="submit" aria-label="Close project details" title="Close" lang="en">
                  <FaXmark aria-hidden="true" />
                </button>
              </form>
            </div>
          </header>
          <div className="detail-body">
            {project.thumbnail && (
              <ProjectPreview project={project} className="detail-cover" />
            )}
            <ProjectInfo project={project} />
            <section>
              <h3 lang="en">Overview</h3>
              <p>{project.overview ?? "누구를 위해 어떤 문제를 해결한 프로젝트인지 간단히 소개합니다"}</p>
            </section>

            <section>
              <h3 lang="en">My Role</h3>
              {project.contribution && <p>{project.contribution}</p>}
              {project.responsibilities?.length ? (
                <ul className="implementation-list">
                  {project.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
                </ul>
              ) : !project.contribution && <p>팀에서 맡은 역할과 책임 범위를 소개합니다</p>}
            </section>

            <section>
              <h3 lang="en">Key Implementations</h3>
              {project.implementation?.length ? (
                <div className="detail-implementations">
                  {project.implementation.map(({ title, description }) => (
                    <div key={title}>
                      <h4>{title}</h4>
                      <p>{description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p>직접 구현한 주요 기능과 동작 방식을 소개합니다</p>
              )}
              {screenshots.length > 0 && <ProjectScreenshots key={project.id} images={screenshots} />}
            </section>

            <section>
              <h3 lang="en">Tech Stack</h3>
              {project.techStack?.length ? (
                <dl className="detail-stack">
                  {project.techStack.map(({ title, items }) => (
                    <div key={title}>
                      <dt lang="en">{title}</dt>
                      <dd>
                        <ul className="tag-list">
                          {items.map((item) => <li className="tag" key={item}>{item}</li>)}
                        </ul>
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p>{project.technology === "—" ? "프로젝트에서 사용한 기술과 도구를 소개합니다" : project.technology}</p>
              )}
            </section>

            <section>
              <h3 lang="en">Problem Solving</h3>
              <div className="problem-cases">
                {problemCases.map(({ title, problem, solution, outcome }) => (
                  <div className="problem-case" key={title ?? project.id}>
                    {title && <h4>{title}</h4>}
                    <dl className="problem-solving-list">
                      <div>
                        <dt lang="en">Problem</dt>
                        <dd>{problem ?? "개발 중 어떤 상황에서 문제가 생겼는지"}</dd>
                      </div>
                      <div>
                        <dt lang="en">Approach</dt>
                        <dd>{solution ?? "원인을 어떻게 찾았고, 직접 무엇을 바꿨는지"}</dd>
                      </div>
                      <div>
                        <dt lang="en">Outcome</dt>
                        <dd>{outcome ?? "수정한 뒤 무엇이 달라졌고, 어떻게 확인했는지"}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </section>

            <section className="detail-retrospective">
              <h3 lang="en">Retrospective</h3>
              <p>{project.retrospective ?? "프로젝트를 돌아보며 느낀 점과 다음에 시도해 보고 싶은 내용을 정리합니다"}</p>
            </section>
          </div>
        </>
      )}
    </dialog>
  );
}
