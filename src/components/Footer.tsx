'use client';

import { useSyncExternalStore } from 'react';
import SlicedWaves from './SlicedWaves';
import { lastUpdated, links } from '../data/content';

const MOTION = '(prefers-reduced-motion: reduce)';
const prefersReducedMotion = () => window.matchMedia(MOTION).matches;
const watchMotion = (onChange: () => void) => {
  const query = window.matchMedia(MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

export default function Footer() {
  const reduced = useSyncExternalStore(watchMotion, prefersReducedMotion, () => false);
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
          paused={reduced}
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
