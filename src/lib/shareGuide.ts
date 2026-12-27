import type { CommunityGuide } from '../data/types';

export type ShareGuideResult = 'shared' | 'copied' | 'cancelled' | 'error';

export function getGuideShareUrl(guideId: string): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('build', guideId);
  return url.toString();
}

export function clearBuildQueryParam(): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (!url.searchParams.has('build')) return;
  url.searchParams.delete('build');
  window.history.replaceState({}, '', url.toString());
}

export async function copyGuideUrl(guideId: string): Promise<boolean> {
  const url = getGuideShareUrl(guideId);
  if (!url) return false;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // fall through to textarea fallback
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = url;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function shareGuide(
  guide: CommunityGuide,
  labels?: { armorLabel?: string; visageLabel?: string }
): Promise<ShareGuideResult> {
  const url = getGuideShareUrl(guide.id);
  const summaryLines = [
    `${guide.title} (${guide.characterName})`,
    `Arma: ${guide.weaponName}`,
    `Armadura: ${labels?.armorLabel || guide.armorSet}`,
    labels?.visageLabel || guide.visageSet || guide.visageCore
      ? `Visage: ${labels?.visageLabel || guide.visageSet || guide.visageCore}`
      : '',
    guide.buddyName ? `Pet: ${guide.buddyName}` : '',
  ].filter(Boolean);
  const text = summaryLines.join(' · ');

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: `${guide.title} — OutlandersBuilds`,
        text,
        url,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard copy if Web Share fails
    }
  }

  const copied = await copyGuideUrl(guide.id);
  return copied ? 'copied' : 'error';
}

export function getSiteShareUrl(): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  return url.toString();
}

async function copyText(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to textarea fallback
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function shareSite(): Promise<ShareGuideResult> {
  const url = getSiteShareUrl();
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: 'OutlandersBuilds — Builds de Monster Hunter Outlanders',
        text: 'Confira builds reais, armas, armaduras, Visages, Pets e Percepções de Monster Hunter Outlanders em português.',
        url,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard copy if Web Share fails
    }
  }
  const copied = await copyText(url);
  return copied ? 'copied' : 'error';
}

