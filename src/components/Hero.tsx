import { links, projects } from '../content/shared';
import type { Content } from '../content/types';
import { External, Icon, Screen, spaced } from './ui';

const sizes = '(min-width: 1328px) 392px, (min-width: 720px) 31vw, min(68vw, 300px)';

export function CvButton({ content }: { content: Content }) {
  return (
    <a className="button" href={links.cv} download>
      {content.cvButton} <Icon name="down" />
    </a>
  );
}

function Tiles({ content }: { content: Content }) {
  return (
    <div className="tiles">
      {spaced(
        projects.flatMap(({ id, name, tile }) => {
          const text = content.projects[id].tile;
          if (!tile || !text) return [];
          return (
            <a key={id} className="tile" href={`#${id}`}>
              <Screen name={tile} alt={text.alt} sizes={sizes} fetchPriority={id === projects[0].id ? 'high' : undefined} />{' '}
              <span className="tile__name">{name}</span> <span className="tile__scale">{text.scale}</span>
            </a>
          );
        }),
      )}
    </div>
  );
}

export function Hero({ content }: { content: Content }) {
  return (
    <section className="hero wrap" aria-labelledby="title">
      <h1 id="title">
        {content.name} <span>{content.role}</span>
      </h1>
      <div className="hero__intro">
        <p className="hero__lead">{content.lead}</p>
        <div className="hero__actions">
          <div className="hero__buttons">
            <a className="button button--primary" href="#portfolio">
              {content.sections.portfolio}
            </a>{' '}
            <CvButton content={content} />
          </div>
          <div className="hero__links">
            <External className="link" href={links.telegram}>
              {content.telegramLink}
            </External>{' '}
            <External className="link" href={links.github}>
              GitHub
            </External>{' '}
            <External className="link" href={links.linkedin}>
              LinkedIn
            </External>
          </div>
        </div>
      </div>
      <Tiles content={content} />
    </section>
  );
}
