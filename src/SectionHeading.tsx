// 작성자: 최준혁
import type { CSSProperties } from "react";

const characterInterval = 42;
const typingStart = 60;

export function SectionHeading({ id, title }: { id: string; title: string }) {
  const characters = Array.from(title);
  const typingDuration = typingStart + characters.length * characterInterval;

  return (
    <div
      className="section-heading section-heading--terminal"
      style={{ "--heading-typing-duration": `${typingDuration}ms` } as CSSProperties}
    >
      <h2 className="section-title" id={id} lang="en" aria-label={title}>
        <span aria-hidden="true">
          {characters.map((character, index) => character === " " ? " " : (
            <span
              className="section-heading-character"
              key={index}
              style={{ animationDelay: `${typingStart + index * characterInterval}ms` }}
            >
              {character}
            </span>
          ))}
        </span>
      </h2>
    </div>
  );
}
