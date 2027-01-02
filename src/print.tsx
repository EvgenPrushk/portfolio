import { renderToStaticMarkup } from 'react-dom/server';
import { cvs, type CvText } from './content/cv';
import { articles, cases, email, imageFile, isCase, isWebsite, links, shareImage, type Case, type TextInfo } from './content/shared';
import type { Content } from './content/types';

function Cv({ cv, phone }: { cv: CvText; phone?: string }) {
  const { content, titles } = cv;
  const contacts = [
    ...(phone ? [[phone, `tel:${phone.replace(/[^+\d]/g, '')}`]] : []),
    [email, `mailto:${email}`],
    ['t.me/angelmaximalist', links.telegram],
    ['reactnative.by', `https://reactnative.by${content.home}`],
    ['linkedin.com/in/evgen-prushak-631025a0', links.linkedin],
  ];
  return (
    <main>
      <header>
        <div>
          <h1>{content.name}</h1>
          <p className="role">{content.role}</p>
          <p className="contacts">
            {contacts.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <span>{cv.city}</span>
            <span>{content.terms}</span>
          </p>
        </div>
        <img src={imageFile('portrait')} alt={content.about.photoAlt} />
      </header>
      <section>
        <h2>{titles.summary}</h2>
        <p>{cv.summary}</p>
      </section>
      <section>
        <h2>{titles.jobs}</h2>
        {cv.jobs.map((job) => (
          <article key={job.name}>
            <h3>
              {[cv.position, job.name, job.place].filter(Boolean).join(', ')} <span>{job.dates}</span>
            </h3>
            <ul>
              {job.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
            {job.stack && <p className="stack">{job.stack}</p>}
          </article>
        ))}
      </section>
      <section>
        <h2>{titles.otherProjects}</h2>
        <ul>
          {cv.otherProjects.map((project, index) => (
            <li key={index}>{project}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{titles.skills}</h2>
        <dl>
          {cv.skills.map(([group, list]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="last">
        <section>
          <h2>{titles.education}</h2>
          <p>
            {cv.education.school}. {cv.education.degree}
          </p>
        </section>
        <section>
          <h2>{titles.languages}</h2>
          <p>{cv.languages}</p>
        </section>
      </div>
    </main>
  );
}

function ShareCard({ content, page }: { content: Content; page?: Case | TextInfo }) {
  const isText = page && !isCase(page);
  const shots = page ? (isCase(page) ? page.shareShots : []) : (['dropp-home', 'bk-club'] as const);
  return (
    <main className={isText ? 'text' : undefined}>
      <div>
        <h1>{page ? (isCase(page) ? page.name : content.texts[page.id].title) : content.name}</h1>
        {!isText && <p className="role">{page ? content.cases[page.id].kind : content.role}</p>}
        <p className="site">{page ? `${content.name}, reactnative.by` : 'reactnative.by'}</p>
      </div>
      {shots.map((image) => (
        <img key={image} className={isWebsite(image) ? 'website' : undefined} src={imageFile(image)} alt="" />
      ))}
    </main>
  );
}

const page = (content: Content, kind: 'cv' | 'share', body: string) => `<!DOCTYPE html>
<html lang="${content.lang}">
  <head>
    <meta charset="UTF-8">
    <title>${content.name}: ${content.role.replaceAll('\u00a0', ' ')}, CV</title>
    <link rel="stylesheet" href="/${kind}.css">
  </head>
  <body>${body}</body>
</html>`;

export const documents = (phone?: string) =>
  cvs.flatMap((cv) => {
    const { content } = cv;
    return [
      { kind: 'cv', file: content.cv.slice(1), html: page(content, 'cv', renderToStaticMarkup(<Cv cv={cv} phone={phone} />)) },
      ...[undefined, ...cases, ...articles].map((item) => ({
        kind: 'share',
        file: shareImage(content, item).slice(1),
        html: page(content, 'share', renderToStaticMarkup(<ShareCard content={content} page={item} />)),
      })),
    ];
  });
