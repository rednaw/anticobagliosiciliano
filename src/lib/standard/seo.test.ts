import { describe, expect, it, vi } from 'vitest';

vi.mock('$app/paths', () => ({
  asset: (path: string) => path
}));

import { arriveCopy, contactCopy, homeCopy, housesSource, privacyCopy } from '#lib/data/content.ts';
import { pick } from '#lib/locale.ts';
import { pageSeo } from './seo';

describe('pageSeo', () => {
  it('titles marketing pages in both locales', () => {
    expect(pageSeo('/anticobagliosiciliano/', 'it').title).toBe(
      `${homeCopy.brand.name} · ${homeCopy.brand.tagline}`
    );
    expect(pageSeo('/anticobagliosiciliano/', 'it').description).toBe(homeCopy.brand.description.it);
    expect(pageSeo('/anticobagliosiciliano/en/', 'en').title).toBe(
      `${homeCopy.brand.name} · ${homeCopy.brand.tagline}`
    );
    expect(pageSeo('/anticobagliosiciliano/en/', 'en').imageAlt).toBe(homeCopy.portone.alt.en);
    expect(pageSeo('/anticobagliosiciliano/', 'it').image).toContain('hero-portone-wide');
    expect(pageSeo('/anticobagliosiciliano/contatti/', 'it').title).toBe(
      `${pick(contactCopy.title, 'it')} · ${homeCopy.brand.name}`
    );
    expect(pageSeo('/anticobagliosiciliano/privacy/', 'it').description).toBe(
      privacyCopy.metaDescription.it
    );
    expect(pageSeo('/anticobagliosiciliano/en/come-arrivare/', 'en').description).toBe(
      arriveCopy.metaDescription.en
    );
  });

  it('noindexes the photo credits page', () => {
    const seo = pageSeo('/anticobagliosiciliano/imperdibili/crediti-foto/', 'it');
    expect(seo.robots).toBe('noindex, follow');
    expect(seo.title).toMatch(/Crediti fotografici/i);
  });

  it('does not noindex public pages', () => {
    expect(pageSeo('/anticobagliosiciliano/', 'it').robots).toBeUndefined();
    expect(pageSeo('/anticobagliosiciliano/en/come-arrivare/', 'en').robots).toBeUndefined();
  });

  it('noindexes the GitHub Pages 404 document', () => {
    const seo = pageSeo('/anticobagliosiciliano/404.html', 'it');
    expect(seo.robots).toBe('noindex, nofollow');
    expect(seo.title).toMatch(/non trovata/i);
  });

  it('uses the house summary for house pages', () => {
    const house = housesSource[0];
    const seo = pageSeo(`/anticobagliosiciliano/case/${house.slug}/`, 'it');
    expect(seo.title).toBe(`${house.name} · ${homeCopy.brand.name}`);
    expect(seo.description).toBe(house.summary.it);
  });
});
