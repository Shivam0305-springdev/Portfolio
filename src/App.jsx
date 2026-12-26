import React, { useEffect, useRef } from "react";
import { projects, skills, experience, personalInfo } from "./data/mock";

const metrics = [
  { value: "1,500", unit: "TPS", label: "Payments scaled from 800 TPS on Mastercard's network" },
  { value: "0", unit: "downtime", label: "Oracle → PostgreSQL production migration" },
  { value: "90%", unit: "less backlog", label: "Jira technical debt cut through automation" },
  { value: "5", unit: "years", label: "Production backend, payments & applied AI" },
];

const pillars = [
  { k: "01", title: "Systems that move money", text: "Spring Boot microservices on AWS EKS, built for latency, correctness and auditability — OAuth, atomic seat-locking patterns, observability-first delivery." },
  { k: "02", title: "Agents that do real work", text: "Production AI agents with Spring AI, RAG, MCP and LangGraph — scoped tools, guardrails, golden-set evals and human handoff, not demos." },
  { k: "03", title: "Products, end to end", text: "Doctor Desk and DoctorOps: I design, build, ship and operate — WhatsApp booking for clinics and an infra workbench with a guarded copilot." },
];

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const els = ref.current?.querySelectorAll(".reveal") || [];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

export default function App() {
  const ref = useReveal();
  return (
    <div className="page" ref={ref}>
      <div className="mesh" aria-hidden="true"><span className="orb o1" /><span className="orb o2" /><span className="orb o3" /><span className="gridlines" /></div>

      <header className="nav glass">
        <a className="brand" href="#top">SR<span>.</span></a>
        <nav>
          <a href="#work">Work</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href={personalInfo.social.linkedin} target="_blank" rel="noreferrer">Let's talk ↗</a>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow reveal"><span className="dot" /> Serving notice · Last working day 25 Feb 2027 · Open to relocation across India</p>
          <h1 className="reveal">I build backend systems that <em>move money</em> — and AI agents that <em>do real work.</em></h1>
          <p className="lede reveal">
            I'm <strong>Shivam Rao</strong>, a Senior Java Backend / Applied AI Engineer. At Infosys I scale
            Mastercard payment microservices on AWS EKS — <strong>800 → 1,500 TPS</strong> — and ship production
            agents with Spring AI, RAG and MCP. Forward-deployed ready: I embed, build, and leave systems running.
          </p>
          <div className="hero-cta reveal">
            <a className="btn primary" href="#work">See the work ↓</a>
            <a className="btn ghost" href={personalInfo.resumeUrl}>Download résumé</a>
            <a className="btn ghost" href={personalInfo.social.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="btn ghost" href={personalInfo.social.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
          <div className="ticker reveal" aria-hidden="true">
            <div className="ticker-track">
              {["Java", "Spring Boot", "AWS EKS", "Spring AI", "RAG", "MCP Servers", "LangGraph", "PostgreSQL", "Payments", "Kubernetes", "RabbitMQ", "Apache Camel"].concat(["Java", "Spring Boot", "AWS EKS", "Spring AI", "RAG", "MCP Servers", "LangGraph", "PostgreSQL", "Payments", "Kubernetes", "RabbitMQ", "Apache Camel"]).map((t, i) => <span key={i}>{t} ✦</span>)}
            </div>
          </div>
        </section>

        <section className="metrics">
          {metrics.map((m) => (
            <article className="metric glass reveal" key={m.label}>
              <h2>{m.value}<small>{m.unit}</small></h2><p>{m.label}</p>
            </article>
          ))}
        </section>

        <section className="pillars">
          {pillars.map((p) => (
            <article className="pillar glass reveal" key={p.k}>
              <span>{p.k}</span><h3>{p.title}</h3><p>{p.text}</p>
            </article>
          ))}
        </section>

        <section id="work" className="section">
          <p className="eyebrow reveal">Selected work</p>
          <h2 className="section-title reveal">Shipped, not sketched.</h2>
          <p className="section-lede reveal">Three products I own end to end — real screenshots, real code, real links.</p>
          <div className="bento">
            {projects.map((p, i) => (
              <article className={`card glass reveal ${i === 0 ? "wide" : ""}`} key={p.id}>
                <a className="shot" href={p.liveUrl || p.githubUrl} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}>
                  <img src={p.image} alt={p.title} loading="lazy" />
                  <span className="shot-badge">{p.liveUrl ? "Live ↗" : "GitHub ↗"}</span>
                </a>
                <div className="card-body">
                  <h3>{p.title}</h3><p>{p.description}</p>
                  <ul className="chips">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="card-cta">
                    {p.liveUrl && <a className="btn primary sm" href={p.liveUrl} target="_blank" rel="noreferrer">Live demo ↗</a>}
                    <a className="btn ghost sm" href={p.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
                  </div>
                </div>
              </article>
            ))}
            <article className="card glass reveal quote">
              <p>“AI for the conversation.<br />Fixed rules for the booking.”</p>
              <small>The Doctor Desk principle — LLMs talk, deterministic code decides. That discipline runs through everything I build.</small>
            </article>
          </div>
        </section>

        <section id="experience" className="section">
          <p className="eyebrow reveal">Experience</p>
          <h2 className="section-title reveal">Where the proof comes from.</h2>
          <div className="timeline">
            {experience.map((job) => (
              <article className="job glass reveal" key={job.id}>
                <div className="job-head"><h3>{job.title}</h3><span>{job.period}</span></div>
                <p className="job-co">{job.company}</p>
                <p>{job.description}</p>
                <ul>{job.achievements.map((a) => <li key={a}>{a}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <p className="eyebrow reveal">Toolbox</p>
          <h2 className="section-title reveal">Deep where it counts.</h2>
          <div className="skill-grid">
            {skills.map((s) => (
              <article className="skill glass reveal" key={s.category}>
                <h3>{s.category}</h3>
                <ul className="chips">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact glass reveal">
          <p className="eyebrow">Next chapter</p>
          <h2>Hiring for backend, applied AI or forward-deployed roles?</h2>
          <p>Product companies, India or remote — I bring payments scale, production agents and shipped products. Last working day <strong>25 February 2027</strong>.</p>
          <div className="hero-cta">
            <a className="btn primary" href={`mailto:${personalInfo.email}`}>Email me ↗</a>
            <a className="btn ghost" href={personalInfo.social.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn ghost" href={personalInfo.social.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="btn ghost" href={personalInfo.resumeUrl}>Résumé ↓</a>
          </div>
          <small>{personalInfo.email} · {personalInfo.location}</small>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Shivam Rao</span>
        <span>Java · Spring Boot · AWS · Applied AI</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
