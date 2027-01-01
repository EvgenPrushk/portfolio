const counter = 116743359;
const storageKey = 'metrika';

export type Choice = 'yes' | 'no';

declare global {
  interface Window {
    ym?: { (...call: unknown[]): void; a: unknown[][]; l: number };
  }
}

export function savedChoice() {
  try {
    return localStorage.getItem(storageKey) as Choice | null;
  } catch {
    return 'no';
  }
}

export function countPage() {
  window.ym?.(counter, 'hit', location.href, { title: document.title });
}

export function startMetrika() {
  if (window.ym) return;
  const calls: unknown[][] = [];
  window.ym = Object.assign(
    (...call: unknown[]) => {
      calls.push(call);
    },
    { a: calls, l: Date.now() },
  );
  window.ym(counter, 'init', { defer: true, clickmap: false, trackLinks: true, accurateTrackBounce: true });
  countPage();
  const script = document.createElement('script');
  script.src = 'https://mc.yandex.ru/metrika/tag.js';
  document.head.append(script);
}

function stopMetrika() {
  window.ym!(counter, 'destruct');
  for (const [name] of document.cookie.split('; ').map((cookie) => cookie.split('='))) {
    if (name.startsWith('_ym')) document.cookie = `${name}=; domain=${location.hostname}; path=/; max-age=0`;
  }
  for (const name of Object.keys(localStorage)) if (name.startsWith('_ym')) localStorage.removeItem(name);
  location.reload();
}

export function saveChoice(choice: Choice) {
  localStorage.setItem(storageKey, choice);
  if (choice === 'yes') startMetrika();
  else if (window.ym) stopMetrika();
}
