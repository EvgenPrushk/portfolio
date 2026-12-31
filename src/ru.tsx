import { ru } from './content/ru';
import { mount } from './mount';

mount(ru, () => import('./content/en').then(({ en }) => en));
