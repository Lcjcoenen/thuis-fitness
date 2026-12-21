# Thuis fitness

Persoonlijke trainingsapp voor thuis. Werkt in de browser en is te installeren op je telefoon (PWA). Werkt ook zonder internet.

- **Geen account, geen server.** Alle gegevens staan alleen op het toestel (in de browser, `localStorage`).
- **Back-up:** via Instellingen kun je een back-upbestand downloaden en terugzetten.
- **Hosting:** Firebase Hosting, gratis Spark-abonnement.

## Onderdelen

- **Schema (automatisch):** kies doel, keer per week en duur. De app maakt full-body training A en B die elkaar afwisselen, zet sets, herhalingen en gewicht klaar en maakt het vanzelf zwaarder (zie hieronder).
- **Training:** oefeningen toevoegen, sets met gewicht en herhalingen invullen, rusttimer. De waarden van de vorige keer worden alvast ingevuld.
- **Kniescore:** na elke training een pijnscore van 0 tot 10, met een notitie.
- **Oefeningen:** uitleg, aandachtspunten en een video per oefening (zie `videos/README.md`).
- **Voortgang:** grafiek van de kniescore en per oefening het zwaarste gewicht (of herhalingen of minuten).
- **Schijvencalculator:** welke schijven per kant, voor de halterstang, 1 dumbbell of 2 dumbbells, met je eigen voorraad schijven.

## Hoe het schema werkt

- **Doelen:** sterker worden (3 × 8–12, rust 2 min), spiermassa (4 × 10–12), fit blijven (2 × 12–15). Hulp- en rompoefeningen hebben eigen aantallen.
- **Duur:** de app voegt oefeningen toe (op volgorde van belang) tot de gekozen duur ongeveer bereikt is. De tijd is een schatting.
- **Zwaarder worden (dubbele progressie):** haal je bij alle sets het hoogste aantal herhalingen, dan stelt de app de volgende keer de kleinste stap zwaarder voor (2,5 kg).
- **Knieregel:** was de kniescore na de vorige training 4 of hoger, dan worden oefeningen die de knie belasten niet zwaarder. Deze grens is een eigen, voorzichtige keuze en geen richtlijn.
- **Eerste keer:** kies een gewicht waarmee je het aantal herhalingen haalt en er nog 2 à 3 had gekund.
- **Lengte en gewicht** worden alleen bewaard voor je eigen overzicht en bepalen niet hoe zwaar je traint.
- **Bronnen:** Gezondheidsraad, Beweegrichtlijnen 2017 (spier- en botversterkende activiteiten minstens 2× per week); ACSM, richtlijn krachttraining (alle grote spiergroepen minstens 2× per week; startpunt 8–12 herhalingen).

## Let op

Deze app geeft geen medisch advies. Bespreek de oefeningen en het aantal sets en herhalingen met je fysiotherapeut.

## Lokaal bekijken

```sh
python3 -m http.server 8080
# open http://localhost:8080
```

## Online zetten (Firebase Hosting)

Dit gaat automatisch. Bij elke wijziging op `main` zet GitHub de app online
(zie `.github/workflows/uitrollen.yml`). Je ziet het resultaat op het tabblad **Actions** in GitHub.

- Firebase-project: `thuis-fitness`
- Adres: https://thuis-fitness.web.app
- De sleutel staat als geheim `FIREBASE_SERVICE_ACCOUNT` in de GitHub-repository (Settings → Secrets and variables → Actions).

Bij elke nieuwe versie: verhoog `VERSIE` in `sw.js`, zodat toestellen de nieuwe bestanden ophalen.

## Vormgeving

Stijl "Kleurrijk & speels", met een lichte en een donkere modus (volgt de instelling van je toestel).
Lettertype: Manrope, meegeleverd in `fonts/` (SIL Open Font License 1.1, zie `fonts/LICENSE-Manrope.txt`). Er wordt niets van Google Fonts geladen.
