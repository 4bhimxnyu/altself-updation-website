'use client';

import { useEffect, useRef, useState } from 'react';
import TechText from './TechText';
import { figures, lastUpdated } from '../data/content';

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!ref.current) return undefined;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

export default function Hero() {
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
