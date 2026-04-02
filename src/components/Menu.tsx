import { usePortalStore } from '../state/portalState';
import { useTranslation } from '../i18n/useTranslation';
import { Menu as SharedMenu } from '@gr8rs/shared';

export function Menu() {
  const t = useTranslation();
  const theme = usePortalStore((s) => s.theme);
  const language = usePortalStore((s) => s.language);
  const setTheme = usePortalStore((s) => s.setTheme);
  const setLanguage = usePortalStore((s) => s.setLanguage);

  return (
    <SharedMenu
      theme={theme}
      language={language}
      onThemeChange={setTheme}
      onLanguageChange={setLanguage}
      t={t}
      aboutText={t.aboutText}
    />
  );
}
