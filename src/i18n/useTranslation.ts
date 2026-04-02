import { createUseTranslation } from '@gr8rs/shared';
import { translations } from './translations';
import type { TranslationStrings } from './translations';
import { usePortalStore } from '../state/portalState';

export const useTranslation: () => TranslationStrings = createUseTranslation(
  () => usePortalStore((s) => s.language),
  translations,
);
