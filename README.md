# Portal del Ciudadano — Cumbres Mayores (Huelva)

> **Aviso importante:** Este proyecto es una **propuesta de demostración técnica** y **no** es la sede electrónica oficial del Ayuntamiento de Cumbres Mayores.

## Características principales

- **Base de datos SQL real en la nube (Cloudflare D1 `aytocm-cumbres-db`) + API Worker (`worker/index.js`)**:
  - Proyecto independiente que no interfiere con ninguna otra base de datos existente.
  - Autenticación verificada en servidor con **PBKDF2-SHA256** y sesiones seguras `HttpOnly`.
  - **Tres roles estrictos en servidor**:
    1. **Ciudadano (`citizen`)**: rol por defecto al registrarse; permite informarse, consultar el mapa y bandos, apoyar incidencias (`+1`) y **avisar de incidencias** en cualquier punto del pueblo.
    2. **Personal de mantenimiento (`maintenance`)**: permite gestionar la cola operativa y **cambiar el estado de las incidencias**, añadir notas técnicas y fotografías del arreglo.
    3. **Corporación del Ayuntamiento (`admin`)**: acceso exclusivo para miembros de la corporación municipal; incluye métricas por área, exportación de informe PDF para el Pleno, respuesta oficial a propuestas y gestión de roles de usuarios.
- **Fotografías 100 % reales de Cumbres Mayores (Wikimedia Commons, optimizadas a WebP)**:
  - Portada con el **Castillo-Fortaleza de Sancho IV** y la torre de **San Miguel Arcángel**.
  - **Paseo Patrimonial** con fotos reales del Castillo y sus menhires prehistóricos, Iglesia de San Miguel, Ermita de la Esperanza, Ermita del Amparo, Portada de las Franciscanas Clarisas y Fuente-Cruz del Altozano.
  - **Cultura, Gastronomía y Tradiciones**: Jamón Ibérico de Bellota DOP Jabugo / *Saborea Cumbres Mayores*, montanera en la dehesa, Corpus Christi y capeas junto a la fortaleza, y crómlech megalítico de 4.000 años.
- **Seguridad, Accesibilidad, RGPD y CI/CD**:
  - Compilación en `public/` con cabeceras estrictas (`static/_headers`: CSP sin `unsafe-inline` en scripts, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Permissions-Policy`).
  - Escapado automático de HTML (`html\`...\``) contra XSS, panel de accesibilidad, modo claro/oscuro, traducción ES/EN, tour guiado y cola offline en IndexedDB.

## Comandos

- Desarrollo local: `npm run dev`
- Verificación completa (ESLint + Vitest + Build): `npm run check`
