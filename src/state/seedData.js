/**
 * Cumbres Mayores (Huelva) — Catálogo 100% real con fotografías auténticas del municipio.
 */

export const MUNICIPALITY = {
  id: 'mun-cumbresmayores',
  name: 'Cumbres Mayores',
  province: 'Huelva',
  region: 'Andalucía',
  naturalPark: 'Parque Natural Sierra de Aracena y Picos de Aroche',
  postalCode: '21380',
  altitudeMeters: 635,
  centerLat: 38.0623,
  centerLng: -6.6466,
  zoom: 16
};

export const STREETS = [
  { name: 'Plaza de España (Casa Consistorial)', lat: 38.0623, lng: -6.6466 },
  { name: 'Plaza de Portugal', lat: 38.0620, lng: -6.6472 },
  { name: 'Calle La Portá', lat: 38.0628, lng: -6.6459 },
  { name: 'Calle Abades', lat: 38.0620, lng: -6.6462 },
  { name: 'Castillo-Fortaleza de Sancho IV (entorno)', lat: 38.0617, lng: -6.6478 },
  { name: 'Iglesia de San Miguel Arcángel', lat: 38.0619, lng: -6.6470 },
  { name: 'Fuente-Cruz del Altozano', lat: 38.0631, lng: -6.6455 },
  { name: 'Paseo de Andalucía', lat: 38.0635, lng: -6.6450 },
  { name: 'Portada del Convento de Santa Clara / Clarisas', lat: 38.0625, lng: -6.6460 },
  { name: 'Ermita de Ntra. Sra. de la Esperanza', lat: 38.0640, lng: -6.6448 },
  { name: 'Camino de la Ermita del Amparo', lat: 38.0560, lng: -6.6420 },
  { name: 'Cualquier otro punto del pueblo (marcar en el mapa)', lat: 38.0623, lng: -6.6466 }
];

export const DEPARTMENTS = [
  { id: 'dep-vias', name: 'Calles, obras y empedrado' },
  { id: 'dep-alumbrado', name: 'Alumbrado público' },
  { id: 'dep-agua', name: 'Agua y fuentes históricas' },
  { id: 'dep-limpieza', name: 'Limpieza viaria y recogida' },
  { id: 'dep-patrimonio', name: 'Patrimonio y entorno monumental' },
  { id: 'dep-medioambiente', name: 'Dehesa, plazas y caminos rurales' }
];

export const CATEGORIES = [
  { id: 'vias', name: 'Calles y empedrado', icon: 'road', departmentId: 'dep-vias', riskFactor: 3 },
  { id: 'alumbrado', name: 'Farolas y alumbrado', icon: 'lamp', departmentId: 'dep-alumbrado', riskFactor: 3 },
  { id: 'agua', name: 'Agua y fuentes', icon: 'water', departmentId: 'dep-agua', riskFactor: 4 },
  { id: 'limpieza', name: 'Limpieza viaria', icon: 'broom', departmentId: 'dep-limpieza', riskFactor: 2 },
  { id: 'residuos', name: 'Contenedores y enseres', icon: 'trash', departmentId: 'dep-limpieza', riskFactor: 2 },
  { id: 'patrimonio', name: 'Castillo, iglesia y ermitas', icon: 'castle', departmentId: 'dep-patrimonio', riskFactor: 3 },
  { id: 'parques', name: 'Plazas, árboles y bancos', icon: 'tree', departmentId: 'dep-medioambiente', riskFactor: 2 },
  { id: 'caminos', name: 'Caminos y dehesa', icon: 'compass', departmentId: 'dep-medioambiente', riskFactor: 3 },
  { id: 'senalizacion', name: 'Señales y espejos', icon: 'alert', departmentId: 'dep-vias', riskFactor: 4 }
];

export const VILLAGE_NOTICES = [
  {
    id: 'bando-1',
    tag: 'BANDO DE AGUA',
    dateLabel: 'Esta semana',
    title: 'Revisión de llaves de paso en el entorno de Calle Abades',
    summary: 'Trabajos puntuales de mantenimiento entre las 09:30 y las 12:30 h para mejorar la presión en la parte alta del casco histórico.'
  },
  {
    id: 'bando-2',
    tag: 'FERIA Y GASTRONOMÍA',
    dateLabel: 'Diciembre',
    title: 'Saborea Cumbres Mayores · Feria Gastronómica y Cultural',
    summary: 'Degustaciones de jamón ibérico de bellota, ruta por bodegas y visitas culturales al Castillo de Sancho IV durante el puente de diciembre.'
  },
  {
    id: 'bando-3',
    tag: 'CONVIVENCIA VECINAL',
    dateLabel: 'Aviso permanente',
    title: 'Recogida de muebles y enseres voluminosos',
    summary: 'Antes de depositar enseres junto a los contenedores, comunícalo en el portal o consulta el día de recogida para cuidar nuestras calles.'
  },
  {
    id: 'bando-4',
    tag: 'ATENCIÓN CIUDADANA',
    dateLabel: 'Lunes a viernes',
    title: 'Registro y padrón en la Casa Consistorial (Plaza de España)',
    summary: 'Horario habitual de mañana de 09:00 a 14:00 h para atención presencial al ciudadano.'
  },
  {
    id: 'bando-5',
    tag: 'TURISMO Y ACOGIDA EN FIESTAS',
    dateLabel: 'Servicio municipal gratuito',
    title: 'Área habilitada para Caravanas y Autocaravanas «El Cercao Largo»',
    summary: 'Cumbres Mayores dispone de espacio municipal gratuito junto a la A-5300 (a 5-10 min a pie del centro y del Castillo) con agua potable y vaciado de aguas grises y negras. Se recuerda dejar siempre despejada la rampa del helipuerto sanitario.'
  }
];

export const LOCAL_SERVICES_GUIDE = [
  {
    name: 'Casa Consistorial (Plaza de España)',
    schedule: 'Lunes a viernes · 09:00 – 14:00 h',
    detail: 'Registro general, padrón municipal y atención presencial.'
  },
  {
    name: 'Área Municipal de Caravanas y Autocaravanas «El Cercao Largo»',
    schedule: 'Abierta todo el año · Estancia gratuita (5–8 plazas)',
    detail: 'Acceso por carretera A-5300, a pocos minutos a pie del Castillo. Dispone de agua potable y vaciado de aguas grises y negras (respetar acceso al helipuerto sanitario).'
  },
  {
    name: 'Castillo-Fortaleza de Sancho IV',
    schedule: 'Visitas culturales y paseo de ronda',
    detail: 'Monumento Nacional (BIC) con recinto megalítico interior.'
  },
  {
    name: 'Consultorio de Salud de Cumbres Mayores',
    schedule: 'Atención primaria en horario de mañana',
    detail: 'Urgencias comarcales 24 h a través del 112 / Salud Responde.'
  },
  {
    name: 'Punto Vuela / Guadalinfo',
    schedule: 'Acompañamiento digital gratuito',
    detail: 'Ayuda con certificados digitales, trámites electrónicos y participación ciudadana.'
  }
];

export const HERITAGE_SITES = [
  {
    id: 'her-castillo',
    name: 'Castillo-Fortaleza de Sancho IV «El Bravo»',
    period: '1293 · Banda Gallega · Monumento Nacional (BIC)',
    status: 'good',
    conservation: 'Recinto visitable · Sin incidencias urgentes',
    lat: 38.0617,
    lng: -6.6478,
    street: 'Castillo-Fortaleza de Sancho IV (entorno)',
    photo: './img/real/patrimonio-castillo-menhires.webp',
    photoCredit: 'Murallas medievales y menhires prehistóricos en el interior del Castillo de Cumbres Mayores',
    summary:
      'Erigido por privilegio de Sancho IV en 1293 para proteger la Banda Gallega. Murallas de hasta diez metros de altura con nueve torres almenadas y la Puerta del Sol y de la Luna.',
    fact: 'Conserva en su patio de armas un crómlech megalítico de más de 4.000 años de antigüedad integrado en la fortaleza.'
  },
  {
    id: 'her-san-miguel',
    name: 'Iglesia Parroquial de San Miguel Arcángel',
    period: 'Siglos XIV – XVIII · Junto a Plaza de Portugal',
    status: 'good',
    conservation: 'Buen estado general · Iluminación exterior activa',
    lat: 38.0619,
    lng: -6.6470,
    street: 'Iglesia de San Miguel Arcángel',
    photo: './img/real/patrimonio-san-miguel.webp',
    photoCredit: 'Iglesia Parroquial de San Miguel Arcángel y su torre campanario en Cumbres Mayores',
    summary:
      'Templo mayor de la villa en su cota más alta, junto a la Plaza de Portugal. Su esbelta torre campanario revestida de azulejería blanca y azul domina todo el perfil serrano.',
    fact: 'Atesora un gran retablo mayor barroco y portadas labradas en cantería.'
  },
  {
    id: 'her-esperanza',
    name: 'Ermita de Ntra. Sra. de la Esperanza',
    period: 'Siglo XIV · Arquitectura gótico-mudéjar serrana',
    status: 'watch',
    conservation: 'Seguimiento preventivo de accesos y entorno',
    lat: 38.0640,
    lng: -6.6448,
    street: 'Ermita de Ntra. Sra. de la Esperanza',
    photo: './img/real/patrimonio-esperanza.webp',
    photoCredit: 'Arquería blanca y cubierta de teja de la Ermita de Nuestra Señora de la Esperanza',
    summary:
      'Edificio bajomedieval de blancos soportales encalados y bóvedas con nervaduras góticas, enmarcado entre encinas a las afueras del casco urbano.',
    fact: 'Escenario cada primavera de la querida Romería del Lunes de Albillo en honor a la patrona.'
  },
  {
    id: 'her-amparo',
    name: 'Ermita de Ntra. Sra. del Amparo',
    period: 'Siglo XV · Portada románico-ojival',
    status: 'good',
    conservation: 'Entorno cuidado · Sin incidencias abiertas',
    lat: 38.0560,
    lng: -6.6420,
    street: 'Camino de la Ermita del Amparo',
    photo: './img/real/patrimonio-amparo.webp',
    photoCredit: 'Pórtico de tres arcos y portada ojival de piedra de la Ermita del Amparo',
    summary:
      'Antigua ermita de los Mártires y San Sebastián con triple arcada encalada, espadaña y una hermosa portada ojival de sillería.',
    fact: 'Vinculada a los votos históricos del pueblo y a las fiestas patronales de septiembre.'
  },
  {
    id: 'her-clarisas',
    name: 'Portada del Convento de Franciscanas Clarisas',
    period: 'Siglo XV – XVI · Gótico tardío',
    status: 'good',
    conservation: 'Cantería consolidada y limpia',
    lat: 38.0625,
    lng: -6.6460,
    street: 'Portada del Convento de Santa Clara / Clarisas',
    photo: './img/real/patrimonio-clarisas.webp',
    photoCredit: 'Arco conopial gótico de cantería del antiguo Convento de las Clarisas en Cumbres Mayores',
    summary:
      'Magnífica portada monumental de piedra con arquivoltas apuntadas y arco conopial que enmarca hoy una plazuela encalada con fuente.',
    fact: 'Testimonio vivo de la importancia nobiliaria y conventual de Cumbres Mayores en la Baja Edad Media.'
  },
  {
    id: 'her-altozano',
    name: 'Fuente-Cruz del Altozano',
    period: 'Patrimonio etnográfico y del agua',
    status: 'watch',
    conservation: 'Incidencia abierta en revisión de drenaje',
    lat: 38.0631,
    lng: -6.6455,
    street: 'Fuente-Cruz del Altozano',
    photo: './img/real/patrimonio-altozano.webp',
    photoCredit: 'Fuente-Cruz del Altozano con azulejos devocionales y cruz de forja en Cumbres Mayores',
    summary:
      'Singular pilar octogonal coronado por faroles y cruz de forja, decorado con cerámica tradicional del Santísimo Sacramento y las vírgenes cumbreñas.',
    fact: 'Punto emblemático del callejero empedrado donde confluyen los caminos hacia las ermitas.'
  }
];

export const CULTURE_PILLARS = [
  {
    id: 'cult-gastronomia',
    kicker: 'GASTRONOMÍA IBÉRICA · 635 M DE ALTITUD',
    title: 'Cuna del Jamón Ibérico de Bellota y «Saborea Cumbres Mayores»',
    photo: './img/real/cultura-jamon-jabugo.webp',
    secondaryPhoto: './img/real/cultura-cerdo-iberico.webp',
    badge: 'DOP Jabugo · Tradición centenaria',
    description:
      'Los vientos fríos y secos de la sierra convierten a Cumbres Mayores en una bodega natural privilegiada desde hace siglos para la curación artesanal del jamón y las chacinas de cerdo 100 % ibérico criado en montanera.',
    highlights: [
      'Feria gastronómica «Saborea Cumbres Mayores» cada puente de diciembre, célebre por ofrecer la ración de jamón ibérico más grande del mundo.',
      'Chacinas tradicionales, presa y secreto ibérico a la brasa de encina y setas silvestres de temporada como gurumelos y tentullos.',
      'Dehesas centenarias de encinas y alcornoques integradas en la Reserva de la Biosfera Dehesas de Sierra Morena.'
    ]
  },
  {
    id: 'cult-tradiciones',
    kicker: 'FIESTAS Y TRADICIONES VIVAS',
    title: 'Corpus Christi, Capeas junto al Castillo y Romerías Serranas',
    photo: './img/real/cultura-corpus-toros.webp',
    badge: 'Junio · Primavera · Septiembre',
    description:
      'El calendario festivo cumbreño une devoción, música, gastronomía en la calle y ritos centenarios que llenan de vida las plazas y el entorno amurallado.',
    highlights: [
      'Fiestas grandes del Corpus Christi y su Octava (junio): calles engalanadas con juncia y romero, procesión solemne y las tradicionales capeas y suelta de vaquillas junto a la fortaleza.',
      'Romería de Ntra. Sra. de la Esperanza el Lunes de Albillo, jornada de convivencia vecinal entre encinas.',
      'Fiestas de Ntra. Sra. del Amparo (8 de septiembre) y San Miguel Arcángel (29 de septiembre), con verbenas y danzas tradicionales.'
    ]
  },
  {
    id: 'cult-historia',
    kicker: 'CULTURA, HISTORIA Y CIELO STARLIGHT',
    title: 'Cuatro milenios desde el Crómlech Prehistórico hasta la Banda Gallega',
    photo: './img/real/patrimonio-castillo-menhires.webp',
    badge: 'Patrimonio único en Europa',
    description:
      'Pocas villas reúnen en un mismo recinto treinta y cuatro menhires prehistóricos abrazados por las murallas medievales de Sancho IV «El Bravo», rodeadas hoy por uno de los cielos nocturnos más limpios de Andalucía.',
    highlights: [
      'Conjunto megalítico en el patio de armas del Castillo (III–IV milenio a. C.), descubierto durante la restauración de la fortaleza.',
      'Casonas señoriales del siglo XIX en Calle La Portá y Calle Abades ligadas al esplendor chacinero serrano.',
      'Mirador astronómico natural dentro de la Reserva Starlight de Sierra Morena.'
    ]
  }
];

export const LOCAL_FESTIVALS = [
  {
    id: 'fest-las-caras',
    season: 'primavera',
    dateLabel: 'Jueves y Viernes Santo',
    monthBadge: 'Semana Santa',
    title: 'El juego de «Las Caras»',
    photo: './img/real/tradicion-las-caras.webp',
    photoNote: 'Moneda de bronce de 10 céntimos de Alfonso XII de 1879 («perra gorda»), anverso y reverso',
    source: 'Ayuntamiento de Cumbres Mayores (cumbresmayores.es)',
    summary:
      'Una de las costumbres más singulares de la Semana Santa cumbreña. En calles, plazas y bares se forman corros donde la banca iguala las apuestas («casar las perras») y el baratero lanza al aire dos monedas antiguas de bronce de 10 céntimos de Alfonso XII («perras gordas» o «alfonsinas»).',
    detail:
      'Si salen dos caras gana la banca; con dos cruces ganan los apostantes; con cara y cruz se repite la tirada. Popularmente se vincula con las treinta monedas de Judas Iscariote.'
  },
  {
    id: 'fest-los-judas',
    season: 'primavera',
    dateLabel: 'Domingo de Resurrección',
    monthBadge: 'Semana Santa',
    title: '«Los Judas»',
    photo: './img/real/tradicion-los-judas.webp',
    photoNote: 'Foto ilustrativa de la tradición española del muñeco de Judas (Cañamares, Cuenca); sin foto con licencia libre de Cumbres Mayores',
    source: 'Ayuntamiento de Cumbres Mayores (cumbresmayores.es)',
    summary:
      'Cada Domingo de Resurrección el pueblo amanece con muñecos satíricos de trapo rellenos de paja o serrín colgados entre balcones, ventanas y esquinas por familias, peñas y asociaciones.',
    detail:
      'Los «Judas» caricaturizan con humor escenas cotidianas y de actualidad. El Ayuntamiento convoca un concurso de originalidad y, a mediodía, los más jóvenes suelen derribarlos, apalearlos o quemarlos simbólicamente.'
  },
  {
    id: 'fest-semana-santa',
    season: 'primavera',
    dateLabel: 'Miércoles a Viernes Santo',
    monthBadge: 'Semana Santa',
    title: 'Estaciones de penitencia y procesiones',
    photo: './img/real/tradicion-semana-santa.webp',
    photoNote: 'Iglesia Parroquial de San Miguel Arcángel, sede de la Hermandad en Cumbres Mayores',
    source: 'Parroquia de San Miguel Arcángel · Cofradías y Hermandades de Andalucía',
    summary:
      'La Hermandad de Jesús de la Misericordia y María Madre Dolorosa —nacida de la fusión de las hermandades de Pasión (1934) y de los Dolores— vertebra las salidas procesionales desde San Miguel.',
    detail:
      'Salen Ntro. Padre Jesús Cautivo y M.ª Stma. del Rosario (Miércoles Santo), Jesús de la Misericordia y Ntra. Sra. de los Dolores (Jueves Santo) y el Cristo Yacente junto a la Dolorosa (Viernes Santo).'
  },
  {
    id: 'fest-lunes-albillo',
    season: 'primavera',
    dateLabel: 'Segundo lunes de Pascua',
    monthBadge: 'Abril',
    title: 'Romería del Lunes de Albillo (Lunes In Albis)',
    photo: './img/real/patrimonio-esperanza.webp',
    photoNote: 'Ermita de Nuestra Señora de la Esperanza en Cumbres Mayores',
    source: 'Ayuntamiento de Cumbres Mayores · Diócesis de Huelva',
    summary:
      'Romería patronal en honor a Ntra. Sra. de la Esperanza en cumplimiento de un antiguo voto histórico del pueblo. Vecinos y visitantes pasan la jornada entre las encinas junto a la ermita del siglo XIV.',
    detail:
      'Incluye la Danza de la Virgen de la Esperanza (de los Mozos), misa de campaña, procesión y la tradicional subasta del gallo. Sus danzas están inscritas en el Catálogo General del Patrimonio Histórico Andaluz.'
  },
  {
    id: 'fest-cruces-mayo',
    season: 'primavera',
    dateLabel: '3 de mayo · 1.er fin de semana',
    monthBadge: 'Mayo',
    title: 'Las Cruces de Mayo',
    photo: './img/real/tradicion-cruces-mayo.webp',
    photoNote: 'Imagen ilustrativa de la tradición andaluza de engalanamiento floral de cruces',
    source: 'Ayuntamiento de Cumbres Mayores · Diputación de Huelva · IAPH',
    summary:
      'Celebración primaveral ligada al 3 de mayo (Invención de la Santa Cruz). Los barrios y vecinos engalanan con flores cruces callejeras, patios y portales, participando en los concursos municipales.',
    detail:
      'Uno de los momentos más entrañables es la ronda de canciones populares por los barrios, con visitas señaladas a la Ermita del Amparo y a la Residencia de Ancianos.'
  },
  {
    id: 'fest-corpus-christi',
    season: 'verano',
    dateLabel: 'Junio (Jueves de Corpus y Octava)',
    monthBadge: 'Junio',
    title: 'Corpus Christi, Danza del Corpus y Capeas',
    photo: './img/real/cultura-corpus-toros.webp',
    photoNote: 'Festejos tradicionales en Cumbres Mayores durante el Corpus Christi',
    source: 'Ayuntamiento de Cumbres Mayores · Junta de Andalucía (CGPHA)',
    summary:
      'Las fiestas mayores del calendario cumbreño visten las calles de juncia y romero. La procesión solemne del Santísimo va precedida por la histórica Danza del Corpus al compás de gaita y tamboril.',
    detail:
      'Diez jóvenes danzantes interpretan mudanzas como «la cadena» o «el caracol» avanzando de espaldas sin dejar de mirar a la Custodia. Completan el ciclo las capeas junto a la muralla del castillo.'
  },
  {
    id: 'fest-pinos-sanjuan',
    season: 'verano',
    dateLabel: 'Noche del 23 al 24 de junio',
    monthBadge: 'Junio',
    title: 'Pinos de San Juan',
    photo: './img/real/tradicion-pinos-sanjuan.webp',
    photoNote: 'Panorámica de Cumbres Mayores y su dehesa; lugar donde cada barrio alza su pino en la noche de San Juan',
    source: 'Ayuntamiento de Cumbres Mayores (cumbresmayores.es)',
    summary:
      'Rito vecinal del solsticio de verano: cada barrio coloca un pino en la calle adornado con cadenetas de papel de seda de colores, un espejo y una cebolla, protagonista de antiguas coplillas locales.',
    detail:
      'Al anochecer se forman corros con almireces, panderos y carrañacas. El coro «Raíces Serranas» realiza la ronda por los distintos pinos y la residencia mientras se comparte ponche serrano.'
  },
  {
    id: 'fest-los-jarros',
    season: 'verano',
    dateLabel: '13 y 14 de agosto',
    monthBadge: 'Agosto',
    title: 'El Día de los Jarros',
    photo: './img/real/tradicion-los-jarros.webp',
    photoNote: 'Imagen ilustrativa de alfarería tradicional de barro (botijos y cántaros)',
    source: 'Atlas del Patrimonio Inmaterial de Andalucía (IAPH) · Ayuntamiento',
    summary:
      'Documentada desde 1777 y catalogada por el IAPH, recuerda la antigua romería veraniega de Ntra. Sra. de Gracia, donde alfareros de Tierra de Barros vendían cántaros y botijos junto a los manantiales.',
    detail:
      'Con los recipientes recién comprados nació la «Gran Mojá». Hoy las calles se convierten en una refrescante batalla de agua desde la madrugada del 13 al 14 de agosto en los puntos responsables habilitados por el Ayuntamiento.'
  },
  {
    id: 'fest-noches-cumbrenas',
    season: 'verano',
    dateLabel: 'Primera quincena de agosto',
    monthBadge: 'Agosto',
    title: 'Fiestas de Agosto y «Noches Cumbreñas»',
    photo: './img/real/pueblo-ayuntamiento.webp',
    photoNote: 'Casa Consistorial y Plaza de España de Cumbres Mayores',
    source: 'Ayuntamiento de Cumbres Mayores (cumbresmayores.es)',
    summary:
      'Programación estival que llena el Paseo de Andalucía y las plazas de veladas musicales, teatro, carnaval de verano y actividades culturales pensadas para vecinos y paisanos que vuelven en vacaciones.',
    detail:
      'Incluye el certamen cultural «Noches Cumbreñas» y precede al Día de los Jarros como eje del encuentro estival serrano.'
  },
  {
    id: 'fest-verbena-amparo',
    season: 'otono',
    dateLabel: '8 de septiembre',
    monthBadge: 'Septiembre',
    title: 'Verbena de Ntra. Sra. del Amparo',
    photo: './img/real/patrimonio-amparo.webp',
    photoNote: 'Ermita de Nuestra Señora del Amparo en Cumbres Mayores',
    source: 'Ayuntamiento de Cumbres Mayores (cumbresmayores.es)',
    summary:
      'Celebración centenaria de origen documentado en el siglo XIV en torno a la Ermita de Ntra. Sra. del Amparo, dedicada a la concordia y la convivencia de los vecinos al final del verano.',
    detail:
      'Mantiene costumbres propias como el tradicional «juego del pinche», concursos y degustación del típico ponche serrano, además de la participación de la Danza del Corpus.'
  },
  {
    id: 'fest-candelorios-sanmiguel',
    season: 'otono',
    dateLabel: '28 y 29 de septiembre',
    monthBadge: 'Septiembre',
    title: 'Candelorios y Fiestas de San Miguel Arcángel',
    photo: './img/real/tradicion-candelorios.webp',
    photoNote: 'Imagen ilustrativa de hoguera nocturna tradicional',
    source: 'Ayuntamiento de Cumbres Mayores · Diputación de Huelva',
    summary:
      'En vísperas del patrón de la villa, San Miguel Arcángel (29 de septiembre), se encienden los «candelorios»: hogueras nocturnas populares que iluminan el entorno de la muralla y las plazas del casco antiguo.',
    detail:
      'Al día siguiente se celebran los cultos solemnes y las actividades patronales en honor al titular de la Iglesia Parroquial.'
  },
  {
    id: 'fest-to-santos',
    season: 'otono',
    dateLabel: '31 de octubre – 1 de noviembre',
    monthBadge: 'Noviembre',
    title: '«Tó Santos» (Todos los Santos)',
    photo: './img/real/tradicion-to-santos.webp',
    photoNote: 'Cementerio municipal de Cumbres Mayores entre cipreses y olivares visto desde el Castillo',
    source: 'Ayuntamiento de Cumbres Mayores (cumbresmayores.es)',
    summary:
      'Tradición serrana en torno al Día de Todos los Santos y Fieles Difuntos en la que las familias rinden culto y recuerdo a los antepasados con visitas al cementerio al caer la tarde y la noche.',
    detail:
      'La jornada se acompaña en casas y plazas del consumo compartido de frutos típicos de otoño de la sierra, como castañas asadas, nueces y repostería casera.'
  },
  {
    id: 'fest-saborea',
    season: 'invierno',
    dateLabel: 'Puente de diciembre',
    monthBadge: 'Diciembre',
    title: 'Feria «Saborea Cumbres Mayores»',
    photo: './img/real/cultura-jamon-jabugo.webp',
    photoNote: 'Jamón ibérico de bellota DOP Jabugo curado en la Sierra',
    source: 'Ayuntamiento de Cumbres Mayores (cumbresmayores.es)',
    summary:
      'Gran cita gastronómico-cultural del cerdo 100 % ibérico de bellota que rinde homenaje a la matanza tradicional y a la labor de las matanceras de la localidad.',
    detail:
      'Conocida por elaborar la ración de jamón ibérico más grande del mundo, incluye degustaciones, ruta por secaderos y visitas al Castillo de Sancho IV.'
  },
  {
    id: 'fest-reyes-carnaval',
    season: 'invierno',
    dateLabel: '5 de enero · Febrero',
    monthBadge: 'Invierno',
    title: 'Cabalgata de Reyes y Carnaval',
    photo: './img/real/pueblo-tejados.webp',
    photoNote: 'Caserío blanco y tejados tradicionales de Cumbres Mayores',
    source: 'Ayuntamiento de Cumbres Mayores (cumbresmayores.es)',
    summary:
      'El año abre con la Cabalgata de Reyes Magos del 5 de enero, acompañada por la Banda Municipal de Música y visitas a colectivos y mayores, y sigue en febrero con el Carnaval callejero.',
    detail:
      'Las agrupaciones locales, coplas, disfraces y desfiles por el centro completan el primer tramo del ciclo festivo invernal antes de la Cuaresma.'
  }
];

export const SEED_INCIDENTS = [
  {
    id: 'inc-481',
    trackingCode: 'CM-2026-00481',
    municipalityId: 'mun-cumbresmayores',
    title: 'Piedras sueltas en el empedrado de Calle La Portá',
    description: 'Varias piezas del adoquinado tradicional se mueven al pisar tras las últimas lluvias y dificultan el paso de personas mayores.',
    category: 'vias',
    urgency: 'alta',
    priorityScore: 78,
    status: 'en_proceso',
    assignedDepartmentId: 'dep-vias',
    citizenId: 'demo-seed',
    citizenName: 'María',
    address: 'Calle La Portá',
    lat: 38.0628,
    lng: -6.6459,
    adherentsCount: 14,
    adherentUserIds: [],
    images: [],
    resolutionImages: [],
    resolutionNotes: 'Cuadrilla municipal asentando las piedras sueltas con mortero tradicional.',
    createdAt: '2026-12-12T09:30:00.000Z',
    updatedAt: '2026-12-15T11:15:00.000Z',
    history: [
      { status: 'recibida', timestamp: '2026-12-12T09:30:00.000Z', comment: 'Incidencia comunicada desde el Portal del Ciudadano.' },
      { status: 'en_proceso', timestamp: '2026-12-15T11:15:00.000Z', comment: 'Personal de mantenimiento trabajando en el tramo.' }
    ]
  },
  {
    id: 'inc-479',
    trackingCode: 'CM-2026-00479',
    municipalityId: 'mun-cumbresmayores',
    title: 'Pasamanos con holgura en la subida al Castillo de Sancho IV',
    description: 'El tramo metálico de apoyo cerca del acceso presentaba movimiento al sujetarse.',
    category: 'patrimonio',
    urgency: 'alta',
    priorityScore: 82,
    status: 'resuelta',
    assignedDepartmentId: 'dep-patrimonio',
    citizenId: 'demo-seed',
    citizenName: 'Antonio',
    address: 'Castillo-Fortaleza de Sancho IV (entorno)',
    lat: 38.0617,
    lng: -6.6478,
    adherentsCount: 19,
    adherentUserIds: [],
    images: [],
    resolutionImages: [],
    resolutionNotes: 'Anclajes reforzados sobre piedra y repintado en tono forja.',
    createdAt: '2026-12-06T10:15:00.000Z',
    updatedAt: '2026-12-09T16:40:00.000Z',
    resolvedAt: '2026-12-09T16:40:00.000Z',
    history: [
      { status: 'recibida', timestamp: '2026-12-06T10:15:00.000Z', comment: 'Incidencia registrada.' },
      { status: 'resuelta', timestamp: '2026-12-09T16:40:00.000Z', comment: 'Anclajes reforzados y pintados.' }
    ]
  },
  {
    id: 'inc-483',
    trackingCode: 'CM-2026-00483',
    municipalityId: 'mun-cumbresmayores',
    title: 'Dos farolas apagadas en el tramo alto de Calle Abades',
    description: 'Al anochecer queda sin luz la subida hacia la Plaza de Portugal.',
    category: 'alumbrado',
    urgency: 'media',
    priorityScore: 62,
    status: 'recibida',
    assignedDepartmentId: 'dep-alumbrado',
    citizenId: 'demo-seed',
    citizenName: 'Isabel',
    address: 'Calle Abades',
    lat: 38.0620,
    lng: -6.6462,
    adherentsCount: 8,
    adherentUserIds: [],
    images: [],
    resolutionImages: [],
    resolutionNotes: '',
    createdAt: '2026-12-16T08:15:00.000Z',
    updatedAt: '2026-12-16T08:15:00.000Z',
    history: [{ status: 'recibida', timestamp: '2026-12-16T08:15:00.000Z', comment: 'Incidencia recibida.' }]
  },
  {
    id: 'inc-472',
    trackingCode: 'CM-2026-00472',
    municipalityId: 'mun-cumbresmayores',
    title: 'Pérdida de agua en la base de la Fuente-Cruz del Altozano',
    description: 'El desagüe del pilón drena lento y rezuma humedad hacia el empedrado.',
    category: 'agua',
    urgency: 'media',
    priorityScore: 66,
    status: 'asignada',
    assignedDepartmentId: 'dep-agua',
    citizenId: 'demo-seed',
    citizenName: 'Rafael',
    address: 'Fuente-Cruz del Altozano',
    lat: 38.0631,
    lng: -6.6455,
    adherentsCount: 6,
    adherentUserIds: [],
    images: [],
    resolutionImages: [],
    resolutionNotes: '',
    createdAt: '2026-12-14T10:20:00.000Z',
    updatedAt: '2026-12-15T09:00:00.000Z',
    history: [
      { status: 'recibida', timestamp: '2026-12-14T10:20:00.000Z', comment: 'Incidencia comunicada.' },
      { status: 'asignada', timestamp: '2026-12-15T09:00:00.000Z', comment: 'Asignada a personal de mantenimiento.' }
    ]
  }
];

export const SEED_SUGGESTIONS = [
  {
    id: 'sug-1',
    municipalityId: 'mun-cumbresmayores',
    title: 'Paneles ilustrados sobre el crómlech megalítico del Castillo de Sancho IV',
    description: 'Explicar de forma visual y sencilla para vecinos y visitantes la historia de los menhires prehistóricos conservados dentro de la fortaleza medieval.',
    category: 'patrimonio',
    authorId: 'demo-seed',
    authorName: 'Javier',
    votesCount: 54,
    voterUserIds: [],
    status: 'aprobada',
    budgetEstimate: 'En preparación',
    officialResponse: 'Propuesta aprobada por la Corporación: se integrará señalética discreta en piedra y acero corten.',
    convertedToProject: true,
    createdAt: '2026-11-14T17:20:00.000Z'
  },
  {
    id: 'sug-2',
    municipalityId: 'mun-cumbresmayores',
    title: 'Más sombra natural y bancos cómodos en el Paseo de Andalucía',
    description: 'Plantar arbolado autóctono que aguante bien el verano serrano y colocar bancos con respaldo para las personas mayores.',
    category: 'parques',
    authorId: 'demo-seed',
    authorName: 'Lucía',
    votesCount: 41,
    voterUserIds: [],
    status: 'en_estudio',
    budgetEstimate: 'En valoración',
    officialResponse: 'Estudiando puntos de riego y especies adecuadas.',
    convertedToProject: false,
    createdAt: '2026-11-26T12:00:00.000Z'
  }
];

/**
 * Catálogo oficial y contrastado de Senderos y Caminos de Cumbres Mayores
 * Fuentes: FADMES / FEDME, Ventana del Visitante (Junta de Andalucía), Diputación de Huelva y Ayuntamiento de Cumbres Mayores.
 */
export const TRAILS_CATALOG = [
  {
    id: 'trail-pra-447',
    code: 'PR-A 447',
    source: 'Homologado FADMES · Ayuntamiento de Cumbres Mayores',
    name: 'Sendero Circular «Cumbres Mayores, Calidad por Naturaleza»',
    difficulty: 'Media',
    distanceKm: '15,3 km',
    duration: '4 h 15 min',
    elevationGain: '+421 m',
    format: 'Circular',
    startPoint: 'Paseo de Andalucía (Cumbres Mayores)',
    lat: 38.0635,
    lng: -6.6450,
    photo: './img/real/sendero-pra447-dehesa.webp',
    photoAlt: 'Dehesas de encinas y colinas del Parque Natural en el recorrido circular PR-A 447 de Cumbres Mayores',
    description:
      'Ruta circular insignia homologada por la Federación Andaluza de Deportes de Montaña (MIDE media, 548–698 m de altitud) que parte del Paseo de Andalucía y rodea el término cumbreño entre dehesas centenarias de encinas y alcornoques. El trazado recorre viejas callejas ganaderas delimitadas por paredones de piedra seca donde pasta en libertad el cerdo 100 % ibérico de bellota en época de montanera. A lo largo de sus 15,3 kilómetros regala amplias panorámicas de la silueta amurallada del Castillo de Sancho IV y de la torre de San Miguel recortadas sobre la sierra. Combina pistas terrizas cómodas con repechos suaves de media montaña ideales para una mañana de senderismo.'
  },
  {
    id: 'trail-cumbres-enmedio',
    code: 'SL / Vía Pecuaria',
    source: 'Red Oficial Junta de Andalucía · Ventana del Visitante',
    name: 'Sendero Cumbres Mayores – Cumbres de Enmedio (Barranco de la Magdalena)',
    difficulty: 'Media',
    distanceKm: '6,3 km (solo ida)',
    duration: '2 h 00 min',
    elevationGain: '+210 m',
    format: 'Lineal (vía pecuaria)',
    startPoint: 'Salida oeste del casco urbano hacia la vereda de Enmedio',
    lat: 38.0618,
    lng: -6.6512,
    photo: './img/real/sendero-cumbres-enmedio.webp',
    photoAlt: 'Caserío serrano de Cumbres de Enmedio rodeado de encinares al final del sendero desde Cumbres Mayores',
    description:
      'Itinerario oficial del Parque Natural Sierra de Aracena y Picos de Aroche recogido en la Ventana del Visitante de la Junta de Andalucía que enlaza nuestra villa con Cumbres de Enmedio, el municipio con menor población de toda Andalucía. El camino avanza por una histórica vía pecuaria flanqueada por encinares maduros, majadas ganaderas y muros tradicionales cubiertos de musgo y líquenes. Su tramo más singular desciende y remonta el pedregoso Barranco de la Magdalena, abriendo vistas limpias hacia las cuencas de los ríos Sillo y Múrtigas. Aunque la distancia lineal es moderada, el firme irregular del barranco y el regreso opcional a pie hasta completar doce kilómetros y medio justifican su catalogación de dificultad media.'
  },
  {
    id: 'trail-gr48-etapa3',
    code: 'GR-48 · Etapa 3',
    source: 'Gran Recorrido Sierra Morena · Homologado FEDME / FADMES',
    name: 'Sendero de Sierra Morena: Cumbres de San Bartolomé – Cumbres Mayores',
    difficulty: 'Baja',
    distanceKm: '10,8 km',
    duration: '3 h 00 min',
    elevationGain: '+180 m',
    format: 'Lineal',
    startPoint: 'Llegada / salida oeste por callejas de la Sierra del Viento',
    lat: 38.0615,
    lng: -6.6495,
    photo: './img/real/sendero-gr48-sanbartolome.webp',
    photoAlt: 'Valle adehesado y camino tradicional de la etapa 3 del GR-48 hacia Cumbres Mayores',
    description:
      'Tercera etapa oficial del gran sendero transversal GR-48 de Sierra Morena, considerado uno de los tramos más agradecidos y llevaderos de toda la travesía norte del Parque Natural. Discurre por veredas anchas de tierra compacta y antiguas callejas de pizarra con desniveles muy tendidos, rozando el caserío blanco de Cumbres de Enmedio antes de enfilar hacia Cumbres Mayores. Durante el paseo se disfrutan vistas despejadas sobre el valle de la Rivera de Huelva y las lomas adehesadas de la Sierra del Viento, muy frecuentadas por milanos, buitres leonados y rabilargos. Su perfil amable y la excelente señalización rojiblanca lo convierten en una opción de dificultad baja perfecta para familias y grupos.'
  },
  {
    id: 'trail-gr48-etapa4',
    code: 'GR-48 · Etapa 4',
    source: 'Gran Recorrido Sierra Morena · Homologado FEDME / FADMES',
    name: 'Sendero de Sierra Morena: Cumbres Mayores – Hinojales',
    difficulty: 'Media',
    distanceKm: '12,6 km',
    duration: '3 h 45 min',
    elevationGain: '+460 m',
    format: 'Lineal',
    startPoint: 'Salida este desde Cumbres Mayores hacia el camino viejo de Hinojales',
    lat: 38.0626,
    lng: -6.6425,
    photo: './img/real/sendero-gr48-hinojales.webp',
    photoAlt: 'Llegada entre encinas hacia Hinojales siguiendo la etapa 4 del sendero GR-48 desde Cumbres Mayores',
    description:
      'Cuarta etapa del GR-48 que abandona Cumbres Mayores por el este siguiendo antiguos caminos empedrados de herradura utilizados durante siglos por arrieros y comerciantes serranos. El recorrido atraviesa umbrías frescas donde la encina deja paso a quejigos, alcornoques, madroños y pequeños rodales de castaño en las vaguadas más húmedas. A mitad de trayecto salva varios barrancos estacionales y collados con subidas sostenidas que acumulan más de cuatrocientos cincuenta metros de desnivel positivo antes de divisar el blanco caserío de Hinojales. Es una ruta de enorme valor paisajístico y etnográfico, catalogada con dificultad media por sus pendientes continuadas y tramos de empedrado antiguo.'
  },
  {
    id: 'trail-ermita-esperanza',
    code: 'Camino Local',
    source: 'Ruta Tradicional Municipal · Patrimonio y Dehesa',
    name: 'Camino Circular de la Ermita de Ntra. Sra. de la Esperanza',
    difficulty: 'Baja',
    distanceKm: '6,4 km',
    duration: '1 h 45 min',
    elevationGain: '+95 m',
    format: 'Circular',
    startPoint: 'Fuente-Cruz del Altozano / Paseo de Andalucía',
    lat: 38.0640,
    lng: -6.6448,
    photo: './img/real/patrimonio-esperanza.webp',
    photoAlt: 'Soportales blancos de la Ermita de Nuestra Señora de la Esperanza rodeada de dehesa en Cumbres Mayores',
    description:
      'Paseo tradicional y muy querido por los vecinos que parte del entorno de la Fuente-Cruz del Altozano siguiendo el camino histórico de la Romería del Lunes de Albillo. El trazado, prácticamente llano y sombreado por encinas centenarias y huertas serranas, conduce hasta la Ermita gótico-mudéjar de Nuestra Señora de la Esperanza, levantada en el siglo XIV. Tras rodear la arquería encalada del santuario y sus praderas de descanso, el camino regresa de forma circular conectando con tranquilas callejas rurales de vuelta al casco urbano. Por su corta longitud, escaso desnivel y cercanía constante al pueblo, presenta una dificultad baja apta para todas las edades.'
  },
  {
    id: 'trail-rivera-sillo',
    code: 'Travesía Norte',
    source: 'Circuito Provincial Diputación de Huelva · Frontera Extremeña',
    name: 'Travesía de la Rivera del Sillo y Dehesas del Norte',
    difficulty: 'Alta',
    distanceKm: '19,5 km',
    duration: '5 h 45 min',
    elevationGain: '+540 m',
    format: 'Circular de gran fondo',
    startPoint: 'Paseo de Andalucía / Vereda norte hacia la Rivera del Sillo',
    lat: 38.0710,
    lng: -6.6430,
    photo: './img/real/sendero-rivera-sillo.webp',
    photoAlt: 'Bosque mediterráneo cerrado de alcornoques y encinas en los barrancos hacia la Rivera del Sillo',
    description:
      'Ruta de gran fondo inspirada en las travesías serranas del circuito provincial de la Diputación de Huelva que se adentra en los parajes más bravos y solitarios al norte del término municipal. Desciende por antiguos caminos de contrabandistas y lomas de monte mediterráneo cerrado hasta aproximarse a la Rivera del Sillo, frontera natural e histórica entre la provincia de Huelva y tierras extremeñas de Badajoz. El bosque de ribera, con fresnos, adelfas y galápagos, contrasta con las exigentes cuestas de regreso que superan los quinientos metros de desnivel acumulado. Por su kilometraje cercano a los veinte kilómetros, la ausencia de fuentes intermedias y sus fuertes repechos, requiere buena preparación física y se clasifica con dificultad alta.'
  },
  {
    id: 'trail-fuente-magdalena',
    code: 'Paseo del Agua',
    source: 'Patrimonio Hidráulico y Etnográfico · Cumbres Mayores',
    name: 'Paseo de la Fuente de la Magdalena y Ermita de Santa María Magdalena',
    difficulty: 'Baja',
    distanceKm: '2,8 km (ida y vuelta)',
    duration: '0 h 50 min',
    elevationGain: '+55 m',
    format: 'Lineal corto',
    startPoint: 'Plaza de España / Salida hacia la Fuente de la Magdalena',
    lat: 38.0602,
    lng: -6.6498,
    photo: './img/real/sendero-fuente-magdalena.webp',
    photoAlt: 'Pilar histórico y agua de la Fuente de la Magdalena en Cumbres Mayores',
    description:
      'Recorrido muy accesible ideal para familias y visitantes que conecta el casco urbano con dos enclaves históricos clave del agua y la arquitectura medieval cumbreña: la Fuente de la Magdalena y el ábside de la antigua Ermita de Santa María Magdalena. El trazado avanza junto a muros de piedra seca, huertas tradicionales y olivares serranos con apenas desnivel. La fuente, tradicional abrevadero y punto de descanso en los caminos hacia poniente, conserva su pila labrada en piedra. Es la caminata más corta y sencilla del municipio para descubrir su entorno inmediato en menos de una hora.'
  },
  {
    id: 'trail-canada-soriana',
    code: 'VP · Junta de Andalucía',
    source: 'Catálogo Oficial de Vías Pecuarias · Junta de Andalucía',
    name: 'Cañada Real Soriana (tramo de Cumbres Mayores)',
    difficulty: 'Baja',
    distanceKm: '6,0 km (6.043 m)',
    duration: '1 h 40 min',
    elevationGain: '+110 m',
    format: 'Lineal (vía pecuaria)',
    startPoint: 'Entorno amurallado / Paso histórico de la trashumancia',
    lat: 38.0630,
    lng: -6.6462,
    photo: './img/real/sendero-canada-soriana.webp',
    photoAlt: 'Muralla del Castillo de Sancho IV y sierras de paso de la Cañada Real Soriana en Cumbres Mayores',
    description:
      'Tramo oficialmente clasificado y deslindado en la orden de vías pecuarias de la Junta de Andalucía dentro del término de Cumbres Mayores, con una longitud de 6.043 metros y una anchura legal de 75 metros. Forma parte de una de las grandes arterias trashumantes históricas de la península ibérica que conectaba pastos serranos y extremeños. Su firme ancho, despejado y sin pendientes bruscas permite caminar cómodamente entre encinas, cercados de piedra y vistas abiertas hacia la fortaleza de Sancho IV. Resulta perfecta para senderismo suave o paseo cultural.'
  },
  {
    id: 'trail-vereda-portugal',
    code: 'VP · Junta de Andalucía',
    source: 'Catálogo Oficial de Vías Pecuarias · Junta de Andalucía',
    name: 'Vereda de Portugal (tramo de Cumbres Mayores)',
    difficulty: 'Media',
    distanceKm: '7,6 km (7.567 m)',
    duration: '2 h 15 min',
    elevationGain: '+195 m',
    format: 'Lineal (vía pecuaria)',
    startPoint: 'Bajada oeste del Castillo hacia la frontera histórica',
    lat: 38.0612,
    lng: -6.6535,
    photo: './img/real/sendero-vereda-portugal.webp',
    photoAlt: 'Horizonte occidental de dehesas desde el Castillo de Cumbres Mayores en dirección a la Vereda de Portugal',
    description:
      'Vía pecuaria catalogada oficialmente por la Junta de Andalucía con 7.567 metros de recorrido en el término municipal y 20 metros de anchura legal. Recuerda los antiguos vínculos comerciales, ganaderos y fronterizos de la Banda Gallega con las vecinas tierras portuguesas del Alentejo y el sur de Badajoz. El itinerario desciende suavemente desde la zona alta del caserío entre olivares, alcornoques y callejas pedregosas ofreciendo grandes horizontes hacia poniente. Su carácter abierto y algunos tramos irregulares en pista la sitúan en dificultad media.'
  },
  {
    id: 'trail-noria-riofrio',
    code: 'Circular Local',
    source: 'Senderismo Sevilla · Ruta de la Noria y Ríofrío',
    name: 'Circular de La Noria, Cruz del Puerto, Barranco de Ríofrío y Cerro Centiane',
    difficulty: 'Media',
    distanceKm: '15,0 km',
    duration: '4 h 15 min',
    elevationGain: '+390 m',
    format: 'Circular',
    startPoint: 'Plaza de Portugal / Camino de La Noria',
    lat: 38.0595,
    lng: -6.6435,
    photo: './img/real/sendero-riofrio-estacion.webp',
    photoAlt: 'Estación de ferrocarril y lomas serranas en Cumbres Mayores',
    description:
      'Itinerario circular completo muy popular entre clubes serranos que parte de la zona de Plaza de Portugal o el Paseo de Andalucía y enlaza parajes rurales emblemáticos del municipio. Avanza por La Noria y la Cruz del Puerto para discurrir en paralelo a la línea férrea antes de cruzar el húmedo Barranco de Ríofrío, repleto de vegetación de ribera. Luego bordea las laderas del Cerro Centiane con magníficas vistas y retorna pasando cerca de la Estación de Cumbres Mayores, el camino de Guadalperal y la Fuente Nueva. Combina tramos llanos con repechos mantenidos.'
  },
  {
    id: 'trail-canaveral-leon',
    code: 'Camino Histórico',
    source: 'Turismo Sierra de Aracena · Vía Pecuaria',
    name: 'Cumbres Mayores – Cañaveral de León (Cañada de los Lobos)',
    difficulty: 'Media',
    distanceKm: '11,5 km (solo ida)',
    duration: '3 h 15 min',
    elevationGain: '+280 m',
    format: 'Lineal',
    startPoint: 'Salida sureste tras cruzar la vía del tren hacia la Cañada de los Lobos',
    lat: 38.0510,
    lng: -6.6250,
    photo: './img/real/sendero-canaveral.webp',
    photoAlt: 'Camino rural entre monte mediterráneo y pinos en la Sierra de Aracena',
    description:
      'Sendero intercomarcal recogido en Turismo Sierra de Aracena que comunica Cumbres Mayores con Cañaveral de León atravesando parajes silenciosos de dehesa y monte bajo. Cruza la vía del tren y avanza junto a la Cañada de los Lobos y Suerte Víbora antes de bordear el barranco de la Corte y enlazar con tramos de la Colada del Camino de Sevilla. Sus callejas delimitadas por muros de piedra y la ausencia de grandes urbanizaciones permiten disfrutar de la flora y fauna serranas en estado puro.'
  },
  {
    id: 'trail-encinasola-gr48',
    code: 'GR-48 · Etapa 2',
    source: 'Gran Recorrido Sierra Morena · Junta de Andalucía',
    name: 'Vereda de Encinasola a Cumbres (enlace GR-48 con Cumbres de San Bartolomé)',
    difficulty: 'Alta',
    distanceKm: '17,0 km (etapa)',
    duration: '4 h 45 min',
    elevationGain: '+490 m',
    format: 'Lineal (enlace comarcal)',
    startPoint: 'Enlace oeste desde Cumbres de San Bartolomé hacia Encinasola',
    lat: 38.0785,
    lng: -6.7150,
    photo: './img/real/sendero-encinasola.webp',
    photoAlt: 'Camino serrano entre encinares y dehesas del tramo occidental de Sierra Morena',
    description:
      'Prolongación occidental natural de las rutas de las Tres Cumbres que conecta el eje del GR-48 y el deslinde oficial de la Vereda de Encinasola a Cumbres (más de 12,5 km en el término de Cumbres de San Bartolomé) hasta la localidad fronteriza de Encinasola. Atraviesa valles angostos, barrancos ganaderos y dehesas extensas de gran valor ecológico con desniveles continuados. Se incluye como ruta de enlace de referencia para senderistas experimentados que deseen completar la travesía norte completa de la Sierra.'
  }
];

/**
 * Información oficial contrastada sobre espacios para Caravanas y Autocaravanas en Cumbres Mayores
 */
export const CARAVAN_AREA_INFO = {
  name: 'Área Municipal de Caravanas y Autocaravanas «El Cercao Largo»',
  accessRoad: 'Carretera A-5300 (acceso norte/afueras del casco urbano)',
  walkingDistance: 'A 5–10 minutos a pie de la Plaza de España y del Castillo de Sancho IV',
  price: 'Gratuita · Espacio público municipal habilitado',
  spots: '5 a 8 plazas amplias sobre firme pavimentado y nivelado en zona alta con vistas a la sierra',
  services: [
    'Toma de agua potable limpia para llenado de depósitos',
    'Rejilla y punto habilitado para vaciado de aguas grises',
    'Punto de vaciado de aguas negras (WC químico) y contenedores de residuos',
    'Ubicación tranquila y panorámica ideal en fiestas (Saborea Cumbres, Corpus Christi, Romerías)'
  ],
  civicNotice:
    'No dispone de tomas de electricidad. Por seguridad ciudadana, es obligatorio dejar siempre completamente libre la rampa y el perímetro señalizado del helipuerto sanitario de emergencias colindante.'
};

/**
 * Anuncios semilla de respaldo para «Alquila en Cumbres»
 */
export const SEED_RENTALS = [
  {
    id: 'rent-cm-1',
    ownerId: 'usr-citizen-maria',
    ownerName: 'María Carmen M.',
    title: 'Casa serrana con patio y chimenea junto a Plaza de España',
    zone: 'Entorno Plaza de España / Calle La Portá',
    priceLabel: '130 € / noche (casa completa, 6 plazas)',
    capacity: 6,
    bedrooms: 3,
    contactPhone: '600 000 000 (Demo)',
    contactEmail: 'maria.vecina@correo.es',
    availabilityTag: 'Disponible en Fiestas, Saborea y Puentes',
    availabilityStatus: 'disponible',
    verifiedByCouncil: true,
    reportsCount: 0,
    reportedBy: [],
    description:
      'Casa tradicional cumbreña de dos plantas recién acondicionada a dos minutos a pie de la Plaza de España y de la subida al Castillo de Sancho IV.\nDispone de 3 dormitorios amplios (dos con cama de matrimonio y uno doble, capacidad cómoda hasta 6 personas), dos baños completos y salón con chimenea de leña.\nCocina totalmente equipada con menaje completo, cafetera, horno, microondas y despensa, además de patio interior encalado ideal para desayunar al fresco.\nCalefacción en todas las estancias para los días fríos del puente de diciembre (Saborea Cumbres Mayores) y muros gruesos muy frescos durante las fiestas del Corpus en junio.\nPrecio orientativo: 130 € por noche para la casa completa (estancia mínima de 2 noches; consultar tarifa especial para semana completa o grupos familiares).\nSe entrega con ropa de cama, toallas y leña de encina para el primer encendido. Trato directo con propietarios del pueblo sin comisiones de agencias.',
    images: ['./img/real/pueblo-tejados.webp', './img/real/hero-cumbres-760.webp'],
    createdAt: '2026-12-15T10:00:00.000Z'
  },
  {
    id: 'rent-cm-2',
    ownerId: 'usr-admin-corporacion',
    ownerName: 'Vecino de Calle Abades',
    title: 'Vivienda luminosa con vistas a San Miguel para fiestas y escapadas',
    zone: 'Calle Abades / Barrio Alto',
    priceLabel: '85 € – 105 € / noche (4 plazas)',
    capacity: 4,
    bedrooms: 2,
    contactPhone: '600 111 222 (Demo)',
    contactEmail: '',
    availabilityTag: 'Fines de semana, Corpus y Romerías',
    availabilityStatus: 'disponible',
    verifiedByCouncil: false,
    reportsCount: 0,
    reportedBy: [],
    description:
      'Vivienda acogedora y luminosa en el entorno tranquilo de Calle Abades, pensada para parejas o familias que visitan Cumbres Mayores en fiestas, romerías o rutas de senderismo.\nCuenta con 2 habitaciones exteriores, cuarto de baño reformado, salón-comedor con estufa de pellets y balcón con vistas a los tejados serranos y a la torre de San Miguel.\nMuy fácil aparcamiento en las calles cercanas y acceso directo a pie tanto a las bodegas y secaderos como al inicio del sendero PR-A 447.\nPrecio: 85 € / noche en fin de semana ordinario y 105 € / noche en puentes festivos (Corpus Christi, Saborea Cumbres o Semana Santa).\nAdmite mascotas educadas bajo consulta previa. Entrada flexible y recomendaciones locales sobre dónde comprar jamón ibérico y chacinas artesanas.',
    images: ['./img/real/patrimonio-san-miguel.webp', './img/real/pueblo-tejados.webp'],
    createdAt: '2026-12-16T12:00:00.000Z'
  }
];
