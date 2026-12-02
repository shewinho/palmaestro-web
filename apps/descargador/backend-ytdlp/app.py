"""
Micro-servidor gratuito yt-dlp para Descargador Maestro (palmaestro.xyz)
Despliegue gratis en Render.com, Railway o Hugging Face Spaces usando el Dockerfile adjunto.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import yt_dlp

app = FastAPI(title="Descargador Maestro API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ResolveReq(BaseModel):
    url: str
    mode: str = "video"
    format: str = "mp4"
    quality: str = "1080"


@app.get("/health")
def health():
    return {"ok": True, "engine": "yt-dlp"}


@app.post("/api/resolve")
def resolve_media(req: ResolveReq):
    if not req.url.startswith(("http://", "https://")):
        raise HTTPException(status_code=400, detail="URL inválida")

    is_audio = req.mode == "audio" or req.format in ("mp3", "wav", "m4a", "ogg")
    if is_audio:
        fmt_sel = "bestaudio/best"
    elif req.quality.isdigit():
        fmt_sel = f"best[height<={req.quality}][ext=mp4]/best[height<={req.quality}]/best"
    else:
        fmt_sel = "best[ext=mp4]/best"

    ydl_opts = {
        "quiet": True,
        "no_warnings": True,
        "noplaylist": True,
        "format": fmt_sel,
    }
    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(req.url, download=False)
            direct_url = info.get("url")
            if not direct_url and info.get("requested_formats"):
                direct_url = info["requested_formats"][0].get("url")
            if not direct_url:
                raise ValueError("No se encontró URL directa para este enlace")
            return {
                "ok": True,
                "title": info.get("title", ""),
                "duration": info.get("duration"),
                "ext": info.get("ext", req.format),
                "url": direct_url,
            }
    except Exception as exc:
        raise HTTPException(status_code=422, detail=str(exc))
