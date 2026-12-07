'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { pages } from '../data/content';

export default function Nav() {
  const pathname = usePathname();
  const links = [{ to: '/', name: 'Home' }, ...pages];
  return (
    <header className="nav">
      <Link className="nav-mark" href="/" aria-label="AltSelf progress, home">
        <span className="mark" aria-hidden="true" />
        AltSelf
      </Link>
      <nav aria-label="Pages">
        {links.map((p) => {
          const active = p.to === '/' ? pathname === '/' : pathname.startsWith(p.to);
          return (
            <Link key={p.to} href={p.to} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined}>
              {p.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
