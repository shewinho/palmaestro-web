/**
 * Pa´l Maestro — MIDI Parser, Audio-Stem Sync & Built-In Christmas Demo Engine
 * Soporta:
 * 1) Archivos Standard MIDI (.mid) exportados desde LYNX SHARE / cualquier DAW (Type 0 y Type 1)
 * 2) Audio Master (.wav/.mp3) sincronizado al .mid
 * 3) Pistas de audio separadas por integrante (stems .wav/.mp3)
 * 4) Web MIDI en vivo (ej: loopMIDI desde LYNX SHARE)
 * 5) Demo navideño integrado ("Jingle Bells · Bar Pa´l Maestro") con 5 pistas exactas
 */

export function parseMidiArrayBuffer(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  let pos = 0;

  const readStr = (n) => {
    let s = '';
    for (let i = 0; i < n; i++) s += String.fromCharCode(bytes[pos++]);
    return s;
  };
  const readU32 = () => ((bytes[pos++] << 24) | (bytes[pos++] << 16) | (bytes[pos++] << 8) | bytes[pos++]) >>> 0;
  const readU16 = () => (bytes[pos++] << 8) | bytes[pos++];
  const readVarLen = () => {
    let v = 0;
    while (pos < bytes.length) {
      const b = bytes[pos++];
      v = (v << 7) | (b & 0x7f);
      if ((b & 0x80) === 0) break;
    }
    return v;
  };

  if (readStr(4) !== 'MThd') throw new Error('El archivo no es un MIDI estándar (.mid)');
  const headerLen = readU32();
  const format = readU16();
  const numTracks = readU16();
  const ticksPerBeat = readU16();
  if (headerLen > 6) pos += headerLen - 6;

  const rawTracks = [];
  const tempoEvents = [{ tick: 0, usPerBeat: 500000 }]; // 120 BPM default

  for (let tIdx = 0; tIdx < numTracks && pos < bytes.length; tIdx++) {
    const chunkId = readStr(4);
    const chunkLen = readU32();
    const endPos = pos + chunkLen;
    if (chunkId !== 'MTrk') {
      pos = endPos;
      continue;
    }

    let tick = 0;
    let runningStatus = 0;
    let trackName = `Pista ${tIdx + 1}`;
    const noteStarts = new Map();
    const notes = [];
    const channelsUsed = new Set();

    while (pos < endPos) {
      tick += readVarLen();
      if (pos >= endPos) break;
      let status = bytes[pos];
      if (status < 0x80) {
        status = runningStatus;
      } else {
        pos++;
        if (status < 0xf0) runningStatus = status;
      }

      if (status === 0xff) {
        const metaType = bytes[pos++];
        const len = readVarLen();
        if (metaType === 0x03) {
          let name = '';
          for (let i = 0; i < len; i++) name += String.fromCharCode(bytes[pos + i]);
          if (name.trim()) trackName = name.trim();
        } else if (metaType === 0x51 && len === 3) {
          const us = (bytes[pos] << 16) | (bytes[pos + 1] << 8) | bytes[pos + 2];
          tempoEvents.push({ tick, usPerBeat: us });
        }
        pos += len;
      } else if (status === 0xf0 || status === 0xf7) {
        const len = readVarLen();
        pos += len;
      } else {
        const type = status & 0xf0;
        const ch = status & 0x0f;
        if (type === 0xc0 || type === 0xd0) {
          pos += 1;
        } else {
          const d1 = bytes[pos++];
          const d2 = bytes[pos++];
          if (type === 0x90 && d2 > 0) {
            channelsUsed.add(ch);
            const key = `${ch}_${d1}`;
            if (!noteStarts.has(key)) noteStarts.set(key, []);
            noteStarts.get(key).push({ tick, velocity: d2 / 127, ch });
          } else if (type === 0x80 || (type === 0x90 && d2 === 0)) {
            const key = `${ch}_${d1}`;
            const list = noteStarts.get(key);
            if (list && list.length) {
              const st = list.shift();
              notes.push({
                note: d1,
                ch: st.ch,
                velocity: st.velocity,
                startTick: st.tick,
                endTick: Math.max(st.tick + 1, tick),
              });
            }
          }
        }
      }
    }

    // Cerrar notas colgadas
    noteStarts.forEach((list, key) => {
      const noteNum = parseInt(key.split('_')[1], 10);
      list.forEach((st) => {
        notes.push({
          note: noteNum,
          ch: st.ch,
          velocity: st.velocity,
          startTick: st.tick,
          endTick: st.tick + Math.round(ticksPerBeat * 0.5),
        });
      });
    });

    if (notes.length) {
      notes.sort((a, b) => a.startTick - b.startTick);
      rawTracks.push({
        index: rawTracks.length,
        name: trackName,
        isDrum: channelsUsed.has(9) || /drum|bater|perc|kit/i.test(trackName),
        channels: [...channelsUsed],
        notes,
      });
    }
    pos = endPos;
  }

  // Convertir ticks a segundos respetando cambios de tempo
  tempoEvents.sort((a, b) => a.tick - b.tick);
  const tempoMap = [];
  let accSec = 0;
  let lastTick = 0;
  let lastUs = 500000;
  for (const te of tempoEvents) {
    accSec += ((te.tick - lastTick) / ticksPerBeat) * (lastUs / 1e6);
    tempoMap.push({ tick: te.tick, sec: accSec, usPerBeat: te.usPerBeat });
    lastTick = te.tick;
    lastUs = te.usPerBeat;
  }

  const tickToSec = (tk) => {
    let seg = tempoMap[0];
    for (let i = 1; i < tempoMap.length; i++) {
      if (tempoMap[i].tick <= tk) seg = tempoMap[i];
      else break;
    }
    return seg.sec + ((tk - seg.tick) / ticksPerBeat) * (seg.usPerBeat / 1e6);
  };

  let duration = 0;
  const tracks = rawTracks.map((tr) => {
    const timed = tr.notes.map((n) => {
      const time = tickToSec(n.startTick);
      const end = tickToSec(n.endTick);
      if (end > duration) duration = end;
      return {
        note: n.note,
        ch: n.ch,
        velocity: n.velocity,
        time,
        dur: Math.max(0.06, end - time),
      };
    });
    return {
      index: tr.index,
      name: tr.name,
      isDrum: tr.isDrum,
      noteCount: timed.length,
      notes: timed,
    };
  });

  return { format, ticksPerBeat, duration: Math.max(1, duration + 1.0), tracks };
}

/**
 * Villancico Demo integrado ("Jingle Bells · Versión Bar Pa´l Maestro")
 * Diseñado con entradas progresivas por compás para ver a cada Chavalit@ saltar al escenario:
 * - Compás 1-2: Batería + Teclado
 * - Compás 3-4: Entra la Guitarra (riffs & acordes)
 * - Compás 5-8: Entra el Cantante (melodía Jingle Bells!)
 * - Compás 7-8: Entra el Coro navideño (armonías + cascabeles!)
 */
export function buildChristmasDemoSong() {
  const bpm = 124;
  const beat = 60 / bpm; // ~0.4838s
  const totalBeats = 36;
  const duration = totalBeats * beat + 1.5;

  const keysNotes = [];
  const drumNotes = [];
  const guitarNotes = [];
  const vocalNotes = [];
  const chorusNotes = [];

  const addN = (arr, note, bStart, bDur, vel = 0.8) => {
    arr.push({ note, time: bStart * beat, dur: bDur * beat, velocity: vel });
  };

  // Progresión por compás (cada compás = 4 beats):
  // C(0-3), C(4-7), C(8-11), F(12-15), G(16-19), C(20-23), F(24-27), G(28-31), C(32-35)
  const chords = [
    [60, 64, 67], // C (bar 1)
    [60, 64, 67], // C (bar 2)
    [60, 64, 67], // C (bar 3)
    [65, 69, 72], // F (bar 4)
    [62, 67, 71], // G (bar 5)
    [60, 64, 67], // C (bar 6)
    [65, 69, 72], // F (bar 7)
    [62, 67, 71], // G (bar 8)
    [60, 64, 67, 72], // C final (bar 9)
  ];

  // 1) TECLADO (entra desde beat 0 con arpegios y acordes reales en octava C4..C6!)
  for (let bar = 0; bar < chords.length; bar++) {
    const ch = chords[bar];
    const b0 = bar * 4;
    if (bar < 8) {
      // Mano izquierda bajo + mano derecha saltando por el teclado!
      addN(keysNotes, ch[0], b0, 0.9, 0.78);
      addN(keysNotes, ch[1], b0 + 0.5, 0.45, 0.72);
      addN(keysNotes, ch[2], b0 + 1.0, 0.85, 0.82);
      addN(keysNotes, ch[0] + 12, b0 + 2.0, 0.85, 0.86);
      addN(keysNotes, ch[2], b0 + 2.5, 0.45, 0.75);
      addN(keysNotes, ch[1] + 12, b0 + 3.0, 0.85, 0.84);
    } else {
      ch.forEach((n) => addN(keysNotes, n, b0, 2.5, 0.9));
    }
  }

  // 2) BATERÍA (entra desde beat 2 con fill + groove navideño rock-bar!)
  for (let b = 2; b < 34; b++) {
    const inBar = b % 4;
    // Hi-hat en corcheas
    addN(drumNotes, 42, b, 0.25, 0.65);
    addN(drumNotes, 42, b + 0.5, 0.25, 0.50);
    if (inBar === 0 || inBar === 2) {
      addN(drumNotes, 36, b, 0.3, 0.95); // Bombo
    }
    if (inBar === 1 || inBar === 3) {
      addN(drumNotes, 38, b, 0.3, 0.92); // Caja
    }
    if (b === 7 || b === 15 || b === 23 || b === 31) {
      // Fill de toms + crash!
      addN(drumNotes, 47, b + 0.25, 0.2, 0.85);
      addN(drumNotes, 45, b + 0.50, 0.2, 0.85);
      addN(drumNotes, 49, b + 1.0, 0.8, 0.95); // Crash!
    }
  }
  addN(drumNotes, 36, 32, 0.4, 1.0);
  addN(drumNotes, 49, 32, 1.2, 1.0);

  // 3) GUITARRA (entra en compás 3 = beat 8 con riff + rasgueos!)
  const gRiff = [
    [64, 8, 0.7], [67, 9, 0.7], [72, 10, 0.7], [71, 11, 0.7],
    [69, 12, 0.8], [65, 13, 0.7], [69, 14, 0.7], [72, 15, 0.7],
    [67, 16, 0.8], [71, 17, 0.7], [74, 18, 0.8], [71, 19, 0.7],
    [72, 20, 0.9], [67, 21, 0.7], [64, 22, 0.7], [67, 23, 0.7],
    [69, 24, 0.8], [72, 25, 0.7], [77, 26, 0.8], [76, 27, 0.7],
    [74, 28, 0.8], [71, 29, 0.7], [74, 30, 0.8], [79, 31, 0.8],
    [72, 32, 2.2],
  ];
  gRiff.forEach(([n, b, d]) => addN(guitarNotes, n, b, d, 0.85));

  // 4) CANTANTE / MELODÍA JINGLE BELLS (entra en compás 4 = beat 12!)
  const jb = [
    // Jin-gle bells, jin-gle bells, jin-gle all the way!
    [76, 12, 0.85], [76, 13, 0.85], [76, 14, 1.7],
    [76, 16, 0.85], [76, 17, 0.85], [76, 18, 1.7],
    [76, 20, 0.85], [79, 21, 0.85], [72, 22, 1.3], [74, 23.5, 0.45],
    [76, 24, 3.2],
    // Oh what fun it is to ride...
    [77, 28, 0.85], [77, 29, 0.85], [77, 30, 1.2], [77, 31.3, 0.5],
    [76, 32, 2.5],
  ];
  jb.forEach(([n, b, d]) => addN(vocalNotes, n, b, d, 0.92));

  // 5) CORO / CAMPANAS (entra en beat 16 contestando con armonía!)
  const chLines = [
    [72, 16, 0.8], [76, 17, 0.8], [79, 18, 1.5],
    [79, 20, 0.8], [84, 21, 0.8], [79, 22, 1.4],
    [81, 24, 0.9], [81, 25, 0.9], [81, 26, 1.4],
    [79, 28, 0.85], [79, 29, 0.85], [74, 30, 0.9], [79, 31, 0.9],
    [84, 32, 2.6],
  ];
  chLines.forEach(([n, b, d]) => addN(chorusNotes, n, b, d, 0.85));

  return {
    name: 'Jingle Bells · Bar Pa´l Maestro (Demo)',
    duration,
    tracks: [
      { index: 0, name: 'Teclado Navideño', isDrum: false, role: 'keys', noteCount: keysNotes.length, notes: keysNotes },
      { index: 1, name: 'Batería Bar', isDrum: true, role: 'drums', noteCount: drumNotes.length, notes: drumNotes },
      { index: 2, name: 'Guitarra Eléctrica', isDrum: false, role: 'guitar', noteCount: guitarNotes.length, notes: guitarNotes },
      { index: 3, name: 'Melodía / Voz (Miau-Toy)', isDrum: false, role: 'vocal', noteCount: vocalNotes.length, notes: vocalNotes },
      { index: 4, name: 'Coro / Campanas', isDrum: false, role: 'chorus', noteCount: chorusNotes.length, notes: chorusNotes },
    ],
  };
}

/**
 * Sintetizador retro/goofy ligero en Web Audio para que el Demo MIDI (o cualquier .mid sin WAV)
 * suene adorable y simpático en el navegador y salga grabado en el video .webm!
 */
export class GoofyMidiSynth {
  constructor(audioCtx, destNode) {
    this.ctx = audioCtx;
    this.dest = destNode;
  }

  _midiToHz(n) {
    return 440 * Math.pow(2, (n - 69) / 12);
  }

  triggerRoleNote(role, note, dur = 0.25, vel = 0.8) {
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const g = ctx.createGain();
    g.connect(this.dest);

    if (role === 'drums') {
      if (note === 35 || note === 36) {
        // Bombo punchy
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        g.gain.setValueAtTime(0.45 * vel, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(g);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (note === 38 || note === 40) {
        // Caja / Snare retro
        const bufSize = Math.floor(ctx.sampleRate * 0.14);
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
        const noise = ctx.createBufferSource();
        noise.buffer = buf;
        const filt = ctx.createBiquadFilter();
        filt.type = 'highpass'; filt.frequency.value = 900;
        g.gain.setValueAtTime(0.28 * vel, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        noise.connect(filt); filt.connect(g);
        noise.start(now);
      } else if (note >= 42 && note <= 59 && note !== 45 && note !== 47) {
        // Hi-hat / Crash metálico chiptune
        const len = note >= 49 ? 0.35 : 0.06;
        const bufSize = Math.floor(ctx.sampleRate * len);
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.3));
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const filt = ctx.createBiquadFilter();
        filt.type = 'highpass'; filt.frequency.value = 4800;
        g.gain.setValueAtTime(0.16 * vel, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + len);
        src.connect(filt); filt.connect(g);
        src.start(now);
      } else {
        // Tom
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note === 47 ? 170 : 120, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.16);
        g.gain.setValueAtTime(0.32 * vel, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        osc.connect(g); osc.start(now); osc.stop(now + 0.18);
      }
      return;
    }

    const hz = this._midiToHz(note);
    const osc = ctx.createOscillator();
    const filt = ctx.createBiquadFilter();
    const d = Math.max(0.08, Math.min(1.8, dur));

    if (role === 'keys') {
      // Teclado retro Casio/toy eléctrico
      osc.type = 'triangle';
      filt.type = 'lowpass'; filt.frequency.value = 2600;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.18 * vel, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + d + 0.08);
    } else if (role === 'guitar') {
      // Guitarra retro crujiente
      osc.type = 'sawtooth';
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(2200, now);
      filt.frequency.exponentialRampToValueAtTime(700, now + d);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.14 * vel, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, now + d + 0.06);
    } else if (role === 'vocal') {
      // Voz goofy tipo "Miau / Animal Crossing" con barrido de formante!
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(hz * 0.94, now);
      osc.frequency.exponentialRampToValueAtTime(hz, now + 0.045);
      filt.type = 'bandpass';
      filt.Q.value = 5.5;
      filt.frequency.setValueAtTime(hz * 1.6, now);
      filt.frequency.exponentialRampToValueAtTime(hz * 3.1, now + Math.min(0.12, d * 0.5));
      filt.frequency.exponentialRampToValueAtTime(hz * 1.9, now + d);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.28 * vel, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, now + d + 0.07);
    } else {
      // Coro / Campanas navideñas brillantes
      osc.type = 'sine';
      filt.type = 'highpass'; filt.frequency.value = 300;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.16 * vel, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + d + 0.18);
    }

    if (role !== 'vocal') osc.frequency.setValueAtTime(hz, now);
    osc.connect(filt);
    filt.connect(g);
    osc.start(now);
    osc.stop(now + d + 0.22);
  }
}
