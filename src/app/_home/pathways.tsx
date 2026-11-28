import Link from 'next/link';
import { Icon } from '@/components/icon';

const pathways = [
  {
    number: '01',
    label: 'Découvrir le ministère',
    subtitle: 'L’homme & sa vocation',
    href: '/a-propos',
  },
  {
    number: '02',
    label: 'Approfondir la Parole',
    subtitle: 'Les enseignements',
    href: '/enseignements',
  },
  {
    number: '03',
    label: 'Grandir dans la foi',
    subtitle: 'L’École des Lecteurs',
    href: '/ecole-des-lecteurs',
  },
];

export function Pathways() {
  return (
    <section className="pathways wrap" aria-label="Explorer le site">
      {pathways.map(({ href, number, label, subtitle }) => (
        <Link href={href} key={href}>
          <span className="path-number">{number}</span>
          <div>
            <span>{subtitle}</span>
            <h2>{label}</h2>
          </div>
          <span className="path-arrow" aria-hidden>
            <Icon name="arrow-up-right" />
          </span>
        </Link>
      ))}
    </section>
  );
}
