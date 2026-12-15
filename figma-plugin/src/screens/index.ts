// ─────────────────────────────────────────────────────────────────────────────
// Screen registry — every screen is declared once as (key, page, title, build).
// The Figma plugin iterates this list on the target page; the preview harness
// renders the same list to HTML/PNG.
// ─────────────────────────────────────────────────────────────────────────────
import type { VNode } from '../core/vdom';
import type { ComponentRegistry } from '../core/components';

export interface ScreenDef {
  key: string;
  page: string; // '01', '02', ...
  title: string;
  width: number;
  height?: number;
  bg?: string;
  dir?: 'rtl' | 'ltr';
  /** link targets handled by prototype wiring */
  build: (reg: ComponentRegistry) => VNode;
}

import { publicHome } from './public-home';
import { designSystemScreens } from './design-system';
import { authScreens } from './auth';
import { onboardingScreens } from './onboarding';
import { studentScreens } from './student-app';
import { detailsScreens } from './scholarship-details';
import { adminScreens } from './admin';
import { responsiveScreens } from './responsive';
import { prototypeScreens } from './prototype';

export const screenRegistry: ScreenDef[] = [
  ...designSystemScreens(),
  ...publicHome(),
  ...authScreens(),
  ...onboardingScreens(),
  ...studentScreens(),
  ...detailsScreens(),
  ...adminScreens(),
  ...responsiveScreens(),
  ...prototypeScreens(),
];
