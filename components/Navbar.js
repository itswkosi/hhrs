'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { DISCOVERY_CALL_HREF } from '../lib/links';

const links = [
  ['Home', '/'], ['Services', '/services'], ['About', '/about'],
  ['Research Needs Navigator', '/research-needs-navigator'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="nav-wrap">
      <nav className="navbar container" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="HHRS home">
          <Image src="/logo/hhrslogo.jpeg" alt="Hephzibah Health Research Solutions" width={170} height={82} priority />
        </Link>
        <button className="menu-button" type="button" aria-label="Toggle navigation menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={pathname === href ? 'nav-active' : ''}
              aria-current={pathname === href ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link href={DISCOVERY_CALL_HREF} className="button button-burgundy nav-call" onClick={() => setOpen(false)}>Book a Call</Link>
        </div>
      </nav>
    </header>
  );
}
