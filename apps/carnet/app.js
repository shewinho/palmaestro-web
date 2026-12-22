import {
  ChavalitoEngine,
  JERSEY_DB,
  JERSEY_MAP,
  STUDIO_BACKGROUNDS,
  MOOD_OPTIONS,
  POSE_OPTIONS,
  DANCE_OPTIONS,
  EYE_STYLE_OPTIONS,
  HAIR_OPTIONS,
  HAT_OPTIONS,
  HAT_PRESETS,
  GLASSES_OPTIONS,
  BEARD_OPTIONS,
  EXTRA_OPTIONS,
  STICKER_OPTIONS,
  DEFAULT_AVATAR_CONFIG,
  makeDemoSigStrokes,
  normalizeSignatureStrokes,
  computeSigCode,
} from './chavalito-engine.js';
import {
  PalMaestroSDK,
  COLLECTION_CATALOG,
  normalizeUsername,
  isValidUsername,
  computeInventoryState,
} from './palmaestro-sdk.js';
import { buildCarnetCanvas, buildStoryCanvas, downloadCanvasPng } from './carnet-card.js';

const $ = (id) => document.getElementById(id);

const sdk = new PalMaestroSDK();
let engine = null;
let currentUser = null;
let currentProfile = null;
let myContestEntryIds = new Set();
let activeOnboardCat = 'futbol';
let downloadedCardFlag = false;

// Estado local del editor (se hidrata desde draft o desde currentProfile)
let avatarPhotoDataUrl = '';
let sigStrokesNorm = []; // array de trazos [{x: 0..1, y: 0..1}]
let interestsState = { category: 'futbol', team: 'none' };
let inventoryState = { items: [], points: 0 };

let toastTimer = null;
function showToast(msg) {
  const el = $('crToast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
}

function setFeedback(msg, isErr = false) {
  const el = $('authFeedback');
  if (!msg) { el.hidden = true; return; }
  el.textContent = msg;
  el.className = 'cr-msg ' + (isErr ? 'is-err' : 'is-ok');
  el.hidden = false;
}

function notifyIframeHeight() {
  try {
    if (window.parent && window.parent !== window) {
      const h = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) + 24;
      window.parent.postMessage({ type: 'pm-carnet-height', height: h }, '*');
    }
  } catch (_) {}
}

function switchTab(tabId) {
  document.querySelectorAll('.cr-tab').forEach((b) => {
    const active = b.dataset.tab === tabId;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.querySelectorAll('.cr-panel').forEach((p) => {
    p.classList.toggle('is-active', p.id === `panel-${tabId}`);
  });
  if (tabId === 'carnet') {
    refreshCarnetPreview();
    renderCollection();
  }
  if (tabId === 'exclusives') {
    renderExclusivesAndContests();
  }
  setTimeout(notifyIframeHeight, 60);
}

// ---------- CONSTRUCCION DE CONTROLES DINAMICOS ----------
function populateSelect(sel, items, valKey = 'id', lblKey = 'label') {
  sel.innerHTML = '';
  items.forEach((it) => {
    const o = document.createElement('option');
    o.value = it[valKey];
    o.textContent = it[lblKey];
    sel.appendChild(o);
  });
}

function populateJerseySelect(catFilter = 'all') {
  const sel = $('selJersey');
  const prev = engine ? engine.state.jersey : 'none';
  sel.innerHTML = '';
  const catNames = {
    futbol: 'Fútbol Chile',
    nba: 'NBA Básquetbol',
    esports_latam: 'Esports LATAM',
    esports_world: 'Esports Mundo',
    obra: 'Obra Pa´l Maestro',
  };
  const optNone = document.createElement('option');
  optNone.value = 'none';
  optNone.textContent = 'Liso (color de cuerpo)';
  sel.appendChild(optNone);

  const cats = catFilter === 'all' ? ['futbol', 'nba', 'esports_latam', 'esports_world', 'obra'] : [catFilter];
  cats.forEach((c) => {
    const list = JERSEY_DB.filter((it) => it.cat === c && it.id !== 'none');
    if (!list.length) return;
    const grp = document.createElement('optgroup');
    grp.label = catNames[c] || c;
    list.forEach((it) => {
      const o = document.createElement('option');
      o.value = it.id;
      o.textContent = it.name;
      grp.appendChild(o);
    });
    sel.appendChild(grp);
  });
  if ([...sel.options].some((o) => o.value === prev)) sel.value = prev;
  else sel.value = 'none';
}

function renderOnboardingTeams(cat) {
  activeOnboardCat = cat;
  document.querySelectorAll('#onboardCats .cr-cat-pill').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.cat === cat);
  });
  const grid = $('onboardTeamGrid');
  grid.innerHTML = '';
  const curJersey = engine ? engine.state.jersey : 'none';
  const items = JERSEY_DB.filter((j) => j.cat === cat && j.id !== 'none');

  items.forEach((team) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cr-team-btn' + (curJersey === team.id ? ' is-active' : '');
    const dotBg = team.bg || (team.pat === 'vest' ? '#BEF264' : '#2563EB');
    const dotSec = team.sec || '#1F2536';
    btn.innerHTML = `<span class="cr-team-dot" style="background:linear-gradient(135deg,${dotBg} 55%,${dotSec} 55%);"></span><span>${team.name}</span>`;
    btn.onclick = () => {
      engine.setConfig({ jersey: team.id });
      interestsState = { category: cat, team: team.id };
      $('selJerseyCat').value = 'all';
      populateJerseySelect('all');
      $('selJersey').value = team.id;
      syncTeamPill();
      renderOnboardingTeams(cat);
      recomputeAndRenderCollection();
      persistDraftSilently();
      showToast(`Camiseta equipada: ${team.name}`);
    };
    grid.appendChild(btn);
  });
}

function syncTeamPill() {
  const jId = engine ? engine.state.jersey : 'none';
  const team = jId && jId !== 'none' ? JERSEY_MAP[jId] : null;
  $('selectedTeamPill').textContent = team ? team.name : 'Sin equipo';
}

function buildStaticUI() {
  // Moods
  const mBox = $('moodChips');
  mBox.innerHTML = '';
  MOOD_OPTIONS.forEach((m) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cr-chip';
    b.dataset.mood = m.id;
    b.textContent = m.label;
    b.onclick = () => {
      engine.setMood(m.id);
      syncAvatarControlsFromEngine();
      persistDraftSilently();
    };
    mBox.appendChild(b);
  });

  // Poses
  const pBox = $('poseChips');
  pBox.innerHTML = '';
  POSE_OPTIONS.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cr-chip';
    b.dataset.pose = p.id;
    b.textContent = p.label;
    b.onclick = () => {
      engine.setPose(p.id);
      syncAvatarControlsFromEngine();
      persistDraftSilently();
    };
    pBox.appendChild(b);
  });

  // Bailes (Emotes)
  const dBox = $('danceChips');
  dBox.innerHTML = '';
  DANCE_OPTIONS.forEach((d) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cr-chip';
    b.dataset.pose = d.id;
    b.textContent = d.label;
    b.onclick = () => {
      engine.setPose(d.id);
      syncAvatarControlsFromEngine();
      persistDraftSilently();
    };
    dBox.appendChild(b);
  });

  // Selects
  populateSelect($('selEyeStyle'), EYE_STYLE_OPTIONS);
  populateSelect($('selHair'), HAIR_OPTIONS);
  populateSelect($('selHat'), HAT_OPTIONS);
  populateSelect($('selGlasses'), GLASSES_OPTIONS);
  populateSelect($('selBeard'), BEARD_OPTIONS);
  populateSelect($('selExtra'), EXTRA_OPTIONS);
  populateSelect($('selSticker'), STICKER_OPTIONS);
  populateJerseySelect('all');

  // Studio backgrounds
  const bgBox = $('studioBgSwatches');
  bgBox.innerHTML = '';
  STUDIO_BACKGROUNDS.forEach((bg) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cr-bg-swatch';
    b.dataset.bg = bg.hex;
    b.innerHTML = `<span class="cr-bg-dot" style="background:${bg.hex};"></span><span>${bg.name}</span>`;
    b.onclick = () => {
      engine.setBackground(bg.hex);
      syncAvatarControlsFromEngine();
      persistDraftSilently();
    };
    bgBox.appendChild(b);
  });
}

function syncAvatarControlsFromEngine() {
  if (!engine) return;
  const s = engine.state;
  document.querySelectorAll('#moodChips .cr-chip').forEach((b) => b.classList.toggle('is-active', b.dataset.mood === s.mood));
  document.querySelectorAll('#poseChips .cr-chip, #danceChips .cr-chip').forEach((b) => b.classList.toggle('is-active', b.dataset.pose === s.pose));
  document.querySelectorAll('#studioBgSwatches .cr-bg-swatch').forEach((b) => b.classList.toggle('is-active', b.dataset.bg.toLowerCase() === (s.bgHex || '').toLowerCase()));

  $('selEyeStyle').value = s.eyeStyle || 'auto';
  const eyePct = Math.round((Number(s.eyeScale) || 1.15) * 100);
  const chPct = Math.round((Number(s.charHeight) || 1.0) * 100);
  const hsPct = Math.round((Number(s.headScale) || 1.0) * 100);
  const bsPct = Math.round((Number(s.bodyScale) || 1.0) * 100);
  const hndPct = Math.round((Number(s.handScale) || 1.0) * 100);
  $('rngEyeScale').value = String(eyePct); $('valEyeScale').textContent = eyePct + '%';
  $('rngCharHeight').value = String(chPct); $('valCharHeight').textContent = chPct + '%';
  $('rngHeadScale').value = String(hsPct); $('valHeadScale').textContent = hsPct + '%';
  $('rngBodyScale').value = String(bsPct); $('valBodyScale').textContent = bsPct + '%';
  $('rngHandScale').value = String(hndPct); $('valHandScale').textContent = hndPct + '%';

  $('chkBlush').checked = !!s.blush;
  $('chkMateEnabled').checked = !!s.mateEnabled;
  $('chkMateAuto').checked = !!s.mateAuto;
  if ([...$('selHair').options].some((o) => o.value === s.hairStyle)) $('selHair').value = s.hairStyle;
  $('colHair').value = s.hairColor || '#2B211E';
  $('selHat').value = s.hatStyle || 'none';
  $('colHat').value = s.hatColor || '#C92325';
  $('colHatSec').value = s.hatSecColor || '#1F2536';
  $('selGlasses').value = s.glassesStyle || 'square';
  $('colGlasses').value = s.glassesCol || '#111827';
  $('selBeard').value = s.beardStyle || 'none';
  $('selExtra').value = s.extraStyle || 'none';
  $('colHpBand').value = s.hpBandColor || '#1F2536';
  $('colHpPad').value = s.hpPadColor || '#C92325';
  $('colSkin').value = s.skin || '#FFFFFF';
  $('colBody').value = s.body || '#FFFFFF';
  $('colInk').value = s.ink || '#111827';
  $('colMate').value = s.mateColor || '#8F5729';
  $('txtJerseyName').value = s.jerseyName || '';
  $('txtJerseyNum').value = s.jerseyNum || '';
  if ([...$('selJersey').options].some((o) => o.value === s.jersey)) $('selJersey').value = s.jersey;
  syncTeamPill();
}

// ---------- FIRMA A MANO ALZADA ----------
const sigPad = $('sigPad');
const sctx = sigPad.getContext('2d');
let sigDrawing = false;
let curSigStrokePx = [];
let sigStrokesPx = [];

function redrawSigPad() {
  const W = sigPad.width;
  const H = sigPad.height;
  sctx.clearRect(0, 0, W, H);
  sctx.strokeStyle = '#CBD5E1';
  sctx.lineWidth = 2;
  sctx.setLineDash([6, 5]);
  sctx.beginPath();
  sctx.moveTo(18, H - 26);
  sctx.lineTo(W - 18, H - 26);
  sctx.stroke();
  sctx.setLineDash([]);

  if (!sigStrokesPx.length) {
    sctx.fillStyle = '#94A3B8';
    sctx.font = '700 15px system-ui, sans-serif';
    sctx.fillText('Dibuja tu firma aquí con el mouse o el dedo...', 20, H - 36);
  }
  sctx.strokeStyle = '#1C2754';
  sctx.lineWidth = 4.2;
  sctx.lineCap = 'round';
  sctx.lineJoin = 'round';
  sigStrokesPx.forEach((st) => {
    if (st.length < 2) return;
    sctx.beginPath();
    st.forEach((pt, idx) => (idx === 0 ? sctx.moveTo(pt.x, pt.y) : sctx.lineTo(pt.x, pt.y)));
    sctx.stroke();
  });

  sigStrokesNorm = normalizeSignatureStrokes(sigStrokesPx, W, H);
  $('sigCodeBadge').textContent = computeSigCode(sigStrokesNorm);
}

function loadNormalizedSigToPad(normStrokes) {
  const W = sigPad.width;
  const H = sigPad.height;
  sigStrokesPx = Array.isArray(normStrokes)
    ? normStrokes.filter((s) => Array.isArray(s) && s.length >= 2).map((s) => s.map((p) => ({ x: p.x * W, y: p.y * H })))
    : [];
  redrawSigPad();
}

function getSigPt(e) {
  const r = sigPad.getBoundingClientRect();
  const cx = e.touches ? e.touches[0].clientX : e.clientX;
  const cy = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: ((cx - r.left) / r.width) * sigPad.width,
    y: ((cy - r.top) / r.height) * sigPad.height,
  };
}

sigPad.addEventListener('mousedown', (e) => {
  sigDrawing = true;
  curSigStrokePx = [getSigPt(e)];
  sigStrokesPx.push(curSigStrokePx);
  redrawSigPad();
});
window.addEventListener('mousemove', (e) => {
  if (!sigDrawing) return;
  curSigStrokePx.push(getSigPt(e));
  redrawSigPad();
});
window.addEventListener('mouseup', () => {
  if (!sigDrawing) return;
  sigDrawing = false;
  recomputeAndRenderCollection();
  persistDraftSilently();
  if (currentUser && currentProfile) saveAllToAccount(true);
});
sigPad.addEventListener('touchstart', (e) => {
  e.preventDefault();
  sigDrawing = true;
  curSigStrokePx = [getSigPt(e)];
  sigStrokesPx.push(curSigStrokePx);
  redrawSigPad();
}, { passive: false });
sigPad.addEventListener('touchmove', (e) => {
  if (!sigDrawing) return;
  e.preventDefault();
  curSigStrokePx.push(getSigPt(e));
  redrawSigPad();
}, { passive: false });
sigPad.addEventListener('touchend', () => {
  if (!sigDrawing) return;
  sigDrawing = false;
  recomputeAndRenderCollection();
  persistDraftSilently();
  if (currentUser && currentProfile) saveAllToAccount(true);
});

// ---------- FOTO DE PERFIL ----------
function renderPhotoPreviews() {
  const has = !!avatarPhotoDataUrl;
  $('studioPreviewCircle').src = avatarPhotoDataUrl || '';
  $('studioPreviewCircle').hidden = !has;
  $('studioPreviewEmpty').hidden = has;

  $('studioPreviewSquare').src = avatarPhotoDataUrl || '';
  $('studioPreviewSquare').hidden = !has;
  $('studioPreviewEmptySq').hidden = has;
  $('btnDownloadPhoto').disabled = !has;

  $('profPhotoCircle').src = avatarPhotoDataUrl || '';
  $('profPhotoCircle').hidden = !has;
  $('profPhotoPlaceholder').hidden = has;

  renderHeaderAccountButton();
}

function captureProfilePhoto({ autoSave = true } = {}) {
  if (!engine) return '';
  const flash = $('photoFlash');
  flash.classList.add('is-flashing');
  setTimeout(() => flash.classList.remove('is-flashing'), 40);

  avatarPhotoDataUrl = engine.takeProfilePhoto({
    size: 320,
    bgHex: engine.state.bgHex || '#FFF8EE',
    format: 'image/webp',
    quality: 0.88,
  });

  renderPhotoPreviews();
  recomputeAndRenderCollection();
  persistDraftSilently();
  if (autoSave && currentUser && currentProfile) {
    saveAllToAccount(true);
  }
  showToast('Foto de perfil capturada');
  return avatarPhotoDataUrl;
}

// ---------- COLECCION & CARNET ----------
function recomputeAndRenderCollection() {
  inventoryState = computeInventoryState(inventoryState, {
    profile: currentProfile,
    hasPhoto: !!avatarPhotoDataUrl,
    hasSig: sigStrokesNorm.length > 0,
    hasTeam: !!(engine && engine.state.jersey && engine.state.jersey !== 'none' && engine.state.jersey !== 'vest' && engine.state.jersey !== 'overalls'),
    hasMate: !!(engine && engine.state.mateEnabled),
    hasStickers: !!(engine && Array.isArray(engine.state.stickers) && engine.state.stickers.length > 0),
    downloadedCard: downloadedCardFlag,
    enteredContest: myContestEntryIds.size > 0,
  });
  renderCollection();
}

function renderCollection() {
  const grid = $('collectionGrid');
  const unlockedSet = new Set(inventoryState.items || []);
  $('collectionPointsBadge').textContent = `${inventoryState.points || 0} pts`;
  grid.innerHTML = '';

  COLLECTION_CATALOG.forEach((item) => {
    const unlocked = unlockedSet.has(item.id);
    const card = document.createElement('div');
    card.className = 'cr-collect-item' + (unlocked ? '' : ' is-locked');
    card.innerHTML = `
      <div class="cr-collect-head">
        <span class="cr-collect-tag" style="background:${unlocked ? item.color : '#E2E8F0'};color:${item.color === '#1C2754' || item.color === '#C92325' || item.color === '#8F5729' || item.color === '#A855F7' ? (unlocked ? '#FFFFFF' : '#1F2536') : '#1F2536'};">${unlocked ? item.cat : 'Bloqueada'}</span>
        <span class="cr-collect-pts">+${item.points} pts</span>
      </div>
      <strong>${item.name}</strong>
      <p>${item.desc}</p>
    `;
    grid.appendChild(card);
  });
}

function getCarnetPayload() {
  const portrait = avatarPhotoDataUrl || (engine ? engine.takeProfilePhoto({ size: 320, closeup: false }) : '');
  const nick = currentProfile
    ? ($('editNickname').value.trim() || currentProfile.nickname)
    : ($('regNickname').value.trim() || 'Maestro del Mesón');
  const uname = currentProfile
    ? currentProfile.username
    : (normalizeUsername($('regUsername').value) || 'nuevo_maestro');
  const spec = currentProfile ? $('editSpecialty').value : $('regSpecialty').value;
  const city = currentProfile ? $('editCity').value : $('regCity').value;

  return {
    portraitDataUrl: portrait,
    username: uname,
    nickname: nick,
    specialty: spec,
    city: city || 'Chile',
    teamId: engine ? engine.state.jersey : 'none',
    memberNumber: currentProfile ? currentProfile.member_number : null,
    signatureStrokes: sigStrokesNorm,
    signatureCode: computeSigCode(sigStrokesNorm),
    points: inventoryState.points || 0,
    bgHex: engine ? engine.state.bgHex : '#FFF8EE',
  };
}

async function refreshCarnetPreview() {
  try {
    const cv = await buildCarnetCanvas(getCarnetPayload());
    $('carnetPreviewImg').src = cv.toDataURL('image/png');
  } catch (err) {
    console.warn('Error generando vista previa del carnet:', err);
  }
}

// ---------- EXCLUSIVOS Y CONCURSOS ----------
async function renderExclusivesAndContests() {
  const locked = !currentUser;
  $('exclusivesLockPill').textContent = locked ? 'Inicia sesión para desbloquear' : 'Acceso desbloqueado';

  const resources = await sdk.listExclusiveResources();
  const rGrid = $('resourcesGrid');
  rGrid.innerHTML = '';
  resources.forEach((r) => {
    const el = document.createElement('article');
    el.className = 'cr-res-card';
    el.innerHTML = `
      <div>
        <span class="cr-pill-light">${r.category || 'Mesón'} · ${r.format_badge || 'Gratis'}</span>
        <h3 style="margin-top:8px;">${r.title}</h3>
        <p>${r.description}</p>
      </div>
      ${locked
        ? `<button type="button" class="cr-btn-sec cr-unlock-trigger">Crear cuenta para abrir</button>`
        : `<a class="cr-res-link" href="${r.download_url}" target="_blank" rel="noopener">Abrir recurso</a>`
      }
    `;
    const trig = el.querySelector('.cr-unlock-trigger');
    if (trig) trig.onclick = () => switchTab('account');
    rGrid.appendChild(el);
  });

  const { contests, myEntryIds } = await sdk.listContests(currentUser ? currentUser.id : null);
  myContestEntryIds = myEntryIds;
  const cList = $('contestsList');
  cList.innerHTML = '';
  contests.forEach((c) => {
    const entered = myEntryIds.has(c.id);
    const card = document.createElement('article');
    card.className = 'cr-contest-card';
    card.innerHTML = `
      <span class="cr-contest-prize">Premio: ${c.prize}</span>
      <h3>${c.title}</h3>
      <p class="cr-muted">${c.description}</p>
      <div class="cr-btn-row">
        <button type="button" class="${entered ? 'cr-btn-sec' : 'cr-btn-primary'}" ${entered ? 'disabled' : ''}>
          ${entered ? 'Ya estás participando con tu Carnet' : (locked ? 'Crea tu cuenta para participar' : 'Participar en 1 clic con mi Carnet')}
        </button>
      </div>
    `;
    const btn = card.querySelector('button');
    if (!entered) {
      btn.onclick = async () => {
        if (!currentUser || !currentProfile) {
          switchTab('account');
          showToast('Crea tu cuenta o inicia sesión para participar');
          return;
        }
        try {
          await sdk.enterContest(c.id, currentProfile);
          myContestEntryIds.add(c.id);
          recomputeAndRenderCollection();
          await saveAllToAccount(true);
          renderExclusivesAndContests();
          showToast('¡Boleto registrado con tu @' + currentProfile.username + '!');
        } catch (err) {
          showToast(err.message || 'No se pudo registrar el boleto');
        }
      };
    }
    cList.appendChild(card);
  });
}

// ---------- SINCRONIZACION DE ESTADO DE CUENTA ----------
function renderHeaderAccountButton() {
  const btn = $('btnHeaderAccount');
  if (currentProfile && currentProfile.username) {
    const imgHtml = avatarPhotoDataUrl
      ? `<img src="${avatarPhotoDataUrl}" alt="@${currentProfile.username}" />`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
    btn.innerHTML = `${imgHtml}<span>@${currentProfile.username}</span>`;
    $('crSocioPill').textContent = `@${currentProfile.username} · N° ${String(currentProfile.member_number || 1).padStart(4, '0')}`;
    $('btnQuickSaveLabel').textContent = 'Guardar cambios en mi cuenta';
  } else {
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span>Iniciar sesión / Crear cuenta</span>`;
    $('crSocioPill').textContent = 'CHAVALIT@ 3D · VISTA PREVIA';
    $('btnQuickSaveLabel').textContent = 'Crear cuenta y guardar';
  }
}

function hydrateProfileToUI(profile, user) {
  currentProfile = profile;
  currentUser = user;

  if (!profile) {
    $('boxAuthLoggedOut').hidden = false;
    $('boxAuthLoggedIn').hidden = true;
    renderHeaderAccountButton();
    return;
  }

  $('boxAuthLoggedOut').hidden = true;
  $('boxAuthLoggedIn').hidden = false;

  $('profDisplayNick').textContent = profile.nickname || 'Maestro';
  $('profDisplayHandle').textContent = '@' + (profile.username || 'maestro');
  $('profDisplayEmail').textContent = (user && user.email) || '';
  $('profMemberBadge').textContent = 'N° ' + String(profile.member_number || 1).padStart(5, '0');
  $('profPhotoPlaceholder').textContent = (profile.nickname || 'PM').slice(0, 2).toUpperCase();

  $('editNickname').value = profile.nickname || '';
  if ([...$('editSpecialty').options].some((o) => o.value === profile.specialty)) {
    $('editSpecialty').value = profile.specialty;
  }
  $('editCity').value = profile.city || 'Chile';
  $('editInstagram').value = profile.instagram_handle || '';

  // Avatar 3D
  if (profile.avatar_json && typeof profile.avatar_json === 'object' && Object.keys(profile.avatar_json).length) {
    engine.setConfig({ ...DEFAULT_AVATAR_CONFIG, ...profile.avatar_json });
    syncAvatarControlsFromEngine();
  }
  // Foto
  avatarPhotoDataUrl = profile.avatar_photo || '';
  renderPhotoPreviews();

  // Firma
  const savedStrokes = profile.signature_json?.strokes || [];
  loadNormalizedSigToPad(savedStrokes);

  // Intereses e inventario
  interestsState = profile.interests_json || { category: 'futbol', team: engine.state.jersey || 'none' };
  inventoryState = profile.inventory_json || { items: ['badge_fundador'], points: 100 };

  renderOnboardingTeams(interestsState.category || 'futbol');
  recomputeAndRenderCollection();
  renderHeaderAccountButton();
  sdk.broadcastBadge(profile);
}

function buildPortablePayload() {
  const sigCode = computeSigCode(sigStrokesNorm);
  return {
    schema: 'palmaestro.chavalito.v2',
    username: currentProfile?.username || normalizeUsername($('regUsername').value) || '',
    nickname: currentProfile ? ($('editNickname').value.trim() || currentProfile.nickname) : ($('regNickname').value.trim() || 'Maestro del Mesón'),
    specialty: currentProfile ? $('editSpecialty').value : $('regSpecialty').value,
    city: currentProfile ? $('editCity').value : $('regCity').value,
    instagram_handle: currentProfile ? $('editInstagram').value.trim() : '',
    avatar_json: engine ? engine.getConfig() : DEFAULT_AVATAR_CONFIG,
    avatar_photo: avatarPhotoDataUrl,
    signature_json: { strokes: sigStrokesNorm, code: sigCode },
    interests_json: interestsState,
    inventory_json: inventoryState,
  };
}

function persistDraftSilently() {
  if (currentUser) return;
  sdk.saveLocalDraft(buildPortablePayload());
}

async function saveAllToAccount(silent = false) {
  if (!currentUser || !currentProfile) {
    switchTab('account');
    showToast('Crea tu cuenta arriba para guardar tu Chavalit@');
    return;
  }
  try {
    recomputeAndRenderCollection();
    const payload = buildPortablePayload();
    const updated = await sdk.saveProfile(currentUser.id, payload);
    currentProfile = updated;
    $('profDisplayNick').textContent = updated.nickname;
    renderHeaderAccountButton();
    if (!silent) showToast('Cambios guardados en @' + updated.username);
  } catch (err) {
    showToast(err.message || 'Error al guardar cambios');
  }
}

// ---------- EVENTOS DE FORMULARIOS Y BOTONES ----------
function bindEvents() {
  // Tabs
  document.querySelectorAll('.cr-tab').forEach((b) => {
    b.onclick = () => switchTab(b.dataset.tab);
  });
  $('btnHeaderAccount').onclick = () => switchTab('account');
  $('btnGoToStudio').onclick = () => switchTab('studio');

  // Switch Signup / Login
  $('btnModeSignup').onclick = () => {
    $('btnModeSignup').classList.add('is-active');
    $('btnModeLogin').classList.remove('is-active');
    $('formSignup').hidden = false;
    $('formLogin').hidden = true;
    setFeedback('');
  };
  $('btnModeLogin').onclick = () => {
    $('btnModeLogin').classList.add('is-active');
    $('btnModeSignup').classList.remove('is-active');
    $('formLogin').hidden = false;
    $('formSignup').hidden = true;
    setFeedback('');
  };

  // Validación en vivo de @username
  let userCheckTimer = null;
  $('regUsername').addEventListener('input', () => {
    const clean = normalizeUsername($('regUsername').value);
    const st = $('regUsernameStatus');
    clearTimeout(userCheckTimer);
    if (!clean) {
      st.textContent = '3 a 20 caracteres: letras, números, punto o guión';
      st.className = 'cr-hint-line';
      return;
    }
    if (!isValidUsername(clean)) {
      st.textContent = 'Debe tener 3 a 20 caracteres válidos (a-z, 0-9, . _ -)';
      st.className = 'cr-hint-line is-err';
      return;
    }
    st.textContent = 'Verificando @' + clean + '...';
    st.className = 'cr-hint-line';
    userCheckTimer = setTimeout(async () => {
      const res = await sdk.checkUsernameAvailable(clean);
      if (res.available) {
        st.textContent = `@${res.clean} está disponible`;
        st.className = 'cr-hint-line is-ok';
      } else {
        st.textContent = res.reason || `@${res.clean} ya está ocupado`;
        st.className = 'cr-hint-line is-err';
      }
    }, 280);
  });

  // Registro
  $('formSignup').addEventListener('submit', async (e) => {
    e.preventDefault();
    setFeedback('');
    const username = normalizeUsername($('regUsername').value);
    const nickname = $('regNickname').value.trim() || username;
    const email = $('regEmail').value.trim();
    const password = $('regPassword').value;

    // Si aún no tiene foto de perfil, sacamos una automática al registrarse desde el ángulo actual
    if (!avatarPhotoDataUrl && engine) {
      avatarPhotoDataUrl = engine.takeProfilePhoto({ size: 320 });
    }
    const profileData = buildPortablePayload();
    profileData.specialty = $('regSpecialty').value;
    profileData.city = $('regCity').value.trim() || 'Chile';

    const btn = $('btnSubmitSignup');
    btn.disabled = true;
    btn.textContent = 'Creando cuenta...';
    try {
      const res = await sdk.signUp({ username, nickname, email, password, profileData });
      if (res.needsEmailConfirm) {
        setFeedback('¡Listo! Revisa tu correo para confirmar tu cuenta y luego inicia sesión aquí.', false);
      } else {
        hydrateProfileToUI(res.profile, res.user);
        setFeedback('');
        showToast(`¡Bienvenido al Mesón, @${res.profile.username}!`);
        refreshCommunityStats();
      }
    } catch (err) {
      setFeedback(err.message || 'No se pudo crear la cuenta.', true);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Crear cuenta y guardar mi Chavalit@ 3D';
    }
  });

  // Login
  $('formLogin').addEventListener('submit', async (e) => {
    e.preventDefault();
    setFeedback('');
    const email = $('loginEmail').value.trim();
    const password = $('loginPassword').value;
    const btn = $('btnSubmitLogin');
    btn.disabled = true;
    btn.textContent = 'Entrando...';
    try {
      const res = await sdk.signIn({ email, password });
      hydrateProfileToUI(res.profile, res.user);
      showToast(`Sesión iniciada como @${res.profile.username}`);
    } catch (err) {
      setFeedback(err.message || 'No se pudo iniciar sesión.', true);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Entrar a mi Cuenta Pa´l Maestro';
    }
  });

  // Logout
  $('btnSignOut').onclick = async () => {
    await sdk.signOut();
    currentUser = null;
    currentProfile = null;
    $('boxAuthLoggedOut').hidden = false;
    $('boxAuthLoggedIn').hidden = true;
    renderHeaderAccountButton();
    showToast('Sesión cerrada');
  };

  // Guardar cambios
  $('btnSaveProfileChanges').onclick = () => saveAllToAccount(false);
  $('btnQuickSave').onclick = () => saveAllToAccount(false);

  // Stage quick buttons
  $('btnResetCam').onclick = () => {
    engine.resetCamera();
    $('btnFlipBack').textContent = 'Espalda';
  };
  $('btnFlipBack').onclick = () => {
    const back = engine.flipView();
    $('btnFlipBack').textContent = back ? 'Frente' : 'Espalda';
  };
  $('btnRandomize').onclick = () => {
    engine.randomize();
    syncAvatarControlsFromEngine();
    recomputeAndRenderCollection();
    persistDraftSilently();
    showToast('Nuevo estilo al azar');
  };
  $('btnQuickPhoto').onclick = () => {
    captureProfilePhoto({ autoSave: true });
  };
  $('btnQuickSip').onclick = () => {
    engine.triggerMateSip();
  };
  $('btnQuickSign3D').onclick = () => {
    const strokes = sigStrokesNorm.length ? sigStrokesNorm : makeDemoSigStrokes();
    engine.playSignature(strokes, computeSigCode(strokes));
  };

  // Onboarding categorías
  document.querySelectorAll('#onboardCats .cr-cat-pill').forEach((b) => {
    b.onclick = () => renderOnboardingTeams(b.dataset.cat);
  });

  // Avatar 3D controles
  $('selEyeStyle').onchange = (e) => { engine.setConfig({ eyeStyle: e.target.value }); persistDraftSilently(); };
  $('rngEyeScale').oninput = (e) => { const v = parseInt(e.target.value, 10); $('valEyeScale').textContent = v + '%'; engine.setConfig({ eyeScale: v / 100 }); persistDraftSilently(); };
  $('rngCharHeight').oninput = (e) => { const v = parseInt(e.target.value, 10); $('valCharHeight').textContent = v + '%'; engine.setConfig({ charHeight: v / 100 }); persistDraftSilently(); };
  $('rngHeadScale').oninput = (e) => { const v = parseInt(e.target.value, 10); $('valHeadScale').textContent = v + '%'; engine.setConfig({ headScale: v / 100 }); persistDraftSilently(); };
  $('rngBodyScale').oninput = (e) => { const v = parseInt(e.target.value, 10); $('valBodyScale').textContent = v + '%'; engine.setConfig({ bodyScale: v / 100 }); persistDraftSilently(); };
  $('rngHandScale').oninput = (e) => { const v = parseInt(e.target.value, 10); $('valHandScale').textContent = v + '%'; engine.setConfig({ handScale: v / 100 }); persistDraftSilently(); };
  $('btnResetProps').onclick = () => {
    engine.setConfig({ charHeight: 1.0, headScale: 1.0, bodyScale: 1.0, handScale: 1.0, eyeScale: 1.15, eyeStyle: 'auto' });
    syncAvatarControlsFromEngine();
    persistDraftSilently();
  };

  $('chkBlush').onchange = (e) => { engine.setConfig({ blush: e.target.checked }); persistDraftSilently(); };
  $('chkMateEnabled').onchange = (e) => { engine.setConfig({ mateEnabled: e.target.checked }); recomputeAndRenderCollection(); persistDraftSilently(); };
  $('chkMateAuto').onchange = (e) => { engine.setConfig({ mateAuto: e.target.checked }); persistDraftSilently(); };

  $('selHair').onchange = (e) => {
    engine.setConfig({ hairStyle: e.target.value });
    $('customHairSliders').hidden = e.target.value !== 'custom';
    persistDraftSilently();
  };
  $('colHair').oninput = (e) => { engine.setConfig({ hairColor: e.target.value }); persistDraftSilently(); };

  $('btnImportHair').onclick = () => $('fileHairGlb').click();
  $('fileHairGlb').onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        await engine.importHairGlb(ev.target.result);
        let opt = [...$('selHair').options].find((o) => o.value === 'custom');
        if (!opt) {
          opt = document.createElement('option');
          opt.value = 'custom';
          $('selHair').appendChild(opt);
        }
        opt.textContent = 'Importado: ' + file.name.replace(/\.(glb|gltf)$/i, '').slice(0, 16);
        $('selHair').value = 'custom';
        $('customHairSliders').hidden = false;
        $('rngHairSc').value = '100';
        $('rngHairY').value = '0';
        showToast('Cabello .glb importado');
      } catch (err) {
        showToast('Error al cargar .glb: ' + err.message);
      }
    };
    reader.readAsArrayBuffer(file);
  };
  $('rngHairSc').oninput = () => engine.setCustomHairTransform(parseInt($('rngHairSc').value, 10), parseInt($('rngHairY').value, 10));
  $('rngHairY').oninput = () => engine.setCustomHairTransform(parseInt($('rngHairSc').value, 10), parseInt($('rngHairY').value, 10));

  $('selHat').onchange = (e) => {
    const hat = e.target.value;
    const pr = HAT_PRESETS[hat];
    if (pr) {
      engine.setConfig({ hatStyle: hat, hatColor: pr.base, hatSecColor: pr.sec, hatAccColor: pr.acc });
    } else {
      engine.setConfig({ hatStyle: hat });
    }
    syncAvatarControlsFromEngine();
    persistDraftSilently();
  };
  $('colHat').oninput = (e) => { engine.setConfig({ hatColor: e.target.value }); persistDraftSilently(); };
  $('colHatSec').oninput = (e) => { engine.setConfig({ hatSecColor: e.target.value }); persistDraftSilently(); };
  $('selGlasses').onchange = (e) => { engine.setConfig({ glassesStyle: e.target.value }); persistDraftSilently(); };
  $('colGlasses').oninput = (e) => { engine.setConfig({ glassesCol: e.target.value }); persistDraftSilently(); };
  $('selBeard').onchange = (e) => { engine.setConfig({ beardStyle: e.target.value }); persistDraftSilently(); };
  $('selExtra').onchange = (e) => { engine.setConfig({ extraStyle: e.target.value }); persistDraftSilently(); };
  $('colHpBand').oninput = (e) => { engine.setConfig({ hpBandColor: e.target.value }); persistDraftSilently(); };
  $('colHpPad').oninput = (e) => { engine.setConfig({ hpPadColor: e.target.value }); persistDraftSilently(); };
  $('colSkin').oninput = (e) => { engine.setConfig({ skin: e.target.value }); persistDraftSilently(); };
  $('colBody').oninput = (e) => { engine.setConfig({ body: e.target.value }); persistDraftSilently(); };
  $('colInk').oninput = (e) => { engine.setConfig({ ink: e.target.value }); persistDraftSilently(); };
  $('colMate').oninput = (e) => { engine.setConfig({ mateColor: e.target.value }); persistDraftSilently(); };

  // Camiseta y stickers
  $('selJerseyCat').onchange = (e) => populateJerseySelect(e.target.value);
  $('selJersey').onchange = (e) => {
    engine.setConfig({ jersey: e.target.value });
    syncTeamPill();
    renderOnboardingTeams(activeOnboardCat);
    recomputeAndRenderCollection();
    persistDraftSilently();
  };
  $('txtJerseyName').oninput = (e) => { engine.setConfig({ jerseyName: e.target.value }); persistDraftSilently(); };
  $('txtJerseyNum').oninput = (e) => { engine.setConfig({ jerseyNum: e.target.value }); persistDraftSilently(); };

  $('btnAddSticker').onclick = () => {
    const list = (engine.state.stickers || []).slice();
    list.push({
      kind: $('selSticker').value,
      side: $('selStickerSide').value,
      x: parseInt($('rngStX').value, 10),
      y: parseInt($('rngStY').value, 10),
      scale: parseInt($('rngStS').value, 10),
    });
    engine.setConfig({ stickers: list });
    recomputeAndRenderCollection();
    persistDraftSilently();
    showToast('Sticker pegado en el cuerpo');
  };
  $('btnUndoSticker').onclick = () => {
    const list = (engine.state.stickers || []).slice();
    list.pop();
    engine.setConfig({ stickers: list });
    recomputeAndRenderCollection();
    persistDraftSilently();
  };
  $('btnClearStickers').onclick = () => {
    engine.setConfig({ stickers: [] });
    recomputeAndRenderCollection();
    persistDraftSilently();
  };

  // Studio foto & firma
  $('btnTakeProfilePhoto').onclick = () => captureProfilePhoto({ autoSave: true });
  $('btnDownloadPhoto').onclick = () => {
    if (!avatarPhotoDataUrl) return;
    const a = document.createElement('a');
    a.href = avatarPhotoDataUrl;
    a.download = `foto_${currentProfile?.username || 'chavalito'}.webp`;
    a.click();
  };

  $('btnPlaySign3D').onclick = () => {
    const strokes = sigStrokesNorm.length ? sigStrokesNorm : makeDemoSigStrokes();
    if (!sigStrokesNorm.length) loadNormalizedSigToPad(strokes);
    engine.playSignature(strokes, computeSigCode(strokes));
    recomputeAndRenderCollection();
  };
  $('btnDemoSig').onclick = () => {
    loadNormalizedSigToPad(makeDemoSigStrokes());
    recomputeAndRenderCollection();
    persistDraftSilently();
    if (currentUser && currentProfile) saveAllToAccount(true);
    showToast('Firma de ejemplo guardada');
  };
  $('btnClearSig').onclick = () => {
    sigStrokesPx = [];
    redrawSigPad();
    recomputeAndRenderCollection();
    persistDraftSilently();
    if (currentUser && currentProfile) saveAllToAccount(true);
  };

  // Carnet descargas & portable JSON
  $('btnRefreshCarnet').onclick = () => refreshCarnetPreview();
  $('btnDownloadCarnet').onclick = async () => {
    const cv = await buildCarnetCanvas(getCarnetPayload());
    downloadCanvasPng(cv, `carnet_palmaestro_${currentProfile?.username || 'vista'}.png`);
    downloadedCardFlag = true;
    recomputeAndRenderCollection();
    if (currentUser) saveAllToAccount(true);
    showToast('Carnet PNG descargado');
  };
  $('btnDownloadStory').onclick = async () => {
    const cv = await buildStoryCanvas(getCarnetPayload());
    downloadCanvasPng(cv, `historia_palmaestro_${currentProfile?.username || 'vista'}.png`);
    downloadedCardFlag = true;
    recomputeAndRenderCollection();
    if (currentUser) saveAllToAccount(true);
    showToast('Historia 9:16 descargada');
  };

  $('btnCopyPortableJson').onclick = async () => {
    const json = JSON.stringify(buildPortablePayload(), null, 2);
    try {
      await navigator.clipboard.writeText(json);
      showToast('JSON portable copiado al portapapeles');
    } catch (_) {
      showToast('No se pudo copiar automáticamente, usa Descargar .json');
    }
  };
  $('btnDownloadPortableJson').onclick = () => {
    const json = JSON.stringify(buildPortablePayload(), null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chavalito_${currentProfile?.username || 'perfil'}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
}

async function refreshCommunityStats() {
  const stats = await sdk.getCommunityStats();
  const n = stats && stats.total_members ? stats.total_members : 0;
  $('crMemberCountBadge').textContent = n > 0
    ? `${n} socio${n === 1 ? '' : 's'} en el Mesón`
    : 'Club del Mesón · Gratis';
}

// ---------- ARRANQUE ----------
async function boot() {
  buildStaticUI();
  redrawSigPad();

  engine = new ChavalitoEngine($('chavalitoViewport'), {
    assetsBase: './assets/',
    initialConfig: DEFAULT_AVATAR_CONFIG,
  });

  bindEvents();
  const isCloud = await sdk.init();
  $('crModeBanner').hidden = isCloud;

  const session = await sdk.getSession();
  if (session && session.user) {
    const profile = await sdk.fetchOrCreateProfile(session.user, {});
    hydrateProfileToUI(profile, session.user);
  } else {
    const draft = sdk.loadLocalDraft();
    if (draft) {
      if (draft.avatar_json) engine.setConfig({ ...DEFAULT_AVATAR_CONFIG, ...draft.avatar_json });
      if (draft.avatar_photo) avatarPhotoDataUrl = draft.avatar_photo;
      if (draft.signature_json?.strokes) loadNormalizedSigToPad(draft.signature_json.strokes);
      if (draft.interests_json) interestsState = draft.interests_json;
    }
    syncAvatarControlsFromEngine();
    renderPhotoPreviews();
    renderOnboardingTeams(interestsState.category || 'futbol');
    recomputeAndRenderCollection();
    renderHeaderAccountButton();
  }

  refreshCommunityStats();
  setTimeout(notifyIframeHeight, 250);
}

boot();
