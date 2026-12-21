/**
 * Localized Content Helpers (EN overlays for static catalog items keyed by ID).
 * In Spanish ('es'), items render directly from seedData.js without duplication.
 */

import { I18n } from './i18n.js';

const CATEGORIES_EN = {
  vias: 'Streets & paving',
  alumbrado: 'Street lighting',
  agua: 'Water & fountains',
  limpieza: 'Street cleaning',
  residuos: 'Bins & bulky items',
  patrimonio: 'Castle, church & chapels',
  parques: 'Squares, trees & benches',
  caminos: 'Trails & dehesa',
  senalizacion: 'Signs & mirrors'
};

const DEPARTMENTS_EN = {
  'dep-vias': 'Streets, works & paving',
  'dep-alumbrado': 'Public lighting',
  'dep-agua': 'Water & historic fountains',
  'dep-limpieza': 'Street cleaning & waste',
  'dep-patrimonio': 'Heritage & monuments',
  'dep-medioambiente': 'Dehesa, squares & rural paths'
};

const NOTICES_EN = {
  'bando-1': {
    tag: 'WATER NOTICE',
    dateLabel: 'This week',
    title: 'Main valve check near Calle Abades',
    summary: 'Scheduled maintenance between 09:30 and 12:30 to improve water pressure in the upper historic quarter.'
  },
  'bando-2': {
    tag: 'FOOD & FESTIVAL',
    dateLabel: 'December',
    title: 'Saborea Cumbres Mayores · Food & Culture Fair',
    summary: 'Acorn-fed Iberian ham tastings, curing-cellar tours, and cultural visits to Sancho IV Castle over the December holiday weekend.'
  },
  'bando-3': {
    tag: 'COMMUNITY CARE',
    dateLabel: 'Standing notice',
    title: 'Bulky furniture & appliance collection',
    summary: 'Before leaving bulky items by the bins, report it through the portal or check collection day to keep our streets tidy.'
  },
  'bando-4': {
    tag: 'CITIZEN DESK',
    dateLabel: 'Mon – Fri',
    title: 'Registry & census at the Town Hall (Plaza de España)',
    summary: 'Regular morning hours from 09:00 to 14:00 for in-person resident assistance.'
  },
  'bando-5': {
    tag: 'TOURING & FESTIVALS',
    dateLabel: 'Free municipal service',
    title: 'Designated Caravan & Motorhome Area "El Cercao Largo"',
    summary: 'Free municipal bays along the A-5300 (5–10 min walk to the center and Castle) with drinking water and grey/black water disposal. Always keep the medical helipad ramp clear.'
  }
};

const SERVICES_EN = {
  'Casa Consistorial (Plaza de España)': {
    name: 'Town Hall (Plaza de España)',
    schedule: 'Monday – Friday · 09:00 – 14:00',
    detail: 'General registry, municipal census, and in-person citizen support.'
  },
  'Área Municipal de Caravanas y Autocaravanas «El Cercao Largo»': {
    name: 'Municipal Caravan & Motorhome Area "El Cercao Largo"',
    schedule: 'Open year-round · Free stay (5–8 bays)',
    detail: 'Access via A-5300, a short walk from the Castle. Drinking water and grey/black water disposal (keep medical helipad clear).'
  },
  'Castillo-Fortaleza de Sancho IV': {
    name: 'Sancho IV Castle-Fortress',
    schedule: 'Cultural visits & battlement walk',
    detail: 'National Monument (BIC) housing a prehistoric megalithic circle.'
  },
  'Consultorio de Salud de Cumbres Mayores': {
    name: 'Cumbres Mayores Health Clinic',
    schedule: 'Primary care morning schedule',
    detail: '24 h regional emergencies via 112 / Salud Responde.'
  },
  'Punto Vuela / Guadalinfo': {
    name: 'Punto Vuela / Digital Helpdesk',
    schedule: 'Free digital guidance',
    detail: 'Help with digital certificates, online filings, and civic participation.'
  }
};

const HERITAGE_EN = {
  'her-castillo': {
    period: '1293 · Banda Gallega · National Monument (BIC)',
    conservation: 'Open to visitors · No urgent issues',
    photoCredit: 'Medieval walls and prehistoric menhirs inside Sancho IV Castle in Cumbres Mayores',
    summary: 'Built by royal charter of Sancho IV in 1293 to guard the Banda Gallega frontier. Ten-meter walls with nine crenellated towers and the Gates of Sun and Moon.',
    fact: 'Its parade ground preserves a 4,000-year-old megalithic cromlech integrated within the medieval fortress.'
  },
  'her-san-miguel': {
    period: '14th – 18th c. · Beside Plaza de Portugal',
    conservation: 'Good condition · Exterior lighting active',
    photoCredit: 'San Miguel Arcángel Parish Church and its tiled bell tower in Cumbres Mayores',
    summary: 'Main parish church perched at the village summit next to Plaza de Portugal. Its slender blue-and-white tiled bell tower crowns the sierra skyline.',
    fact: 'Houses a grand Baroque high altarpiece and carved stone doorways.'
  },
  'her-esperanza': {
    period: '14th c. · Sierra Gothic-Mudéjar',
    conservation: 'Preventive access monitoring',
    photoCredit: 'Whitewashed arcade and tiled roof of Our Lady of Esperanza Chapel',
    summary: 'Late-medieval chapel featuring whitewashed arcades and ribbed Gothic vaults, framed by holm oaks just outside the town center.',
    fact: 'Each spring it hosts the beloved Lunes de Albillo pilgrimage honoring the patroness.'
  },
  'her-amparo': {
    period: '15th c. · Romanesque-pointed doorway',
    conservation: 'Well kept · No open incidents',
    photoCredit: 'Three-arch portico and pointed stone doorway of Our Lady of Amparo Chapel',
    summary: 'Former chapel of the Martyrs and St. Sebastian with a triple whitewashed arcade, bell gable, and a carved pointed-arch stone portal.',
    fact: 'Tied to historic village vows and September patronal festivities.'
  },
  'her-clarisas': {
    period: '15th – 16th c. · Late Gothic',
    conservation: 'Stonework consolidated and clean',
    photoCredit: 'Late Gothic stone ogee arch of the former Clarisas Convent in Cumbres Mayores',
    summary: 'Monumental stone doorway with pointed archivolts and an ogee arch framing a quiet whitewashed square and fountain.',
    fact: 'Living evidence of Cumbres Mayores’ noble and monastic prominence in the Late Middle Ages.'
  },
  'her-altozano': {
    period: 'Water & ethnographic heritage',
    conservation: 'Open drainage review incident',
    photoCredit: 'Altozano Fountain-Cross with devotional ceramic tiles and wrought-iron cross',
    summary: 'Octagonal basin topped by lanterns and a wrought-iron cross, adorned with traditional tiled panels of the local devotions.',
    fact: 'Emblematic cobblestone crossroads where paths toward the chapels meet.'
  }
};

const CULTURE_EN = {
  'cult-gastronomia': {
    kicker: 'IBERIAN GASTRONOMY · 635 M ALTITUDE',
    title: 'Home of Acorn-Fed Iberian Ham & "Saborea Cumbres Mayores"',
    badge: 'Jabugo PDO · Centuries-old craft',
    description: 'Cool, dry mountain winds turn Cumbres Mayores into a natural curing cellar for artisanal hams and sausages made from 100 % Iberian pigs raised free-range on oak acorns.',
    highlights: [
      '"Saborea Cumbres Mayores" food fair every December holiday weekend, famous for carving the world’s largest plate of Iberian ham.',
      'Traditional cured meats, oak-grilled presa and secreto cuts, and wild seasonal mushrooms such as gurumelos.',
      'Centuries-old holm-oak and cork-oak dehesas within the Dehesas de Sierra Morena Biosphere Reserve.'
    ]
  },
  'cult-tradiciones': {
    kicker: 'LIVING FESTIVALS & TRADITIONS',
    title: 'Corpus Christi, Castle-Side Capeas & Sierra Pilgrimages',
    badge: 'June · Spring · September',
    description: 'The village calendar blends devotion, live music, street food, and century-old customs that fill the squares and fortress walls.',
    highlights: [
      'Corpus Christi & its Octave (June): streets carpeted with sedge and rosemary, solemn procession, and traditional capeas next to the fortress.',
      'Pilgrimage of Our Lady of Esperanza on Lunes de Albillo, a spring gathering among the oak groves.',
      'Feast days of Our Lady of Amparo (Sep 8) and St. Michael the Archangel (Sep 29) with open-air dances and music.'
    ]
  },
  'cult-historia': {
    kicker: 'CULTURE, HISTORY & STARLIGHT SKY',
    title: 'Four Millennia from the Megalithic Cromlech to the Banda Gallega',
    badge: 'Rare European heritage',
    description: 'Few towns preserve thirty-four prehistoric standing stones encircled by Sancho IV’s medieval ramparts under one of Andalusia’s clearest night skies.',
    highlights: [
      'Megalithic circle in the Castle parade ground (3rd–4th millennium BCE), uncovered during fortress restoration.',
      '19th-century merchant townhouses along Calle La Portá and Calle Abades tied to the Iberian curing boom.',
      'Natural stargazing vantage point inside the Sierra Morena Starlight Reserve.'
    ]
  }
};

const TRAILS_EN = {
  'trail-pra-447': {
    code: 'PR-A 447',
    source: 'FADMES Certified · Cumbres Mayores Town Council',
    name: 'Circular Trail "Cumbres Mayores, Quality by Nature"',
    format: 'Loop',
    distanceKm: '15.8 km',
    startPoint: 'Paseo de Andalucía (Cumbres Mayores)',
    photoAlt: 'Holm-oak dehesas and rolling hills along the circular PR-A 447 trail in Cumbres Mayores',
    description: 'Flagship certified loop starting at Paseo de Andalucía and winding around the municipality through centuries-old holm-oak and cork-oak dehesas. It follows dry-stone livestock lanes where free-range 100 % Iberian pigs graze during acorn season. Across nearly sixteen kilometers it frames sweeping views of Sancho IV Castle and the San Miguel tower against the hills, blending easy dirt tracks with gentle rolling climbs.'
  },
  'trail-cumbres-enmedio': {
    code: 'SL / Drove Road',
    source: 'Junta de Andalucía Official Network · Ventana del Visitante',
    name: 'Cumbres Mayores – Cumbres de Enmedio (Magdalena Ravine)',
    format: 'Linear (drove road)',
    distanceKm: '6.3 km (one way)',
    startPoint: 'West edge of town toward the Enmedio drove road',
    photoAlt: 'Whitewashed village of Cumbres de Enmedio surrounded by holm-oak groves at the end of the trail',
    description: 'Official Natural Park trail linking Cumbres Mayores with Cumbres de Enmedio, the smallest municipality in Andalusia. It follows an old drove road lined with mature holm oaks, stone pens, and mossy walls. Its standout section drops into and climbs out of the rocky Magdalena Ravine overlooking the Sillo and Múrtigas valleys. Uneven footing and the optional return walk justify its moderate rating.'
  },
  'trail-gr48-etapa3': {
    code: 'GR-48 · Stage 3',
    source: 'Sierra Morena Long-Distance Trail · FEDME / FADMES',
    name: 'GR-48 Stage 3: Cumbres de San Bartolomé – Cumbres Mayores',
    format: 'Linear',
    distanceKm: '10.8 km',
    startPoint: 'West approach via Sierra del Viento lanes',
    photoAlt: 'Dehesa valley and historic dirt track on GR-48 Stage 3 toward Cumbres Mayores',
    description: 'Third official stage of the trans-Sierra Morena GR-48, considered one of the easiest and most rewarding northern stretches of the Natural Park. Wide packed-earth tracks and slate lanes climb gently past the whitewashed hamlet of Cumbres de Enmedio before reaching Cumbres Mayores, with open views over the Rivera de Huelva valley and frequent sightings of kites and griffon vultures.'
  },
  'trail-gr48-etapa4': {
    code: 'GR-48 · Stage 4',
    source: 'Sierra Morena Long-Distance Trail · FEDME / FADMES',
    name: 'GR-48 Stage 4: Cumbres Mayores – Hinojales',
    format: 'Linear',
    distanceKm: '12.6 km',
    startPoint: 'East exit toward the old Hinojales mule path',
    photoAlt: 'Holm-oak lane approaching Hinojales on GR-48 Stage 4 from Cumbres Mayores',
    description: 'Fourth stage of the GR-48 leaving Cumbres Mayores eastward along cobbled muleteer tracks used for centuries by sierra traders. It crosses cool shaded valleys where holm oaks give way to gall oaks, cork oaks, strawberry trees, and small chestnut groves. Sustained climbs across seasonal gullies add over 450 meters of elevation gain before revealing the white roofs of Hinojales.'
  },
  'trail-ermita-esperanza': {
    code: 'Local Path',
    source: 'Traditional Local Route · Heritage & Dehesa',
    name: 'Our Lady of Esperanza Chapel Circular Walk',
    format: 'Loop',
    distanceKm: '6.4 km',
    startPoint: 'Altozano Fountain-Cross / Paseo de Andalucía',
    photoAlt: 'Whitewashed arches of Our Lady of Esperanza Chapel surrounded by oak dehesa',
    description: 'A beloved local stroll following the historic Lunes de Albillo pilgrimage lane from the Altozano Fountain-Cross. Nearly flat and shaded by old holm oaks and orchards, it leads to the 14th-century Gothic-Mudéjar Esperanza Chapel. Looping past its whitewashed arches and picnic meadows, quiet country lanes bring you comfortably back into town — ideal for all ages.'
  },
  'trail-rivera-sillo': {
    code: 'Northern Crossing',
    source: 'Diputación de Huelva Circuit · Extremadura Border',
    name: 'Rivera del Sillo & Northern Dehesas Crossing',
    format: 'Long-distance loop',
    distanceKm: '19.5 km',
    startPoint: 'Paseo de Andalucía / North track to Rivera del Sillo',
    photoAlt: 'Dense Mediterranean forest of cork and holm oaks on the ravines leading to Rivera del Sillo',
    description: 'A demanding backcountry route exploring the wildest northern reaches of the municipality. Old border paths descend through dense Mediterranean forest toward the Rivera del Sillo stream, the historic boundary between Huelva and Badajoz. Lush riverside ash and oleander contrast sharply with long return climbs exceeding 500 meters of gain. No intermediate springs: fit hikers only.'
  }
};

const CARAVAN_EN = {
  name: '"El Cercao Largo" Municipal Caravan & Motorhome Area',
  accessRoad: 'A-5300 road (north edge of the town center)',
  walkingDistance: '5–10 min walk to Plaza de España & Sancho IV Castle',
  price: 'Free · Public municipal area',
  spots: '5 to 8 spacious, paved, level bays overlooking the sierra',
  services: [
    'Clean drinking water tap for tank filling',
    'Designated drain grate for grey water',
    'Black-water disposal point (chemical WC) and waste bins',
    'Quiet panoramic setting ideal during Saborea Cumbres, Corpus Christi & pilgrimages'
  ],
  civicNotice: 'No electric hookups. For public safety, the ramp and marked perimeter of the adjacent medical helipad must remain completely clear at all times.'
};

export const I18nContent = {
  categoryName(catId, fallbackName) {
    if (I18n.locale === 'en' && CATEGORIES_EN[catId]) {
      return CATEGORIES_EN[catId];
    }
    return fallbackName;
  },

  departmentName(dept) {
    if (I18n.locale === 'en' && DEPARTMENTS_EN[dept.id]) {
      return DEPARTMENTS_EN[dept.id];
    }
    return dept.name;
  },

  notice(n) {
    return I18n.locale === 'en' && NOTICES_EN[n.id] ? { ...n, ...NOTICES_EN[n.id] } : n;
  },

  service(s) {
    return I18n.locale === 'en' && SERVICES_EN[s.name] ? { ...s, ...SERVICES_EN[s.name] } : s;
  },

  heritage(h) {
    return I18n.locale === 'en' && HERITAGE_EN[h.id] ? { ...h, ...HERITAGE_EN[h.id] } : h;
  },

  culture(c) {
    return I18n.locale === 'en' && CULTURE_EN[c.id] ? { ...c, ...CULTURE_EN[c.id] } : c;
  },

  trail(t) {
    return I18n.locale === 'en' && TRAILS_EN[t.id] ? { ...t, ...TRAILS_EN[t.id] } : t;
  },

  caravan(area) {
    return I18n.locale === 'en' ? { ...area, ...CARAVAN_EN } : area;
  }
};
