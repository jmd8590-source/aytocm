/**
 * Coherent Minimalist Line-Art Icon Set & Bespoke Architectural Motifs
 * 1.75px stroke, warm geometric clarity, ZERO emojis.
 */

import { raw } from './security.js';

const PATHS = {
  castle: '<path d="M3 21h18M5 21V9l2-2V4h2v2h2V4h2v2h2V4h2v3l2 2v12M9 21v-5a3 3 0 0 1 6 0v5M9 11h.01M15 11h.01"/>',
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  map: '<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20zM9 4v13.5M15 6.5V20"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  megaphone: '<path d="m3 11 15-5v12L3 13v-2zM11.6 16.8a3 3 0 1 1-5.8-1.6M21 9v6"/>',
  landmark: '<path d="M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 3 3 8h18z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.87c.57.42.9 1.07.9 1.78V16h5.2v-.35c0-.71.33-1.36.9-1.78A6 6 0 0 0 12 3z"/>',
  chart: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.4 8.5 8 9 4.6-.5 8-4 8-9V6z"/>',
  audit: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM9 12h6M9 16h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/>',
  accessibility: '<circle cx="12" cy="5" r="1.5"/><path d="M5 9h14M12 9v5M9 20l3-6 3 6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10 16 8"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  mic: '<rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  road: '<path d="M6 20 9 4M18 20l-3-16M12 7v2M12 12v2M12 17v2"/>',
  lamp: '<path d="M9 18h6M10 21h4M12 2v2M6 10a6 6 0 1 1 12 0c0 2.2-1.2 4.1-3 5.2V16H9v-.8C7.2 14.1 6 12.2 6 10z"/>',
  broom: '<path d="m13 11 7-7M5 19l4-4M3 21c2 0 5-1 7-3l4-4-3-3-4 4c-2 2-3 5-4 6z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  tree: '<path d="M12 22v-7M12 3 6 11h4l-3 5h10l-3-5h4z"/>',
  water: '<path d="M12 2.7 6.3 10.6a7 7 0 1 0 11.4 0z"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z"/>',
  thumbsUp: '<path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  wifiOff: '<path d="M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.17-2.69M19 13a10 10 0 0 0-2.04-1.56M12 20h.01"/>',
  hiking: '<path d="m3 20 6-9 4 5 3-4 5 8H3z"/><circle cx="17" cy="6" r="2.5"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M14.5 8.5 17 11"/>',
  caravan: '<path d="M2 16V9a4 4 0 0 1 4-4h9a5 5 0 0 1 5 5v6H2z"/><circle cx="8" cy="17" r="2.5"/><path d="M10.5 16H22M14 9h3v3h-3zM6 9h4v3H6z"/>',
  bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>'
};

export const Icons = {
  svg(name, size = 18) {
    const d = PATHS[name] || PATHS.list;
    return raw(
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
    );
  },

  /**
   * Custom architectural vector emblem for Cumbres Mayores Heritage Cards (zero generic stock photos)
   */
  heritageEmblem(motif = 'castle') {
    if (motif === 'bell') {
      return raw(`
        <svg viewBox="0 0 120 72" width="100%" height="72" fill="none" aria-hidden="true">
          <rect width="120" height="72" rx="12" fill="var(--bg-surface-subtle)"/>
          <path d="M42 62V30l18-16 18 16v32M52 62V45a8 8 0 0 1 16 0v17M60 8v6M56 11h8" stroke="var(--brand-primary)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="60" cy="31" r="4" stroke="var(--brand-accent)" stroke-width="1.8"/>
        </svg>
      `);
    }
    if (motif === 'fountain') {
      return raw(`
        <svg viewBox="0 0 120 72" width="100%" height="72" fill="none" aria-hidden="true">
          <rect width="120" height="72" rx="12" fill="var(--bg-surface-subtle)"/>
          <path d="M30 56h60M36 56v-9h48v9M60 16v20M54 22h12" stroke="var(--brand-primary)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M60 36c-7 0-11 4-11 11M60 36c7 0 11 4 11 11" stroke="var(--brand-accent)" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      `);
    }
    if (motif === 'arch') {
      return raw(`
        <svg viewBox="0 0 120 72" width="100%" height="72" fill="none" aria-hidden="true">
          <rect width="120" height="72" rx="12" fill="var(--bg-surface-subtle)"/>
          <path d="M32 60h56M38 60V34c0-11 10-19 22-22 12 3 22 11 22 22v26M47 60V39c0-7 6-12 13-14 7 2 13 7 13 14v21" stroke="var(--brand-primary)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `);
    }
    return raw(`
      <svg viewBox="0 0 120 72" width="100%" height="72" fill="none" aria-hidden="true">
        <rect width="120" height="72" rx="12" fill="var(--bg-surface-subtle)"/>
        <path d="M22 60h76M28 60V28h5v5h5v-5h5v32M77 60V28h5v5h5v-5h5v32M43 60V35h34v25M53 60V47a7 7 0 0 1 14 0v13" stroke="var(--brand-primary)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="94" cy="20" r="6" fill="var(--brand-ochre)" opacity="0.75"/>
      </svg>
    `);
  }
};
