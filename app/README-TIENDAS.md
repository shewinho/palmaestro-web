# Publicar App Pa´l Maestro en Google Play Store y Apple App Store

La **App Pública Pa´l Maestro** (`/app/`) ya funciona hoy mismo como **PWA instalable gratuita** (Android, iPhone y PC) con modo offline para calculadoras de obra.

Cuando quieras dar el salto y publicarla como app nativa en tiendas, **no necesitas reescribir el código**:

## Opción 1 — Google Play Store rápido (TWA con Bubblewrap · \$25 USD pago único)
1. Crea tu cuenta de desarrollador en Google Play Console (\$25 USD una sola vez).
2. En tu PC ejecuta:
   ```bash
   npx @bubblewrap/cli init --manifest https://shewinho.github.io/palmaestro-web/app/manifest.webmanifest
   npx @bubblewrap/cli build
   ```
3. Sube el archivo `.aab` generado a Google Play Console y coloca `assetlinks.json` en `.well-known/assetlinks.json` para abrirla sin barra de Chrome.

## Opción 2 — Android + iOS juntos (Capacitor)
1. Inicializa Capacitor apuntando `webDir` a la carpeta raíz de `palmaestro-web`:
   ```bash
   npm init -y
   npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
   npx cap init "Pa'l Maestro" "xyz.palmaestro.app" --web-dir .
   npx cap add android
   npx cap add ios
   ```
2. Cada vez que actualices cualquier herramienta en `palmaestro-web/apps/`, corre `npx cap sync` y genera tu nueva versión para Google Play (\$25 USD único) o Apple App Store (\$99 USD/año).

> **Privacidad:** Tu *Centro de Mando* (`admin/`, `dashboard-state.json`, `mobile-sync.json`) está excluido en `.gitignore` y nunca se incluye en la app pública.
