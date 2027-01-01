import { Fragment } from 'react';
import { casePath, cases, email, isWebsite, links, skills, type Case } from '../content/shared';
import type { Content } from '../content/types';
import { CvButton, External, Figures, Icon, Picture, Rows, Section, spaced } from './ui';

const coverSizes = {
  phone: '(min-width: 1328px) 340px, (min-width: 720px) 28vw, 236px',
  website: '(min-width: 1328px) 980px, (min-width: 720px) 74vw, 560px',
};

function Hero({ content }: { content: Content }) {
  return (
    <section className="hero wrap" data-tab="" aria-labelledby="title">
      <h1 id="title">
        {content.name} <span>{content.role}</span>
      </h1>
      <p className="lead">{content.lead}</p>
      <div className="buttons">
        <External className="button button--primary" href={links.telegram}>
          {content.telegramLink}
        </External>{' '}
        <CvButton content={content} />
      </div>
      <p className="hero__links">
        <External className="link" href={links.linkedin}>
          LinkedIn
        </External>{' '}
        <a className="link" href={`mailto:${email}`}>
          {content.emailLink}
        </a>{' '}
        <span className="hero__place">{content.place}</span>
      </p>
    </section>
  );
}

function Card({ project, content, first }: { project: Case; content: Content; first: boolean }) {
  const { id, name, cover, shots } = project;
  const { kind, lead, result, shots: shotTexts } = content.cases[id];
  return (
    <article className="card" id={id} aria-labelledby={`${id}-title`}>
      <div className={`cover cover--${id}`}>
        {cover.map((image, index) => (
          <span key={image} className={isWebsite(image) ? 'screen screen--website' : 'screen'}>
            <Picture
              image={image}
              alt={shotTexts[shots.indexOf(image)].alt}
              sizes={isWebsite(image) ? coverSizes.website : coverSizes.phone}
              loading={first && index < 2 ? undefined : 'lazy'}
              fetchPriority={first && index === 0 ? 'high' : undefined}
            />
          </span>
        ))}
      </div>
      <div className="card__text">
        <h3 id={`${id}-title`}>
          {name} <span>{kind}</span>
        </h3>
        <div>
          <p className="card__lead">{lead}</p>
          <p className="card__result">{result}</p>
          <a className="link card__link" id={`${id}-link`} aria-labelledby={`${id}-link ${id}-title`} href={casePath(content.home, id)}>
            {content.readCase} <Icon name="next" />
          </a>
        </div>
      </div>
    </article>
  );
}

function About({ content }: { content: Content }) {
  const { photoAlt, text, facts, jobs } = content.about;
  return (
    <Section id="about" tab="about" title={content.sections.about}>
      <div className="split about">
        <div>
          <div className="about__photo">
            <Picture image="portrait" alt={photoAlt} sizes="125px" loading="lazy" />
          </div>
          <p className="about__text">{text}</p>
          <Rows rows={facts} />
        </div>
        <ol className="jobs">
          {jobs.map((job) => (
            <li key={job.name}>
              <p className="jobs__dates">{job.dates}</p>
              <div>
                <h3>{job.name}</h3>
                <p className="jobs__place">{job.place}</p>
                {job.text && <p>{job.text}</p>}
                {job.caseId && (
                  <p>
                    <a
                      className="link"
                      id={`${job.caseId}-job`}
                      aria-labelledby={`${job.caseId}-job ${job.caseId}-title`}
                      href={casePath(content.home, job.caseId)}
                    >
                      {content.readCase} <Icon name="next" />
                    </a>
                  </p>
                )}
                {job.products?.map((product) => (
                  <div key={product.id} className="product" id={product.id}>
                    <h4>{product.name}</h4>
                    <p>{product.text}</p>
                    {product.links.length > 0 && (
                      <p className="links">
                        {spaced(
                          product.links.map(({ href, label }) => (
                            <External key={href} className="link" href={href}>
                              {label}
                            </External>
                          )),
                        )}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

const caseName = (id: Case['id']) => cases.find((project) => project.id === id)!.name.replace(' ', '\u00a0');

function Skills({ content }: { content: Content }) {
  return (
    <Section id="skills" tab="skills" title={content.sections.skills}>
      <ul className="skills">
        {skills.map(({ id, tech, usedIn }) => (
          <li key={id}>
            <h3>{content.skills[id]}</h3>
            <p>{tech}</p>
            <p className="skills__used">
              {content.usedIn}{' '}
              {usedIn.map((project, position) => (
                <Fragment key={project}>
                  {position > 0 && ', '}
                  {project === 'easychamp' ? (
                    <a href="#easychamp">EasyChamp</a>
                  ) : (
                    <a href={casePath(content.home, project)}>{caseName(project)}</a>
                  )}
                </Fragment>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Site({ content }: { content: Content }) {
  const { title, text, figures, note, code } = content.site;
  return (
    <Section id="site" tab="skills" title={title}>
      <div className="story">
        <p className="story__text">{text}</p>
        <Figures figures={figures} />
        <p className="note">{note}</p>
        <p className="links">
          <External className="link" href={links.code}>
            {code}
          </External>
        </p>
      </div>
    </Section>
  );
}

function Contacts({ content }: { content: Content }) {
  return (
    <Section id="contacts" tab="contacts" title={content.sections.contacts}>
      <p className="contacts__note">{content.contactsNote}</p>
      <a className="contacts__email" href={`mailto:${email}`}>
        {email}
      </a>
      <div className="buttons buttons--even">
        <External className="button button--primary" href={links.telegram}>
          Telegram
        </External>{' '}
        <External className="button" href={links.linkedin}>
          LinkedIn
        </External>{' '}
        <External className="button" href={links.code}>
          GitHub
        </External>{' '}
        <CvButton content={content} />
      </div>
    </Section>
  );
}

export function Home({ content }: { content: Content }) {
  return (
    <>
      <Hero content={content} />
      <Section id="portfolio" tab="portfolio" title={content.sections.portfolio}>
        {cases.map((project, index) => (
          <Card key={project.id} project={project} content={content} first={index === 0} />
        ))}
      </Section>
      <About content={content} />
      <Skills content={content} />
      <Site content={content} />
      <Contacts content={content} />
    </>
  );
}
