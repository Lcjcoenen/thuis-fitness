# Video's

Zet hier per oefening één video neer, met precies deze bestandsnaam. De app toont de video dan vanzelf bij de oefening.

| Oefening | Bestandsnaam |
|---|---|
| Crosstrainer | `crosstrainer.mp4` |
| Squat naar de bank | `squat-naar-de-bank.mp4` |
| Roemeense deadlift | `roemeense-deadlift.mp4` |
| Hip thrust | `hip-thrust.mp4` |
| Split squat (niet diep) | `split-squat.mp4` |
| Gestrekt been heffen | `gestrekt-been-heffen.mp4` |
| Zijlig been heffen | `zijlig-been-heffen.mp4` |
| Hamstring curl op de buik | `hamstring-curl.mp4` |
| Optrekken met band | `optrekken-band.mp4` |
| Opdrukken | `opdrukken.mp4` |
| Dumbbell bankdrukken | `dumbbell-bankdrukken.mp4` |
| Eenarmig roeien | `eenarmig-roeien.mp4` |
| Schouderpers zittend | `schouderpers.mp4` |
| Plank | `plank.mp4` |
| Dead bug | `dead-bug.mp4` |

## Houd de video's klein

Het gratis Firebase-abonnement (Spark) heeft een limiet op dataverkeer per dag. Maak video's daarom klein (720p, een paar MB):

```sh
tools/maak-video-klein.sh mijn-video.mov squat-naar-de-bank
```

Dit maakt `videos/squat-naar-de-bank.mp4` (720p, H.264, zonder geluid tenzij je `--met-geluid` toevoegt).
