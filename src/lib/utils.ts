import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAddress(address?: string | null): string {
  if (!address) return '';
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
}

export function generateRandomHash(length = 64): string {
  const chars = '0123456789abcdef';
  let result = '0x';
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

export function getRunicGlitchedText(text: string, glitchChance = 0.15): string {
  const runes = ['᚛', '᚜', 'ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ', 'ᛇ', 'ᛈ', 'ᛉ', 'ᛋ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ', 'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ', '∆', '⍟', '⌘', '⚡', '✦', '✧'];
  return text
    .split('')
    .map(char => {
      if (char === ' ' || char === '\n') return char;
      if (Math.random() < glitchChance) {
        return runes[Math.floor(Math.random() * runes.length)];
      }
      return char;
    })
    .join('');
}

export function getAstralPlanetaryHour(): { planet: string; sign: string; hour: string; phase: string } {
  const planets = ['Sun ☉', 'Moon ☽', 'Mars ♂', 'Mercury ☿', 'Jupiter ♃', 'Venus ♀', 'Saturn ♄'];
  const signs = ['Aries ♈', 'Taurus ♉', 'Gemini ♊', 'Cancer ♋', 'Leo ♌', 'Virgo ♍', 'Libra ♎', 'Scorpio ♏', 'Sagittarius ♐', 'Capricorn ♑', 'Aquarius ♒', 'Pisces ♓'];
  const phases = ['Waxing Gibbous 🌔', 'Full Astral Flame 🌕', 'Waning Crescent 🌘', 'Dark Void Moon 🌑', 'First Quarter 🌓'];

  const now = new Date();
  const dayIndex = now.getDay();
  const hourIndex = now.getHours() % planets.length;
  const signIndex = (dayIndex + hourIndex) % signs.length;
  const phaseIndex = (now.getDate() % phases.length);

  return {
    planet: planets[hourIndex],
    sign: signs[signIndex],
    hour: `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} CET`,
    phase: phases[phaseIndex],
  };
}
