'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '../icon';
import { logo } from './site-details';

const navigationLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/enseignements', label: 'Enseignements' },
  { href: '/livres', label: 'Livres' },
  { href: '/conferences', label: 'Conférences' },
  { href: '/ecole-des-lecteurs', label: 'École des Lecteurs' },
  { href: '/agenda', label: 'Agenda' },
  { href: '/medias', label: 'Médias' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;

      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="header">
      <div className="nav-wrap">
        <Link href="/" aria-label="Apôtre Paulin Mambwe — Accueil" onClick={closeMenu}>
          <Image {...logo} alt="Apôtre Paulin Mambwe" className="logo" priority />
        </Link>
        <button
          type="button"
          ref={menuButtonRef}
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? 'Fermer' : 'Menu'}</span>
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav
          id="navigation"
          className={menuOpen ? 'nav open' : 'nav'}
          aria-label="Navigation principale"
        >
          {navigationLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={closeMenu}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
