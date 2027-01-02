import type { ComponentType } from 'react';
import type { Content, TextId } from './content/types';

export type Texts = Record<`${Content['lang']}/${TextId}`, ComponentType>;
