'use client';

import { useState } from 'react';
import { PageHead, PairList } from '../../components/shared';
import { architecture, protection, requestFlow } from '../../data/content';

interface ArchPart {
  id: string;
  name: string;
  on: string;
  does: string;
}

function Part({
  part,
  selected,
  onSelect,
}: {
  part: ArchPart;
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <button type="button" className="part" aria-pressed={selected === part.id} onClick={() => onSelect(part.id)}>
      <strong>{part.name}</strong>
      <span>{part.on}</span>
    </button>
  );
}

export default function Architecture() {
  const [selected, setSelected] = useState('api');
  const all: ArchPart[] = [...architecture.entry, ...architecture.brain, ...architecture.services];
  const part = all.find((p) => p.id === selected) ?? all[0];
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
