import React, { useEffect, useRef, useState } from "react";
import { projects, skills, experience, personalInfo } from "./data/mock";

/* Transaction / agent-trace pulse: particles travel a heartbeat line.
   Payments on the left of the spike, agent tool-calls on the right.
   Static frame for reduced-motion / small screens. */
function TraceCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf, w, h, t = 0;
    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const pulseY = (x, time) => {
      const mid = h * 0.52, u = (x / w + time * 0.03) % 1;
      const spike = Math.exp(-Math.pow((u - 0.5) * 14, 2)) * -h * 0.34
        + Math.exp(-Math.pow((u - 0.56) * 22, 2)) * h * 0.14;
      return mid + spike + Math.sin(x * 0.012 + time) * 3;
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // faint grid dots
      ctx.fillStyle = "rgba(148,197,255,.14)";
      for (let x = 14; x < w; x += 28) for (let y = 14; y < h; y += 28) ctx.fillRect(x, y, 1.4, 1.4);
      // pulse line
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) { const y = pulseY(x, t); x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.strokeStyle = "rgba(45,212,191,.85)"; ctx.lineWidth = 2; ctx.stroke();
      // travelling particles (transactions -> tool calls)
      const n = w < 560 ? 26 : 52;
      for (let i = 0; i < n; i++) {
        const u = (i / n + t * 0.045) % 1, x = u * w, y = pulseY(x, t) + Math.sin(i * 7.3 + t * 2) * 9;
        ctx.beginPath(); ctx.arc(x, y, i % 9 === 0 ? 3 : 1.7, 0, 7);
        ctx.fillStyle = i % 9 === 0 ? "#fb923c" : "rgba(125,211,252,.8)"; ctx.fill();
      }
      // nodes
      [[0.22, "1,500 TPS"], [0.5, "agent"], [0.78, "evals 11/11"]].forEach(([u, label]) => {
        const x = u * w, y = pulseY(x, t);
        ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fillStyle = "#0b1226"; ctx.fill();
        ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = "rgba(226,232,255,.75)"; ctx.font = "600 11px ui-monospace, monospace";
        ctx.textAlign = "center"; ctx.fillText(label, x, y - 14);
      });
      t += 0.016;
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}

const metrics = [
  ["1,500 TPS", "global payments, scaled from 800"],
  ["0 downtime", "Oracle → PostgreSQL migration"],
  ["−90%", "Jira technical backlog, automated"],
  ["5 years", "production backend & applied AI"],
];

export default function App() {
  const [mode, setMode] = useState("human");
  const recruiter = mode === "recruiter";
  return (
    <div className="page">
      <section className="hero" id="top">
        <div className="hero-top">
          <span className="brand">SR<span>.</span></span>
          <div className="toggle" role="group" aria-label="View mode">
            <button className={!recruiter ? "on" : ""} onClick={() => setMode("human")}>Human</button>
            <button className={recruiter ? "on" : ""} onClick={() => setMode("recruiter")}>Recruiter</button>
          </div>
        </div>

        {!recruiter ? (
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="dot" /> Serving notice · LWD 25 Feb 2027 · India / remote</p>
              <h1>SHIVAM<br />RAO</h1>
              <p className="role">Senior Java Backend / Applied AI Engineer</p>
              <p className="lede">Systems that move money.<br />Agents that do real work.</p>
              <div className="cta">
                <a className="btn primary" href="#work">See the work ↓</a>
                <a className="btn" href={personalInfo.social.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a className="btn" href={personalInfo.social.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </div>
            <div className="trace-wrap">
              <TraceCanvas />
              <a className="callout c1" href="https://doctor-desk-pi.vercel.app/" target="_blank" rel="noreferrer">
                <strong>Doctor Desk ↗</strong><span>WhatsApp booking for clinics</span>
              </a>
              <a className="callout c2" href="https://github.com/Shivam0305-springdev/OpsLens" target="_blank" rel="noreferrer">
                <strong>DoctorOps ↗</strong><span>Guarded AI ops copilot · evals 11/11</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="recruiter">
            <h1 className="rec-name">Shivam Rao</h1>
            <p className="role">Senior Java Backend / Applied AI Engineer · FDE-ready · Pune, open to relocation anywhere in India</p>
            <div className="rec-grid">
              {metrics.map(([v, l]) => <div className="rec-metric" key={v}><strong>{v}</strong><span>{l}</span></div>)}
            </div>
            <dl className="rec-rows">
              <div><dt>Stack</dt><dd>Java · Spring Boot · AWS EKS · Spring AI · RAG · MCP · LangGraph · PostgreSQL · RabbitMQ · Apache Camel</dd></div>
              <div><dt>Now</dt><dd>Infosys — global payments at scale (Jan 2025–present) · ITC Infotech before that</dd></div>
              <div><dt>Availability</dt><dd>Last working day 25 Feb 2027 · open to FDE travel</dd></div>
              <div><dt>Contact</dt><dd><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a> · <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> · <a href={personalInfo.social.github} target="_blank" rel="noreferrer">GitHub</a> · <a href={personalInfo.resumeUrl} download="Shivam_Rao_Resume.pdf">Résumé</a></dd></div>
            </dl>
          </div>
        )}

        <nav className="bottom-nav" aria-label="Sections">
          <a href="#work">Work</a><a href="#experience">Experience</a><a href="#skills">Skills</a>
          <a href="#contact">Contact</a><a href={personalInfo.resumeUrl} download="Shivam_Rao_Resume.pdf">Résumé</a><a href={personalInfo.social.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </nav>
      </section>

      <main>
        <section id="work" className="section">
          <p className="eyebrow">Selected work</p>
          <h2>Shipped, not sketched.</h2>
          <div className="projects">
            {projects.map((p) => (
              <article className="project" key={p.id}>
                <a href={p.liveUrl || p.githubUrl} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}>
                  <img src={p.image} alt={p.title} loading="lazy" />
                </a>
                <div>
                  <h3>{p.title}</h3><p>{p.description}</p>
                  <ul className="chips">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="cta">
                    {p.liveUrl && <a className="btn primary sm" href={p.liveUrl} target="_blank" rel="noreferrer">Live demo ↗</a>}
                    <a className="btn sm" href={p.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="principle">“AI for the conversation. Fixed rules for the booking.”</p>
        </section>

        <section id="experience" className="section">
          <p className="eyebrow">Experience</p>
          <h2>Where the proof comes from.</h2>
          {experience.map((job) => (
            <article className="job" key={job.id}>
              <div className="job-head"><h3>{job.title}</h3><span>{job.period}</span></div>
              <p className="job-co">{job.company}</p><p>{job.description}</p>
              <ul>{job.achievements.map((a) => <li key={a}>{a}</li>)}</ul>
            </article>
          ))}
        </section>

        <section id="skills" className="section">
          <p className="eyebrow">Toolbox</p>
          <h2>Deep where it counts.</h2>
          <div className="skill-grid">
            {skills.map((s) => (
              <article key={s.category}><h3>{s.category}</h3>
                <ul className="chips">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <p className="eyebrow">Next chapter</p>
          <h2>Hiring for backend, applied AI or forward-deployed roles?</h2>
          <p>Product companies, India or remote. Last working day <strong>25 February 2027</strong>.</p>
          <div className="cta">
            <a className="btn primary" href={`mailto:${personalInfo.email}`}>Email me ↗</a>
            <a className="btn" href={personalInfo.social.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn" href={personalInfo.resumeUrl} download="Shivam_Rao_Resume.pdf">Résumé ↓</a>
          </div>
          <small>{personalInfo.email} · {personalInfo.location}</small>
        </section>
      </main>
      <footer><span>© {new Date().getFullYear()} Shivam Rao</span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}
