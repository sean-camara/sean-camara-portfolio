import { useEffect, useRef, useState } from "react";
import { Resumes } from "./Hero";

type ContactLink = {
  label: string;
  href: string;
};

export function Contact({ contactLinks }: { contactLinks: ContactLink[] }) {
  const [status, setStatus] = useState("");
  const [copying, setCopying] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const alive = useRef(false);
  useEffect(() => {
    alive.current = true;
    setInteractive(true);
    return () => {
      alive.current = false;
    };
  }, []);
  const copyEmail = async () => {
    setCopying(true);
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText("camara.sean13@gmail.com");
      if (alive.current) setStatus("Email copied.");
    } catch {
      if (alive.current)
        setStatus(
          "Couldn’t copy. Select the email address, or use the email link.",
        );
    } finally {
      if (alive.current) setCopying(false);
    }
  };
  return (
    <section className="contact-section" id="contact">
      <div className="page-shell">
        <div className="contact-top">
          <h2>
            Get in <em>touch</em>
          </h2>
          <p>
            Available immediately for fully remote, non-voice roles in junior
            development, QA, CRM or data operations.
          </p>
        </div>
        <div className="contact-bottom">
          <div className="email-group">
            <a
              className="contact-email"
              aria-label="Email Sean at camara.sean13@gmail.com"
              href="mailto:camara.sean13@gmail.com"
            >
              camara.sean13@gmail.com
            </a>
            <button
              className="copy-email"
              type="button"
              onClick={copyEmail}
              hidden={!interactive}
              disabled={copying}
            >
              {copying
                ? "Copying…"
                : status === "Email copied."
                  ? "Copied ✓"
                  : "Copy email"}
            </button>
            <p className="copy-status" role="status" aria-live="polite">
              {status}
            </p>
          </div>
          <Resumes />
          <div className="contact-links">
            {contactLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
