import { en } from './content/en';
import { mount } from './mount';

mount(en, () => import('./content/ru').then(({ ru }) => ru));
