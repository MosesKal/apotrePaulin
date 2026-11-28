import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { SiteIntro } from '@/components/site/site-intro';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Apôtre Paulin Mambwe | La Parole au cœur de la vie', template: '%s | Paulin Mambwe' },
  description: 'Ministère de l’Apôtre Paulin Mambwe, pasteur et visionnaire du Camp de Jésus-Christ Bel-Air Fizi. Enseignements et conférences de l’École des Lecteurs de la Bible.',
  icons: {
    icon: [{ url: '/favicon.png?v=3', type: 'image/png', sizes: '1254x1254' }],
    shortcut: '/favicon.png?v=3',
    apple: [{ url: '/favicon.png?v=3', sizes: '1254x1254' }],
  },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <SiteIntro />
        <a className="skip" href="#contenu">Aller au contenu</a>
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
