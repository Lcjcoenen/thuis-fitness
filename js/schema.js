// Schemagenerator. Maakt full-body trainingen A en B die elkaar afwisselen.
// Uitgangspunten (zie README): alle grote spiergroepen minstens 2x per week (Beweegrichtlijnen 2017, ACSM),
// startpunt 8-12 herhalingen (ACSM). Vooruitgang: "dubbele progressie" -
// haal je bij alle sets het hoogste aantal herhalingen, dan de volgende keer de kleinste stap zwaarder.
import { oefening } from './data.js';

export const DOELEN = {
  kracht: { naam: 'Sterker worden', hoofd: [3, 8, 12, 120], hulp: [2, 12, 15, 60], romp: [3, null, null, 45] },
  massa: { naam: 'Spiermassa opbouwen', hoofd: [4, 10, 12, 90], hulp: [3, 12, 15, 60], romp: [3, null, null, 45] },
  fit: { naam: 'Fit en gezond blijven', hoofd: [2, 12, 15, 60], hulp: [2, 12, 15, 45], romp: [2, null, null, 45] },
};

// volgorde = prioriteit; bij een kortere training vallen de laatste oefeningen weg
// bereik: vast aantal herhalingen/seconden voor die oefening (anders volgt het uit het doel)
const SJABLONEN = {
  A: [
    ['squat-naar-de-bank', 'hoofd'],
    ['dumbbell-bankdrukken', 'hoofd'],
    ['roemeense-deadlift', 'hoofd'],
    ['optrekken-band', 'hoofd', [5, 10]],
    ['gestrekt-been-heffen', 'hulp'],
    ['plank', 'romp', [20, 45]],
    ['zijlig-been-heffen', 'hulp'],
  ],
  B: [
    ['hip-thrust', 'hoofd'],
    ['split-squat', 'hoofd'],
    ['eenarmig-roeien', 'hoofd'],
    ['schouderpers', 'hoofd'],
    ['opdrukken', 'hoofd', [6, 15]],
    ['hamstring-curl', 'hulp'],
    ['dead-bug', 'romp', [8, 12]],
  ],
};
const WARM = { 30: 5, 45: 6, 60: 8 };   // minuten crosstrainer

export const STANDAARD_PROFIEL = { doel: 'kracht', perWeek: 2, duur: 60, lengte: null, gewicht: null, gewichtLog: [] };

// oefeningen toevoegen (op volgorde van belang) zolang de training binnen de gekozen duur blijft; minimaal 3
export function maakSessie(naam, profiel) {
  const D = DOELEN[profiel.doel] || DOELEN.kracht;
  const duur = WARM[profiel.duur] ? profiel.duur : 60;
  const regels = [{ id: 'crosstrainer', sets: 1, min: WARM[duur], max: WARM[duur], rust: 0, rol: 'warm' }];
  for (const [id, rol, bereik] of SJABLONEN[naam]) {
    const [sets, min, max, rust] = D[rol];
    const regel = { id, rol, sets, min: bereik?.[0] ?? min, max: bereik?.[1] ?? max, rust };
    if (regels.length > 3 && duurMinuten([...regels, regel]) > duur + 2.5) break;
    regels.push(regel);
  }
  return regels;
}

// oefeningen die je per been of per arm doet: een set duurt dan twee keer zo lang
const PER_KANT = new Set(['split-squat', 'eenarmig-roeien', 'gestrekt-been-heffen', 'zijlig-been-heffen', 'hamstring-curl']);
// geschatte duur in minuten: werk ~45 s per set (per kant 90 s), plus rust tussen sets, plus ~1 min wisselen per oefening
function duurMinuten(regels) {
  let sec = 0;
  for (const r of regels) sec += r.rol === 'warm' ? r.min * 60 : r.sets * (PER_KANT.has(r.id) ? 90 : 45) + (r.sets - 1) * r.rust + 60;
  return sec / 60;
}
export const duurSchatting = (regels) => Math.round(duurMinuten(regels) / 5) * 5;

export function volgendeSessie(trainingen) {
  for (let i = trainingen.length - 1; i >= 0; i--) {
    if (trainingen[i].sessie === 'A') return 'B';
    if (trainingen[i].sessie === 'B') return 'A';
  }
  return 'A';
}

const veldVan = (o) => (o.type === 'tijd' ? 'min' : o.type === 'sec' ? 'sec' : 'reps');

// voorstel voor de volgende keer: gewicht en uitleg, op basis van de laatste keer dat je deze oefening deed
export function voorstel(regel, trainingen) {
  const o = oefening(regel.id);
  let laatste = null;
  for (let i = trainingen.length - 1; i >= 0 && !laatste; i--) {
    const x = trainingen[i].oefeningen.find((e) => e.id === regel.id && e.sets.length);
    if (x) laatste = x;
  }
  const knie = trainingen.at(-1)?.knie;
  if (!laatste) {
    return {
      kg: null, nieuw: true,
      reden: o.type === 'gewicht' ? `Eerste keer: kies een gewicht waarmee je ${regel.min}–${regel.max} keer haalt en er nog 2 à 3 had gekund.` : '',
    };
  }
  const veld = veldVan(o);
  const sets = laatste.sets.filter((s) => s[veld] != null);
  const kgs = sets.map((s) => s.kg).filter((v) => v != null);
  const kg = kgs.length ? Math.max(...kgs) : null;
  const telt = kg == null ? sets : sets.filter((s) => s.kg === kg);
  const gehaald = telt.length >= regel.sets && telt.every((s) => s[veld] >= regel.max);
  if (!gehaald) return { kg, gehaald: false, reden: '' };
  if (o.type === 'gewicht' && o.stap && kg != null) {
    if (o.kniebelast && knie != null && knie >= 4) {
      return { kg, gehaald: true, knieRem: true, reden: `Niet zwaarder: je kniescore was vorige keer ${knie}/10.` };
    }
    return { kg: Math.round((kg + o.stap) * 100) / 100, gehaald: true, zwaarder: true, reden: `+${String(o.stap).replace('.', ',')} kg: vorige keer haalde je bij elke set ${regel.max}.` };
  }
  if (o.type === 'gewicht') return { kg, gehaald: true, reden: `Je haalde bij elke set ${regel.max}. Zwaarder enkelgewicht? Pas het gewicht zelf aan.` };
  return { kg: null, gehaald: true, reden: `Je haalde bij elke set ${regel.max}. Mooi, houd dit vast of doe er iets meer.` };
}

export function bereikTekst(regel) {
  const o = oefening(regel.id);
  const eenheid = o.type === 'tijd' ? 'min' : o.type === 'sec' ? 'sec' : o.id === 'dead-bug' ? 'per kant' : 'herh.';
  const bereik = regel.min === regel.max ? `${regel.min}` : `${regel.min}–${regel.max}`;
  return regel.rol === 'warm' ? `${bereik} min` : `${regel.sets} × ${bereik} ${eenheid}`;
}
