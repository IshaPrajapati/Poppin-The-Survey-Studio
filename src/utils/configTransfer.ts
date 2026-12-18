import type { SurveyCampaignConfig } from '../types/survey';

const SESSION_CONFIG_KEY = 'poppin:pendingConfig';

function isValidConfig(parsed: unknown): parsed is SurveyCampaignConfig {
  if (typeof parsed !== 'object' || parsed === null) return false;
  const candidate = parsed as Partial<SurveyCampaignConfig>;
  return (
    Array.isArray(candidate.questions) &&
    candidate.questions.length > 0 &&
    typeof candidate.styling === 'object' &&
    candidate.styling !== null &&
    typeof candidate.thankYou === 'object' &&
    candidate.thankYou !== null
  );
}

/**
 * Saves the active hero campaign into sessionStorage so navigating to /app
 * can explicitly hydrate the builder cleanly without touching URL length limits.
 */
export function stashHeroConfigForBuilder(config: SurveyCampaignConfig): void {
  try {
    sessionStorage.setItem(SESSION_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage errors in constrained private-browsing environments.
  }
}

/**
 * Builds an /app path with an optional compact base64 #config= fragment when within URL budget.
 */
export function buildBuilderLinkWithConfig(config: SurveyCampaignConfig): string {
  try {
    const json = JSON.stringify(config);
    if (json.length > 6000) return '/app';
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    const encoded = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `/app#config=${encoded}`;
  } catch {
    return '/app';
  }
}

/**
 * Consumes a pending hero config from location hash (#config=) or sessionStorage once on load.
 */
export function consumePendingBuilderConfig(): SurveyCampaignConfig | null {
  try {
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#config=')) {
      const token = window.location.hash.slice('#config='.length);
      const padded = token.replace(/-/g, '+').replace(/_/g, '/');
      const binary = atob(padded);
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      sessionStorage.removeItem(SESSION_CONFIG_KEY);
      return isValidConfig(parsed) ? parsed : null;
    }

    const stashed = sessionStorage.getItem(SESSION_CONFIG_KEY);
    if (stashed) {
      sessionStorage.removeItem(SESSION_CONFIG_KEY);
      const parsed: unknown = JSON.parse(stashed);
      return isValidConfig(parsed) ? parsed : null;
    }
  } catch {
    return null;
  }
  return null;
}
