import { useThemeSync } from '@gr8rs/shared';
import { usePortalStore } from './state/portalState';
import { useTranslation } from './i18n/useTranslation';
import { Menu } from './components/Menu';
import { GameCard } from './components/GameCard';
import './App.css';

export function App() {
  const theme = usePortalStore((s) => s.theme);
  const t = useTranslation();

  useThemeSync(theme);

  return (
    <div className="app">
      <Menu />

      <header className="portal-header">
        <h1 className="portal-title">{t.portalTitle}</h1>
        <p className="portal-tagline">{t.tagline}</p>
      </header>

      <main className="game-grid">
        <GameCard
          title="Ludo"
          description={t.ludoDescription}
          href="https://ludo.r8.rs"
          playLabel={t.playNow}
          icon="&#x1F3B2;"
        />
        <GameCard
          title="Jigsaw"
          description={t.jigsawDescription}
          href="https://jigsaw.r8.rs"
          playLabel={t.playNow}
          icon="&#x1F9E9;"
        />
        <GameCard
          title="The Singing Sands"
          description={t.singingSandsDescription}
          href="https://the-singing-sands.r8.rs"
          playLabel={t.playNow}
          icon="&#x1F943;"
        />
        <GameCard
          title="Pop"
          description={t.popDescription}
          href="https://pop.r8.rs"
          playLabel={t.playNow}
          icon="&#x1F4DA;"
        />
        <GameCard
          title="Den Gyllene Timmen"
          description={t.gyllenetimmenDescription}
          href="https://den-gyllene-timmen.r8.rs"
          playLabel={t.playNow}
          icon="&#x1F4F1;"
        />
      </main>
    </div>
  );
}
