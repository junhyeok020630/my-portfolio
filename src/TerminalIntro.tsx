// 작성자: 최준혁
import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "./content";

const name = profile.firstName.replaceAll(" ", "") + " " + profile.lastName;
const introduction = [
  [`Hello, I'm ${name}`],
  ["I'm a Backend", "I'm a ", "I'm a Full-stack developer"],
  ["I build web and mobile apps"],
  ["Run my portfolio"],
];

const logCommands = [
  ["load", "profile.json"],
  ["resolve", "assets/portrait"],
  ["index", "projects/team"],
  ["index", "projects/personal"],
  ["index", "projects/hackathons"],
  ["build", "sections/experience"],
  ["build", "sections/tech-stack"],
  ["prepare", "layout/responsive"],
  ["mount", "navigation"],
  ["apply", "theme/night"],
  ["check", "routes/anchors"],
  ["render", "portfolio"],
];

const logColumns = Array.from({ length: 5 }, (_, column) =>
  Array.from({ length: 90 }, (_, row) => {
    const [command, path] = logCommands[(row + column * 3) % logCommands.length];
    const offset = (row * 29 + column * 137).toString(16).padStart(4, "0");
    return row % 5 === 0 ? `[0x${offset}]  section ready` : `$ ${command} ./${path}`;
  }).join("\n"),
);

type TypingFrame = { time: number; line: number; content: string };

function buildTypingSequence() {
  const frames: TypingFrame[] = [];
  let time = 220;

  introduction.forEach((versions, line) => {
    let previous = "";
    for (const text of versions) {
      const erasing = text.length < previous.length;
      const direction = erasing ? -1 : 1;
      for (let length = previous.length; length !== text.length; length += direction) {
        time += erasing ? 38 : 29;
        frames.push({ time, line, content: (erasing ? previous : text).slice(0, length + direction) });
      }
      previous = text;
      time += erasing ? 130 : 380;
    }
  });

  return { frames, launchAt: time + 260 };
}

const { frames, launchAt } = buildTypingSequence();
const revealAt = launchAt + 1550;
const profileRevealDuration = 650;
const logFadeAt = revealAt + profileRevealDuration;
const logFadeDuration = 400;
const endAt = logFadeAt + logFadeDuration;
const skipRate = 4;
const scrollRate = 8;
const scrollBoostDuration = 420;

export function TerminalIntro({ onFinish }: { onFinish: () => void }) {
  const screen = useRef<HTMLElement>(null);
  const [elapsed, setElapsed] = useState(0);
  const [skipping, setSkipping] = useState(false);
  const baseRate = useRef(1);
  const scrollBoostUntil = useRef(0);
  const lastTouchY = useRef<number | null>(null);
  const nextFrameIndex = frames.findIndex((frame) => frame.time > elapsed);
  const activeFrame = nextFrameIndex === -1 ? frames.at(-1) : frames[nextFrameIndex - 1];
  const currentLine = activeFrame?.line ?? 0;
  const launching = elapsed >= launchAt;
  const revealProgress = Math.min(1, Math.max(0, (elapsed - revealAt) / profileRevealDuration));
  const logFade = Math.max(0, (elapsed - logFadeAt) / logFadeDuration);
  const logProgress = Math.max(0, (elapsed - launchAt) / (endAt - launchAt));

  const boostScroll = useCallback(() => {
    scrollBoostUntil.current = performance.now() + scrollBoostDuration;
  }, []);

  function skipIntro() {
    baseRate.current = skipRate;
    setSkipping(true);
  }

  useEffect(() => {
    let frameId: number;
    let previous = performance.now();
    let time = 0;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function advance(now: number) {
      const delta = Math.max(0, now - previous);
      const wasTyping = time < launchAt;
      if (time >= revealAt) {
        time += delta;
      } else {
        const boostedTime = Math.min(delta, Math.max(0, scrollBoostUntil.current - previous));
        const progress = boostedTime * scrollRate + (delta - boostedTime) * baseRate.current;
        time = Math.min(revealAt, time + progress);
      }
      previous = now;
      if (wasTyping && time >= launchAt && document.activeElement?.matches(".terminal-enter")) {
        screen.current?.focus({ preventScroll: true });
      }
      if (time >= endAt) {
        onFinish();
        return;
      }
      setElapsed(time);
      frameId = window.requestAnimationFrame(advance);
    }

    function handleKeys(event: KeyboardEvent) {
      if (event.key === "Escape") onFinish();
      if (event.key === "ArrowDown" || event.key === "PageDown") boostScroll();
    }

    frameId = window.requestAnimationFrame(advance);
    motion.addEventListener("change", onFinish);
    window.addEventListener("keydown", handleKeys);
    return () => {
      window.cancelAnimationFrame(frameId);
      motion.removeEventListener("change", onFinish);
      window.removeEventListener("keydown", handleKeys);
    };
  }, [boostScroll, onFinish]);

  return (
    <section
      className="terminal-screen"
      ref={screen}
      tabIndex={-1}
      lang="en"
      aria-label="Portfolio introduction"
      data-launching={launching}
      data-revealing={elapsed >= revealAt}
      onWheel={(event) => {
        if (event.deltaY > 0 && !event.ctrlKey) boostScroll();
        else if (event.deltaY < 0) scrollBoostUntil.current = 0;
      }}
      onTouchStart={(event) => {
        lastTouchY.current = event.touches.length === 1 ? event.touches[0].clientY : null;
      }}
      onTouchMove={(event) => {
        if (lastTouchY.current === null || event.touches.length !== 1) return;
        const y = event.touches[0].clientY;
        if (y < lastTouchY.current) boostScroll();
        else if (y > lastTouchY.current) scrollBoostUntil.current = 0;
        lastTouchY.current = y;
      }}
    >
      <div className="terminal-backdrop" aria-hidden="true" style={{ opacity: 1 - revealProgress }} />
      {launching && (
        <div
          className="terminal-flood"
          aria-hidden="true"
          style={{ opacity: 1 - logFade, filter: `blur(${revealProgress * 5}px)` }}
        >
          {logColumns.map((column, index) => {
            const delay = index * .024;
            const progress = Math.max(0, (logProgress - delay) / (1 - delay));
            const viewportOffset = 105 - progress * (5 - index * 1.5);
            return (
              <pre key={column} style={{ transform: `translateY(calc(${viewportOffset}dvh - ${progress * 100}%))` }}>
                {column}
              </pre>
            );
          })}
        </div>
      )}
      <div className="container terminal-content" style={{ opacity: 1 - revealProgress }}>
        <p className="visually-hidden">{introduction.map((versions) => versions.at(-1)).join(". ")}</p>
        <div className="terminal-visual" aria-hidden="true">
          <div className="terminal-prompt">
            <span>$</span><span>./portfolio</span>
          </div>
          <div className="terminal-greeting">
            {introduction.map((versions, line) => (
              <span key={versions[0]}>
                {line < currentLine ? versions.at(-1) : line === currentLine && activeFrame?.content}
                {!launching && line === currentLine && <i />}
              </span>
            ))}
          </div>
        </div>
        {!launching && (
          <button className="terminal-enter" type="button" aria-pressed={skipping} onClick={skipIntro}>
            Skip Intro
          </button>
        )}
      </div>
    </section>
  );
}
