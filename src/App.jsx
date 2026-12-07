import { useEffect, useMemo, useRef, useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import TechText from './components/TechText.jsx';
import SlicedWaves from './components/SlicedWaves.jsx';
import {
  agentStack,
  architecture,
  brainLoop,
  capabilities,
  connectors,
  figmaSteps,
  figmaStepsShort,
  figmaUpdates,
  figures,
  fromYou,
  lastUpdated,
  links,
  next,
  pages,
  protection,
  proven,
  requestFlow,
  rules,
  screens,
  stages,
  testSets,
  updates,
} from './data/content.js';

const KINDS = [
  ['all', 'Everything'],
  ['app', 'App'],
  ['backend', 'Backend'],
  ['testing', 'Testing'],
];

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Width of an element, kept current as the window changes. */
function useWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!ref.current) return undefined;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
}

/** Each page opens at its top. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function Nav() {
  return (
    <header className="nav">
      <Link className="nav-mark" to="/" aria-label="AltSelf progress, home">
        <span className="mark" aria-hidden="true" />
        AltSelf
      </Link>
      <nav aria-label="Pages">
        <NavLink to="/" end>
          Home
        </NavLink>
        {pages.map((p) => (
          <NavLink key={p.to} to={p.to}>
            {p.name}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

function PageHead({ title, children }) {
  return (
    <section className="page-head">
      <h1>{title}</h1>
      <p>{children}</p>
    </section>
  );
}

function PairList({ items, ordered = false, className = 'plain-list' }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className={className}>
      {items.map(([name, line]) => (
        <li key={name}>
          <strong>{name}</strong>
          <span>{line}</span>
        </li>
      ))}
    </Tag>
  );
}

/* Home */

function Hero() {
  const [ref, width] = useWidth();
  const fontSize = Math.max(150, Math.min(width * 0.5, 620));
  return (
    <section className="hero">
      <div className="hero-word" ref={ref} style={{ height: fontSize * 1.02 }}>
        {width > 0 ? (
          <TechText
            text="Alt"
            fontFamily="'Urbanist Variable', sans-serif"
            fontWeight={700}
            fontSize={fontSize}
            letterSpacing={-0.06}
            align="left"
            color="#1b1620"
            accentColor="#6e5bd0"
            reach={Math.max(160, fontSize * 0.5)}
            intro="none"
            labels
          />
        ) : null}
        <h1 className="sr-only">Alt</h1>
      </div>
      <div className="hero-row">
        <p className="hero-lede">
          AltSelf is a personal agent that reads your mail and calendar, drafts what needs doing, and acts only after
          you approve. This site follows how it is being built.
        </p>
        <div className="hero-now">
          <p className="now-line">
            <span className="pulse" aria-hidden="true" />
            Testing right now, on a real phone
          </p>
          <p className="now-date">Last updated {lastUpdated}</p>
          <a className="button" href="#updates">
            Read the latest updates
          </a>
        </div>
      </div>
      <ul className="figures" aria-label="AltSelf in figures">
        {figures.map((f) => (
          <li key={f.label}>
            <strong>{f.value}</strong>
            <span>{f.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Updates() {
  const [kind, setKind] = useState('all');
  const shown = useMemo(() => (kind === 'all' ? updates : updates.filter((u) => u.kind === kind)), [kind]);
  return (
    <section className="section" id="updates">
      <div className="section-head">
        <h2>Every update, newest first</h2>
        <div className="chips" role="group" aria-label="Show updates about">
          {KINDS.map(([id, label]) => (
            <button key={id} type="button" className="chip" aria-pressed={kind === id} onClick={() => setKind(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <ol className="feed">
        {shown.map((u) => (
          <li key={u.date + u.title} className={`entry kind-${u.kind}`}>
            <time>{u.date}</time>
            <div>
              <h3>{u.title}</h3>
              <p>{u.body}</p>
            </div>
            <span className="state">{u.state}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function PageCards() {
  return (
    <section className="section">
      <div className="section-head">
        <h2>Look closer</h2>
      </div>
      <ul className="page-cards">
        {pages.map((p) => (
          <li key={p.to}>
            <Link to={p.to}>
              <strong>{p.name}</strong>
              <span>{p.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NextAndFromYou() {
  return (
    <section className="section">
      <div className="next-grid">
        <div>
          <h2>What comes next</h2>
          <PairList items={next} ordered />
        </div>
        <div>
          <h2>What would help from you</h2>
          <PairList items={fromYou} />
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Updates />
      <PageCards />
      <NextAndFromYou />
    </>
  );
}

/* Progress */

function Progress() {
  return (
    <>
      <PageHead title="Four of five stages are built">
        Each stage works end to end on its own. Testing runs across everything that is built, on a real phone with real
        accounts.
      </PageHead>
      <section className="section">
        <ol className="stages">
          {stages.map((s, i) => (
            <li key={s.name} className={s.built ? 'built' : 'ahead'}>
              <span className="stage-n">Stage {i + 1}</span>
              <strong>{s.name}</strong>
              <span className="stage-state">{s.built ? 'Built' : 'Ahead'}</span>
            </li>
          ))}
        </ol>
        <p className="testing-bar">Testing right now, on a real phone with real accounts</p>
        <table className="table">
          <caption>What the app does today</caption>
          <thead>
            <tr>
              <th scope="col">What the architecture asked for</th>
              <th scope="col">Where it stands</th>
            </tr>
          </thead>
          <tbody>
            {capabilities.map(([what, where]) => (
              <tr key={what}>
                <td>{what}</td>
                <td>{where}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>Proven on real accounts</h2>
          <p>Each test is checked twice: on the screen, and in the server’s own record of what it did.</p>
        </div>
        <PairList items={proven} className="protect three" />
        <table className="table">
          <caption>Written manual tests</caption>
          <thead>
            <tr>
              <th scope="col">What the tests cover</th>
              <th scope="col">Tests</th>
            </tr>
          </thead>
          <tbody>
            {testSets.map(([what, count]) => (
              <tr key={what}>
                <td>{what}</td>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <NextAndFromYou />
    </>
  );
}

/* Architecture */

function Part({ part, selected, onSelect }) {
  return (
    <button type="button" className="part" aria-pressed={selected === part.id} onClick={() => onSelect(part.id)}>
      <strong>{part.name}</strong>
      <span>{part.on}</span>
    </button>
  );
}

function Architecture() {
  const [selected, setSelected] = useState('api');
  const all = [...architecture.entry, ...architecture.brain, ...architecture.services];
  const part = all.find((p) => p.id === selected);
  return (
    <>
      <PageHead title="Everything goes through the brain">
        The phone and the voice worker never talk to a model, a connector or the database directly. What AltSelf knows
        lives in durable, encrypted records, and every screen is a view over them.
      </PageHead>
      <section className="section">
        <p className="drag-hint">Choose a part to see what it does</p>
        <div className="arch">
          <div className="arch-map">
            <div className="arch-row two">
              {architecture.entry.map((p) => (
                <Part key={p.id} part={p} selected={selected} onSelect={setSelected} />
              ))}
            </div>
            <div className="arch-link" aria-hidden="true" />
            <div className="arch-brain">
              <p>The brain: one codebase, three parts</p>
              <div className="arch-row three">
                {architecture.brain.map((p) => (
                  <Part key={p.id} part={p} selected={selected} onSelect={setSelected} />
                ))}
              </div>
            </div>
            <div className="arch-link" aria-hidden="true" />
            <div className="arch-row five">
              {architecture.services.map((p) => (
                <Part key={p.id} part={p} selected={selected} onSelect={setSelected} />
              ))}
            </div>
          </div>
          <aside className="arch-detail" aria-live="polite">
            <h3>{part.name}</h3>
            <p className="arch-on">{part.on}</p>
            <p>{part.does}</p>
          </aside>
        </div>
        <table className="table">
          <caption>Every part, and what it is built on</caption>
          <thead>
            <tr>
              <th scope="col">Part</th>
              <th scope="col">Built on</th>
              <th scope="col">What it does</th>
            </tr>
          </thead>
          <tbody>
            {all.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.on}</td>
                <td>{p.does}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>How one request moves</h2>
        </div>
        <PairList items={requestFlow} ordered className="steps-list" />
      </section>
      <section className="section">
        <div className="section-head">
          <h2>Personal data is protected at four levels</h2>
          <p>
            When a person deletes their account, every record made from their data is traced and removed, their key is
            destroyed, and they receive a receipt.
          </p>
        </div>
        <PairList items={protection} className="protect" />
      </section>
    </>
  );
}

/* Backend */

function Backend() {
  return (
    <>
      <PageHead title="Models suggest, plain code decides">
        The backend is one brain that reads, decides, asks for approval, acts exactly once and then checks its own work.
      </PageHead>
      <section className="section">
        <div className="section-head">
          <h2>Three rules that hold everywhere</h2>
        </div>
        <PairList items={rules} className="protect three" />
      </section>
      <section className="section">
        <div className="section-head">
          <h2>The loop the brain runs</h2>
          <p>From something changing in an account to a result the person can trust.</p>
        </div>
        <PairList items={brainLoop} ordered className="steps-list" />
      </section>
      <section className="section">
        <table className="table flush">
          <caption>What each connector does</caption>
          <thead>
            <tr>
              <th scope="col">Connector</th>
              <th scope="col">Reads</th>
              <th scope="col">Writes, after approval</th>
            </tr>
          </thead>
          <tbody>
            {connectors.map(([name, reads, writes]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{reads}</td>
                <td>{writes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>A second brain for voice</h2>
          <p>
            Voice works today, and it shares one brain with chat. A spoken question waits behind the same work as a
            typed one, and that delay slows the app. A fast brain for voice is being implemented to remove it, while
            the deeper one works through mail, calendar and memory. Both will follow the same rules and approvals.
          </p>
        </div>
        <div className="voice">
          <div className="voice-box">
            <strong>You speak</strong>
            <span>The voice worker listens</span>
          </div>
          <div className="voice-pair">
            <div className="voice-box strong">
              <strong>Fast brain</strong>
              <span>Answers in the flow of speech</span>
            </div>
            <div className="voice-box strong">
              <strong>Deep brain</strong>
              <span>Mail, calendar and memory</span>
            </div>
          </div>
          <div className="voice-box">
            <strong>AltSelf answers aloud</strong>
            <span>Same rules, same approvals</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>The next brain is built</h2>
          <p>
            It lives on the agent-stack branch and is moving into testing. It adds an agent layer that uses tools, a
            streaming chat layer on the phone and long-term memory.
          </p>
        </div>
        <PairList items={agentStack} className="protect three" />
        <a className="button ghost spaced" href={links.repo} target="_blank" rel="noreferrer">
          Open the agent-stack branch
        </a>
      </section>
    </>
  );
}

/* Design */

/** A strip that scrolls sideways, by wheel, keyboard, touch or dragging with a mouse. */
function DragStrip({ children, label }) {
  const ref = useRef(null);
  const drag = useRef(null);
  const onDown = (e) => {
    if (e.pointerType !== 'mouse') return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft };
    ref.current.setPointerCapture(e.pointerId);
    ref.current.classList.add('dragging');
  };
  const onMove = (e) => {
    if (!drag.current) return;
    ref.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const onUp = () => {
    drag.current = null;
    ref.current.classList.remove('dragging');
  };
  return (
    <div
      className="strip"
      ref={ref}
      tabIndex={0}
      role="group"
      aria-label={label}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {children}
    </div>
  );
}

function Design() {
  return (
    <>
      <PageHead title="A personality of its own">
        The new interface for the co-builder programme gives AltSelf its own mark, its own motion and its own way of
        opening. Each screen is drawn and approved in Figma before it is built, and the app gets smoother with each
        update.
      </PageHead>
      <section className="section">
        <p className="drag-hint">Drag to look through the new screens</p>
        <DragStrip label="New screens, dark and light">
          {screens.map((s) => (
            <figure key={s.src} className="screen">
              <img src={s.src} alt={`${s.name}, ${s.mode.toLowerCase()} mode`} loading="lazy" draggable="false" />
              <figcaption>
                {s.name} <span>{s.mode}</span>
              </figcaption>
            </figure>
          ))}
        </DragStrip>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>Figma updates</h2>
          <p>Each update moves through four steps: drawn, approved, built in the app, measured on a phone.</p>
        </div>
        <div className="figma">
          <div className="figma-head">
            <span>Update</span>
            <ol aria-hidden="true">
              {figmaStepsShort.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <ul>
            {figmaUpdates.map((f) => (
              <li key={f.name}>
                <div>
                  <strong>{f.name}</strong>
                  <span>{f.note}</span>
                </div>
                <div
                  className="steps"
                  role="img"
                  aria-label={`${figmaSteps[f.step - 1]} (step ${f.step} of ${figmaSteps.length})`}
                >
                  {figmaSteps.map((s, i) => (
                    <i key={s} className={i < f.step ? 'done' : ''} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <a className="button ghost" href={links.figma} target="_blank" rel="noreferrer">
          Open the Figma file
        </a>
      </section>
    </>
  );
}

function NotFound() {
  return (
    <PageHead title="This page does not exist">
      The address may be mistyped. <Link to="/">Go to the home page</Link> to see every update.
    </PageHead>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-waves" aria-hidden="true">
        <SlicedWaves
          color1="#f4c9a3"
          color2="#b08fc0"
          color3="#6e5bd0"
          ribbons={3}
          speed={0.6}
          position={0.72}
          grain={0.06}
          paused={reducedMotion()}
        />
      </div>
      <div className="footer-inner">
        <h2>Follow the work as it happens</h2>
        <p>
          All current work sits on one branch of the repository. It is private, so it opens for accounts that have been
          given access.
        </p>
        <div className="footer-links">
          <a className="button light" href={links.repo} target="_blank" rel="noreferrer">
            Open the agent-stack branch
          </a>
          <a className="button outline" href={links.figma} target="_blank" rel="noreferrer">
            Open the Figma file
          </a>
        </div>
        <p className="footer-note">AltSelf progress. Last updated {lastUpdated}.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <a className="skip" href="#content">
        Skip to the content
      </a>
      <Nav />
      <main id="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/backend" element={<Backend />} />
          <Route path="/design" element={<Design />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
