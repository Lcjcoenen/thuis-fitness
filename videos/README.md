# Video's

Zet hier per oefening één video neer, met precies deze bestandsnaam. De app toont de video dan vanzelf bij de oefening.

| Oefening | Bestandsnaam |
|---|---|
| Crosstrainer | `crosstrainer.mp4` |
| Squat met halterstang | `back-squat.mp4` |
| Squat naar de bank | `squat-naar-de-bank.mp4` |
| Split squat | `split-squat.mp4` |
| Roemeense deadlift | `roemeense-deadlift.mp4` |
| Deadlift | `deadlift.mp4` |
| Gestrekt been heffen | `gestrekt-been-heffen.mp4` |
| Hamstring curl op de buik | `hamstring-curl.mp4` |
| Kuitheffen | `kuitheffen.mp4` |
| Muurzit | `muurzit.mp4` |
| Hip thrust | `hip-thrust.mp4` |
| Glute bridge | `glute-bridge.mp4` |
| Zijlig been heffen | `zijlig-been-heffen.mp4` |
| Bankdrukken met halterstang | `bankdrukken-stang.mp4` |
| Dumbbell bankdrukken | `dumbbell-bankdrukken.mp4` |
| Schuin bankdrukken | `schuin-bankdrukken.mp4` |
| Opdrukken | `opdrukken.mp4` |
| Pullover met dumbbell | `pullover.mp4` |
| Optrekken met band | `optrekken-band.mp4` |
| Roeien met halterstang | `roeien-stang.mp4` |
| Eenarmig roeien | `eenarmig-roeien.mp4` |
| Face pull met band | `face-pull.mp4` |
| Overhead press | `overhead-press.mp4` |
| Schouderpers zittend | `schouderpers.mp4` |
| Zijwaarts heffen | `zijwaarts-heffen.mp4` |
| Biceps curl | `biceps-curl.mp4` |
| Hamer curl | `hamer-curl.mp4` |
| Triceps strekken liggend | `triceps-liggend.mp4` |
| Plank | `plank.mp4` |
| Zijplank | `zijplank.mp4` |
| Dead bug | `dead-bug.mp4` |
| Bird dog | `bird-dog.mp4` |
| Knieheffen aan de stang | `knieheffen-stang.mp4` |
| Russian twist | `russian-twist.mp4` |
| Kettlebell swing | `kb-swing.mp4` |
| Goblet squat | `goblet-squat.mp4` |
| Suitcase carry | `suitcase-carry.mp4` |
| Eenarmige press | `kb-press.mp4` |
| Kettlebell clean | `kb-clean.mp4` |
| Halo | `halo.mp4` |

## Houd de video's klein

Het gratis Firebase-abonnement (Spark) heeft een limiet op dataverkeer per dag. Maak video's daarom klein (720p, een paar MB):

```sh
tools/maak-video-klein.sh mijn-video.mov squat-naar-de-bank
```

Dit maakt `videos/squat-naar-de-bank.mp4` (720p, H.264, zonder geluid tenzij je `--met-geluid` toevoegt).
