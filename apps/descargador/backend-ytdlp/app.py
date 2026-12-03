"""
Motor de descarga gratuito para Descargador Maestro (palmaestro.xyz)
Listo para Hugging Face Spaces (SDK: Docker · puerto 7860) con limpieza automática en /tmp.
"""
import os
import re
import shutil
import tempfile
import urllib.parse
from pathlib import Path

from fastapi import BackgroundTasks, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import yt_dlp

MAX_DURATION_SEC = 1800  # 30 min máx para cuidar ancho de banda gratuito
MAX_FILESIZE_BYTES = 180 * 1024 * 1024  # 180 MB máx

app = FastAPI(title="Pal Maestro Descargador API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["Content-Disposition"],
)


class InfoReq(BaseModel):
    url: str


def safe_filename(title: str, ext: str) -> str:
    clean = re.sub(r"[^\w\s\-áéíóúÁÉÍÓÚñÑ]", "", title or "video_palmaestro").strip()
    clean = re.sub(r"\s+", "_", clean)[:70] or "video_palmaestro"
    return f"{clean}.{ext}"


def base_ydl_opts() -> dict:
    return {
        "quiet": True,
        "no_warnings": True,
        "noplaylist": True,
        "socket_timeout": 20,
        "retries": 2,
        "extractor_args": {
            "youtube": {
                "player_client": ["ios", "android", "web"],
            }
        },
    }


def cleanup_dir(path: str):
    shutil.rmtree(path, ignore_errors=True)


@app.get("/")
@app.get("/health")
def health():
    return {"ok": True, "service": "palmaestro-descargador", "engine": "yt-dlp+ffmpeg"}


@app.post("/api/info")
def media_info(req: InfoReq):
    url = (req.url or "").strip()
    if not url.startswith(("http://", "https://")):
        raise HTTPException(status_code=400, detail="Enlace no válido.")
    opts = base_ydl_opts()
    try:
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(url, download=False)
            dur = info.get("duration") or 0
            if dur and dur > MAX_DURATION_SEC:
                raise HTTPException(
                    status_code=413,
                    detail="El video supera los 30 minutos (límite del servidor gratuito).",
                )
            return {
                "ok": True,
                "title": info.get("title") or "Video sin título",
                "duration": dur,
                "uploader": info.get("uploader") or info.get("channel") or "",
                "thumbnail": info.get("thumbnail") or "",
                "extractor": info.get("extractor_key") or "Web",
            }
    except HTTPException:
        raise
    except Exception as exc:
        msg = str(exc)
        if "Sign in to confirm" in msg or "bot" in msg.lower():
            raise HTTPException(
                status_code=422,
                detail="Esta plataforma bloqueó temporalmente la descarga desde servidores en la nube. Intenta de nuevo en unos minutos o con otro enlace.",
            )
        raise HTTPException(status_code=422, detail=f"No se pudo analizar este enlace: {msg[:180]}")


@app.get("/api/download")
def download_media(
    background_tasks: BackgroundTasks,
    url: str = Query(..., min_length=8),
    mode: str = Query("video"),
    format: str = Query("mp4"),
    quality: str = Query("1080"),
):
    clean_url = url.strip()
    if not clean_url.startswith(("http://", "https://")):
        raise HTTPException(status_code=400, detail="Enlace no válido.")

    fmt = format.lower()
    if fmt not in ("mp4", "webm", "mp3", "wav", "m4a", "ogg"):
        fmt = "mp4"
    is_audio = mode == "audio" or fmt in ("mp3", "wav", "m4a", "ogg")

    tmpdir = tempfile.mkdtemp(prefix="pm_dl_", dir="/tmp")
    outtmpl = os.path.join(tmpdir, "media.%(ext)s")
    opts = base_ydl_opts()
    opts["outtmpl"] = outtmpl
    opts["max_filesize"] = MAX_FILESIZE_BYTES

    if is_audio:
        af = fmt if fmt in ("mp3", "wav", "m4a", "ogg") else "mp3"
        opts["format"] = "bestaudio/best"
        opts["postprocessors"] = [
            {
                "key": "FFmpegExtractAudio",
                "preferredcodec": af,
                "preferredquality": "192",
            }
        ]
        target_ext = af
    else:
        vf = "webm" if fmt == "webm" else "mp4"
        h = f"[height<={quality}]" if quality.isdigit() else ""
        if mode == "mute":
            opts["format"] = f"bestvideo{h}/best{h}/best"
        else:
            opts["format"] = f"bestvideo{h}+bestaudio/best{h}/best"
        opts["merge_output_format"] = vf
        target_ext = vf

    try:
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(clean_url, download=True)
            dur = info.get("duration") or 0
            if dur and dur > MAX_DURATION_SEC:
                cleanup_dir(tmpdir)
                raise HTTPException(status_code=413, detail="El video supera los 30 minutos.")
            title = info.get("title") or "video_palmaestro"

        files = [f for f in Path(tmpdir).iterdir() if f.is_file() and not f.name.endswith(".part")]
        if not files:
            cleanup_dir(tmpdir)
            raise HTTPException(status_code=500, detail="No se generó el archivo final.")

        out_file = max(files, key=lambda p: p.stat().st_size)
        real_ext = out_file.suffix.lstrip(".") or target_ext
        dl_name = safe_filename(title, real_ext)
        encoded_name = urllib.parse.quote(dl_name)

        background_tasks.add_task(cleanup_dir, tmpdir)
        return FileResponse(
            path=str(out_file),
            media_type="application/octet-stream",
            filename=dl_name,
            headers={"Content-Disposition": f"attachment; filename*=UTF-8''{encoded_name}"},
        )
    except HTTPException:
        cleanup_dir(tmpdir)
        raise
    except Exception as exc:
        cleanup_dir(tmpdir)
        msg = str(exc)
        if "Sign in to confirm" in msg or "bot" in msg.lower():
            raise HTTPException(
                status_code=422,
                detail="YouTube bloqueó temporalmente la descarga desde el servidor gratuito. Prueba otro video o reintenta más tarde.",
            )
        raise HTTPException(status_code=422, detail=f"No se pudo descargar: {msg[:180]}")
