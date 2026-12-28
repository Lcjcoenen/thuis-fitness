// Schemagenerator. Maakt full-body trainingen A en B die elkaar afwisselen.
// Uitgangspunten (zie README): alle grote spiergroepen minstens 2x per week (Beweegrichtlijnen 2017, ACSM),
// startpunt 8-12 herhalingen (ACSM). Vooruitgang: "dubbele progressie" -
// haal je bij alle sets het hoogste aantal herhalingen, dan de volgende keer de kleinste stap zwaarder (2,5 kg).
import { oefening } from './data.js';

export const DOELEN = {
  kracht: { naam: 'Sterker worden', hoofd: [3, 8, 12, 120], hulp: [2, 12, 15, 60], romp: [3, null, null, 45] },
  massa: { naam: 'Spiermassa opbouwen', hoofd: [4, 10, 12, 90], hulp: [3, 12, 15, 60], romp: [3, null, null, 45] },
  fit: { naam: 'Fit en gezond blijven', hoofd: [2, 12, 15, 60], hulp: [2, 12, 15, 45], romp: [2, null, null, 45] },
};

// volgorde = prioriteit; bij een kortere training vallen de laatste oefeningen weg
// bereik: vast aantal herhalingen/seconden voor die oefening (anders volgt het uit het doel)
// 'vast': altijd in de training, als afsluiter aan het eind (telt mee voor de duur)
// A en B samen trainen alle grote spiergroepen; met squatrek en olympische halterstang
const SJABLONEN = {
  A: [
    ['back-squat', 'hoofd'],
    ['bankdrukken-stang', 'hoofd'],
    ['roeien-stang', 'hoofd'],
    ['hip-thrust', 'hoofd'],
    ['zijwaarts-heffen', 'hulp'],
    ['biceps-curl', 'hulp'],
    ['plank', 'romp', [30, 60]],
    ['kuitheffen', 'hulp'],
    ['kb-swing', 'hulp', [15, 20], 'vast'],
  ],
  B: [
    ['deadlift', 'hoofd'],
    ['overhead-press', 'hoofd'],
    ['optrekken-band', 'hoofd', [5, 10]],
    ['split-squat', 'hoofd'],
    ['schuin-bankdrukken', 'hulp'],
    ['face-pull', 'hulp'],
    ['triceps-liggend', 'hulp'],
    ['dead-bug', 'romp', [8, 12]],
    ['kb-swing', 'hulp', [15, 20], 'vast'],
  ],
};
const WARM = { 30: 5, 45: 6, 60: 8 };   // minuten crosstrainer

export const STANDAARD_PROFIEL = { doel: 'kracht', perWeek: 2, duur: 60, lengte: null, gewicht: null, gewichtLog: [] };

// oefeningen toevoegen (op volgorde van belang) zolang de training binnen de gekozen duur blijft; minimaal 3
export function maakSessie(naam, profiel) {
  const D = DOELEN[profiel.doel] || DOELEN.kracht;
  const duur = WARM[profiel.duur] ? profiel.duur : 60;
  const regels = [{ id: 'crosstrainer', sets: 1, min: WARM[duur], max: WARM[duur], rust: 0, rol: 'warm' }];
  const maak = ([id, rol, bereik]) => { const [sets, min, max, rust] = D[rol]; return { id, rol, sets, min: bereik?.[0] ?? min, max: bereik?.[1] ?? max, rust }; };
  const vast = SJABLONEN[naam].filter((r) => r[3] === 'vast').map(maak);
  for (const r of SJABLONEN[naam].filter((x) => x[3] !== 'vast')) {
    const regel = maak(r);
    if (regels.length > 3 && duurMinuten([...regels, regel, ...vast]) > duur + 2.5) break;
    regels.push(regel);
  }
  return [...regels, ...vast];
}

// geschatte duur in minuten: werk ~45 s per set (per kant 90 s), plus rust tussen sets, plus ~1 min wisselen per oefening
function duurMinuten(regels) {
  let sec = 0;
  for (const r of regels) sec += r.rol === 'warm' ? r.min * 60 : r.sets * (oefening(r.id).perKant ? 90 : 45) + (r.sets - 1) * r.rust + 60;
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
  if (!laatste) {
    return {
      kg: o.vastKg ?? null, nieuw: true,
      reden: o.vastKg ? '' : o.type === 'gewicht' ? `Eerste keer: kies een gewicht waarmee je ${regel.min}–${regel.max} keer haalt en er nog 2 à 3 had gekund.` : '',
    };
  }
  const veld = veldVan(o);
  const sets = laatste.sets.filter((s) => s[veld] != null);
  const kgs = sets.map((s) => s.kg).filter((v) => v != null);
  const kg = kgs.length ? Math.max(...kgs) : null;
  const telt = kg == null ? sets : sets.filter((s) => s.kg === kg);
  const gehaald = telt.length >= regel.sets && telt.every((s) => s[veld] >= regel.max);
  if (!gehaald) return { kg: kg ?? o.vastKg ?? null, gehaald: false, reden: '' };
  if (o.vastKg) return { kg: kg ?? o.vastKg, gehaald: true, reden: `Je haalde bij elke set ${regel.max}. Met ${o.vastKg} kg: probeer er een paar meer.` };
  if (o.type === 'gewicht' && o.stap && kg != null) {
    return { kg: Math.round((kg + o.stap) * 100) / 100, gehaald: true, zwaarder: true, reden: `+${String(o.stap).replace('.', ',')} kg: vorige keer haalde je bij elke set ${regel.max}.` };
  }
  if (o.type === 'gewicht') return { kg, gehaald: true, reden: `Je haalde bij elke set ${regel.max}. Kan het zwaarder? Pas het gewicht zelf aan.` };
  return { kg: null, gehaald: true, reden: `Je haalde bij elke set ${regel.max}. Mooi, houd dit vast of doe er iets meer.` };
}

export function bereikTekst(regel) {
  const o = oefening(regel.id);
  const eenheid = o.type === 'tijd' ? 'min' : o.type === 'sec' ? 'sec' : 'herh.';
  const kant = o.telPerKant ? ' per kant' : '';
  const bereik = regel.min === regel.max ? `${regel.min}` : `${regel.min}–${regel.max}`;
  return regel.rol === 'warm' ? `${bereik} min` : `${regel.sets} × ${bereik} ${eenheid}${kant}`;
}
