import { describe, it, expect } from 'vitest';
import { html, escapeHTML, sanitizeURL, Security } from '../src/utils/security.js';
import { Helpers } from '../src/utils/helpers.js';
import { TRAILS_CATALOG, CARAVAN_AREA_INFO } from '../src/state/seedData.js';
import { store } from '../src/state/store.js';
import { RentalService, MAX_RENTAL_PHOTOS } from '../src/services/rentalService.js';

describe('Security & XSS Prevention (Audit A-07)', () => {
  it('escapes HTML tags and quotes automatically in html tagged template', () => {
    const malicious = '<img src=x onerror="alert(1)">';
    const rendered = html`<p>${malicious}</p>`;
    expect(rendered.value).toBe('<p>&lt;img src=x onerror=&quot;alert(1)&quot;&gt;</p>');
    expect(rendered.value).not.toContain('<img');
  });

  it('blocks javascript: URLs in sanitizeURL', () => {
    expect(sanitizeURL('javascript:alert(1)')).toBe('');
    expect(sanitizeURL('https://example.com/photo.webp')).toBe('https://example.com/photo.webp');
    expect(sanitizeURL('./img/cumbres-skyline-1376.webp')).toBe('./img/cumbres-skyline-1376.webp');
  });

  it('evaluates password strength properly', () => {
    expect(Security.evaluatePasswordStrength('123456').isAcceptable).toBe(false);
    expect(Security.evaluatePasswordStrength('Sierra2026!').isAcceptable).toBe(true);
  });

  it('escapes raw strings with escapeHTML', () => {
    expect(escapeHTML(`"hola" & 'adiós'`)).toBe('&quot;hola&quot; &amp; &#x27;adiós&#x27;');
  });
});

describe('Helpers & Domain Logic', () => {
  it('calculates Haversine distance accurately for deduplication (<50m)', () => {
    const dSame = Helpers.calculateDistance(38.0628, -6.6459, 38.0628, -6.6459);
    const dNear = Helpers.calculateDistance(38.0628, -6.6459, 38.0629, -6.6458);
    expect(dSame).toBe(0);
    expect(dNear).toBeGreaterThan(5);
    expect(dNear).toBeLessThan(30);
  });

  it('generates initials without relying on stock photos', () => {
    expect(Helpers.getInitials('María Carmen Márquez')).toBe('MM');
    expect(Helpers.getInitials('Antonio')).toBe('AN');
  });

  it('suggests municipal category from Spanish voice/text descriptions', () => {
    expect(Helpers.suggestCategoryFromText('La farola de la calle La Portá no enciende')).toBe('alumbrado');
    expect(Helpers.suggestCategoryFromText('Adoquines sueltos en la acera')).toBe('vias');
    expect(Helpers.suggestCategoryFromText('Desperfecto en el Castillo de Sancho IV')).toBe('patrimonio');
  });

  it('includes verified official trails with valid Baja, Media, Alta difficulty levels and caravan area info', () => {
    expect(TRAILS_CATALOG.length).toBeGreaterThanOrEqual(5);
    const validDiffs = ['Baja', 'Media', 'Alta'];
    for (const trail of TRAILS_CATALOG) {
      expect(validDiffs).toContain(trail.difficulty);
      expect(trail.description.length).toBeGreaterThan(180);
      expect(trail.photo).toMatch(/^\.\/img\/real\/.+\.webp$/);
    }
    expect(CARAVAN_AREA_INFO.name).toContain('El Cercao Largo');
  });

  it('enforces 1 to 10 photo cap and required fields in Alquila en Cumbres', () => {
    expect(MAX_RENTAL_PHOTOS).toBe(10);
    const sample = {
      title: 'Casa serrana en Calle La Portá',
      priceLabel: '120 € / noche',
      contactPhone: '600123456',
      description: 'Casa completa de dos plantas con tres dormitorios, chimenea y patio encalado ideal para fiestas.'
    };
    expect(() => RentalService.validateRentalPayload(sample, 0)).toThrow(/al menos 1 fotografía/);
    expect(() => RentalService.validateRentalPayload(sample, 11)).toThrow(/máximo de 10 fotografías/);
    expect(RentalService.validateRentalPayload(sample, 10)).toBe(true);
  });

  it('allows citizens to add custom options to Tipo de aviso', () => {
    const added = store.addCustomCategory('Cable suelto en fachada');
    expect(added.name).toBe('Cable suelto en fachada');
    expect(store.getCategoryName(added.id)).toBe('Cable suelto en fachada');
    expect(store.getState().categories.some((c) => c.name === 'Cable suelto en fachada')).toBe(true);
  });
});
