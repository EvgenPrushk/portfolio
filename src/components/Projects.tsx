import { projects, type Project } from '../content/shared';
import type { Content, Row } from '../content/types';
import { External, Icon, Rows, Screen, Section, spaced } from './ui';

const sizes = '(min-width: 1328px) 382px, (min-width: 1000px) 29vw, 45vw';
const wideSizes = '(min-width: 1328px) 790px, (min-width: 1000px) 60vw, 92vw';

function Case({ project, content }: { project: Project; content: Content }) {
  const { id, name, links, screens, wide, stack } = project;
  const text = content.projects[id];
  const facts: Row[] = [
    [content.facts.company, text.company],
    [content.facts.period, text.period],
    [content.facts.industry, text.industry],
  ];
  if (text.scale) facts.push([content.facts.scale, text.scale]);

  return (
    <article className="case" id={id} aria-labelledby={`${id}-title`}>
      <div className="case__head">
        <h3 id={`${id}-title`}>
          {name} <span>{text.kind}</span>
        </h3>
        <Rows className="facts" rows={facts} />
        <p className="case__links">
          {spaced(
            links.map(({ href, label }) => (
              <External key={href} className="link" href={href}>
                {label ?? text.linkLabel}
                <Icon name="out" />
              </External>
            )),
          )}
        </p>
      </div>
      <div className="case__body">
        <p className="case__lead">{text.lead}</p>
        {screens.length > 0 && (
          <div className={wide ? 'screens screens--wide' : 'screens'}>
            {spaced(
              screens.map((screen, index) => (
                <Screen
                  key={screen}
                  name={screen}
                  alt={text.alts[index]}
                  sizes={wide ? wideSizes : sizes}
                  wide={wide}
                  loading="lazy"
                />
              )),
            )}
          </div>
        )}
        <div>
          <h4>{content.caseTitles.tasks}</h4>
          <Rows className="tasks" rows={text.tasks} />
        </div>
        {text.result && (
          <div>
            <h4>{content.caseTitles.result}</h4>
            <p className="case__result">{text.result}</p>
          </div>
        )}
        {stack && (
          <div>
            <h4>{content.caseTitles.stack}</h4>
            <p className="case__stack">{stack}</p>
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects({ content }: { content: Content }) {
  return (
    <Section id="portfolio" title={content.sections.portfolio}>
      <p className="section__note">{content.projectsNote}</p>
      {projects.map((project) => (
        <Case key={project.id} project={project} content={content} />
      ))}
    </Section>
  );
}
