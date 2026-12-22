/**
 * Pa´l Maestro Account & Portable Profile SDK (v2)
 * Soporta Supabase (nube real) + Modo Demo Local multi-cuenta para pruebas inmediatas.
 * Reutilizable desde cualquier app de palmaestro.xyz para cargar avatar_json, avatar_photo,
 * signature_json, interests_json e inventory_json de cualquier usuario.
 */

const LOCAL_ACCOUNTS_KEY = 'pm_demo_accounts_v2';
const LOCAL_SESSION_KEY = 'pm_demo_session_v2';
const LOCAL_DRAFT_KEY = 'pm_carnet_draft_v2';
const BADGE_KEY = 'pm_carnet_badge_v2';
const LEGACY_BADGE_KEY = 'pm_carnet_badge_v1';

export const COLLECTION_CATALOG = [
  {
    id: 'badge_fundador',
    name: 'Socio Fundador 2026',
    cat: 'Insignia',
    points: 100,
    color: '#FFD000',
    desc: 'Por crear tu cuenta Pa´l Maestro en la primera temporada del Mesón Digital.',
  },
  {
    id: 'badge_foto_estudio',
    name: 'Foto de Estudio',
    cat: 'Estudio',
    points: 50,
    color: '#38BDF8',
    desc: 'Tomaste la primera foto de perfil oficial de tu Chavalit@ 3D.',
  },
  {
    id: 'badge_firma_unica',
    name: 'Firma Registrada',
    cat: 'Identidad',
    points: 50,
    color: '#C92325',
    desc: 'Registraste tu firma única a mano alzada en tu Carnet Pa´l Maestro.',
  },
  {
    id: 'badge_hincha',
    name: 'Camiseta Puesta',
    cat: 'Afición',
    points: 40,
    color: '#22C55E',
    desc: 'Elegiste un equipo favorito de Fútbol, NBA o Esports para tu Chavalit@.',
  },
  {
    id: 'badge_matero',
    name: 'Maestro Matero',
    cat: 'Costumbre',
    points: 30,
    color: '#8F5729',
    desc: 'Llevas el mate Pa´l Maestro siempre listo en el mesón.',
  },
  {
    id: 'badge_coleccionista',
    name: 'Stickers en el Pecho',
    cat: 'Personalización',
    points: 30,
    color: '#A855F7',
    desc: 'Pegaste al menos un sticker personalizado en el cuerpo de tu Chavalit@.',
  },
  {
    id: 'badge_carnet_png',
    name: 'Carnet Impreso',
    cat: 'Comunidad',
    points: 40,
    color: '#1C2754',
    desc: 'Descargaste tu Carnet Pa´l Maestro en PNG o Historia 9:16.',
  },
  {
    id: 'badge_concursante',
    name: 'Boleto en Mano',
    cat: 'Concursos',
    points: 60,
    color: '#F97316',
    desc: 'Participaste en un sorteo oficial de la comunidad Pa´l Maestro.',
  },
];

export const PREVIEW_RESOURCES = [
  {
    slug: 'tarifario-excel-pro',
    title: 'Pack Tarifario + Presupuesto Automático 2027',
    category: 'Obra y Presupuestos',
    description: 'Planillas con fórmulas, ajuste por zona geográfica e IVA automático para entregar presupuestos serios.',
    format_badge: 'Excel .xls',
    download_url: 'https://www.palmaestro.xyz/p/tarifario.html',
  },
  {
    slug: 'checklist-cubicacion-obra',
    title: 'Suite Cubicación 7-en-1 + Modo Sin Señal',
    category: 'Chasquillería',
    description: 'Versión offline completa con dosificación IDIEM 25 kg, techos con traslapes, Metalcon y enfierradura SVG.',
    format_badge: 'PWA Offline',
    download_url: 'https://shewinho.github.io/palmaestro-web/app/',
  },
  {
    slug: 'kit-creador-meson',
    title: 'Kit Creador: Mesón Gráfico + Pa´l Sub + Pa´l Cuadro',
    category: 'Creadores',
    description: 'Acceso rápido al trío de herramientas de gráfica, subtítulos sin marca de agua y pósters 300 DPI.',
    format_badge: 'Suite Web',
    download_url: 'https://www.palmaestro.xyz/p/meson-grafico.html',
  },
  {
    slug: 'fichas-ferreteria-chile',
    title: 'Guía de Bolsillo: 24 Fichas NCh y Cómo Pedir en Ferretería',
    category: 'Normativa Chile',
    description: 'Formatos comerciales reales, precios de referencia 2026–2027 y errores típicos que ahorran plata en obra.',
    format_badge: '24 Fichas',
    download_url: 'https://www.palmaestro.xyz/p/glosario.html',
  },
];

export const PREVIEW_CONTESTS = [
  {
    id: 'preview-contest-1',
    slug: 'sorteo-fundadores-meson-2027',
    title: 'Sorteo Fundadores del Carnet Pa´l Maestro',
    prize: 'Kit Chasquilla de La Ferre de Julio + Insignia Fundador',
    description: 'Crea tu cuenta, arma tu Chavalit@ 3D y participa en 1 clic. Sin comentarios spam: tu @usuario y número de socio son tu boleto.',
    ends_at: new Date(Date.now() + 30 * 86400 * 1000).toISOString(),
    is_active: true,
  },
];

export function normalizeUsername(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/^@+/, '')
    .replace(/[^a-z0-9._-]/g, '')
    .slice(0, 20);
}

export function isValidUsername(u) {
  return /^[a-z0-9._-]{3,20}$/.test(normalizeUsername(u));
}

function hashDemoPassword(pw) {
  let h = 2166136261;
  const str = 'pm_demo_salt_' + String(pw || '');
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return 'h_' + (h >>> 0).toString(16);
}

export function computeInventoryState(currentInv, { profile, hasPhoto, hasSig, hasTeam, hasMate, hasStickers, downloadedCard, enteredContest } = {}) {
  const items = new Set(Array.isArray(currentInv?.items) ? currentInv.items : []);
  if (profile && (profile.id || profile.username)) items.add('badge_fundador');
  if (hasPhoto) items.add('badge_foto_estudio');
  if (hasSig) items.add('badge_firma_unica');
  if (hasTeam) items.add('badge_hincha');
  if (hasMate) items.add('badge_matero');
  if (hasStickers) items.add('badge_coleccionista');
  if (downloadedCard) items.add('badge_carnet_png');
  if (enteredContest) items.add('badge_concursante');

  const arr = [...items];
  const points = arr.reduce((acc, id) => {
    const found = COLLECTION_CATALOG.find((c) => c.id === id);
    return acc + (found ? found.points : 10);
  }, 0);
  return { items: arr, points };
}

export class PalMaestroSDK {
  constructor(opts = {}) {
    this.configUrl = opts.configUrl || '../../config/palmaestro-config.json?v=20261221';
    this.sb = null;
    this.cloudReady = false;
    this.config = {};
    this._authListeners = [];
  }

  async init() {
    let cfg = {};
    try {
      const res = await fetch(this.configUrl, { cache: 'no-store' });
      if (res.ok) cfg = await res.json();
    } catch (_) {}
    this.config = cfg || {};

    const url = (this.config.supabaseUrl || '').trim();
    const key = (this.config.supabaseAnonKey || '').trim();
    if (url && key && url.startsWith('https://')) {
      try {
        const mod = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
        this.sb = mod.createClient(url, key, {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
          },
        });
        this.cloudReady = true;
      } catch (err) {
        console.warn('No se pudo inicializar Supabase, usando modo local:', err);
      }
    }
    return this.cloudReady;
  }

  isCloudEnabled() {
    return this.cloudReady && !!this.sb;
  }

  // ---------- BADGE PARA PORTADA PALMAESTRO.XYZ ----------
  broadcastBadge(profile) {
    try {
      if (!profile || (!profile.username && !profile.nickname)) {
        localStorage.removeItem(BADGE_KEY);
        localStorage.removeItem(LEGACY_BADGE_KEY);
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'pm-auth-badge', badge: null }, '*');
        }
        return;
      }
      const badge = {
        username: profile.username || '',
        nickname: profile.nickname || 'Maestro',
        memberNumber: profile.member_number || null,
        avatarPhoto: profile.avatar_photo || '',
        sigCode: profile.signature_json?.code || '',
        points: profile.inventory_json?.points || 0,
        updatedAt: Date.now(),
      };
      localStorage.setItem(BADGE_KEY, JSON.stringify(badge));
      localStorage.setItem(LEGACY_BADGE_KEY, JSON.stringify({
        nickname: badge.nickname,
        memberNumber: badge.memberNumber,
        updatedAt: badge.updatedAt,
      }));
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'pm-auth-badge', badge }, '*');
      }
    } catch (_) {}
  }

  loadLocalDraft() {
    try {
      const raw = localStorage.getItem(LOCAL_DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  saveLocalDraft(data) {
    try {
      localStorage.setItem(LOCAL_DRAFT_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  // ---------- ALMACENAMIENTO DEMO LOCAL (MULTI-CUENTA) ----------
  _readDemoDb() {
    try {
      const raw = localStorage.getItem(LOCAL_ACCOUNTS_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && Array.isArray(parsed.accounts)) return parsed;
    } catch (_) {}
    return { seq: 1, accounts: [], contestEntries: {} };
  }

  _writeDemoDb(db) {
    try {
      localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(db));
    } catch (_) {}
  }

  _getDemoSessionUser() {
    try {
      const uid = localStorage.getItem(LOCAL_SESSION_KEY);
      if (!uid) return null;
      const db = this._readDemoDb();
      const acc = db.accounts.find((a) => a.id === uid);
      return acc ? { id: acc.id, email: acc.email, demo: true } : null;
    } catch (_) {
      return null;
    }
  }

  _notifyLocalAuth(session) {
    this._authListeners.forEach((fn) => {
      try { fn(session); } catch (_) {}
    });
  }

  // ---------- AUTH & PROFILES ----------
  async checkUsernameAvailable(rawUsername) {
    const clean = normalizeUsername(rawUsername);
    if (!isValidUsername(clean)) return { available: false, clean, reason: 'Usa 3 a 20 letras, números, punto, guión o _' };

    if (this.isCloudEnabled()) {
      const { data, error } = await this.sb.rpc('pm_check_username', { p_username: clean });
      if (error) return { available: true, clean };
      return { available: !!data, clean, reason: data ? '' : 'Ese @usuario ya está ocupado' };
    }

    const db = this._readDemoDb();
    const taken = db.accounts.some((a) => (a.profile.username || '').toLowerCase() === clean);
    return { available: !taken, clean, reason: taken ? 'Ese @usuario ya está ocupado en este equipo' : '' };
  }

  async getSession() {
    if (this.isCloudEnabled()) {
      const { data } = await this.sb.auth.getSession();
      return data ? data.session : null;
    }
    const user = this._getDemoSessionUser();
    return user ? { user } : null;
  }

  onAuthStateChange(callback) {
    if (this.isCloudEnabled()) {
      const { data } = this.sb.auth.onAuthStateChange((_event, session) => {
        callback(session || null);
      });
      return data.subscription;
    }
    this._authListeners.push(callback);
    return {
      unsubscribe: () => {
        this._authListeners = this._authListeners.filter((f) => f !== callback);
      },
    };
  }

  async signUp({ username, nickname, email, password, profileData = {} }) {
    const cleanUser = normalizeUsername(username);
    if (!isValidUsername(cleanUser)) {
      throw new Error('El nombre de usuario debe tener entre 3 y 20 caracteres (letras, números, . _ -).');
    }
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new Error('Ingresa un correo electrónico válido.');
    }
    if (!password || password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres.');
    }

    const avail = await this.checkUsernameAvailable(cleanUser);
    if (!avail.available) {
      throw new Error(avail.reason || `El usuario @${cleanUser} ya está en uso.`);
    }

    const cleanNick = String(nickname || cleanUser).trim().slice(0, 32) || cleanUser;

    if (this.isCloudEnabled()) {
      const { data, error } = await this.sb.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { username: cleanUser, nickname: cleanNick },
        },
      });
      if (error) throw error;

      // Si hay sesión activa inmediata (sin confirmación obligatoria de correo), creamos el perfil de una vez
      if (data.session && data.user) {
        const profile = await this.fetchOrCreateProfile(data.user, {
          ...profileData,
          username: cleanUser,
          nickname: cleanNick,
        });
        return { user: data.user, session: data.session, profile, needsEmailConfirm: false };
      }
      return { user: data.user, session: null, profile: null, needsEmailConfirm: true };
    }

    // Modo Demo Local multi-cuenta
    const db = this._readDemoDb();
    if (db.accounts.some((a) => a.email === cleanEmail)) {
      throw new Error('Ya existe una cuenta registrada con ese correo.');
    }
    const id = 'demo_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    const memberNum = db.seq++;
    const nowIso = new Date().toISOString();
    const profile = {
      id,
      member_number: memberNum,
      username: cleanUser,
      nickname: cleanNick,
      specialty: profileData.specialty || 'Maestro Chasquilla',
      city: profileData.city || 'Chile',
      instagram_handle: profileData.instagram_handle || '',
      avatar_json: profileData.avatar_json || {},
      avatar_photo: profileData.avatar_photo || '',
      signature_json: profileData.signature_json || {},
      interests_json: profileData.interests_json || {},
      inventory_json: profileData.inventory_json || { items: ['badge_fundador'], points: 100 },
      created_at: nowIso,
      updated_at: nowIso,
    };
    db.accounts.push({ id, email: cleanEmail, pwHash: hashDemoPassword(password), profile });
    this._writeDemoDb(db);
    localStorage.setItem(LOCAL_SESSION_KEY, id);
    this.broadcastBadge(profile);
    const session = { user: { id, email: cleanEmail, demo: true } };
    this._notifyLocalAuth(session);
    return { user: session.user, session, profile, needsEmailConfirm: false };
  }

  async signIn({ email, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !password) throw new Error('Ingresa tu correo y contraseña.');

    if (this.isCloudEnabled()) {
      const { data, error } = await this.sb.auth.signInWithPassword({ email: cleanEmail, password });
      if (error) throw error;
      const profile = await this.fetchOrCreateProfile(data.user, {});
      return { user: data.user, session: data.session, profile };
    }

    const db = this._readDemoDb();
    // Permite iniciar por correo O por @username en modo local
    const cleanHandle = normalizeUsername(cleanEmail);
    const acc = db.accounts.find((a) => a.email === cleanEmail || a.profile.username === cleanHandle);
    if (!acc || acc.pwHash !== hashDemoPassword(password)) {
      throw new Error('Correo o contraseña incorrectos.');
    }
    localStorage.setItem(LOCAL_SESSION_KEY, acc.id);
    this.broadcastBadge(acc.profile);
    const session = { user: { id: acc.id, email: acc.email, demo: true } };
    this._notifyLocalAuth(session);
    return { user: session.user, session, profile: acc.profile };
  }

  async signOut() {
    if (this.isCloudEnabled()) {
      await this.sb.auth.signOut();
    } else {
      localStorage.removeItem(LOCAL_SESSION_KEY);
      this._notifyLocalAuth(null);
    }
    this.broadcastBadge(null);
  }

  async fetchOrCreateProfile(user, fallback = {}) {
    if (!user) return null;

    if (!this.isCloudEnabled()) {
      const db = this._readDemoDb();
      const acc = db.accounts.find((a) => a.id === user.id);
      if (acc) {
        this.broadcastBadge(acc.profile);
        return acc.profile;
      }
      return null;
    }

    const { data: existing, error: selErr } = await this.sb
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();
    if (selErr) throw selErr;
    if (existing) {
      this.broadcastBadge(existing);
      return existing;
    }

    const meta = user.user_metadata || {};
    const fallbackUser = normalizeUsername(fallback.username || meta.username || (user.email ? user.email.split('@')[0] : 'maestro')) || ('maestro' + Math.floor(100 + Math.random() * 899));
    const defaultNick = String(fallback.nickname || meta.nickname || meta.full_name || fallbackUser).slice(0, 32);

    const payload = {
      id: user.id,
      username: fallbackUser,
      nickname: defaultNick,
      specialty: fallback.specialty || 'Maestro Chasquilla',
      city: fallback.city || 'Chile',
      instagram_handle: fallback.instagram_handle || '',
      avatar_json: fallback.avatar_json || {},
      avatar_photo: fallback.avatar_photo || '',
      signature_json: fallback.signature_json || {},
      interests_json: fallback.interests_json || {},
      inventory_json: fallback.inventory_json || { items: ['badge_fundador'], points: 100 },
    };

    const { data: created, error: insErr } = await this.sb
      .from('profiles')
      .insert(payload)
      .select('*')
      .single();
    if (insErr) throw insErr;
    this.broadcastBadge(created);
    return created;
  }

  async saveProfile(userId, patch) {
    if (!userId) {
      this.saveLocalDraft(patch);
      return patch;
    }

    if (!this.isCloudEnabled()) {
      const db = this._readDemoDb();
      const acc = db.accounts.find((a) => a.id === userId);
      if (!acc) throw new Error('Sesión local no encontrada.');
      if (patch.username) {
        const cleanU = normalizeUsername(patch.username);
        if (cleanU !== acc.profile.username) {
          const taken = db.accounts.some((a) => a.id !== userId && a.profile.username === cleanU);
          if (taken) throw new Error(`El usuario @${cleanU} ya está ocupado.`);
          acc.profile.username = cleanU;
        }
      }
      acc.profile = {
        ...acc.profile,
        ...patch,
        username: acc.profile.username,
        updated_at: new Date().toISOString(),
      };
      this._writeDemoDb(db);
      this.broadcastBadge(acc.profile);
      return acc.profile;
    }

    const updateBody = {
      nickname: patch.nickname,
      specialty: patch.specialty,
      city: patch.city,
      instagram_handle: patch.instagram_handle,
      avatar_json: patch.avatar_json,
      avatar_photo: patch.avatar_photo,
      signature_json: patch.signature_json,
      interests_json: patch.interests_json,
      inventory_json: patch.inventory_json,
    };
    if (patch.username) updateBody.username = normalizeUsername(patch.username);

    const { data, error } = await this.sb
      .from('profiles')
      .update(updateBody)
      .eq('id', userId)
      .select('*')
      .single();
    if (error) throw error;
    this.broadcastBadge(data);
    return data;
  }

  async getPublicProfile(rawUsername) {
    const clean = normalizeUsername(rawUsername);
    if (!clean) return null;
    if (this.isCloudEnabled()) {
      const { data, error } = await this.sb.rpc('pm_public_profile', { p_username: clean });
      if (error || !data) return null;
      return data;
    }
    const db = this._readDemoDb();
    const acc = db.accounts.find((a) => a.profile.username === clean);
    return acc ? acc.profile : null;
  }

  async listExclusiveResources() {
    if (!this.isCloudEnabled()) return PREVIEW_RESOURCES;
    const { data, error } = await this.sb
      .from('exclusive_resources')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    if (error) return PREVIEW_RESOURCES;
    return data && data.length ? data : PREVIEW_RESOURCES;
  }

  async listContests(userId) {
    if (!this.isCloudEnabled()) {
      const db = this._readDemoDb();
      const myEntryIds = new Set(userId && Array.isArray(db.contestEntries?.[userId]) ? db.contestEntries[userId] : []);
      return { contests: PREVIEW_CONTESTS, myEntryIds };
    }
    const { data: contests } = await this.sb
      .from('contests')
      .select('*')
      .eq('is_active', true)
      .order('ends_at', { ascending: true });

    const myEntryIds = new Set();
    if (userId) {
      const { data: entries } = await this.sb
        .from('contest_entries')
        .select('contest_id')
        .eq('user_id', userId);
      (entries || []).forEach((e) => myEntryIds.add(e.contest_id));
    }
    return {
      contests: contests && contests.length ? contests : PREVIEW_CONTESTS,
      myEntryIds,
    };
  }

  async enterContest(contestId, profile) {
    if (!profile || !profile.id) throw new Error('Inicia sesión para participar.');
    if (!this.isCloudEnabled()) {
      const db = this._readDemoDb();
      if (!db.contestEntries) db.contestEntries = {};
      const list = Array.isArray(db.contestEntries[profile.id]) ? db.contestEntries[profile.id] : [];
      if (list.includes(contestId)) return { already: true };
      list.push(contestId);
      db.contestEntries[profile.id] = list;
      this._writeDemoDb(db);
      return { ok: true };
    }
    const { error } = await this.sb.from('contest_entries').insert({
      contest_id: contestId,
      user_id: profile.id,
      member_number: profile.member_number,
      nickname: profile.nickname,
      instagram_handle: profile.instagram_handle || `@${profile.username}`,
    });
    if (error) {
      if (String(error.code) === '23505') return { already: true };
      throw error;
    }
    return { ok: true };
  }

  async getCommunityStats() {
    if (!this.isCloudEnabled()) {
      const db = this._readDemoDb();
      return { total_members: db.accounts.length, contest_counts: {} };
    }
    try {
      const { data, error } = await this.sb.rpc('pm_community_stats');
      if (error || !data) return { total_members: 0, contest_counts: {} };
      return data;
    } catch (_) {
      return { total_members: 0, contest_counts: {} };
    }
  }
}

if (typeof window !== 'undefined') {
  window.PalMaestroSDK = PalMaestroSDK;
}
