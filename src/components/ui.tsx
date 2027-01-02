import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { Link } from 'react-router';
import { imageFile, images, type TextInfo } from '../content/shared';
import type { Contact, Content, Figure, ImageId, Row } from '../content/types';

const icons = {
  out: <path d="M7 17 17 7M9 7h8v8" />,
  next: <path d="M5 12h14M13 6l6 6-6 6" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  zoom: <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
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

export function External({ children, ...props }: ComponentProps<'a'>) {
  return (
    <a target="_blank" rel="noopener" {...props}>
      {children} <Icon name="out" />
    </a>
  );
}

export function ContactLink({ contact, className }: { contact: Contact; className: string }) {
  const { href, label } = contact;
  if (href.startsWith('http')) {
    return (
      <External className={className} href={href}>
        {label}
      </External>
    );
  }
  return (
    <a className={className} href={href}>
      {label}
    </a>
  );
}

export function CvButton({ content, className = 'button' }: { content: Content; className?: string }) {
  return (
    <External className={className} href={content.cv} aria-label={content.cvLabel}>
      CV
    </External>
  );
}

export function LanguageLink({ content, page, className }: { content: Content; page: string; className?: string }) {
  const { home, lang, name } = content.other;
  return (
    <Link className={className} to={home + page} hrefLang={lang} lang={lang}>
      {name}
    </Link>
  );
}

export function TextDate({ page, content }: { page: TextInfo; content: Content }) {
  const format = new Intl.DateTimeFormat(content.lang === 'en' ? 'en-GB' : 'ru', { dateStyle: 'long', timeZone: 'UTC' });
  return (
    <time dateTime={page.date} suppressHydrationWarning>
      {format.format(new Date(page.date))}
    </time>
  );
}

type SectionProps = { id: string; tab: string; title: ReactNode; children: ReactNode };

export function Section({ id, tab, title, children }: SectionProps) {
  return (
    <section className="section wrap" id={id} data-tab={tab} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

export function Rows({ rows }: { rows: Row[] }) {
  return (
    <dl className="facts">
      {rows.map(([term, text], index) => (
        <div key={index}>
          <dt>{term}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Figures({ figures }: { figures: Figure[] }) {
  return (
    <ul className="figures">
      {figures.map(([value, text]) => (
        <li key={value}>
          <strong>{value}</strong> <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

type PictureProps = Pick<ComponentProps<'img'>, 'alt' | 'fetchPriority' | 'loading'> & { image: ImageId; sizes: string };

export function Picture({ image, sizes, ...img }: PictureProps) {
  const { folder, widths, height } = images[image];
  const sources = widths.map((width) => `/images/${folder}${image}-${width}.avif ${width}w`).join(', ');
  return (
    <picture>
      <source type="image/avif" srcSet={sources} sizes={sizes} />
      <img src={imageFile(image)} width={widths.at(-1)} height={height} {...img} />
    </picture>
  );
}

export function spaced(items: ReactElement[]): ReactNode[] {
  return items.flatMap((item, index) => (index > 0 ? [' ', item] : [item]));
}
