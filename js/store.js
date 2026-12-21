// Opslag: alles staat in localStorage op dit toestel. Er gaat niets naar een server.
const KEY = 'thuis-fitness.v1';

export const STANDAARD = {
  versie: 1,
  instellingen: {
    stangKg: 20,          // olympische halterstang: aanname, pas aan in Instellingen
    dumbbellStangKg: 2,   // korte dumbbell-stang (50 mm): aanname, pas aan in Instellingen
    schijven: { '20': 2, '10': 2, '5': 2, '2.5': 4, '1.25': 4 },
    rustSec: 90,
  },
  trainingen: [],
  actief: null,
  profiel: null,   // schema-instellingen: doel, keer per week, duur, lengte, gewicht
};

let state = null;

function kopie(o) { return JSON.parse(JSON.stringify(o)); }

export function laad() {
  if (state) return state;
  try {
    const raw = localStorage.getItem(KEY);
    state = raw ? JSON.parse(raw) : kopie(STANDAARD);
  } catch {
    state = kopie(STANDAARD);
  }
  // ontbrekende velden aanvullen (bij latere versies)
  state.instellingen = { ...kopie(STANDAARD.instellingen), ...(state.instellingen || {}) };
  state.trainingen ||= [];
  if (state.actief === undefined) state.actief = null;
  if (state.profiel === undefined) state.profiel = null;
  return state;
}

export function bewaar() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function vervang(nieuw) {
  if (!nieuw || typeof nieuw !== 'object' || !Array.isArray(nieuw.trainingen)) throw new Error('Dit is geen geldig back-upbestand.');
  state = null;
  localStorage.setItem(KEY, JSON.stringify(nieuw));
  return laad();
}

export function wisAlles() {
  state = kopie(STANDAARD);
  bewaar();
}

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
