# Thuis fitness

Persoonlijke trainingsapp voor thuis. Werkt in de browser en is te installeren op je telefoon (PWA). Werkt ook zonder internet.

- **Geen account, geen server.** Alle gegevens staan alleen op het toestel (in de browser, `localStorage`).
- **Back-up:** via Instellingen kun je een back-upbestand downloaden en terugzetten.
- **Hosting:** Firebase Hosting, gratis Spark-abonnement.

## Onderdelen

- **Training:** oefeningen toevoegen, sets met gewicht en herhalingen invullen, rusttimer. De waarden van de vorige keer worden alvast ingevuld.
- **Kniescore:** na elke training een pijnscore van 0 tot 10, met een notitie.
- **Oefeningen:** uitleg, aandachtspunten en een video per oefening (zie `videos/README.md`).
- **Voortgang:** grafiek van de kniescore en per oefening het zwaarste gewicht (of herhalingen of minuten).
- **Schijvencalculator:** welke schijven per kant, voor de halterstang, 1 dumbbell of 2 dumbbells, met je eigen voorraad schijven.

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
