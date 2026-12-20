// Schijvencalculator: welke schijven per kant voor een doelgewicht, met de schijven die je hebt.
// paren = hoeveel stangen tegelijk geladen worden (1 halterstang of 1 dumbbell = 1, 2 dumbbells = 2).
// Per kant beschikbaar = floor(aantal / (2 * paren)).

export function berekenSchijven(doelKg, stangKg, schijven, paren = 1) {
  const soorten = Object.entries(schijven)
    .map(([kg, n]) => ({ kg: Number(kg), max: Math.floor(Number(n) / (2 * paren)) }))
    .filter((s) => s.kg > 0 && s.max > 0)
    .sort((a, b) => b.kg - a.kg);

  const perKantDoel = (doelKg - stangKg) / 2;
  if (perKantDoel < 0) return { ok: false, reden: 'Het doelgewicht is lager dan het gewicht van de stang.' };

  // in hele grammen rekenen om afrondfouten te voorkomen
  const g = (kg) => Math.round(kg * 1000);
  const doel = g(perKantDoel);
  let beste = { som: -1, keuze: [] };

  // alle combinaties binnen de voorraad (klein aantal, dus volledig doorzoeken)
  function zoek(i, som, keuze) {
    if (som > doel) return;
    if (som > beste.som) beste = { som, keuze: [...keuze] };
    if (som === doel || i >= soorten.length) return;
    const s = soorten[i];
    for (let n = s.max; n >= 0; n--) {
      for (let k = 0; k < n; k++) keuze.push(s.kg);
      zoek(i + 1, som + n * g(s.kg), keuze);
      keuze.length -= n;
      if (beste.som === doel) return;
    }
  }
  zoek(0, 0, []);

  const perKant = beste.keuze;
  const totaal = stangKg + 2 * (beste.som / 1000);
  return {
    ok: true,
    exact: beste.som === doel,
    perKant,
    totaalKg: Math.round(totaal * 100) / 100,
  };
}

// het zwaarste gewicht dat je kunt maken met de voorraad
export function maxGewicht(stangKg, schijven, paren = 1) {
  const perKant = Object.entries(schijven).reduce((s, [kg, n]) => s + Number(kg) * Math.floor(Number(n) / (2 * paren)), 0);
  return Math.round((stangKg + 2 * perKant) * 100) / 100;
}
