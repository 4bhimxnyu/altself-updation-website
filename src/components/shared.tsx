import type { ReactNode } from 'react';
import Link from 'next/link';
import { fromYou, next, pages } from '../data/content';

export function PageHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="page-head">
      <h1>{title}</h1>
      <p>{children}</p>
    </section>
  );
}

export function PairList({
  items,
  ordered = false,
  className = 'plain-list',
}: {
  items: string[][];
  ordered?: boolean;
  className?: string;
}) {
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

export function PageCards() {
  return (
    <section className="section">
      <div className="section-head">
        <h2>Look closer</h2>
      </div>
      <ul className="page-cards">
        {pages.map((p) => (
          <li key={p.to}>
            <Link href={p.to}>
              <strong>{p.name}</strong>
              <span>{p.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function NextAndFromYou() {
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
