import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { casePath, cases, imageFile, isWebsite, links, type Case } from '../content/shared';
import type { Content, ImageId, Shot } from '../content/types';
import { CvButton, External, Figures, Icon, Picture, Rows, spaced } from './ui';

const sizes = {
  phone: '(min-width: 1328px) 372px, (min-width: 720px) 29vw, 74vw',
  website: '(min-width: 1328px) 1212px, 92vw',
};

function Zoom({ image, shot, content, onClose }: { image: ImageId; shot: Shot; content: Content; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!dialog.current!.open) dialog.current!.showModal();
  }, []);
  return (
    <dialog className="zoom" ref={dialog} aria-label={shot.alt} onClose={onClose} onClick={() => dialog.current!.close()}>
      <button className="button zoom__close" type="button">
        <Icon name="close" /> {content.close}
      </button>
      <span className={isWebsite(image) ? 'screen screen--website' : 'screen'}>
        <Picture image={image} alt={shot.alt} sizes={isWebsite(image) ? '100vw' : '(min-width: 720px) 62vh, 100vw'} />
      </span>
    </dialog>
  );
}

function Gallery({ project, content }: { project: Case; content: Content }) {
  const [zoomed, setZoomed] = useState<ImageId>();
  const { shots, shotsNote } = content.cases[project.id];
  const open = (event: MouseEvent, image: ImageId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setZoomed(image);
  };
  const figures = (wanted: boolean) =>
    project.shots.map((image, index) =>
      isWebsite(image) === wanted ? (
        <figure key={image}>
          <a className="shot" href={imageFile(image)} onClick={(event) => open(event, image)}>
            <span className={wanted ? 'screen screen--website' : 'screen'}>
              <Picture
                image={image}
                alt={shots[index].alt}
                sizes={wanted ? sizes.website : sizes.phone}
                loading={index === 0 ? undefined : 'lazy'}
                fetchPriority={index === 0 ? 'high' : undefined}
              />
            </span>
            <span className="shot__zoom">
              <Icon name="zoom" />
              <span className="visually-hidden">{content.zoom}</span>
            </span>
          </a>
          <figcaption>{shots[index].caption}</figcaption>
        </figure>
      ) : null,
    );
  const phones = project.shots.some((image) => !isWebsite(image));
  const websites = project.shots.some(isWebsite);
  return (
    <div className="gallery">
      {phones && <div className="gallery__phones">{figures(false)}</div>}
      {websites && <div className="gallery__websites">{figures(true)}</div>}
      <p className="note">{shotsNote}</p>
      {zoomed && (
        <Zoom
          image={zoomed}
          shot={shots[project.shots.indexOf(zoomed)]}
          content={content}
          onClose={() => setZoomed(undefined)}
        />
      )}
    </div>
  );
}

export function CasePage({ project, content }: { project: Case; content: Content }) {
  const text = content.cases[project.id];
  const next = cases[(cases.indexOf(project) + 1) % cases.length];
  return (
    <article className="case wrap" aria-labelledby="title">
      <a className="link case__back" href={`${content.home}#portfolio`}>
        <Icon name="back" /> {content.allCases}
      </a>
      <h1 id="title">
        {project.name} <span>{text.kind}</span>
      </h1>
      <div className="case__intro">
        <div>
          <p className="lead">{text.lead}</p>
          <p className="links">
            {spaced(
              project.links.map(({ href, label }) => (
                <External key={href} className="link" href={href}>
                  {label ?? text.archive}
                </External>
              )),
            )}
          </p>
        </div>
        <Rows rows={text.facts} />
      </div>
      <Gallery project={project} content={content} />
      {text.stories.map((story, index) => (
        <section key={index} className="split story">
          <h2>{story.title}</h2>
          <div>
            <p className="story__text">{story.text}</p>
            {story.figures && <Figures figures={story.figures} />}
            {story.note && <p className="note">{story.note}</p>}
          </div>
        </section>
      ))}
      <section className="split story">
        <h2>{content.stack}</h2>
        <p className="story__text">{project.stack}</p>
      </section>
      <div className="case__end">
        <div className="buttons">
          <External className="button button--primary" href={links.telegram}>
            {content.telegramLink}
          </External>{' '}
          <CvButton content={content} />
        </div>
        <a className="link" href={casePath(content.home, next.id)}>
          {content.nextCase} {next.name} <Icon name="next" />
        </a>
      </div>
    </article>
  );
}
