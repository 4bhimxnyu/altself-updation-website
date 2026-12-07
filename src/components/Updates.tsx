'use client';

import { useMemo, useState } from 'react';
import { updates } from '../data/content';

const KINDS: [string, string][] = [
  ['all', 'Everything'],
  ['app', 'App'],
  ['backend', 'Backend'],
  ['testing', 'Testing'],
];

export default function Updates() {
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
