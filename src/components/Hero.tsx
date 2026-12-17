import { ArrowDown, ArrowDownToLine, Globe2 } from "lucide-react";
import { useEffect, useState } from "react";
import { PortraitFrame } from "./PortraitFrame";

const localTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  hour: "2-digit",
  minute: "2-digit",
});

function Location() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(localTime.format(new Date()));
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div className="location">
      <Globe2 size={18} strokeWidth={1.45} aria-hidden="true" />
      <p>Quezon City, Philippines</p>
      <span className="mono">{time && `${time} · `}UTC+8</span>
    </div>
  );
}

export function Resumes() {
  return (
    <div className="resumes">
      <a href="/Sean_John_Camara_Resume.pdf" download>
        Developer résumé <ArrowDownToLine size={16} aria-hidden="true" />
      </a>
      <a href="/Sean_John_Camara_Data_QA_Resume.pdf" download>
        Data &amp; QA résumé <ArrowDownToLine size={16} aria-hidden="true" />
      </a>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero page-shell" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-role">Full-Stack Web &amp; Android Developer</p>
          <h1>
            <span>
              <span>Sean John</span>
            </span>{" "}
            <span>
              <em>Camara</em>
            </span>
          </h1>
          <p className="hero-statement">
            I built a CRM to follow up with homebuyers and an Android app to
            track food before it expires.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore work <ArrowDown size={18} aria-hidden="true" />
            </a>
            <p className="availability">Available for remote work</p>
          </div>
        </div>
        <PortraitFrame />
      </div>
      <div className="hero-info">
        <Location />
        <Resumes />
      </div>
    </section>
  );
}
