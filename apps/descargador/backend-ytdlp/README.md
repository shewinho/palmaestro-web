---
title: Pal Maestro Descargador
emoji: 🎬
colorFrom: yellow
colorTo: blue
sdk: docker
app_port: 7860
pinned: false
---

# Motor de Descarga · Pa´l Maestro (`palmaestro.xyz`)

Micro-servidor gratuito con `yt-dlp` + `ffmpeg` para el **Descargador Maestro**.
Expone:
- `GET /health` → chequeo de estado
- `POST /api/info` → título, duración, miniatura y plataforma
- `GET /api/download?url=...&mode=video|audio|mute&format=mp4|webm|mp3|wav|m4a|ogg&quality=1080` → descarga directa con limpieza automática de `/tmp`
