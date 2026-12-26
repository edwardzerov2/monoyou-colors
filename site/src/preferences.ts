export type Mode = 'helius' | 'luna';
export type Language = 'pt-BR' | 'en' | 'es';
export const dailyPalettes = ['cobalt', 'amethyst', 'rose', 'crimson', 'copper', 'amber', 'pine', 'lagoon', 'slate'];
export function timeDefaults(date = new Date()) {
  const minutes = date.getHours() * 60 + date.getMinutes();
  return { mode: (minutes >= 360 && minutes < 1080 ? 'helius' : 'luna') as Mode,
    palette: dailyPalettes[Math.floor(minutes / 160)] };
}
export function detectLanguage(languages: readonly string[]): Language {
  for (const language of languages) {
    const base = language.toLowerCase().split('-')[0];
    if (base === 'pt') return 'pt-BR';
    if (base === 'en') return 'en';
    if (base === 'es') return 'es';
  }
  return 'en';
}
export function readPreference(key: string) {
  try { return localStorage.getItem('monoyou-' + key); } catch { return null; }
}
export function savePreference(key: string, value: string | null) {
  try { if (value === null) localStorage.removeItem('monoyou-' + key); else localStorage.setItem('monoyou-' + key, value); } catch { /* The interface remains usable without storage. */ }
}
