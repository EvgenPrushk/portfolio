import type { Content } from '../content/types';
import type { Choice } from '../metrika';
import { External } from './ui';

type ConsentProps = { content: Content; autoFocus: boolean; onAnswer: (choice: Choice) => void };

export function Consent({ content, autoFocus, onAnswer }: ConsentProps) {
  const { title, text, details, allow, decline } = content.consent;
  return (
    <section className="consent" aria-label={title}>
      <p>{text}</p>
      <External className="link" href={details.href}>
        {details.label}
      </External>
      <div className="buttons">
        <button className="button" type="button" autoFocus={autoFocus} onClick={() => onAnswer('yes')}>
          {allow}
        </button>
        <button className="button" type="button" onClick={() => onAnswer('no')}>
          {decline}
        </button>
      </div>
    </section>
  );
}
