import { describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_SITE_THEME,
  SITE_THEME_STORAGE_KEY,
  SITE_THEMES,
  applySiteTheme,
  initSiteTheme,
  isSiteTheme,
  toggleSiteTheme
} from './theme';

describe('isSiteTheme', () => {
  it('accepts known ids only', () => {
    expect(isSiteTheme('style#1')).toBe(true);
    expect(isSiteTheme('style#2')).toBe(true);
    expect(isSiteTheme('sera')).toBe(false);
    expect(isSiteTheme(null)).toBe(false);
  });
});

describe('applySiteTheme', () => {
  it('sets data-theme and persists', () => {
    const root = { setAttribute: vi.fn() } as unknown as HTMLElement;
    const setItem = vi.fn();
    expect(applySiteTheme('style#2', { root, storage: { setItem } })).toBe('style#2');
    expect(root.setAttribute).toHaveBeenCalledWith('data-theme', 'style#2');
    expect(setItem).toHaveBeenCalledWith(SITE_THEME_STORAGE_KEY, 'style#2');
  });
});

describe('toggleSiteTheme', () => {
  it('flips between SITE_THEMES and wraps', () => {
    const root = { setAttribute: vi.fn() } as unknown as HTMLElement;
    const storage = { setItem: vi.fn() };
    expect(toggleSiteTheme('style#1', { root, storage })).toBe('style#2');
    expect(toggleSiteTheme('style#2', { root, storage })).toBe('style#1');
    expect(toggleSiteTheme('nope', { root, storage })).toBe(SITE_THEMES[0]);
  });
});

describe('initSiteTheme', () => {
  it('prefers storage over the current attribute', () => {
    const root = {
      getAttribute: () => 'style#1',
      setAttribute: vi.fn()
    } as unknown as HTMLElement;
    const storage = {
      getItem: () => 'style#2',
      setItem: vi.fn()
    };
    expect(initSiteTheme({ root, storage })).toBe('style#2');
    expect(root.setAttribute).toHaveBeenCalledWith('data-theme', 'style#2');
  });

  it('falls back to attribute then default', () => {
    const root = {
      getAttribute: () => null,
      setAttribute: vi.fn()
    } as unknown as HTMLElement;
    const storage = { getItem: () => null, setItem: vi.fn() };
    expect(initSiteTheme({ root, storage })).toBe(DEFAULT_SITE_THEME);
  });
});
