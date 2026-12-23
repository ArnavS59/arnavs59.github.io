import type { CSSProperties } from "react";
import { education, profile, projects, work } from "./data";
import { useReveal } from "./useReveal";
import { useTheme } from "./useTheme";

// Staggers items in the same group: 0, 70ms, 140ms, ...
const delay = (i: number) => ({ "--d": `${i * 70}ms` }) as CSSProperties;

export default function App() {
  const { theme, toggle } = useTheme();
  useReveal();

  return (
    <>
    <div className="top-bar" />
    <div className="wrap">
      <header>
        <button
          className="theme"
          onClick={toggle}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          <MoonPhase />
        </button>
      </header>

      <main>
        <section className="intro">
          <div className="intro-text">
            <h1 className="reveal">{profile.name}</h1>
            <p className="headline reveal" style={delay(1)}>{profile.headline}</p>
            {profile.bio.map((p, i) => (
              <p key={p} className="reveal" style={delay(i + 2)}>{p}</p>
            ))}
            <p className="links reveal" style={delay(profile.bio.length + 2)}>
              {profile.links.map((l) => (
                <a key={l.label} href={l.url}>
                  {l.label === "GitHub" ? <GitHubIcon /> : <LinkedInIcon />}
                  <span>{l.label}</span>
                </a>
              ))}
            </p>
          </div>
          {profile.portrait && (
            <img
              className="portrait reveal"
              style={delay(1)}
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              width={180}
              height={180}
            />
          )}
        </section>

        {profile.about.length > 0 && (
          <section className="about">
            <h2 className="reveal">About</h2>
            {profile.about.map((p, i) => (
              <p key={p} className="reveal" style={delay(i)}>{withStrike(p)}</p>
            ))}
          </section>
        )}

        <section>
          <h2 className="reveal">Work</h2>
          <ol className="timeline current">
            {work.map((j, i) => (
              <li key={j.company + j.when} className="reveal" style={delay(i)}>
                <div className="row">
                  <span>
                    {j.url ? <a href={j.url}>{j.company}</a> : j.company}
                    <span className="role"> · {j.role}</span>
                  </span>
                  <span className="when">{j.when}</span>
                </div>
                {j.line && <p className="line">{j.line}</p>}
                <p className="tags">
                  {j.skills.map((s) => <span key={s}>{s}</span>)}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="reveal">Projects</h2>
          <div className="cards">
            {projects.map((e, i) => {
              const body = (
                <>
                  <div className="card-head">
                    <h3>{e.title}</h3>
                    <span className="when">{e.when}</span>
                  </div>
                  {e.note && <p className="note">{e.note}</p>}
                  {e.tags && (
                    <p className="tags">
                      {e.tags.map((t) => <span key={t}>{t}</span>)}
                    </p>
                  )}
                </>
              );
              return e.url ? (
                <a key={e.title} href={e.url} className="card reveal" style={delay(i)}>{body}</a>
              ) : (
                <div key={e.title} className="card reveal" style={delay(i)}>{body}</div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="reveal">Education</h2>
          <ol className="timeline">
            {education.map((e, i) => (
              <li key={e.title} className="reveal" style={delay(i)}>
                <div className="row">
                  <span>
                    {e.title}
                    <span className="role"> · {e.place}</span>
                  </span>
                  <span className="when">{e.when}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </div>
    </>
  );
}

// A yellow moon with a navy shadow that slides across it: full moon in light
// mode, crescent in dark mode. The animation itself is CSS (.moon-shadow).
function MoonPhase() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <defs>
        <clipPath id="moon-disc">
          <circle cx="12" cy="12" r="9" />
        </clipPath>
        <radialGradient id="moon-light" cx="38%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffe680" />
          <stop offset="100%" stopColor="#f2c230" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="9" fill="url(#moon-light)" />
      <g clipPath="url(#moon-disc)">
        <circle className="moon-craters" cx="9" cy="10" r="1.6" />
        <circle className="moon-craters" cx="14.5" cy="14" r="1.1" />
        <circle className="moon-craters" cx="13" cy="7.5" r="0.8" />
        <circle className="moon-shadow" cx="12" cy="12" r="9.4" />
      </g>
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

// "a ~~b~~ c" -> a <s>b</s> c
function withStrike(text: string) {
  return text.split("~~").map((part, i) => (i % 2 === 1 ? <s key={i}>{part}</s> : part));
}
