import type { Language } from '@gr8rs/shared';
import type { SharedTranslationStrings } from '@gr8rs/shared';

export interface TranslationStrings extends SharedTranslationStrings {
  portalTitle: string;
  tagline: string;
  playNow: string;
  ludoDescription: string;
  jigsawDescription: string;
  singingSandsDescription: string;
  popDescription: string;
  gyllenetimmenDescription: string;
  aboutText: string;
}

const en: TranslationStrings = {
  portalTitle: 'Greater Software',
  tagline: 'Free, open-source browser games',
  playNow: 'Play',
  ludoDescription: 'The classic board game for 2\u20134 players. Roll dice, race your pieces home!',
  jigsawDescription: 'Upload any image and solve it as a jigsaw puzzle.',
  singingSandsDescription: 'A story-driven whisky distillery simulator set on Islay.',
  popDescription: 'A puzzle game based on stack-based programming.',
  gyllenetimmenDescription: 'A real-time narrative game. You\u2019ve found a stranger\u2019s phone \u2014 read along as the pieces fall into place.',
  aboutText: 'Greater Software is a collection of simple, free browser games. Open source under GPL-3, with no ads, no tracking, and no data collection. Just games.',

  settings: 'Settings',
  theme: 'Theme',
  language: 'Language',
  fullscreen: 'Fullscreen',
  exitFullscreen: 'Exit Fullscreen',
  on: 'On',
  off: 'Off',
  about: 'About',
  themeClassic: 'Classic',
  themeDark: 'Dark',
  themeNeon: 'Neon',
};

const sv: TranslationStrings = {
  portalTitle: 'Greater Software',
  tagline: 'Gratis webbspel med \u00f6ppen k\u00e4llkod',
  playNow: 'Spela',
  ludoDescription: 'Det klassiska br\u00e4dspelet f\u00f6r 2\u20134 spelare. Sl\u00e5 t\u00e4rning och t\u00e4vla hem dina pj\u00e4ser!',
  jigsawDescription: 'Ladda upp en bild och l\u00e4gg den som pussel.',
  singingSandsDescription: 'En berättelsestyrd whiskydestillerisimulator på Islay.',
  popDescription: 'Ett pusselspel baserat på stackprogrammering.',
  gyllenetimmenDescription: 'Ett narrativt spel i realtid. Du har hittat en främlings telefon — läs med medan pusselbitarna faller på plats.',
  aboutText: 'Greater Software \u00e4r en samling enkla, gratis webbspel. \u00d6ppen k\u00e4llkod under GPL-3, utan reklam, sp\u00e5rning eller datainsamling. Bara spel.',

  settings: 'Inst\u00e4llningar',
  theme: 'Tema',
  language: 'Spr\u00e5k',
  fullscreen: 'Helsk\u00e4rm',
  exitFullscreen: 'St\u00e4ng helsk\u00e4rm',
  on: 'P\u00e5',
  off: 'Av',
  about: 'Om',
  themeClassic: 'Klassisk',
  themeDark: 'M\u00f6rk',
  themeNeon: 'Neon',
};

const es: TranslationStrings = {
  portalTitle: 'Greater Software',
  tagline: 'Juegos de navegador gratuitos y de c\u00f3digo abierto',
  playNow: 'Jugar',
  ludoDescription: 'El cl\u00e1sico juego de mesa para 2\u20134 jugadores. \u00a1Lanza los dados y lleva tus fichas a casa!',
  jigsawDescription: 'Sube cualquier imagen y resu\u00e9lvela como rompecabezas.',
  singingSandsDescription: 'Un simulador narrativo de destiler\u00eda de whisky ambientado en Islay.',
  popDescription: 'Un juego de puzles basado en programaci\u00f3n de pilas.',
  gyllenetimmenDescription: 'Un juego narrativo en tiempo real. Has encontrado el tel\u00e9fono de un desconocido: lee mientras las piezas encajan.',
  aboutText: 'Greater Software es una colecci\u00f3n de juegos de navegador sencillos y gratuitos. C\u00f3digo abierto bajo GPL-3, sin publicidad, sin rastreo y sin recogida de datos. Solo juegos.',

  settings: 'Ajustes',
  theme: 'Tema',
  language: 'Idioma',
  fullscreen: 'Pantalla completa',
  exitFullscreen: 'Salir de pantalla completa',
  on: 'S\u00ed',
  off: 'No',
  about: 'Acerca de',
  themeClassic: 'Cl\u00e1sico',
  themeDark: 'Oscuro',
  themeNeon: 'Ne\u00f3n',
};

const de: TranslationStrings = {
  portalTitle: 'Greater Software',
  tagline: 'Kostenlose Open-Source-Browserspiele',
  playNow: 'Spielen',
  ludoDescription: 'Das klassische Brettspiel f\u00fcr 2\u20134 Spieler. W\u00fcrfle und bringe deine Figuren ins Ziel!',
  jigsawDescription: 'Lade ein Bild hoch und l\u00f6se es als Puzzle.',
  singingSandsDescription: 'Ein storybasierter Whisky-Destillerie-Simulator auf Islay.',
  popDescription: 'Ein Knobelspiel basierend auf stackbasierter Programmierung.',
  gyllenetimmenDescription: 'Ein Echtzeit-Erz\u00e4hlspiel. Du hast das Handy einer fremden Person gefunden \u2013 lies mit, w\u00e4hrend sich die Teile zusammenf\u00fcgen.',
  aboutText: 'Greater Software ist eine Sammlung einfacher, kostenloser Browserspiele. Open Source unter GPL-3, ohne Werbung, ohne Tracking und ohne Datenerfassung. Einfach Spiele.',

  settings: 'Einstellungen',
  theme: 'Design',
  language: 'Sprache',
  fullscreen: 'Vollbild',
  exitFullscreen: 'Vollbild beenden',
  on: 'An',
  off: 'Aus',
  about: '\u00dcber',
  themeClassic: 'Klassisch',
  themeDark: 'Dunkel',
  themeNeon: 'Neon',
};

const fr: TranslationStrings = {
  portalTitle: 'Greater Software',
  tagline: 'Jeux de navigateur gratuits et open source',
  playNow: 'Jouer',
  ludoDescription: 'Le jeu de plateau classique pour 2\u20134 joueurs. Lancez les d\u00e9s et ramenez vos pions \u00e0 la maison\u00a0!',
  jigsawDescription: 'T\u00e9l\u00e9chargez une image et r\u00e9solvez-la en puzzle.',
  singingSandsDescription: 'Un simulateur narratif de distillerie de whisky sur l\u2019\u00eele d\u2019Islay.',
  popDescription: 'Un jeu de r\u00e9flexion bas\u00e9 sur la programmation par pile.',
  gyllenetimmenDescription: 'Un jeu narratif en temps r\u00e9el. Vous avez trouv\u00e9 le t\u00e9l\u00e9phone d\u2019un inconnu \u2014 lisez pendant que les pi\u00e8ces s\u2019assemblent.',
  aboutText: 'Greater Software est une collection de jeux de navigateur simples et gratuits. Code source ouvert sous GPL-3, sans publicit\u00e9, sans pistage et sans collecte de donn\u00e9es. Juste des jeux.',

  settings: 'Param\u00e8tres',
  theme: 'Th\u00e8me',
  language: 'Langue',
  fullscreen: 'Plein \u00e9cran',
  exitFullscreen: 'Quitter le plein \u00e9cran',
  on: 'Oui',
  off: 'Non',
  about: '\u00c0 propos',
  themeClassic: 'Classique',
  themeDark: 'Sombre',
  themeNeon: 'N\u00e9on',
};

export const translations: Record<Language, TranslationStrings> = {
  en,
  sv,
  es,
  de,
  fr,
};
