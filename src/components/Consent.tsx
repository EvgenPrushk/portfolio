import { useEffect, useRef, useState } from 'react';
import { cookieText, pagePath } from '../content/shared';
import type { Content } from '../content/types';
import type { Choice } from '../metrika';

type ConsentProps = { content: Content; isFirst: boolean; onAnswer: (choice: Choice) => void; onClose: () => void };

export function Consent({ content, isFirst, onAnswer, onClose }: ConsentProps) {
  const { title, text, details, allow, decline } = content.consent;
  const box = useRef<HTMLElement>(null);
  const [isWaiting, setIsWaiting] = useState(isFirst);

  useEffect(() => {
    if (!isFirst) return;
    const check = () => {
      const mainButton = document.querySelector('.hero .button--primary')?.getBoundingClientRect();
      const { top, left } = box.current!.getBoundingClientRect();
      setIsWaiting(mainButton !== undefined && mainButton.bottom > top && mainButton.right > left);
    };
    check();
    addEventListener('scroll', check, { passive: true });
    addEventListener('resize', check);
    return () => {
      removeEventListener('scroll', check);
      removeEventListener('resize', check);
    };
  }, [isFirst]);

  return (
    <section
      className={isWaiting ? 'consent consent--waiting' : 'consent'}
      ref={box}
      aria-label={title}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose();
      }}
    >
      <p>
        {text} <a href={pagePath(content.home, cookieText.id)}>{details}</a>
      </p>
      <div className="buttons">
        <button className="button" type="button" autoFocus={!isFirst} onClick={() => onAnswer('yes')}>
          {allow}
        </button>
        <button className="button" type="button" onClick={() => onAnswer('no')}>
          {decline}
        </button>
      </div>
    </section>
  );
}
