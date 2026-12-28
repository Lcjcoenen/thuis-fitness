// Oefeningen. De video staat in videos/<id>.mp4 (zie videos/README.md).
// type: 'gewicht' = kg + herhalingen, 'herhalingen' = alleen herhalingen, 'tijd' = minuten, 'sec' = seconden vasthouden.
// stap: hoeveel kg zwaarder bij vooruitgang (kleinste stap met jouw schijven); null = niet automatisch zwaarder.
// kgPer: 'dumbbell' als het gewicht per dumbbell geldt.
// perKant: je doet de oefening per been/arm/kant (een set duurt dan langer).
// telPerKant: herhalingen of seconden tellen per kant.
// vastKg: vast gewicht (kettlebell); wordt alvast ingevuld en niet automatisch zwaarder.
// Sets en herhalingen komen uit het schema (js/schema.js).

export const CATEGORIEEN = ['Warming-up', 'Benen', 'Heup en billen', 'Borst', 'Rug', 'Schouders', 'Armen', 'Romp', 'Kettlebell'];

const O = (id, naam, categorie, materiaal, type, uitvoering, aandacht, extra = {}) =>
  ({ id, naam, categorie, materiaal, type, uitvoering, aandacht, stap: null, kgPer: null, perKant: false, telPerKant: false, vastKg: null, ...extra });
const DB = { stap: 2.5, kgPer: 'dumbbell' };
const STANG = { stap: 2.5 };
// kettlebell van 12 kg: vast gewicht, vooruitgang gaat via meer herhalingen of seconden
const KB = { vastKg: 12 };

export const OEFENINGEN = [
  // ---------------------------------------------------------------- warming-up
  O('crosstrainer', 'Crosstrainer', 'Warming-up', 'Crosstrainer', 'tijd',
    ['Stap op de crosstrainer en pak de bewegende handgrepen.', 'Beweeg in een rustig, gelijkmatig tempo.', 'Houd je rug recht en kijk vooruit.'],
    ['Begin licht en bouw rustig op.']),

  // ---------------------------------------------------------------- benen
  O('back-squat', 'Squat met halterstang', 'Benen', 'Squatrek, olympische halterstang, schijven', 'gewicht',
    ['Zet de stang in het rek op schouderhoogte. Zet de veiligheidssteunen net onder je laagste punt.',
      'Stap onder de stang, leg hem op je bovenrug (niet op je nek) en pak hem iets breder dan je schouders.',
      'Til de stang uit het rek en zet één of twee stappen terug. Voeten op schouderbreedte, tenen iets naar buiten.',
      'Zak rustig door je heupen en knieën te buigen, borst omhoog.', 'Duw via je hele voet weer omhoog en zet de stang na de laatste herhaling terug in het rek.'],
    ['Knieën in de richting van je tenen.', 'Rug blijft recht, hielen op de vloer.', 'Gebruik altijd de veiligheidssteunen als je alleen traint.'], STANG),
  O('squat-naar-de-bank', 'Squat naar de bank', 'Benen', 'Verstelbare bank, 1 dumbbell', 'gewicht',
    ['Zet de bank plat achter je. Voeten op heupbreedte.', 'Houd de dumbbell rechtop voor je borst.',
      'Duw je billen naar achteren en zak in 3 tellen tot je de bank aantikt.', 'Ga niet zitten. Duw via je hielen weer omhoog.'],
    ['Knieën in de richting van je tenen.', 'Borst omhoog.'], { stap: 2.5 }),
  O('split-squat', 'Split squat', 'Benen', '2 dumbbells', 'gewicht',
    ['Sta met één voet voor en één voet achter. Een dumbbell in elke hand.', 'Zak recht naar beneden tot je achterste knie net boven de vloer is.',
      'Kom rustig weer omhoog. Wissel daarna van been.'],
    ['Voorste knie in de richting van je tenen.', 'Bovenlichaam rechtop.'], { ...DB, perKant: true }),
  O('roemeense-deadlift', 'Roemeense deadlift', 'Benen', 'Olympische halterstang, schijven', 'gewicht',
    ['Sta rechtop met de stang tegen je bovenbenen.', 'Buig je knieën een klein beetje en houd ze zo.',
      'Duw je heupen naar achteren. De stang glijdt langs je benen tot net onder de knie.', 'Kom omhoog door je heupen naar voren te duwen.'],
    ['Rug blijft recht.', 'Stang blijft dicht bij je benen.', 'Je voelt het vooral achter in je bovenbenen.'], STANG),
  O('deadlift', 'Deadlift', 'Benen', 'Olympische halterstang, schijven', 'gewicht',
    ['Sta met je voeten op heupbreedte, de stang boven het midden van je voet.', 'Buig door je heupen en knieën en pak de stang net buiten je benen.',
      'Borst omhoog, rug recht, span je buik aan.', 'Duw de vloer weg en kom rechtop, de stang dicht langs je benen.', 'Laat de stang gecontroleerd terugzakken naar de vloer.'],
    ['Rug blijft recht, niet krom trekken.', 'Stang blijft dicht bij je lichaam.', 'Niet achterover leunen bovenin.'], STANG),
  O('gestrekt-been-heffen', 'Gestrekt been heffen', 'Benen', 'Enkelgewicht, yogamat', 'gewicht',
    ['Lig op je rug. Eén knie gebogen, voet plat.', 'Het andere been is gestrekt, met een enkelgewicht.',
      'Span je bovenbeen aan en til het gestrekte been tot de hoogte van je andere knie.', 'Houd 2 tellen vast en laat rustig zakken.'],
    ['Knie blijft helemaal gestrekt.', 'Onderrug blijft op de mat.'], { perKant: true }),
  O('hamstring-curl', 'Hamstring curl op de buik', 'Benen', 'Enkelgewichten, yogamat', 'gewicht',
    ['Lig op je buik met enkelgewichten om. Voorhoofd op je handen.', 'Buig één knie en breng je hiel omhoog tot ongeveer 90 graden.', 'Laat rustig zakken.'],
    ['Heupen blijven op de mat.', 'Rustig tempo, niet zwaaien.'], { perKant: true }),
  O('kuitheffen', 'Kuitheffen', 'Benen', '2 dumbbells', 'gewicht',
    ['Sta rechtop met een dumbbell in elke hand.', 'Kom zo hoog mogelijk op je tenen.', 'Houd even vast en zak rustig terug.'],
    ['Knieën gestrekt maar niet op slot.', 'Langzaam zakken.'], DB),
  O('muurzit', 'Muurzit', 'Benen', 'Muur', 'sec',
    ['Sta met je rug tegen de muur, voeten een stap naar voren.', 'Schuif langs de muur omlaag tot je knieën gebogen zijn.', 'Houd deze houding vast.'],
    ['Rug plat tegen de muur.', 'Knieën boven je enkels.']),

  // ---------------------------------------------------------------- heup en billen
  O('hip-thrust', 'Hip thrust', 'Heup en billen', 'Verstelbare bank, halterstang, yogamat', 'gewicht',
    ['Zit op de mat met je bovenrug tegen de lange kant van de bank.', 'Leg de stang over je heupen. Voeten plat, knieën ongeveer 90 graden.',
      'Duw je heupen omhoog tot schouders, heupen en knieën op één lijn liggen.', 'Houd even vast en zak rustig terug.'],
    ['Span je billen aan bovenin.', 'Niet doorzakken in je onderrug.'], STANG),
  O('glute-bridge', 'Glute bridge', 'Heup en billen', 'Yogamat, eventueel halterstang', 'gewicht',
    ['Lig op je rug, knieën gebogen, voeten plat op heupbreedte.', 'Leg eventueel de stang over je heupen.',
      'Duw je heupen omhoog tot je lichaam een rechte lijn is van schouders tot knieën.', 'Houd even vast en zak rustig terug.'],
    ['Druk vooral via je hielen.', 'Span je billen aan bovenin.'], STANG),
  O('zijlig-been-heffen', 'Zijlig been heffen', 'Heup en billen', 'Enkelgewicht, yogamat', 'gewicht',
    ['Lig op je zij. Onderste knie licht gebogen.', 'Bovenste been gestrekt met een enkelgewicht, tenen naar voren.', 'Til het bovenste been rustig op, houd 1 tel vast en laat zakken.'],
    ['Heupen blijven recht boven elkaar.', 'Niet naar achteren draaien.'], { perKant: true }),

  // ---------------------------------------------------------------- borst
  O('bankdrukken-stang', 'Bankdrukken met halterstang', 'Borst', 'Squatrek, verstelbare bank, halterstang', 'gewicht',
    ['Zet de platte bank in het rek. Zet de stang op een hoogte die je met bijna gestrekte armen pakt, en de veiligheidssteunen net boven je borst.',
      'Lig op de bank, ogen onder de stang, voeten plat op de vloer.', 'Pak de stang iets breder dan je schouders en til hem uit het rek.',
      'Laat de stang rustig zakken tot je borst en druk hem weer omhoog.', 'Zet de stang na de laatste herhaling terug in het rek.'],
    ['Schouderbladen naar achteren en omlaag.', 'Ellebogen schuin, niet wijd uit.', 'Gebruik altijd de veiligheidssteunen als je alleen traint.'], STANG),
  O('dumbbell-bankdrukken', 'Dumbbell bankdrukken', 'Borst', 'Verstelbare bank, 2 dumbbells', 'gewicht',
    ['Lig op de platte bank, voeten plat op de vloer.', 'Houd de dumbbells boven je borst.', 'Laat ze rustig zakken tot borsthoogte, ellebogen schuin.', 'Duw ze weer omhoog.'],
    ['Schouderbladen naar achteren.', 'Gecontroleerd zakken.'], DB),
  O('schuin-bankdrukken', 'Schuin bankdrukken', 'Borst', 'Verstelbare bank (schuin), 2 dumbbells', 'gewicht',
    ['Zet de rugleuning schuin, ongeveer 30 graden.', 'Lig op de bank met de dumbbells boven je borst.', 'Laat ze rustig zakken tot borsthoogte en duw ze weer omhoog.'],
    ['Rug tegen de leuning.', 'Polsen recht boven je ellebogen.'], DB),
  O('opdrukken', 'Opdrukken', 'Borst', 'Opdrukbord, yogamat', 'herhalingen',
    ['Handen op de handgrepen van het opdrukbord.', 'Lichaam in één rechte lijn van hoofd tot hielen.', 'Zak tot je borst net boven het bord is en duw weer omhoog.'],
    ['Heupen niet laten zakken.', 'Ellebogen schuin naar achteren, niet wijd.']),
  O('pullover', 'Pullover met dumbbell', 'Borst', 'Verstelbare bank, 1 dumbbell', 'gewicht',
    ['Lig op de platte bank en houd één dumbbell met twee handen boven je borst.', 'Laat de dumbbell met licht gebogen armen in een boog achter je hoofd zakken.',
      'Breng hem in dezelfde boog terug boven je borst.'],
    ['Armen blijven licht gebogen.', 'Niet verder zakken dan prettig voelt in je schouders.'], { stap: 2.5 }),

  // ---------------------------------------------------------------- rug
  O('optrekken-band', 'Optrekken met band', 'Rug', 'Optrekstang, weerstandsband', 'herhalingen',
    ['Hang aan de stang met je handpalmen van je af.', 'Zet één voet in de weerstandsband.', 'Trek jezelf op tot je kin boven de stang is.', 'Zak rustig terug tot je armen gestrekt zijn.'],
    ['Niet zwaaien of schoppen.', 'Stap rustig uit de band.']),
  O('roeien-stang', 'Roeien met halterstang', 'Rug', 'Olympische halterstang, schijven', 'gewicht',
    ['Pak de stang op schouderbreedte en sta rechtop.', 'Buig je knieën licht en kantel je bovenlichaam naar voren, rug recht.',
      'Trek de stang naar je buik.', 'Laat hem rustig zakken tot je armen gestrekt zijn.'],
    ['Rug blijft recht en stil.', 'Trek je schouderbladen naar elkaar toe.'], STANG),
  O('eenarmig-roeien', 'Eenarmig roeien', 'Rug', 'Verstelbare bank, 1 dumbbell', 'gewicht',
    ['Zet één knie en één hand op de platte bank. Andere voet op de vloer.', 'Pak de dumbbell met je vrije hand, arm gestrekt naar beneden.',
      'Trek de dumbbell langs je zij omhoog tot je heup.', 'Laat rustig zakken. Wissel daarna van kant.'],
    ['Rug blijft recht en stil.', 'Trek met je elleboog, niet met je hand.'], { stap: 2.5, perKant: true }),
  O('face-pull', 'Face pull met band', 'Rug', 'Optrekstang, weerstandsband', 'herhalingen',
    ['Hang de weerstandsband over de optrekstang en pak de uiteinden vast.', 'Stap naar achteren tot de band gespannen is, armen gestrekt.',
      'Trek de band naar je gezicht, ellebogen hoog en naar buiten.', 'Laat rustig terug.'],
    ['Schouderbladen naar elkaar toe.', 'Niet achterover leunen.']),

  // ---------------------------------------------------------------- schouders
  O('overhead-press', 'Overhead press', 'Schouders', 'Squatrek, olympische halterstang, schijven', 'gewicht',
    ['Zet de stang in het rek op borsthoogte.', 'Pak hem net breder dan je schouders en til hem uit het rek, stang op je borst.',
      'Druk de stang recht omhoog boven je hoofd tot je armen gestrekt zijn.', 'Laat hem rustig zakken naar je borst.'],
    ['Span je buik en billen aan.', 'Niet achterover leunen.', 'Hoofd even naar achteren als de stang langs je gezicht gaat.'], STANG),
  O('schouderpers', 'Schouderpers zittend', 'Schouders', 'Verstelbare bank (rechtop), 2 dumbbells', 'gewicht',
    ['Zet de rugleuning van de bank rechtop en ga zitten.', 'Houd de dumbbells op schouderhoogte, handpalmen naar voren.',
      'Duw ze omhoog tot je armen bijna gestrekt zijn.', 'Laat ze rustig terugzakken naar schouderhoogte.'],
    ['Rug tegen de leuning.', 'Niet doorzakken in je onderrug.'], DB),
  O('zijwaarts-heffen', 'Zijwaarts heffen', 'Schouders', '2 dumbbells (licht)', 'gewicht',
    ['Sta rechtop met een lichte dumbbell in elke hand.', 'Til je armen zijwaarts op tot schouderhoogte, ellebogen licht gebogen.', 'Laat ze rustig zakken.'],
    ['Niet zwaaien.', 'Schouders laag houden, niet optrekken.'], DB),

  // ---------------------------------------------------------------- armen
  O('biceps-curl', 'Biceps curl', 'Armen', '2 dumbbells', 'gewicht',
    ['Sta rechtop met een dumbbell in elke hand, handpalmen naar voren.', 'Buig je ellebogen en breng de dumbbells naar je schouders.', 'Laat ze rustig zakken.'],
    ['Ellebogen blijven langs je zij.', 'Niet zwaaien met je rug.'], DB),
  O('hamer-curl', 'Hamer curl', 'Armen', '2 dumbbells', 'gewicht',
    ['Sta rechtop met een dumbbell in elke hand, duimen naar voren.', 'Buig je ellebogen en breng de dumbbells naar je schouders.', 'Laat ze rustig zakken.'],
    ['Ellebogen blijven langs je zij.', 'Polsen recht.'], DB),
  O('triceps-liggend', 'Triceps strekken liggend', 'Armen', 'Verstelbare bank, 2 dumbbells', 'gewicht',
    ['Lig op de platte bank met de dumbbells boven je borst, handpalmen naar elkaar.', 'Buig alleen je ellebogen en laat de dumbbells naast je hoofd zakken.',
      'Strek je armen weer.'],
    ['Bovenarmen blijven stil.', 'Rustig zakken.'], DB),

  // ---------------------------------------------------------------- romp
  O('plank', 'Plank', 'Romp', 'Yogamat', 'sec',
    ['Steun op je onderarmen en tenen. Ellebogen onder je schouders.', 'Maak een rechte lijn van hoofd tot hielen.', 'Houd deze houding vast en adem rustig door.'],
    ['Heupen niet laten zakken of omhoog steken.', 'Span je buik en billen aan.']),
  O('zijplank', 'Zijplank', 'Romp', 'Yogamat', 'sec',
    ['Lig op je zij en steun op je onderarm, elleboog onder je schouder.', 'Til je heupen op tot je lichaam een rechte lijn is.', 'Houd vast. Wissel daarna van kant.'],
    ['Heupen niet laten zakken.', 'Niet naar voren of achteren kantelen.'], { perKant: true, telPerKant: true }),
  O('dead-bug', 'Dead bug', 'Romp', 'Yogamat', 'herhalingen',
    ['Lig op je rug. Armen recht omhoog, knieën 90 graden gebogen boven je heupen.', 'Strek tegelijk je rechterarm naar achteren en je linkerbeen naar voren.',
      'Kom terug en wissel: linkerarm en rechterbeen.', 'Tel één herhaling per kant.'],
    ['Onderrug blijft op de mat.', 'Rustig tempo.'], { telPerKant: true }),
  O('bird-dog', 'Bird dog', 'Romp', 'Yogamat', 'herhalingen',
    ['Zit op handen en knieën op de mat.', 'Strek tegelijk je rechterarm naar voren en je linkerbeen naar achteren.', 'Houd even vast, kom terug en wissel van kant.'],
    ['Rug blijft recht, niet hol.', 'Heupen blijven recht.'], { telPerKant: true }),
  O('knieheffen-stang', 'Knieheffen aan de stang', 'Romp', 'Optrekstang', 'herhalingen',
    ['Hang aan de optrekstang met gestrekte armen.', 'Trek je knieën rustig op richting je borst.', 'Laat je benen gecontroleerd zakken.'],
    ['Niet zwaaien.', 'Rustig omhoog en omlaag.']),
  O('russian-twist', 'Russian twist', 'Romp', 'Yogamat, schijf', 'herhalingen',
    ['Zit op de mat met gebogen knieën, voeten op de vloer.', 'Leun iets achterover met een rechte rug en houd een schijf voor je borst.',
      'Draai je bovenlichaam naar links en dan naar rechts.'],
    ['Rug blijft recht.', 'Draai vanuit je romp, niet alleen je armen.'], { telPerKant: true }),
  // ---------------------------------------------------------------- kettlebell (12 kg)
  O('kb-swing', 'Kettlebell swing', 'Kettlebell', 'Kettlebell 12 kg', 'gewicht',
    ['Sta met je voeten iets breder dan je heupen, de kettlebell een stukje voor je op de vloer.',
      'Buig door je heupen (niet diep zitten), pak de kettlebell met twee handen en zwaai hem tussen je benen naar achteren.',
      'Duw je heupen krachtig naar voren en sta rechtop: de kettlebell zwaait door tot borsthoogte.',
      'Laat hem terugzwaaien tussen je benen en ga meteen door met de volgende herhaling.'],
    ['De kracht komt uit je heupen, niet uit je armen.', 'Rug recht, borst omhoog.', 'Bovenin even je billen aanspannen, niet achterover leunen.'], KB),
  O('goblet-squat', 'Goblet squat', 'Kettlebell', 'Kettlebell 12 kg', 'gewicht',
    ['Houd de kettlebell met twee handen aan de handgreep voor je borst.', 'Voeten iets breder dan je heupen, tenen iets naar buiten.',
      'Zak rustig door je heupen en knieën te buigen, ellebogen tussen je knieën.', 'Duw via je hele voet weer omhoog.'],
    ['Borst omhoog, rug recht.', 'Knieën in de richting van je tenen.', 'Hielen op de vloer.'], KB),
  O('suitcase-carry', 'Suitcase carry', 'Kettlebell', 'Kettlebell 12 kg', 'sec',
    ['Pak de kettlebell in één hand, zoals een koffer.', 'Loop rustig rond (of op de plek), rechtop.', 'Wissel na de tijd van hand.'],
    ['Niet naar de kant van de kettlebell hangen.', 'Schouders recht, buik aangespannen.'], { ...KB, perKant: true, telPerKant: true }),
  O('kb-press', 'Eenarmige press', 'Kettlebell', 'Kettlebell 12 kg', 'gewicht',
    ['Houd de kettlebell op schouderhoogte, de bol rust op de buitenkant van je onderarm.', 'Span je buik en billen aan.',
      'Druk de kettlebell recht omhoog tot je arm gestrekt is.', 'Laat hem rustig zakken naar je schouder. Wissel na de set van arm.'],
    ['Niet achterover of opzij leunen.', 'Pols recht.'], { ...KB, perKant: true, telPerKant: true }),
  O('kb-clean', 'Kettlebell clean', 'Kettlebell', 'Kettlebell 12 kg', 'gewicht',
    ['Zet de kettlebell tussen je voeten. Buig door je heupen en pak hem met één hand.',
      'Zwaai hem kort tussen je benen naar achteren en duw je heupen naar voren.',
      'Trek de kettlebell dicht langs je lichaam omhoog en vang hem op je schouder, bol op je onderarm.', 'Laat hem gecontroleerd terugzakken. Wissel na de set van arm.'],
    ['Kettlebell blijft dicht bij je lichaam, zodat hij niet op je onderarm klapt.', 'Kracht uit je heupen.'], { ...KB, perKant: true, telPerKant: true }),
  O('halo', 'Halo', 'Kettlebell', 'Kettlebell 12 kg', 'gewicht',
    ['Houd de kettlebell ondersteboven aan de zijkanten van de handgreep, voor je borst.',
      'Draai hem in een rondje om je hoofd, dicht langs je hoofd.', 'Draai daarna de andere kant op. Eén rondje = één herhaling per kant.'],
    ['Romp blijft stil, buik aangespannen.', 'Rustig tempo.'], { ...KB, telPerKant: true }),
];

export const oefening = (id) => OEFENINGEN.find((o) => o.id === id);
