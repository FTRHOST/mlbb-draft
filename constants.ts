
import { Hero, Team, TeamSide, Sponsor } from './types';

export const HEROES: Hero[] = [
  { id: '1', name: 'Masha', image: 'https://static.wikia.nocookie.net/mobile-legends/images/1/14/Hero661-portrait.png', winrate: '52.4%', pickCount: '12x', role: ['Fighter'] },
  { id: '2', name: 'Miya', image: 'https://static.wikia.nocookie.net/mobile-legends/images/9/90/Hero011-portrait.png', winrate: '48.2%', pickCount: '8x', role: ['Marksman'] },
  { id: '3', name: 'Ling', image: 'https://static.wikia.nocookie.net/mobile-legends/images/c/c5/Hero841-portrait.png', winrate: '55.1%', pickCount: '15x', role: ['Assassin'] },
  { id: '4', name: 'Arlott', image: 'https://static.wikia.nocookie.net/mobile-legends/images/9/9e/Hero1191-portrait.png', winrate: '50.0%', pickCount: '22x', role: ['Fighter'] },
  { id: '5', name: 'Tigreal', image: 'https://static.wikia.nocookie.net/mobile-legends/images/3/36/Hero061-portrait.png', winrate: '45.8%', pickCount: '30x', role: ['Tank'] },
  { id: '6', name: 'Valentina', image: 'https://static.wikia.nocookie.net/mobile-legends/images/7/77/Hero1101-portrait.png', winrate: '58.3%', pickCount: '10x', role: ['Mage'] },
  { id: '7', name: 'Roger', image: 'https://static.wikia.nocookie.net/mobile-legends/images/2/29/Hero221-portrait.png', winrate: '51.2%', pickCount: '18x', role: ['Fighter'] },
  { id: '8', name: 'Phoveus', image: 'https://static.wikia.nocookie.net/mobile-legends/images/9/9c/Hero1061-portrait.png', winrate: '44.4%', pickCount: '5x', role: ['Fighter'] },
  { id: '9', name: 'Minotaur', image: 'https://static.wikia.nocookie.net/mobile-legends/images/b/be/Hero151-portrait.png', winrate: '60.0%', pickCount: '25x', role: ['Tank'] },
  { id: '10', name: 'Claude', image: 'https://static.wikia.nocookie.net/mobile-legends/images/2/22/Hero611-portrait.png', winrate: '49.9%', pickCount: '14x', role: ['Marksman'] },
];

export const TEAM_LEFT: Team = {
  name: 'TEAM LIQUID ID',
  logo: 'https://logo.clearbit.com/teamliquid.com',
  coach: 'SAINT DE LUCAS',
  side: TeamSide.LEFT,
  players: [
    { id: 'l1', name: 'YEHEZKIEL', role: 'Mid' },
    { id: 'l2', name: 'FANNY', role: 'Jungler' },
    { id: 'l3', name: 'AERONN SHIKII', role: 'Gold' },
    { id: 'l4', name: 'ARAN', role: 'EXP' },
    { id: 'l5', name: 'WIDJANARKO', role: 'Roam' },
  ]
};

export const TEAM_RIGHT: Team = {
  name: 'REVENGE TEAM',
  logo: 'https://logo.clearbit.com/riotgames.com',
  coach: 'FLY SOLO',
  side: TeamSide.RIGHT,
  players: [
    { id: 'r1', name: 'ZAUREGOIST', role: 'Mid' },
    { id: 'r2', name: 'BADKOT', role: 'Jungler' },
    { id: 'r3', name: 'BOBER', role: 'Gold' },
    { id: 'r4', name: 'PLUTO', role: 'EXP' },
    { id: 'r5', name: 'SUPEREGORKA', role: 'Roam' },
  ]
};

export const SPONSORS: Sponsor[] = [
  { id: 's1', name: 'Realme', logo: 'https://logo.clearbit.com/realme.com', isPrimary: true },
  { id: 's2', name: 'Visa', logo: 'https://logo.clearbit.com/visa.com' },
  { id: 's3', name: 'GoPay', logo: 'https://logo.clearbit.com/gojek.com' },
  { id: 's4', name: 'Secretlab', logo: 'https://logo.clearbit.com/secretlab.co' },
  { id: 's5', name: 'Monster Energy', logo: 'https://logo.clearbit.com/monsterenergy.com' },
  { id: 's6', name: 'HyperX', logo: 'https://logo.clearbit.com/hyperx.com' },
];
