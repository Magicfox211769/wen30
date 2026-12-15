# Invitación · Wen 30

Sitio estático (HTML, CSS y JavaScript), sin dependencias que instalar.

## Archivos
- `index.html`: la invitación.
- `app.js`: datos editables (fecha, lugar, links, WhatsApp, URL de Google Sheets) en `CONFIG`.
- `generador.html`: página para crear un link con nombre por invitado. No la compartas.
- `evento.ics`: archivo de calendario para iPhone/Apple.
- `og.jpg`: imagen de vista previa al compartir en WhatsApp.
- `apps-script/Codigo.gs`: código para guardar las confirmaciones en Google Sheets.
- `fotos/`, `musica/`: recursos.

## Pendientes antes de enviar
1. Conectar Google Sheets (ver abajo) y pegar la URL en `app.js` → `sheetsUrl`.
2. (Hecho) Firma: "Con cariño, Jafet".
3. Cuando tengas la dirección final, cambiar en `index.html` la línea `og:image` por la dirección completa, por ejemplo `https://usuario.github.io/wen30/og.jpg`.

## Conectar Google Sheets (unos 10 minutos)
1. Abre la hoja de Google → Extensiones → Apps Script.
2. Borra lo que haya y pega el contenido de `apps-script/Codigo.gs`. Guarda.
3. Implementar → Nueva implementación → Tipo: Aplicación web.
   - Ejecutar como: Yo.
   - Quién tiene acceso: Cualquier usuario.
4. Autoriza los permisos y copia la URL que termina en `/exec`.
5. Pégala en `app.js`, en `sheetsUrl: '...'`.

## Publicar con GitHub Pages
1. Sube esta carpeta al repositorio (en la raíz).
2. En GitHub: Settings → Pages → Source: Deploy from a branch → `main` / root.
3. La invitación queda en `https://TU-USUARIO.github.io/NOMBRE-REPO/` y el generador en `.../generador.html`.
