import React from "react";
import {
  Sparkles,
  CalendarDays,
  FileText,
  Wand2,
  ShieldCheck,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  PenLine,
  Printer,
} from "lucide-react";
import "./Landing.css";

const features = [
  {
    icon: Wand2,
    title: "AI writing assistant",
    text: "Shorten a rambling log to one crisp line, or expand a few words into a professional paragraph — in one click.",
  },
  {
    icon: FileText,
    title: "Instant monthly reports",
    text: "Your daily logs compile into a print-ready GT&TC report with trainee details, trainer info and a consolidated summary.",
  },
  {
    icon: CalendarDays,
    title: "Calendar tracker",
    text: "See every day you've logged at a glance and spot gaps before the month closes.",
  },
  {
    icon: BarChart3,
    title: "Domain insights",
    text: "Interactive 3D charts break down where your training time went across every domain.",
  },
  {
    icon: PenLine,
    title: "Edit anytime",
    text: "Fix a typo or a wrong date on any past entry, straight from the history timeline.",
  },
  {
    icon: ShieldCheck,
    title: "Admin oversight",
    text: "Trainers review every student's logs, manage domains and print reports from one panel.",
  },
];

const steps = [
  { n: "01", title: "Log your day", text: "Pick a domain, write what you did, attach a photo." },
  { n: "02", title: "Let AI polish it", text: "Shorten or lengthen the description until it reads right." },
  { n: "03", title: "Print the report", text: "Choose the month, review the summary, export to PDF." },
];

export default function Landing({ onGetStarted }) {
  return (
    <div className="lp">
      <div className="lp-aurora" aria-hidden="true">
        <span className="lp-blob lp-blob-1" />
        <span className="lp-blob lp-blob-2" />
        <span className="lp-blob lp-blob-3" />
      </div>
      <div className="lp-grid-bg" aria-hidden="true" />

      {/* Nav */}
      <header className="lp-nav">
        <div className="lp-brand">
          <span className="lp-brand-mark"><Sparkles size={16} /></span>
          Training Tracker
        </div>
        <button className="lp-btn lp-btn-ghost" onClick={onGetStarted}>
          Log in
        </button>
      </header>

      {/* Hero */}
      <section className="lp-hero">
        <div className="lp-pill">
          <Sparkles size={14} />
          <span>Now with AI-powered log writing</span>
        </div>
        <h1 className="lp-title">
          Your in-plant training,
          <br />
          <span className="lp-gradient-text">documented by AI.</span>
        </h1>
        <p className="lp-subtitle">
          Log what you learn each day, let AI turn it into polished professional notes,
          and generate your monthly training report in seconds — not hours.
        </p>
        <div className="lp-cta-row">
          <button className="lp-btn lp-btn-primary" onClick={onGetStarted}>
            Get started <ArrowRight size={18} />
          </button>
          <a className="lp-btn lp-btn-ghost" href="#features">
            See features
          </a>
        </div>
        <div className="lp-trust">
          <span><CheckCircle2 size={15} /> Free for trainees</span>
          <span><CheckCircle2 size={15} /> Print-ready PDF</span>
          <span><CheckCircle2 size={15} /> Works on mobile</span>
        </div>

        {/* Product preview */}
        <div className="lp-preview-wrap">
          <div className="lp-preview-glow" aria-hidden="true" />
          <div className="lp-preview">
            <div className="lp-preview-bar">
              <i /><i /><i />
              <span>Log Daily Training</span>
            </div>
            <div className="lp-preview-body">
              <div className="lp-field">
                <label>Training Domain</label>
                <div className="lp-input">Web Development</div>
              </div>
              <div className="lp-field">
                <label>Task Title</label>
                <div className="lp-input">Weather station dashboard</div>
              </div>
              <div className="lp-field lp-field-wide">
                <div className="lp-field-head">
                  <label>Detailed Description</label>
                  <div className="lp-chips">
                    <span className="lp-chip">✨ Shorten with AI</span>
                    <span className="lp-chip lp-chip-active">✨ Longer with AI</span>
                  </div>
                </div>
                <div className="lp-input lp-textarea">
                  Developed a responsive web dashboard that streams real-time sensor data from the
                  weather station, integrating temperature, humidity and pressure readings for
                  remote monitoring<span className="lp-caret" />
                </div>
              </div>
            </div>
            <div className="lp-float lp-float-1">
              <Sparkles size={14} /> AI rewrote 42 words
            </div>
            <div className="lp-float lp-float-2">
              <Printer size={14} /> November report ready
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="lp-section" id="features">
        <div className="lp-eyebrow">Features</div>
        <h2 className="lp-h2">Everything your training logbook <span className="lp-gradient-text">should have been.</span></h2>
        <div className="lp-features">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="lp-card">
              <span className="lp-card-icon"><Icon size={20} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="lp-section">
        <div className="lp-eyebrow">How it works</div>
        <h2 className="lp-h2">From daily notes to final report in <span className="lp-gradient-text">three steps.</span></h2>
        <div className="lp-steps">
          {steps.map((s) => (
            <div key={s.n} className="lp-step">
              <span className="lp-step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="lp-final">
        <div className="lp-final-inner">
          <h2>Stop writing reports the night before.</h2>
          <p>Log a few lines a day. Let AI handle the rest.</p>
          <button className="lp-btn lp-btn-light" onClick={onGetStarted}>
            Start logging <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <footer className="lp-footer">
        © {new Date().getFullYear()} Training Tracker · Built for GT&TC trainees
      </footer>
    </div>
  );
}
