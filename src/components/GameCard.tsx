import './GameCard.css';

interface GameCardProps {
  title: string;
  description: string;
  href: string;
  playLabel: string;
  icon: string;
}

export function GameCard({ title, description, href, playLabel, icon }: GameCardProps) {
  return (
    <a className="game-card" href={href} rel="noopener">
      <div className="game-icon">{icon}</div>
      <h2 className="game-title">{title}</h2>
      <p className="game-description">{description}</p>
      <span className="game-play-btn">{playLabel}</span>
    </a>
  );
}
