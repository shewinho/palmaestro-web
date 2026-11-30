/* ==========================================================================
   YA NOMÁH · WORKER DIRECTO DE FFMPEG WASM (@ffmpeg/core@0.12.10 UMD)
   Sin Webpack · Sin SharedArrayBuffer · Con WORKERFS nativo para videos GB
   ========================================================================== */
'use strict';

const CORE_BASE = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd';
const CORE_JS = `${CORE_BASE}/ffmpeg-core.js`;
const CORE_WASM = `${CORE_BASE}/ffmpeg-core.wasm`;

let core = null;

async function ensureCore() {
  if (core) return core;
  self.importScripts(CORE_JS);
  if (typeof self.createFFmpegCore !== 'function') {
    throw new Error('No se pudo inicializar createFFmpegCore desde jsDelivr.');
  }
  const hashConfig = btoa(JSON.stringify({ wasmURL: CORE_WASM }));
  core = await self.createFFmpegCore({
    mainScriptUrlOrBlob: `${CORE_JS}#${hashConfig}`
  });

  if (typeof core.setLogger === 'function') {
    core.setLogger((entry) => {
      const msg = typeof entry === 'string' ? entry : (entry && entry.message ? entry.message : '');
      if (msg) self.postMessage({ type: 'LOG', message: msg });
    });
  }
  if (typeof core.setProgress === 'function') {
    core.setProgress((evt) => {
      if (evt && Number.isFinite(evt.progress)) {
        self.postMessage({ type: 'PROGRESS', progress: evt.progress, time: evt.time || 0 });
      }
    });
  }
  return core;
}

self.onmessage = async (e) => {
  const { id, type, payload } = e.data || {};
  try {
    if (type === 'LOAD') {
      await ensureCore();
      self.postMessage({ id, ok: true });
      return;
    }

    const ff = await ensureCore();
    const FS = ff.FS;

    if (type === 'MKDIR') {
      FS.mkdir(payload.path);
      self.postMessage({ id, ok: true });
    } else if (type === 'MOUNT_WORKERFS') {
      const fsType = FS.filesystems && FS.filesystems.WORKERFS;
      if (!fsType) throw new Error('WORKERFS_UNAVAILABLE');
      FS.mount(fsType, { files: [payload.file] }, payload.mountDir);
      self.postMessage({ id, ok: true });
    } else if (type === 'UNMOUNT') {
      FS.unmount(payload.path);
      self.postMessage({ id, ok: true });
    } else if (type === 'RMDIR') {
      FS.rmdir(payload.path);
      self.postMessage({ id, ok: true });
    } else if (type === 'WRITE_FILE') {
      FS.writeFile(payload.path, payload.data);
      self.postMessage({ id, ok: true });
    } else if (type === 'READ_FILE') {
      const data = FS.readFile(payload.path);
      // Copia limpia para transferir sin desconectar el heap de WASM
      const copy = new Uint8Array(data.byteLength);
      copy.set(data);
      self.postMessage({ id, ok: true, data: copy }, [copy.buffer]);
    } else if (type === 'UNLINK') {
      FS.unlink(payload.path);
      self.postMessage({ id, ok: true });
    } else if (type === 'EXEC') {
      let exitCode = 0;
      if (typeof ff.exec === 'function') {
        exitCode = ff.exec(...payload.args);
      } else if (typeof ff.callMain === 'function') {
        exitCode = ff.callMain(payload.args) || 0;
      } else {
        throw new Error('Método exec no disponible en el núcleo FFmpeg.');
      }
      if (typeof ff.reset === 'function') {
        try { ff.reset(); } catch (_) {}
      }
      self.postMessage({ id, ok: true, data: exitCode });
    } else {
      throw new Error('Comando desconocido en worker FFmpeg: ' + type);
    }
  } catch (err) {
    const msg = (err && err.message) ? err.message : String(err || 'Error interno en FFmpeg');
    self.postMessage({ id, ok: false, error: msg });
  }
};
