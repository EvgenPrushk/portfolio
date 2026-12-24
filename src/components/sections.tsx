import { Fragment } from 'react';
import { email, links, projects, skills } from '../content/shared';
import type { Content, ProjectId } from '../content/types';
import { LanguageLink } from './Header';
import { CvButton } from './Hero';
import { External, Rows, Section, spaced } from './ui';

const projectName = (id: ProjectId) => projects.find((project) => project.id === id)!.name;

export function Results({ content }: { content: Content }) {
  const { title, list, totals } = content.results;
  return (
    <Section id="results" title={title}>
      <ul className="results__list">
        {list.map(([number, what, project]) => (
          <li key={number}>
            <strong className="results__number">{number}</strong> <span className="results__what">{what}</span>{' '}
            <a className="link" href={`#${project}`}>
              {projectName(project)}
            </a>
          </li>
        ))}
      </ul>
      <p className="results__totals">
        {spaced(
          totals.map(([number, what]) => (
            <span key={what}>
              <strong>{number}</strong> {what}
            </span>
          )),
        )}
      </p>
    </Section>
  );
}

export function Skills({ content }: { content: Content }) {
  return (
    <Section id="skills" title={content.sections.skills}>
      <ul className="skills__list">
        {skills.map(({ id, tech, usedIn }, index) => (
          <li key={id} className={index === 0 ? 'skills__main' : undefined}>
            <h3>{content.skills[id].title}</h3>
            <p className={index === 0 ? 'skills__tech' : undefined}>{tech ?? content.skills[id].tech}</p>
            {usedIn.length > 0 && (
              <p className="skills__used">
                {content.usedIn}{' '}
                {usedIn.map((project, position) => (
                  <Fragment key={project}>
                    {position > 0 && ', '}
                    <a href={`#${project}`}>
                      {content.projects[project].mention ?? projectName(project).replace(' ', '\u00a0')}
                    </a>
                  </Fragment>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Approach({ content }: { content: Content }) {
  return (
    <Section id="approach" title={content.approach.title}>
      <div className="approach__list">
        {content.approach.list.map(([title, text], index) => (
          <div key={index}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function About({ content }: { content: Content }) {
  const { photoAlt, text, facts, jobs } = content.about;
  return (
    <Section id="about" title={content.sections.about}>
      <div className="about__grid">
        <div>
          <div className="about__photo">
            <picture>
              <source
                type="image/avif"
                srcSet="/images/portrait-320.avif 320w, /images/portrait-640.avif 640w"
                sizes="320px"
              />
              <img src="/images/portrait-640.webp" width={640} height={640} loading="lazy" alt={photoAlt} />
            </picture>
          </div>
          <p className="about__text">{text}</p>
          <Rows className="facts" rows={facts} />
        </div>
        <ol className="jobs">
          {jobs.map((job) => (
            <li key={job.name}>
              <p className="jobs__dates">{job.dates}</p>
              <div>
                <h3>{job.name}</h3>
                <p className="jobs__place">{job.place}</p>
                <p>{job.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function Contacts({ content }: { content: Content }) {
  return (
    <Section id="contacts" title={content.sections.contacts}>
      <p className="section__note">{content.contactsNote}</p>
      <a className="contacts__email" href={`mailto:${email}`}>
        {email}
      </a>
      <div className="contacts__buttons">
        <External className="button button--primary" href={links.telegram}>
          Telegram
        </External>{' '}
        <External className="button" href={links.linkedin}>
          LinkedIn
        </External>{' '}
        <External className="button" href={links.github}>
          GitHub
        </External>{' '}
        <CvButton content={content} />
      </div>
    </Section>
  );
}

export function Footer({ content }: { content: Content }) {
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <p>© {content.name}</p>
        <p className="footer__links">
          <External href={links.instagram}>Instagram</External> <LanguageLink content={content} />
        </p>
      </div>
    </footer>
  );
}
