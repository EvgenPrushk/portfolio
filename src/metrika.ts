import { cookieText } from './content/shared';

const counter = 116743359;
const storageKey = 'metrika';
const year = 365 * 24 * 60 * 60 * 1000;

export type Choice = 'yes' | 'no';

declare global {
  interface Window {
    ym?: { (...call: unknown[]): void; a: unknown[][]; l: number };
  }
}

let isCounting = false;

export function savedChoice() {
  try {
    const [choice, time] = (localStorage.getItem(storageKey) ?? '').split(' ');
    return Number(time) > Math.max(Date.parse(cookieText.date), Date.now() - year) ? (choice as Choice) : null;
  } catch {
    return 'no';
  }
}

export function countPage() {
  if (isCounting) window.ym!(counter, 'hit', location.href, { title: document.title });
}

export function startMetrika() {
  if (isCounting) return;
  isCounting = true;
  if (!window.ym) {
    const calls: unknown[][] = [];
    window.ym = Object.assign(
      (...call: unknown[]) => {
        calls.push(call);
      },
      { a: calls, l: Date.now() },
    );
    const script = document.createElement('script');
    script.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.append(script);
  }
  window.ym(counter, 'init', { defer: true, clickmap: false, trackLinks: true, accurateTrackBounce: true });
  countPage();
}

function stopMetrika() {
  isCounting = false;
  if (window.ym) {
    window.ym.a.length = 0;
    window.ym(counter, 'destruct');
  }
  for (const [name] of document.cookie.split('; ').map((cookie) => cookie.split('='))) {
    if (name.startsWith('_ym')) document.cookie = `${name}=; domain=${location.hostname}; path=/; max-age=0`;
  }
  for (const name of Object.keys(localStorage)) if (name.startsWith('_ym')) localStorage.removeItem(name);
}

export function saveChoice(choice: Choice) {
  localStorage.setItem(storageKey, `${choice} ${Date.now()}`);
  if (choice === 'yes') startMetrika();
  else stopMetrika();
}
