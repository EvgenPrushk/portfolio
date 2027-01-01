import { renderToStaticMarkup } from 'react-dom/server';
import { cvs, type CvText } from './content/cv';
import { email, imageFile, links } from './content/shared';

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
              {job.name}, {job.place} <span>{job.dates}</span>
            </h3>
            <p className="position">{cv.position}</p>
            <ul>
              {job.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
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

function ShareCard({ cv }: { cv: CvText }) {
  const { content } = cv;
  return (
    <main>
      <div>
        <h1>{content.name}</h1>
        <p className="role">{content.role}</p>
        <p className="site">reactnative.by</p>
      </div>
      <img src={imageFile('dropp-home')} alt="" />
      <img src={imageFile('bk-club')} alt="" />
    </main>
  );
}

const page = (cv: CvText, kind: 'cv' | 'share', body: string) => `<!DOCTYPE html>
<html lang="${cv.content.lang}">
  <head>
    <meta charset="UTF-8">
    <title>${cv.content.name}: ${cv.content.role.replaceAll('\u00a0', ' ')}, CV</title>
    <link rel="stylesheet" href="/${kind}.css">
  </head>
  <body>${body}</body>
</html>`;

export const documents = (phone?: string) => cvs.flatMap((cv) => [
  { kind: 'cv', file: cv.content.cv.slice(1), html: page(cv, 'cv', renderToStaticMarkup(<Cv cv={cv} phone={phone} />)) },
  {
    kind: 'share',
    file: `images/og-${cv.content.lang}.jpg`,
    html: page(cv, 'share', renderToStaticMarkup(<ShareCard cv={cv} />)),
  },
]);
