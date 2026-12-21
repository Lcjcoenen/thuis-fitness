import { OEFENINGEN, CATEGORIEEN, oefening } from './data.js';
import { laad, bewaar, vervang, wisAlles, uid } from './store.js';
import { berekenSchijven, maxGewicht } from './plates.js';
import { lijnGrafiek } from './chart.js';
import { DOELEN, STANDAARD_PROFIEL, maakSessie, duurSchatting, volgendeSessie, voorstel, bereikTekst } from './schema.js';

const S = laad();
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nl = (n) => (Math.round(n * 100) / 100).toLocaleString('nl-NL');
const datum = (d, opt = { weekday: 'short', day: 'numeric', month: 'long' }) => new Date(d).toLocaleDateString('nl-NL', opt);
const num = (v) => { const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; };

function opslaan() {
  if (!bewaar()) melding('Opslaan is niet gelukt. Is de opslag van je browser vol of uitgeschakeld?');
}
function melding(tekst) {
  const m = $('#melding');
  m.textContent = tekst; m.hidden = false;
  clearTimeout(melding.t); melding.t = setTimeout(() => { m.hidden = true; }, 3500);
}

// ------------------------------------------------------------------ router
const ROUTES = {
  training: viewTraining,
  oefeningen: viewOefeningen,
  oefening: viewOefening,
  voortgang: viewVoortgang,
  calculator: viewCalculator,
  instellingen: viewInstellingen,
  schema: viewSchema,
};
function render() {
  const [naam, arg] = (location.hash.replace(/^#\/?/, '') || 'training').split('/');
  const view = ROUTES[naam] || viewTraining;
  $('#main').onclick = $('#main').oninput = null;
  $('#main').innerHTML = view(decodeURIComponent(arg || ''));
  const tab = { oefening: 'oefeningen', schema: 'training' }[naam] || naam || 'training';
  $$('.tab').forEach((t) => t.classList.toggle('actief', t.dataset.tab === tab));
  bind[naam]?.(decodeURIComponent(arg || ''));
  window.scrollTo(0, 0);
  kopHoogte();
}
// de gekleurde kop groeit mee met de paginatitel (ook als die over twee regels loopt)
function kopHoogte() {
  const h1 = $('#main h1');
  if (h1) document.documentElement.style.setProperty('--kop-h', `${Math.round(h1.getBoundingClientRect().bottom + window.scrollY + 20)}px`);
}
addEventListener('resize', kopHoogte);
document.fonts?.ready.then(kopHoogte);
addEventListener('hashchange', render);
const bind = {};

// ------------------------------------------------------------------ training
function nieuweTraining() {
  S.actief = { id: uid(), start: new Date().toISOString(), oefeningen: [] };
  opslaan();
}
// training uit het schema: oefeningen, sets en voorgestelde gewichten staan al klaar
function schemaTraining(naam) {
  const regels = maakSessie(naam, S.profiel);
  S.actief = {
    id: uid(), start: new Date().toISOString(), sessie: naam,
    oefeningen: regels.map((r) => {
      const o = oefening(r.id), v = r.rol === 'warm' ? {} : voorstel(r, S.trainingen);
      const sets = r.rol === 'warm' ? [{ min: r.min }]
        : Array.from({ length: r.sets }, () => (o.type === 'gewicht' && v.kg != null ? { kg: v.kg } : {}));
      return { id: r.id, sets, doel: { ...r, kg: v.kg, reden: v.reden, zwaarder: !!v.zwaarder, knieRem: !!v.knieRem } };
    }),
  };
  opslaan();
}
const maandag = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
function schemaKaart() {
  if (!S.profiel) {
    return `<div class="kaart schema-kaart">
      <h2>Laat de app je schema maken</h2>
      <p class="sub">Kies je doel, hoe vaak per week en hoe lang. De app zet elke training voor je klaar en maakt het vanzelf zwaarder.</p>
      <a class="knop groot" href="#/schema">Schema instellen</a>
    </div>`;
  }
  const P = S.profiel, naam = volgendeSessie(S.trainingen), regels = maakSessie(naam, P);
  const dezeWeek = S.trainingen.filter((t) => new Date(t.start) >= maandag()).length;
  return `<div class="kaart schema-kaart">
    <div class="rij"><h2>Volgende: training ${naam}</h2><span class="label week">week ${Math.min(dezeWeek, 9)}/${P.perWeek}</span></div>
    <p class="sub">${DOELEN[P.doel].naam} · ± ${duurSchatting(regels)} min · full body</p>
    <ul class="schema-lijst">${regels.map((r) => { const v = r.rol === 'warm' ? {} : voorstel(r, S.trainingen);
      return `<li><span>${oefening(r.id).naam}</span><span class="sub">${bereikTekst(r)}${v.kg != null ? ` · ${nl(v.kg)} kg` : ''}${v.zwaarder ? ' <b class="omhoog">▲</b>' : ''}</span></li>`; }).join('')}</ul>
    <button class="knop groot" data-actie="start-schema" data-sessie="${naam}">Start training ${naam}</button>
    <div class="knoppen klein"><a class="knop licht" href="#/schema">Schema aanpassen</a><button class="knop licht" data-actie="start">Vrije training</button></div>
  </div>`;
}
function vorigeSets(id) {
  for (let i = S.trainingen.length - 1; i >= 0; i--) {
    const o = S.trainingen[i].oefeningen.find((x) => x.id === id);
    if (o?.sets.length) return { datum: S.trainingen[i].start, sets: o.sets };
  }
  return null;
}
function setTekst(o, s) {
  if (o.type === 'tijd') return `${nl(s.min ?? 0)} min`;
  if (o.type === 'sec') return `${s.sec ?? 0} s`;
  if (o.type === 'herhalingen') return `${s.reps ?? 0}×`;
  return `${nl(s.kg ?? 0)} kg × ${s.reps ?? 0}`;
}

function viewTraining() {
  const A = S.actief;
  if (!A) {
    const laatste = S.trainingen.slice(-5).reverse();
    return `
    <h1>Training</h1>
    ${schemaKaart()}
    ${S.profiel ? '' : '<button class="knop licht" data-actie="start">Vrije training starten</button>'}
    <h2>Laatste trainingen</h2>
    ${laatste.length ? laatste.map((t) => `
      <div class="kaart">
        <div class="rij"><strong>${datum(t.start)}${t.sessie ? ` · training ${t.sessie}` : ''}</strong>${t.knie != null ? `<span class="knie k${knieKlasse(t.knie)}">knie ${t.knie}/10</span>` : ''}</div>
        <p class="sub">${t.oefeningen.map((x) => esc(oefening(x.id)?.naam || x.id)).join(', ') || 'Geen oefeningen'}</p>
        ${t.notitie ? `<p class="sub">“${esc(t.notitie)}”</p>` : ''}
      </div>`).join('') : '<p class="leeg">Nog geen trainingen. Start je eerste training hierboven.</p>'}`;
  }
  return `
    <div class="rij"><h1>Training${A.sessie ? ` ${A.sessie}` : ''}</h1><span class="sub">gestart ${new Date(A.start).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })}</span></div>
    ${timerHtml()}
    ${A.oefeningen.map((x, i) => oefKaart(x, i)).join('')}
    <label class="veld"><span>Oefening toevoegen</span>
      <select id="voegtoe">
        <option value="">Kies een oefening…</option>
        ${CATEGORIEEN.map((c) => `<optgroup label="${c}">${OEFENINGEN.filter((o) => o.categorie === c).map((o) =>
          `<option value="${o.id}" ${A.oefeningen.some((x) => x.id === o.id) ? 'disabled' : ''}>${o.naam}</option>`).join('')}</optgroup>`).join('')}
      </select>
    </label>
    <div class="knoppen">
      <button class="knop" data-actie="afronden" ${A.oefeningen.length ? '' : 'disabled'}>Training afronden</button>
      <button class="knop licht" data-actie="annuleren">Annuleren</button>
    </div>
    <dialog id="afrond">
      <form method="dialog">
        <h2>Hoe voelde je knie?</h2>
        <p class="sub">0 = geen pijn, 10 = ergste pijn</p>
        <div class="schaal">${Array.from({ length: 11 }, (_, i) => `<label><input type="radio" name="knie" value="${i}" ${i === 0 ? 'required' : ''}><span class="k${knieKlasse(i)}">${i}</span></label>`).join('')}</div>
        <label class="veld"><span>Notitie (mag leeg blijven)</span><textarea name="notitie" rows="2"></textarea></label>
        <div class="knoppen"><button class="knop" value="ok">Opslaan</button><button class="knop licht" value="terug" formnovalidate>Terug</button></div>
      </form>
    </dialog>`;
}
function oefKaart(x, i) {
  const o = oefening(x.id);
  const vorig = vorigeSets(x.id);
  const kols = o.type === 'tijd' ? ['min'] : o.type === 'sec' ? ['sec'] : o.type === 'herhalingen' ? ['reps'] : ['kg', 'reps'];
  const kop = { kg: o.kgPer === 'dumbbell' ? 'kg p/st' : 'kg', reps: o.id === 'dead-bug' ? 'per kant' : 'herh.', min: 'minuten', sec: 'seconden' };
  const D = x.doel;
  const plek = (k) => (D && k !== 'kg' ? (D.min === D.max ? String(D.min) : `${D.min}–${D.max}`) : '');
  const rust = D?.rust || S.instellingen.rustSec;
  return `
  <div class="kaart" data-i="${i}">
    <div class="rij"><a href="#/oefening/${o.id}"><strong>${o.naam}</strong></a><button class="icoon" data-actie="verwijder-oef" aria-label="Oefening verwijderen">✕</button></div>
    ${D ? `<p class="doel">Doel: <b>${bereikTekst(D)}</b>${D.kg != null ? ` · <b>${nl(D.kg)} kg${o.kgPer === 'dumbbell' ? ' per dumbbell' : ''}</b>` : ''}</p>` : ''}
    ${D?.reden ? `<p class="reden ${D.zwaarder ? 'omhoog' : D.knieRem ? 'rem' : ''}">${esc(D.reden)}</p>` : ''}
    ${o.knie ? `<p class="waarschuwing">${o.knie}</p>` : ''}
    ${vorig ? `<p class="sub">Vorige keer (${datum(vorig.datum, { day: 'numeric', month: 'short' })}): ${vorig.sets.map((s) => setTekst(o, s)).join(' · ')}</p>` : ''}
    <table class="sets">
      <thead><tr><th>Set</th>${kols.map((k) => `<th>${kop[k]}</th>`).join('')}<th></th></tr></thead>
      <tbody>${x.sets.map((s, j) => `<tr data-j="${j}"><td>${j + 1}</td>${kols.map((k) =>
        `<td><input inputmode="decimal" data-veld="${k}" value="${s[k] ?? ''}" placeholder="${plek(k)}" aria-label="${kop[k]} set ${j + 1}"></td>`).join('')}
        <td><button class="icoon" data-actie="verwijder-set" aria-label="Set verwijderen">✕</button></td></tr>`).join('')}</tbody>
    </table>
    <div class="knoppen klein">
      <button class="knop licht" data-actie="set">+ Set</button>
      ${o.type !== 'tijd' ? `<button class="knop licht" data-actie="rust" data-sec="${rust}">Rust ${rust} s</button>` : ''}
    </div>
  </div>`;
}
bind.training = () => {
  const main = $('#main');
  main.onclick = (e) => {
    const b = e.target.closest('[data-actie]'); if (!b) return;
    const kaart = b.closest('[data-i]'), i = kaart ? +kaart.dataset.i : -1;
    const A = S.actief;
    switch (b.dataset.actie) {
      case 'start': nieuweTraining(); break;
      case 'start-schema': schemaTraining(b.dataset.sessie); break;
      case 'set': {
        const x = A.oefeningen[i], laatste = x.sets.at(-1);
        x.sets.push(laatste ? { ...laatste } : {});
        break;
      }
      case 'verwijder-set': A.oefeningen[i].sets.splice(+b.closest('tr').dataset.j, 1); break;
      case 'verwijder-oef': if (!confirm('Deze oefening uit de training halen?')) return; A.oefeningen.splice(i, 1); break;
      case 'rust': startTimer(Number(b.dataset.sec) || S.instellingen.rustSec); return;
      case 'annuleren': if (!confirm('Training weggooien? Wat je hebt ingevuld gaat verloren.')) return; S.actief = null; stopTimer(); break;
      case 'afronden': $('#afrond').showModal(); return;
      default: return;
    }
    opslaan(); render();
  };
  main.oninput = (e) => {
    const inp = e.target.closest('input[data-veld]'); if (!inp) return;
    const i = +inp.closest('[data-i]').dataset.i, j = +inp.closest('tr').dataset.j;
    const v = num(inp.value);
    const s = S.actief.oefeningen[i].sets[j];
    if (v == null) delete s[inp.dataset.veld]; else s[inp.dataset.veld] = v;
    opslaan();
  };
  const sel = $('#voegtoe');
  if (sel) sel.onchange = () => {
    if (!sel.value) return;
    const vorig = vorigeSets(sel.value);
    S.actief.oefeningen.push({ id: sel.value, sets: vorig ? vorig.sets.map((s) => ({ ...s })) : [{}] });
    opslaan(); render();
  };
  const dlg = $('#afrond');
  if (dlg) dlg.onclose = () => {
    if (dlg.returnValue !== 'ok') return;
    const f = new FormData(dlg.querySelector('form'));
    const t = { ...S.actief, eind: new Date().toISOString(), knie: Number(f.get('knie')), notitie: String(f.get('notitie') || '').trim() };
    // alleen sets bewaren die echt gedaan zijn (herhalingen, minuten of seconden ingevuld)
    t.oefeningen = t.oefeningen.map((x) => ({ ...x, sets: x.sets.filter((s) => s.reps != null || s.min != null || s.sec != null) }))
      .filter((x) => x.sets.length);
    S.trainingen.push(t); S.actief = null; stopTimer();
    opslaan(); melding('Training opgeslagen.'); render();
  };
};
const knieKlasse = (k) => (k <= 2 ? 'goed' : k <= 5 ? 'matig' : 'slecht');

// ---- rusttimer (eindtijd in geheugen; overleeft het opnieuw tekenen)
let timerEind = 0, timerIv = null;
function timerHtml() {
  return `<div id="timer" class="timer" ${timerEind > Date.now() ? '' : 'hidden'}><span id="timer-tijd"></span><button class="knop licht" data-actie="timer-stop" onclick="window.__stopTimer()">Stop</button></div>`;
}
function startTimer(sec) {
  timerEind = Date.now() + sec * 1000;
  clearInterval(timerIv); timerIv = setInterval(tik, 250); tik();
}
function stopTimer() { timerEind = 0; clearInterval(timerIv); const t = $('#timer'); if (t) t.hidden = true; }
window.__stopTimer = stopTimer;
function tik() {
  const t = $('#timer'), rest = Math.ceil((timerEind - Date.now()) / 1000);
  if (rest <= 0) { stopTimer(); piep(); melding('Rust voorbij. Volgende set!'); return; }
  if (t) { t.hidden = false; $('#timer-tijd').textContent = `Rust: ${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}`; }
}
function piep() {
  try {
    const ac = new AudioContext(), o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = 880; g.gain.setValueAtTime(0.2, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.6);
    o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.6);
  } catch { /* geen geluid mogelijk */ }
  navigator.vibrate?.([200, 100, 200]);
}

// ------------------------------------------------------------------ oefeningen
function viewOefeningen() {
  return `<h1>Oefeningen</h1>
  ${CATEGORIEEN.map((c) => `<h2>${c}</h2>${OEFENINGEN.filter((o) => o.categorie === c).map((o) => `
    <a class="kaart link" href="#/oefening/${o.id}">
      <div class="rij"><strong>${o.naam}</strong>${o.knie ? '<span class="label let">let op knie</span>' : ''}</div>
      <p class="sub">${o.materiaal}</p>
    </a>`).join('')}`).join('')}`;
}
function viewOefening(id) {
  const o = oefening(id);
  if (!o) return '<p>Deze oefening bestaat niet.</p>';
  const hist = S.trainingen.filter((t) => t.oefeningen.some((x) => x.id === id));
  return `
  <a href="#/oefeningen" class="terug">‹ Oefeningen</a>
  <h1>${o.naam}</h1>
  <div class="video" id="video">
    <video src="videos/${o.id}.mp4" controls playsinline loop preload="metadata"></video>
    <p class="leeg" hidden>Nog geen video. Zet een bestand <code>videos/${o.id}.mp4</code> in de app.</p>
  </div>
  ${o.knie ? `<p class="waarschuwing">${o.knie}</p>` : ''}
  <p class="sub">Materiaal: ${o.materiaal}</p>
  <h2>Zo doe je het</h2>
  <ol>${o.uitvoering.map((s) => `<li>${s}</li>`).join('')}</ol>
  <h2>Let op</h2>
  <ul>${o.aandacht.map((s) => `<li>${s}</li>`).join('')}</ul>
  <p class="sub">Sets en herhalingen stelt je schema voor. Bespreek ze met je fysiotherapeut.</p>
  <h2>Geschiedenis</h2>
  ${hist.length ? hist.slice(-8).reverse().map((t) => `<p>${datum(t.start, { day: 'numeric', month: 'short' })}: ${t.oefeningen.find((x) => x.id === id).sets.map((s) => setTekst(o, s)).join(' · ')}</p>`).join('') : '<p class="leeg">Nog niet gedaan.</p>'}`;
}
bind.oefening = () => {
  const v = $('#video video');
  if (v) v.onerror = () => { v.hidden = true; $('#video .leeg').hidden = false; };
};

// ------------------------------------------------------------------ voortgang
let gekozenOef = '';
function viewVoortgang() {
  const knie = S.trainingen.filter((t) => t.knie != null).map((t) => ({ x: new Date(t.start), y: t.knie }));
  const gedaan = OEFENINGEN.filter((o) => S.trainingen.some((t) => t.oefeningen.some((x) => x.id === o.id && x.sets.length)));
  if (!gedaan.some((o) => o.id === gekozenOef)) gekozenOef = gedaan[0]?.id || '';
  const o = oefening(gekozenOef);
  let grafiek = '<p class="leeg">Nog geen gegevens.</p>', uitleg = '';
  if (o) {
    const punten = S.trainingen.map((t) => {
      const x = t.oefeningen.find((e) => e.id === o.id); if (!x?.sets.length) return null;
      const y = o.type === 'tijd' ? x.sets.reduce((s, z) => s + (z.min || 0), 0)
        : o.type === 'sec' ? Math.max(...x.sets.map((z) => z.sec || 0))
        : o.type === 'herhalingen' ? Math.max(...x.sets.map((z) => z.reps || 0))
        : Math.max(...x.sets.map((z) => z.kg || 0));
      return { x: new Date(t.start), y };
    }).filter(Boolean);
    const eenheid = { tijd: 'min', sec: 's', herhalingen: 'herh.' }[o.type] || 'kg';
    uitleg = { tijd: 'Totaal aantal minuten per training.', sec: 'Langste keer vasthouden (seconden).', herhalingen: 'Hoogste aantal herhalingen in één set.' }[o.type] || 'Zwaarste gewicht per training.';
    grafiek = lijnGrafiek(punten, { label: o.naam, eenheid, min: 0 });
  }
  return `<h1>Voortgang</h1>
  <h2>Kniescore</h2><p class="sub">0 = geen pijn, 10 = ergste pijn</p>
  ${lijnGrafiek(knie, { label: 'Kniescore', eenheid: '/10', min: 0, max: 10 })}
  <h2>Per oefening</h2>
  ${gedaan.length ? `<label class="veld"><span>Oefening</span><select id="kies-oef">${gedaan.map((x) => `<option value="${x.id}" ${x.id === gekozenOef ? 'selected' : ''}>${x.naam}</option>`).join('')}</select></label>
  <p class="sub">${uitleg}</p>${grafiek}` : '<p class="leeg">Nog geen gegevens.</p>'}
  ${S.profiel?.gewichtLog?.length ? `<h2>Lichaamsgewicht</h2>${lijnGrafiek(S.profiel.gewichtLog.map((g) => ({ x: new Date(g.datum), y: g.kg })), { label: 'Lichaamsgewicht', eenheid: 'kg' })}
  <p class="sub">Pas je gewicht aan via Training → Schema aanpassen.</p>` : ''}`;
}
bind.voortgang = () => { const s = $('#kies-oef'); if (s) s.onchange = () => { gekozenOef = s.value; render(); }; };

// ------------------------------------------------------------------ calculator
let calc = { doel: 40, soort: 'stang' };
function viewCalculator() {
  const I = S.instellingen;
  const soorten = { stang: ['Halterstang', I.stangKg, 1], dumbbell: ['1 dumbbell', I.dumbbellStangKg, 1], dumbbells: ['2 dumbbells (per stuk)', I.dumbbellStangKg, 2] };
  const [naam, stang, paren] = soorten[calc.soort];
  const r = berekenSchijven(calc.doel, stang, I.schijven, paren);
  const max = maxGewicht(stang, I.schijven, paren);
  return `<h1>Schijvencalculator</h1>
  <div class="segment">${Object.entries(soorten).map(([k, [n]]) => `<button class="${k === calc.soort ? 'actief' : ''}" data-soort="${k}">${n}</button>`).join('')}</div>
  <label class="veld"><span>Doelgewicht (kg, inclusief stang)</span><input id="doel" inputmode="decimal" value="${nl(calc.doel)}"></label>
  <p class="sub">Stang: ${nl(stang)} kg · zwaarst mogelijk: ${nl(max)} kg${paren === 2 ? ' per dumbbell' : ''}</p>
  <div class="kaart uitkomst">
    ${!r.ok ? `<p>${r.reden}</p>` : `
      <p class="groot">${r.perKant.length ? r.perKant.map((k) => `<span class="schijf s${String(k).replace('.', '_')}">${nl(k)}</span>`).join('') : '<span class="sub">Geen schijven</span>'}</p>
      <p>Per kant: <strong>${r.perKant.length ? r.perKant.map(nl).join(' + ') + ' kg' : 'niets'}</strong></p>
      <p>Totaal: <strong>${nl(r.totaalKg)} kg</strong>${paren === 2 ? ' per dumbbell' : ''}</p>
      ${r.exact ? '' : `<p class="waarschuwing">${nl(calc.doel)} kg is niet precies te maken met je schijven. Dit is het dichtstbijzijnde lagere gewicht.</p>`}`}
  </div>
  <p class="sub">Stanggewicht en schijven pas je aan bij Instellingen.</p>`;
}
bind.calculator = () => {
  $$('[data-soort]').forEach((b) => { b.onclick = () => { calc.soort = b.dataset.soort; render(); }; });
  const d = $('#doel');
  d.onchange = () => { const v = num(d.value); if (v != null) { calc.doel = v; render(); } };
};

// ------------------------------------------------------------------ schema instellen
let concept = null;   // keuzes in het schema-scherm die nog niet zijn opgeslagen
function viewSchema() {
  const P = concept || S.profiel || STANDAARD_PROFIEL;
  const keuze = (naam, opties, huidig) => `<div class="segment" role="radiogroup">${opties.map(([w, t]) =>
    `<label class="${String(w) === String(huidig) ? 'actief' : ''}"><input type="radio" name="${naam}" value="${w}" ${String(w) === String(huidig) ? 'checked' : ''}>${t}</label>`).join('')}</div>`;
  const sessie = (n) => { const r = maakSessie(n, P); return `<div class="kaart"><div class="rij"><strong>Training ${n}</strong><span class="sub">± ${duurSchatting(r)} min</span></div>
    <ul class="schema-lijst">${r.map((x) => `<li><span>${oefening(x.id).naam}</span><span class="sub">${bereikTekst(x)}</span></li>`).join('')}</ul></div>`; };
  return `<a href="#/training" class="terug">‹ Training</a>
  <h1>Mijn schema</h1>
  <form id="profiel">
    <p class="veldkop">Doel</p>${keuze('doel', Object.entries(DOELEN).map(([k, d]) => [k, d.naam]), P.doel)}
    <p class="veldkop">Keer per week</p>${keuze('perWeek', [[1, '1×'], [2, '2×'], [3, '3×'], [4, '4×']], P.perWeek)}
    <p class="veldkop">Duur per training</p>${keuze('duur', [[30, '30 min'], [45, '45 min'], [60, '60 min']], P.duur)}
    <div class="raster2">
      <label class="veld"><span>Lengte (cm)</span><input name="lengte" inputmode="numeric" value="${P.lengte ?? ''}" placeholder="bijv. 180"></label>
      <label class="veld"><span>Gewicht (kg)</span><input name="gewicht" inputmode="decimal" value="${P.gewicht != null ? nl(P.gewicht) : ''}" placeholder="bijv. 82"></label>
    </div>
    <p class="sub">Lengte en gewicht bewaart de app alleen voor je eigen overzicht (gewicht zie je terug bij Voortgang). Ze bepalen niet hoe zwaar je traint.</p>
    <button class="knop groot">Schema opslaan</button>
  </form>
  <h2>Zo ziet je schema eruit</h2>
  <p class="sub">Full body, training A en B wisselen elkaar af. ${P.perWeek}× per week.</p>
  ${sessie('A')}${sessie('B')}
  <p class="sub">Haal je bij alle sets het hoogste aantal herhalingen? Dan stelt de app de volgende keer de kleinste stap zwaarder voor. Oefeningen die je knie belasten worden niet zwaarder als je kniescore vorige keer 4 of hoger was. Bespreek het schema met je fysiotherapeut.</p>`;
}
bind.schema = () => {
  const f = $('#profiel');
  // voorbeeld direct bijwerken, maar pas opslaan bij de knop
  f.onchange = (e) => { if (e.target.type === 'radio') { concept = lees(); render(); } };
  f.onsubmit = (e) => {
    e.preventDefault();
    const P = lees(), oud = S.profiel?.gewicht ?? null;
    P.gewichtLog = [...(S.profiel?.gewichtLog || [])];
    if (P.gewicht != null && P.gewicht !== oud) P.gewichtLog.push({ datum: new Date().toISOString(), kg: P.gewicht });
    S.profiel = P; concept = null;
    opslaan(); melding('Schema opgeslagen.'); location.hash = '#/training';
  };
  function lees() {
    const d = new FormData(f);
    return { ...STANDAARD_PROFIEL, ...(S.profiel || {}), doel: d.get('doel'), perWeek: Number(d.get('perWeek')), duur: Number(d.get('duur')),
      lengte: num(d.get('lengte')), gewicht: num(d.get('gewicht')) };
  }
};

// ------------------------------------------------------------------ instellingen
function viewInstellingen() {
  const I = S.instellingen;
  return `<h1>Instellingen</h1>
  <form id="inst" class="kaart">
    <label class="veld"><span>Gewicht halterstang (kg)</span><input name="stangKg" inputmode="decimal" value="${nl(I.stangKg)}"></label>
    <label class="veld"><span>Gewicht dumbbell-stang, per stuk (kg)</span><input name="dumbbellStangKg" inputmode="decimal" value="${nl(I.dumbbellStangKg)}"></label>
    <p class="sub">Weeg je stangen even na; de standaardwaarden zijn een schatting.</p>
    <h2>Mijn schijven (totaal aantal)</h2>
    <div class="raster2">${Object.keys(I.schijven).sort((a, b) => b - a).map((k) => `<label class="veld"><span>${nl(+k)} kg</span><input name="s_${k}" inputmode="numeric" value="${I.schijven[k]}"></label>`).join('')}</div>
    <label class="veld"><span>Rusttijd tussen sets (seconden)</span><input name="rustSec" inputmode="numeric" value="${I.rustSec}"></label>
    <button class="knop">Opslaan</button>
  </form>
  <h2>Back-up</h2>
  <p class="sub">Je gegevens staan alleen op dit toestel. Maak af en toe een back-up, bijvoorbeeld naar je eigen cloudmap.</p>
  <div class="knoppen">
    <button class="knop licht" data-actie="export">Back-up downloaden</button>
    <label class="knop licht">Back-up terugzetten<input type="file" id="import" accept="application/json" hidden></label>
  </div>
  <h2>Alles wissen</h2>
  <button class="knop gevaar" data-actie="wis">Alle gegevens wissen</button>
  <p class="sub klein">Thuis fitness · gegevens alleen op dit toestel · geen account</p>`;
}
bind.instellingen = () => {
  $('#inst').onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target), I = S.instellingen;
    for (const k of ['stangKg', 'dumbbellStangKg', 'rustSec']) { const v = num(f.get(k)); if (v != null && v >= 0) I[k] = v; }
    for (const k of Object.keys(I.schijven)) { const v = num(f.get(`s_${k}`)); if (v != null && v >= 0) I.schijven[k] = Math.floor(v); }
    opslaan(); melding('Instellingen opgeslagen.'); render();
  };
  $('#main').onclick = (e) => {
    const a = e.target.closest('[data-actie]')?.dataset.actie;
    if (a === 'export') {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `thuis-fitness-backup-${new Date().toISOString().slice(0, 10)}.json` });
      link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }
    if (a === 'wis' && confirm('Weet je het zeker? Al je trainingen en instellingen worden gewist.')) { wisAlles(); melding('Alles gewist.'); location.reload(); }
  };
  $('#import').onchange = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    if (!confirm('De gegevens op dit toestel worden vervangen door de back-up. Doorgaan?')) return;
    try { vervang(JSON.parse(await file.text())); melding('Back-up teruggezet.'); location.reload(); }
    catch (err) { melding(err.message || 'Dit bestand kon niet worden gelezen.'); }
  };
};

// ------------------------------------------------------------------ start
render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
