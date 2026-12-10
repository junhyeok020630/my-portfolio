// 작성자: 최준혁
import { useEffect, useState } from "react";

const navigation = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "work-style", label: "How I Work" },
  { id: "experience", label: "Experience" },
  { id: "tech-stack", label: "Stack" },
  { id: "projects", label: "Projects" },
];

export function SectionNav() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id))
      .filter((section) => section !== null);
    function updateSection() {
      const readingLine = window.innerHeight / 3;
      const visible = sections.filter(section => section.getBoundingClientRect().top <= readingLine).pop();
      setActiveSection(visible?.id ?? "");
    }

    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  return (
    <nav className="section-nav" aria-label="Main navigation" lang="en" data-visible={activeSection !== ""}>
      {navigation.map(({ id, label }) => (
        <a key={id} href={"#" + id} aria-current={activeSection === id ? "location" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
