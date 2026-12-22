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
    distanceKm: '15.3 km',
    startPoint: 'Paseo de Andalucía (Cumbres Mayores)',
    photoAlt: 'Holm-oak dehesas and rolling hills along the circular PR-A 447 trail in Cumbres Mayores',
    description: 'Flagship certified loop (MIDE moderate, 548–698 m altitude) starting at Paseo de Andalucía and winding around the municipality through centuries-old holm-oak and cork-oak dehesas. It follows dry-stone livestock lanes where free-range 100 % Iberian pigs graze during acorn season. Across 15.3 kilometers it frames sweeping views of Sancho IV Castle and the San Miguel tower against the hills, blending easy dirt tracks with gentle rolling climbs.'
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
  },
  'trail-fuente-magdalena': {
    code: 'Water Walk',
    source: 'Hydraulic & Heritage Route · Cumbres Mayores',
    name: 'Magdalena Fountain & St. Mary Magdalene Chapel Walk',
    format: 'Short out-and-back',
    distanceKm: '2.8 km (round trip)',
    startPoint: 'Plaza de España / Path to Magdalena Fountain',
    photoAlt: 'Historic stone basin and spring at Fuente de la Magdalena in Cumbres Mayores',
    description: 'A very accessible stroll linking the village center with two key medieval and hydraulic landmarks: the Magdalena Fountain and the apse of the old St. Mary Magdalene Chapel. Following dry-stone walls, orchards, and olive groves with minimal elevation gain, the carved stone basin served for centuries as a resting spot and watering trough on western country lanes — ideal for families in under an hour.'
  },
  'trail-canada-soriana': {
    code: 'VP · Junta de Andalucía',
    source: 'Official Drove-Road Registry · Junta de Andalucía',
    name: 'Cañada Real Soriana (Cumbres Mayores section)',
    format: 'Linear (drove road)',
    distanceKm: '6.0 km (6,043 m)',
    startPoint: 'Fortress perimeter / Historic transhumance crossing',
    photoAlt: 'Sancho IV Castle ramparts and hills crossed by the Cañada Real Soriana in Cumbres Mayores',
    description: 'Officially classified and demarcated drove road in the Junta de Andalucía registry spanning 6,043 meters with a legal width of 75 meters inside Cumbres Mayores. Part of one of Spain’s grand historic transhumance corridors linking sierra and Extremadura pastures, its wide gentle track winds past holm oaks and dry-stone paddocks with views toward Sancho IV Castle.'
  },
  'trail-vereda-portugal': {
    code: 'VP · Junta de Andalucía',
    source: 'Official Drove-Road Registry · Junta de Andalucía',
    name: 'Vereda de Portugal (Cumbres Mayores section)',
    format: 'Linear (drove road)',
    distanceKm: '7.6 km (7,567 m)',
    startPoint: 'West slope below the Castle toward the historic frontier',
    photoAlt: 'Western dehesa horizon seen from Cumbres Mayores Castle toward Vereda de Portugal',
    description: 'Officially registered drove road spanning 7,567 meters with a 20-meter legal width, recalling centuries of cross-border trade and herding across the Banda Gallega toward Portugal’s Alentejo and southern Badajoz. The route descends from the upper village past olive groves, cork oaks, and stone lanes with sweeping western horizons and moderate footing.'
  },
  'trail-noria-riofrio': {
    code: 'Local Loop',
    source: 'Senderismo Sevilla · La Noria & Ríofrío Route',
    name: 'La Noria, Cruz del Puerto, Ríofrío Ravine & Cerro Centiane Loop',
    format: 'Loop',
    distanceKm: '15.0 km',
    startPoint: 'Plaza de Portugal / La Noria Lane',
    photoAlt: 'Cumbres Mayores railway station and surrounding sierra hills',
    description: 'Well-known local loop starting near Plaza de Portugal or Paseo de Andalucía and linking classic rural spots: La Noria, Cruz del Puerto, the stretch alongside the railway line, and the lush Ríofrío Ravine. It skirts Cerro Centiane with wide sierra views before returning past Cumbres Mayores train station, the Guadalperal lane, and Fuente Nueva.'
  },
  'trail-canaveral-leon': {
    code: 'Historic Path',
    source: 'Turismo Sierra de Aracena · Drove Road',
    name: 'Cumbres Mayores – Cañaveral de León (Cañada de los Lobos)',
    format: 'Linear',
    distanceKm: '11.5 km (one way)',
    startPoint: 'Southeast exit beyond the railway toward Cañada de los Lobos',
    photoAlt: 'Sunny rural track lined with pines and Mediterranean scrub in Sierra de Aracena',
    description: 'Inter-village trail documented by Turismo Sierra de Aracena connecting Cumbres Mayores with Cañaveral de León across quiet dehesas and Mediterranean scrub. Crossing the railway track, it follows Cañada de los Lobos and Suerte Víbora, skirts Barranco de la Corte, and joins stretches of Colada del Camino de Sevilla.'
  },
  'trail-encinasola-gr48': {
    code: 'GR-48 · Stage 2',
    source: 'Sierra Morena Long-Distance Trail · Junta de Andalucía',
    name: 'Encinasola – Cumbres Drove Road (GR-48 western link)',
    format: 'Linear (regional link)',
    distanceKm: '17.0 km (stage)',
    startPoint: 'West link from Cumbres de San Bartolomé toward Encinasola',
    photoAlt: 'Oak dehesa track along the western Sierra Morena corridor toward Encinasola',
    description: 'Natural western extension of the Three Cumbres axis linking the GR-48 and the demarcated Vereda de Encinasola a Cumbres (over 12.5 km within Cumbres de San Bartolomé) to border town Encinasola. Narrow valleys, herding ravines, and extensive oak dehesas make this a rewarding demanding stage for experienced hikers.'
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

const FESTIVALS_EN = {
  'fest-las-caras': {
    dateLabel: 'Maundy Thursday & Good Friday',
    monthBadge: 'Holy Week',
    title: '"Las Caras" Coin Game',
    photoNote: 'Bronze 10-centimo coin of Alfonso XII from 1879 ("perra gorda"), obverse and reverse',
    source: 'Cumbres Mayores Town Council (cumbresmayores.es)',
    summary: 'One of the most distinctive Holy Week customs in Cumbres Mayores. Circles gather in streets, squares, and bars where the bank matches wagers ("casar las perras") and the baratero tosses two antique bronze 10-centimo coins of Alfonso XII ("perras gordas").',
    detail: 'Two heads win for the bank; two tails win for players; heads and tails repeat the toss. Folk tradition links the custom to Judas Iscariot’s thirty pieces of silver.'
  },
  'fest-los-judas': {
    dateLabel: 'Easter Sunday',
    monthBadge: 'Holy Week',
    title: '"Los Judas"',
    photoNote: 'Illustrative photo of the Spanish Judas effigy tradition (Cañamares, Cuenca); no freely licensed Cumbres Mayores photo available',
    source: 'Cumbres Mayores Town Council (cumbresmayores.es)',
    summary: 'Every Easter Sunday the village wakes to satirical rag effigies stuffed with straw or sawdust hanging from balconies, windows, and street corners, crafted by families and local groups.',
    detail: 'Each effigy humorously caricatures everyday life or public events. The Town Council runs an originality contest, and at midday younger residents traditionally beat or burn them.'
  },
  'fest-semana-santa': {
    dateLabel: 'Holy Wednesday – Good Friday',
    monthBadge: 'Holy Week',
    title: 'Holy Week Processions',
    photoNote: 'San Miguel Arcángel Parish Church, home of the local Brotherhood',
    source: 'San Miguel Arcángel Parish · Andalusia Brotherhoods Registry',
    summary: 'The Brotherhood of Jesús de la Misericordia and María Madre Dolorosa — uniting the 1934 Passion and Sorrows brotherhoods — leads the processions from San Miguel Church.',
    detail: 'Ntro. Padre Jesús Cautivo and M.ª Stma. del Rosario process on Wednesday; Jesús de la Misericordia and Ntra. Sra. de los Dolores on Thursday; and the Reclining Christ on Good Friday.'
  },
  'fest-lunes-albillo': {
    dateLabel: 'Second Monday of Easter',
    monthBadge: 'April',
    title: 'Lunes de Albillo Pilgrimage (Lunes In Albis)',
    photoNote: 'Chapel of Our Lady of Esperanza in Cumbres Mayores',
    source: 'Cumbres Mayores Town Council · Diocese of Huelva',
    summary: 'Patronal pilgrimage honoring Our Lady of Esperanza in fulfillment of an old town vow. Families spend the day among the oak groves beside the 14th-century chapel.',
    detail: 'Features the Ritual Dance of Our Lady of Esperanza (listed in the Andalusian Historical Heritage Catalogue), open-air Mass, procession, and traditional rooster auction.'
  },
  'fest-cruces-mayo': {
    dateLabel: 'May 3 · First weekend of May',
    monthBadge: 'May',
    title: 'May Crosses (Cruces de Mayo)',
    photoNote: 'Illustrative photo of the Andalusian tradition of floral May Crosses',
    source: 'Cumbres Mayores Town Council · Diputación de Huelva · IAPH',
    summary: 'Spring celebration rooted in May 3. Neighborhoods and households adorn street crosses, courtyards, and doorways with flowers and take part in municipal contests.',
    detail: 'A highlight is the traditional folk-song round through the neighborhoods, stopping at Amparo Chapel and the local retirement home.'
  },
  'fest-corpus-christi': {
    dateLabel: 'June (Corpus Thursday & Octave)',
    monthBadge: 'June',
    title: 'Corpus Christi, Ritual Dance & Capeas',
    photoNote: 'Traditional Corpus Christi festivities in Cumbres Mayores',
    source: 'Cumbres Mayores Town Council · Junta de Andalucía (CGPHA)',
    summary: 'The town’s grandest summer festival carpets streets with sedge and rosemary. The solemn procession is accompanied by the historic Corpus Dance to pipe and tabor.',
    detail: 'Ten young dancers perform intricate figures moving backwards so they never turn away from the monstrance, paired with traditional capeas beside the castle ramparts.'
  },
  'fest-pinos-sanjuan': {
    dateLabel: 'Night of June 23 – 24',
    monthBadge: 'June',
    title: 'Pines of St. John (Pinos de San Juan)',
    photoNote: 'Panorama of Cumbres Mayores and its dehesa, where each neighborhood raises its pine on St. John’s Eve',
    source: 'Cumbres Mayores Town Council (cumbresmayores.es)',
    summary: 'Midsummer neighborhood custom: residents raise a pine tree in the street decorated with colored tissue-paper garlands, a mirror, and an onion celebrated in local folk verses.',
    detail: 'At dusk circles sing with mortars, tambourines, and rattles while the local choir "Raíces Serranas" tours every pine and shares traditional sierra punch.'
  },
  'fest-los-jarros': {
    dateLabel: 'August 13 – 14',
    monthBadge: 'August',
    title: 'Day of the Pitchers (Día de los Jarros)',
    photoNote: 'Illustrative photo of traditional earthenware botijos and pitchers',
    source: 'Andalusian Atlas of Intangible Heritage (IAPH) · Town Council',
    summary: 'Documented since 1777 and catalogued by the IAPH, recalling the old summer pilgrimage to Our Lady of Gracia where potters sold clay jugs and botijos by the springs.',
    detail: 'Those clay vessels sparked the town-wide "Gran Mojá" water battle. Today residents celebrate from midnight August 13 through midday August 14 at designated responsible water points.'
  },
  'fest-noches-cumbrenas': {
    dateLabel: 'Early August',
    monthBadge: 'August',
    title: 'August Festivities & "Noches Cumbreñas"',
    photoNote: 'Town Hall and Plaza de España in Cumbres Mayores',
    source: 'Cumbres Mayores Town Council (cumbresmayores.es)',
    summary: 'Summer calendar filling Paseo de Andalucía and central squares with music nights, theater, summer carnival, and gatherings welcoming returning families and visitors.',
    detail: 'Anchors the summer season alongside the "Noches Cumbreñas" cultural cycle and the Day of the Pitchers.'
  },
  'fest-verbena-amparo': {
    dateLabel: 'September 8',
    monthBadge: 'September',
    title: 'Amparo Fair (Verbena del Amparo)',
    photoNote: 'Chapel of Our Lady of Amparo in Cumbres Mayores',
    source: 'Cumbres Mayores Town Council (cumbresmayores.es)',
    summary: 'Centuries-old fair traced back to the 14th century around Our Lady of Amparo Chapel, celebrating neighborly gathering at the close of summer.',
    detail: 'Preserves the traditional "pinche" game, tastings of local sierra punch, and performances by the Corpus Christi Ritual Dance.'
  },
  'fest-candelorios-sanmiguel': {
    dateLabel: 'September 28 – 29',
    monthBadge: 'September',
    title: 'Candelorios & Feast of St. Michael',
    photoNote: 'Illustrative photo of a traditional night bonfire',
    source: 'Cumbres Mayores Town Council · Diputación de Huelva',
    summary: 'On the eve of the town’s patron saint St. Michael the Archangel (Sep 29), residents light "candelorios": night bonfires glowing beside the castle walls and historic squares.',
    detail: 'Followed the next day by solemn services and patronal celebrations honoring the parish church’s titular saint.'
  },
  'fest-to-santos': {
    dateLabel: 'October 31 – November 1',
    monthBadge: 'November',
    title: '"Tó Santos" (All Saints’ Night)',
    photoNote: 'Cumbres Mayores municipal cemetery amid cypresses and olive groves seen from the Castle',
    source: 'Cumbres Mayores Town Council (cumbresmayores.es)',
    summary: 'Deeply rooted sierra tradition honoring ancestors around All Saints’ and All Souls’ Day with evening and nighttime visits to the municipal cemetery.',
    detail: 'Families gather to share seasonal autumn produce from the Sierra de Aracena, especially roasted chestnuts, walnuts, and homemade pastries.'
  },
  'fest-saborea': {
    dateLabel: 'December Holiday Weekend',
    monthBadge: 'December',
    title: '"Saborea Cumbres Mayores" Food Fair',
    photoNote: 'Acorn-fed Iberian ham DOP Jabugo cured in the Sierra',
    source: 'Cumbres Mayores Town Council (cumbresmayores.es)',
    summary: 'Signature gastronomic and cultural fair celebrating 100 % acorn-fed Iberian pork and honoring the town’s traditional slaughtering heritage and matanceras.',
    detail: 'Famous for carving the world’s largest platter of Iberian ham, paired with cellar visits, tastings, and guided tours of Sancho IV Castle.'
  },
  'fest-reyes-carnaval': {
    dateLabel: 'January 5 · February',
    monthBadge: 'Winter',
    title: 'Three Kings Parade & Carnival',
    photoNote: 'Whitewashed rooftops and historic quarter of Cumbres Mayores',
    source: 'Cumbres Mayores Town Council (cumbresmayores.es)',
    summary: 'The year opens with the January 5 Three Kings Parade accompanied by the Municipal Band, followed in February by street Carnival parades and satirical songs.',
    detail: 'Local groups, costumes, and community visits set a lively winter tone leading into Lent and Holy Week.'
  }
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
  },

  festival(f) {
    return I18n.locale === 'en' && FESTIVALS_EN[f.id] ? { ...f, ...FESTIVALS_EN[f.id] } : f;
  }
};
