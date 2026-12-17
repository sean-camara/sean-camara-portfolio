import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Work", anchor: "projects" },
  { label: "Experience", anchor: "experience" },
  { label: "Capabilities", anchor: "skills" },
  { label: "About", anchor: "about" },
  { label: "Contact", anchor: "contact" },
];

export function Header({ isHome }: { isHome: boolean }) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState(isHome ? "" : "projects");
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      const menu = menuRef.current;
      if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  useEffect(() => {
    if (!isHome || !("IntersectionObserver" in window)) return;
    let observer: IntersectionObserver;
    const observe = () => {
      observer?.disconnect();
      const line = Math.round(window.innerHeight * 0.35);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActive(entry.target.id);
          }
        },
        {
          rootMargin: `-${line}px 0px -${window.innerHeight - line - 1}px 0px`,
        },
      );
      document.querySelectorAll("main > section").forEach((section) => {
        observer.observe(section);
      });
    };
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [isHome]);
  const href = (anchor: string) => `${isHome ? "" : "/"}#${anchor}`;
  const goToSection = (link: HTMLAnchorElement, anchor: string) => {
    const menu = link.closest("details");
    if (menu) menu.open = false;
    if (!isHome) return;
    const section = document.getElementById(anchor);
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  };
  return (
    <header className="site-header">
      <div className="site-nav page-shell">
        <a
          className="brand-mark"
          href={href("home")}
          aria-label="SJC — Sean John Camara home"
        >
          <img
            className="brand-symbol"
            src="/assets/optimized/sean-monogram.png"
            width="56"
            height="56"
            alt=""
          />
          <span>Sean John Camara</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.slice(0, -1).map((item) => (
            <a
              key={item.anchor}
              href={href(item.anchor)}
              aria-current={active === item.anchor ? "location" : undefined}
              onClick={(event) => goToSection(event.currentTarget, item.anchor)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          className="header-github"
          href="https://github.com/sean-camara"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
        <a
          className="header-contact"
          href={href("contact")}
          onClick={(event) => goToSection(event.currentTarget, "contact")}
        >
          Contact <span aria-hidden="true">↗</span>
        </a>
        <details
          className="mobile-menu"
          ref={menuRef}
          onBlur={(event) => {
            if (
              event.relatedTarget &&
              !event.currentTarget.contains(event.relatedTarget)
            )
              event.currentTarget.open = false;
          }}
          onKeyDown={(event) => {
            if (event.key !== "Escape" || !event.currentTarget.open) return;
            event.preventDefault();
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }}
        >
          <summary aria-label="Menu — navigation">
            <span>Menu</span>
            <Menu className="menu-open-icon" size={22} aria-hidden="true" />
            <X className="menu-close-icon" size={22} aria-hidden="true" />
          </summary>
          <nav className="mobile-panel" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a
                key={item.anchor}
                href={href(item.anchor)}
                aria-current={active === item.anchor ? "location" : undefined}
                onClick={(event) =>
                  goToSection(event.currentTarget, item.anchor)
                }
              >
                {item.label}
              </a>
            ))}
            <a
              className="mobile-resume"
              href="/Sean_John_Camara_Resume.pdf"
              download
              onClick={(event) => {
                const menu = event.currentTarget.closest("details");
                if (!menu) return;
                menu.open = false;
                menu.querySelector("summary")?.focus();
              }}
            >
              Developer résumé <span aria-hidden="true">↓</span>
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
