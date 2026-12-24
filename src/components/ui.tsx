import type { ComponentProps, ReactElement, ReactNode } from 'react';
import type { Row } from '../content/types';

const icons = {
  out: <path d="M7 17 17 7M9 7h8v8" />,
  down: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
  portfolio: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.5" />
      <path d="M11 18h2" />
    </>
  ),
  skills: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />,
  about: (
    <>
      <rect x="3" y="8" width="18" height="12" rx="2.5" />
      <path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  contacts: (
    <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-5 4v-4.05A2.5 2.5 0 0 1 4 13.5z" />
  ),
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

/** A link to another site. */
export function External(props: ComponentProps<'a'>) {
  return <a target="_blank" rel="noopener" {...props} />;
}

export function Section({ id, title, children }: { id: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className="section wrap" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

export function Rows({ className, rows }: { className: string; rows: Row[] }) {
  return (
    <dl className={className}>
      {rows.map(([term, text], index) => (
        <div key={index}>
          <dt>{term}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

type ScreenProps = Pick<ComponentProps<'img'>, 'fetchPriority' | 'loading'> & {
  /** File name in public/images/work, without the size. */
  name: string;
  alt: string;
  sizes: string;
  wide?: boolean;
};

export function Screen({ name, sizes, wide, ...img }: ScreenProps) {
  const file = `/images/work/${name}`;
  const widths = wide ? [720, 1440] : [400, 600, 800];
  const [width, height] = wide ? [1440, 900] : [800, 1000];
  return (
    <span className="screen">
      <picture>
        <source type="image/avif" srcSet={widths.map((w) => `${file}-${w}.avif ${w}w`).join(', ')} sizes={sizes} />
        <img src={`${file}-${width}.webp`} width={width} height={height} {...img} />
      </picture>
    </span>
  );
}

/** Puts spaces between neighbouring links. Without them, search engines may read the labels as one word. */
export function spaced(items: ReactElement[]): ReactNode[] {
  return items.flatMap((item, index) => (index > 0 ? [' ', item] : [item]));
}
