import type { ComponentType } from 'react';
import { articles, type TextInfo } from '../content/shared';
import type { Content } from '../content/types';
import { ContactLink, CvButton, Icon, TextDate } from './ui';

export function TextPage({ page, content, Body }: { page: TextInfo; content: Content; Body: ComponentType }) {
  const { title, description } = content.texts[page.id];
  const isArticle = articles.includes(page);
  return (
    <article className="text wrap" aria-labelledby="title">
      {isArticle && (
        <a className="link text__back" href={`${content.home}#articles`}>
          <Icon name="back" /> {content.articles}
        </a>
      )}
      <h1 id="title">{title}</h1>
      <p className="text__date">
        <TextDate page={page} content={content} />
      </p>
      <p className="lead">{description}</p>
      <div className="text__body">
        <Body />
      </div>
      {isArticle && (
        <div className="text__end">
          <p>{content.contactsNote}</p>
          <div className="buttons">
            <ContactLink className="button button--primary" contact={content.mainContact} /> <CvButton content={content} />
          </div>
        </div>
      )}
    </article>
  );
}
