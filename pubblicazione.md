# Pubblicazione del video finale — procedura e controlli

Questa repository è pubblica dal 20/12/2026: sito e bozze di lavoro sono visibili. La pubblicazione del video finale come release `v1.0` avviene dopo la consegna su DoL e il pitch della challenge. La repo di lavoro `T-E-P-O/video` resta privata in ogni caso: contiene bozze, prompt e registri di produzione.

## Controlli prima della pubblicazione

- [ ] Video finale scelto dal team (base: anteprima v0.1 migliorata) e durata verificata entro 3:00
- [ ] Voce fuori campo definitiva registrata dal team (niente voce sintetica di prova)
- [ ] Musica con diritti a posto per la diffusione pubblica (licenza o royalty-free documentata)
- [ ] Sottotitoli italiani `.srt` allineati al montaggio finale
- [ ] Controllo frame: nessun dato reale oltre la riga aggregata sulle 8 scuole, nessun dato personale, nessun logo del Comune senza autorizzazione
- [ ] Poster sostituito con un frame del video finale (`assets/poster-anteprima.jpg` → `assets/poster.jpg`, aggiorna il README e `docs/assets/poster.jpg`)
- [ ] Sito in `docs/` allineato al video finale: in `docs/app.js` imposta `VIDEO.useRelease = true` (il player userà l'asset della release `v1.0` invece dell'anteprima Drive) e aggiorna i testi che parlano di anteprime
- [ ] Indicazioni DoL di gennaio verificate: se consentono un link di streaming, aggiungilo nel README accanto alla release

## Release (stile deliverable D1/D2/D3)

1. Tag `v1.0` su `main`, titolo: `Video challenge - prima release (v1.0)`.
2. Asset: `TEPO-video-challenge_v1.0.mp4` (il file video sta solo come asset, mai nel tree) e `TEPO-video-challenge_v1.0.srt`.
3. Descrizione della release: una riga con durata, formato e dichiarazione dei dati sintetici.
4. Verifica la pagina release da browser pulito (download e riproduzione dell'MP4).
5. Verifica il sito https://t-e-p-o.github.io/challenge-video/ da browser pulito, player incluso (GitHub Pages già attivo su `main` `/docs` dal 20/12/2026).
6. Se il team lo approva, linka la release in D3 §6 nella v1.2.

## Dopo la pubblicazione

- Correzioni al video: nuova release (`v1.1`, ...) con asset aggiornati, mai sostituzioni silenziose.
- La cartella Drive istituzionale resta l'archivio di lavoro delle bozze; questa repository è la vetrina finale.
