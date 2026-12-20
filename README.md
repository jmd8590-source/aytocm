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
- **Senderos y caminos oficiales**:
  - Catálogo contrastado (FADMES/FEDME, Junta de Andalucía *Ventana del Visitante*, GR-48 Sierra Morena y red local) con fotografía real, descripción detallada, filtro por dificultad (**Baja**, **Media**, **Alta**) y aviso rápido de incidencias en ruta.
- **Alquila en Cumbres + Área Municipal de Caravanas y Autocaravanas «El Cercao Largo»**:
  - Tablón vecinal para ofrecer casas en alquiler durante fiestas (*Saborea Cumbres Mayores*, *Corpus Christi*, romerías y puentes) con hasta **10 fotografías** por vivienda y descripción detallada.
  - Aviso destacado en portada, guía del pueblo y alquileres sobre los espacios municipales gratuitos habilitados junto a la A-5300 para caravanas y autocaravanas.
- **Mapa en vivo, Ajustes de cuenta y Alerta prioritaria de Administración**:
  - Mapa interactivo de Cumbres Mayores (Callejero OpenStreetMap, Relieve y Satélite) con marcadores de incidencias, patrimonio y área de autocaravanas.
  - Botón **Ajustes** en la barra superior para editar nombre, correo, teléfono y contraseña en vivo.
  - Opción **«Agregar opción»** en **Tipo de aviso** para registrar cualquier tipo de incidencia personalizada.
  - **Aviso a pantalla completa** al entrar al Panel de la Corporación Municipal cuando existen incidencias nuevas en estado *Recibida*.
- **Seguridad, Accesibilidad, RGPD y CI/CD**:
  - Compilación en `public/` con cabeceras estrictas (`static/_headers`: CSP sin `unsafe-inline` en scripts, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Permissions-Policy`).
  - CORS estricto por origen exacto, validación de imágenes en servidor, revocación de sesiones al cambiar contraseña y Service Worker offline con exclusión de `/api/*`.

## Comandos

- Desarrollo local: `npm run dev`
- Verificación completa (ESLint + Vitest + Build): `npm run check`
