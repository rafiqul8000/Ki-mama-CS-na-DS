import type { DegreeType, InterestKey } from '../data/majors';
import { DEFAULT_INTERESTS, type WizardPreferences } from './scoring';

export function encodePrefsToQuery(prefs: WizardPreferences): string {
  const params = new URLSearchParams();
  params.set('deg', prefs.degree);
  params.set('pri', prefs.priority);
  if (prefs.networkMajorIds.length > 0) {
    params.set('net', prefs.networkMajorIds.join(','));
  }
  const intStr = (Object.keys(DEFAULT_INTERESTS) as InterestKey[])
    .map((k) => `${k}:${prefs.interests[k] ?? 0}`)
    .join(',');
  params.set('int', intStr);
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

export function decodePrefsFromQuery(): WizardPreferences | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const deg = params.get('deg') as DegreeType | null;
    const pri = params.get('pri') as WizardPreferences['priority'] | null;
    const intRaw = params.get('int');
    if (!deg || !intRaw) return null;

    const interests = { ...DEFAULT_INTERESTS };
    for (const pair of intRaw.split(',')) {
      const [k, v] = pair.split(':');
      if (k in interests) {
        const num = Number(v);
        if (!Number.isNaN(num)) {
          interests[k as InterestKey] = Math.min(10, Math.max(0, num));
        }
      }
    }

    const netRaw = params.get('net');
    const networkMajorIds = netRaw ? netRaw.split(',').filter(Boolean) : [];

    return {
      degree: deg,
      priority: pri ?? 'balanced',
      interests,
      networkMajorIds,
    };
  } catch {
    return null;
  }
}
