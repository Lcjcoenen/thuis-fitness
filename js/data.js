// Oefeningen. De video staat in videos/<id>.mp4 (zie videos/README.md).
// type: 'gewicht' = kg + herhalingen, 'herhalingen' = alleen herhalingen, 'tijd' = minuten, 'sec' = seconden vasthouden.
// stap: hoeveel kg zwaarder bij vooruitgang (kleinste stap met jouw schijven); null = niet automatisch zwaarder.
// kgPer: 'dumbbell' als het gewicht per dumbbell geldt.
// kniebelast: oefening die de knie belast; die wordt niet zwaarder als de kniescore vorige keer 4 of hoger was.
// Sets en herhalingen komen uit het schema (js/schema.js).

export const CATEGORIEEN = ['Warming-up', 'Benen', 'Heup en billen', 'Bovenlichaam', 'Romp'];

const EXTRA = {
  'squat-naar-de-bank': { stap: 2.5, kniebelast: true },
  'roemeense-deadlift': { stap: 2.5, kniebelast: true },
  'hip-thrust': { stap: 2.5, kniebelast: true },
  'split-squat': { stap: 2.5, kgPer: 'dumbbell', kniebelast: true },
  'gestrekt-been-heffen': { stap: null, kniebelast: true },
  'zijlig-been-heffen': { stap: null },
  'hamstring-curl': { stap: null, kniebelast: true },
  'dumbbell-bankdrukken': { stap: 2.5, kgPer: 'dumbbell' },
  'eenarmig-roeien': { stap: 2.5 },
  'schouderpers': { stap: 2.5, kgPer: 'dumbbell' },
};

export const OEFENINGEN = [
  {
    id: 'crosstrainer',
    naam: 'Crosstrainer',
    categorie: 'Warming-up',
    materiaal: 'Crosstrainer',
    type: 'tijd',
    uitvoering: [
      'Stap op de crosstrainer en pak de bewegende handgrepen.',
      'Beweeg in een rustig, gelijkmatig tempo.',
      'Houd je rug recht en kijk vooruit.',
    ],
    aandacht: ['Begin licht en bouw rustig op.', 'Stop als je knie pijn gaat doen.'],
  },
  {
    id: 'squat-naar-de-bank',
    naam: 'Squat naar de bank',
    categorie: 'Benen',
    materiaal: 'Verstelbare bank, 1 dumbbell',
    type: 'gewicht',
    uitvoering: [
      'Zet de bank plat achter je. Voeten op heupbreedte.',
      'Houd de dumbbell rechtop voor je borst.',
      'Duw je billen naar achteren en zak in 3 tellen tot je de bank aantikt.',
      'Ga niet zitten. Duw via je hielen weer omhoog.',
    ],
    aandacht: ['Knieën blijven boven je voeten.', 'Knieën vallen niet naar binnen.', 'Niet dieper dan de bank.', 'Borst omhoog.'],
    knie: 'Knie draagt gewicht. Laat deze oefening eerst nakijken door je fysiotherapeut.',
  },
  {
    id: 'roemeense-deadlift',
    naam: 'Roemeense deadlift',
    categorie: 'Benen',
    materiaal: 'Olympische halterstang, schijven',
    type: 'gewicht',
    uitvoering: [
      'Sta rechtop met de stang tegen je bovenbenen.',
      'Buig je knieën een klein beetje en houd ze zo.',
      'Duw je heupen naar achteren. De stang glijdt langs je benen tot net onder de knie.',
      'Kom omhoog door je heupen naar voren te duwen.',
    ],
    aandacht: ['Rug blijft recht.', 'Stang blijft dicht bij je benen.', 'Je voelt het vooral achter in je bovenbenen.'],
    knie: 'Knie draagt gewicht. Laat deze oefening eerst nakijken door je fysiotherapeut.',
  },
  {
    id: 'hip-thrust',
    naam: 'Hip thrust',
    categorie: 'Heup en billen',
    materiaal: 'Verstelbare bank, halterstang, yogamat',
    type: 'gewicht',
    uitvoering: [
      'Zit op de mat met je bovenrug tegen de lange kant van de bank.',
      'Leg de stang over je heupen. Voeten plat, knieën ongeveer 90 graden.',
      'Duw je heupen omhoog tot schouders, heupen en knieën op één lijn liggen.',
      'Houd even vast en zak rustig terug.',
    ],
    aandacht: ['Span je billen aan bovenin.', 'Niet doorzakken in je onderrug.'],
  },
  {
    id: 'split-squat',
    naam: 'Split squat (niet diep)',
    categorie: 'Benen',
    materiaal: '2 dumbbells',
    type: 'gewicht',
    uitvoering: [
      'Sta met één voet voor en één voet achter. Een dumbbell in elke hand.',
      'Zak recht naar beneden, maar maar half zo diep.',
      'Kom rustig weer omhoog. Wissel daarna van been.',
    ],
    aandacht: ['Voorste knie blijft boven de voet, niet voorbij de tenen.', 'Achterste knie blijft ver van de vloer.', 'Bovenlichaam rechtop.'],
    knie: 'Knie draagt gewicht. Laat deze oefening eerst nakijken door je fysiotherapeut.',
  },
  {
    id: 'gestrekt-been-heffen',
    naam: 'Gestrekt been heffen',
    categorie: 'Benen',
    materiaal: 'Enkelgewicht, yogamat',
    type: 'gewicht',
    uitvoering: [
      'Lig op je rug. Eén knie gebogen, voet plat.',
      'Het andere been is gestrekt, met een enkelgewicht.',
      'Span je bovenbeen aan en til het gestrekte been tot de hoogte van je andere knie.',
      'Houd 2 tellen vast en laat rustig zakken.',
    ],
    aandacht: ['Knie blijft helemaal gestrekt.', 'Onderrug blijft op de mat.'],
  },
  {
    id: 'zijlig-been-heffen',
    naam: 'Zijlig been heffen',
    categorie: 'Heup en billen',
    materiaal: 'Enkelgewicht, yogamat',
    type: 'gewicht',
    uitvoering: [
      'Lig op je zij. Onderste knie licht gebogen.',
      'Bovenste been gestrekt met een enkelgewicht, tenen naar voren.',
      'Til het bovenste been rustig op, houd 1 tel vast en laat zakken.',
    ],
    aandacht: ['Heupen blijven recht boven elkaar.', 'Niet naar achteren draaien.'],
  },
  {
    id: 'hamstring-curl',
    naam: 'Hamstring curl op de buik',
    categorie: 'Benen',
    materiaal: 'Enkelgewichten, yogamat',
    type: 'gewicht',
    uitvoering: [
      'Lig op je buik met enkelgewichten om. Voorhoofd op je handen.',
      'Buig één knie en breng je hiel omhoog tot ongeveer 90 graden.',
      'Laat rustig zakken.',
    ],
    aandacht: ['Heupen blijven op de mat.', 'Rustig tempo, niet zwaaien.'],
  },
  {
    id: 'optrekken-band',
    naam: 'Optrekken met band',
    categorie: 'Bovenlichaam',
    materiaal: 'Optrekstang, weerstandsband',
    type: 'herhalingen',
    uitvoering: [
      'Hang aan de stang met je handpalmen van je af.',
      'Zet één voet in de weerstandsband.',
      'Trek jezelf op tot je kin boven de stang is.',
      'Zak rustig terug tot je armen gestrekt zijn.',
    ],
    aandacht: ['Niet zwaaien of schoppen.', 'Stap rustig uit de band, niet springen.'],
  },
  {
    id: 'opdrukken',
    naam: 'Opdrukken',
    categorie: 'Bovenlichaam',
    materiaal: 'Opdrukbord, yogamat',
    type: 'herhalingen',
    uitvoering: [
      'Handen op de handgrepen van het opdrukbord.',
      'Lichaam in één rechte lijn van hoofd tot hielen.',
      'Zak tot je borst net boven het bord is en duw weer omhoog.',
    ],
    aandacht: ['Heupen niet laten zakken.', 'Ellebogen schuin naar achteren, niet wijd.'],
  },
  {
    id: 'dumbbell-bankdrukken',
    naam: 'Dumbbell bankdrukken',
    categorie: 'Bovenlichaam',
    materiaal: 'Verstelbare bank, 2 dumbbells',
    type: 'gewicht',
    uitvoering: [
      'Lig op de platte bank, voeten plat op de vloer.',
      'Houd de dumbbells boven je borst.',
      'Laat ze rustig zakken tot borsthoogte, ellebogen schuin.',
      'Duw ze weer omhoog.',
    ],
    aandacht: ['Schouderbladen naar achteren.', 'Gecontroleerd zakken.'],
  },
  {
    id: 'eenarmig-roeien',
    naam: 'Eenarmig roeien',
    categorie: 'Bovenlichaam',
    materiaal: 'Verstelbare bank, 1 dumbbell',
    type: 'gewicht',
    uitvoering: [
      'Zet één knie en één hand op de platte bank. Andere voet op de vloer.',
      'Pak de dumbbell met je vrije hand, arm gestrekt naar beneden.',
      'Trek de dumbbell langs je zij omhoog tot je heup.',
      'Laat rustig zakken. Wissel daarna van kant.',
    ],
    aandacht: ['Rug blijft recht en stil.', 'Trek met je elleboog, niet met je hand.'],
  },
  {
    id: 'schouderpers',
    naam: 'Schouderpers zittend',
    categorie: 'Bovenlichaam',
    materiaal: 'Verstelbare bank (rechtop), 2 dumbbells',
    type: 'gewicht',
    uitvoering: [
      'Zet de rugleuning van de bank rechtop en ga zitten.',
      'Houd de dumbbells op schouderhoogte, handpalmen naar voren.',
      'Duw ze omhoog tot je armen bijna gestrekt zijn.',
      'Laat ze rustig terugzakken naar schouderhoogte.',
    ],
    aandacht: ['Rug tegen de leuning.', 'Niet doorzakken in je onderrug.'],
  },
  {
    id: 'plank',
    naam: 'Plank',
    categorie: 'Romp',
    materiaal: 'Yogamat',
    type: 'sec',
    uitvoering: [
      'Steun op je onderarmen en tenen. Ellebogen onder je schouders.',
      'Maak een rechte lijn van hoofd tot hielen.',
      'Houd deze houding vast en adem rustig door.',
    ],
    aandacht: ['Heupen niet laten zakken of omhoog steken.', 'Span je buik en billen aan.'],
  },
  {
    id: 'dead-bug',
    naam: 'Dead bug',
    categorie: 'Romp',
    materiaal: 'Yogamat',
    type: 'herhalingen',
    uitvoering: [
      'Lig op je rug. Armen recht omhoog, knieën 90 graden gebogen boven je heupen.',
      'Strek tegelijk je rechterarm naar achteren en je linkerbeen naar voren.',
      'Kom terug en wissel: linkerarm en rechterbeen.',
      'Tel één herhaling per kant.',
    ],
    aandacht: ['Onderrug blijft op de mat.', 'Rustig tempo.'],
  },
].map((o) => ({ stap: null, kgPer: null, kniebelast: false, ...o, ...(EXTRA[o.id] || {}) }));

export const oefening = (id) => OEFENINGEN.find((o) => o.id === id);
