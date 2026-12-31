# TEPO — Video per la challenge

Video di presentazione di **TEPO (Trento Energy Portfolio Optimizer)** per la challenge "100 progetti per il Comune di Trento", corso di Ingegneria del Software, Università di Trento.

![Poster di anteprima del video](assets/poster-anteprima.jpg)

*Poster di anteprima, estratto dalla versione di lavoro: sarà sostituito dal frame del video finale.*

## Il progetto in breve

TEPO aiuta il tecnico comunale a scegliere come spendere il budget di efficientamento energetico: dato un catalogo di interventi sugli edifici comunali e un budget limitato, propone un portafoglio di interventi entro il budget, dichiara se l'ottimalità è provata e spiega ogni scelta in modo deterministico e verificabile. L'AI propone. L'utente confronta. Il Comune decide.

## Il video

- Formato: presentazione generale in stile launch, durata massima 3 minuti, pensata per essere capita subito anche senza conoscere il sistema.
- Produzione: HyperFrames.
- Dati: il dataset dimostrativo è sintetico e dichiarato; un eventuale pilot su dati reali richiede l'autorizzazione del Comune, non è stato eseguito e nessun aggregato reale è pubblicato.
- Stato: video finale in produzione a partire dall'anteprima scelta dal team; sarà disponibile come asset della release `v1.0`, insieme ai sottotitoli, dopo consegna e pitch.
- Versioni di anteprima: prerelease [Video challenge - anteprima v0.1](https://github.com/T-E-P-O/challenge-video/releases/tag/v0.1), [Video challenge - anteprima v0.2](https://github.com/T-E-P-O/challenge-video/releases/tag/v0.2), la variante con montaggio più rapido e ritmato, [Video challenge - anteprima v0.3](https://github.com/T-E-P-O/challenge-video/releases/tag/v0.3) in Full HD e 4K, e [Video challenge - anteprima v0.4](https://github.com/T-E-P-O/challenge-video/releases/tag/v0.4), la più recente (1:56), in Full HD e 4K, riprodotta dal player del sito in Full HD.

## Il sito

La pagina di presentazione del progetto è online su GitHub Pages: https://t-e-p-o.github.io/challenge-video/ (sorgente in [`docs/`](docs/), branch `main`). Spiega TEPO per filo e per segno (problema, funzionamento, dati, sicurezza, business plan, team, FAQ) con la stessa identità visiva del video e permette di guardare l'anteprima del video.

Il sito vetrina è la superficie pubblica indicizzabile del progetto: title, meta description, canonical, Open Graph, Twitter card e dati strutturati JSON-LD con soli fatti veri, `robots.txt`, `sitemap.xml` (presentazione e dichiarazione di accessibilità), pagina `404.html`, `llms.txt` con la mappa dei contenuti reali e [dichiarazione di accessibilità](https://t-e-p-o.github.io/challenge-video/accessibilita.html) senza claim di conformità non verificati. La demo su dati sintetici resta invece marcata `noindex` sul suo host, per non essere scambiata per il prodotto reale.

## Collegamenti

- Demo pubblica: https://tepo.onrender.com
- Codice sorgente: https://github.com/T-E-P-O/TEPO
- Deliverable D1: https://github.com/T-E-P-O/D1
- Deliverable D2: https://github.com/T-E-P-O/D2
- Report finale D3: https://github.com/T-E-P-O/D3
- Profilo organizzazione: https://github.com/T-E-P-O
- Questa repository: https://github.com/T-E-P-O/challenge-video

## Team T14

- Mirco Negri — https://github.com/mirconegri
- Gabriele Duca — https://github.com/Ghebbb
- Riccardo Scheda — https://github.com/scheddiee

## Note di pubblicazione

I file video non stanno nel tree della repository: saranno pubblicati solo come asset di release. La procedura e i controlli prima di rendere pubblica la repository sono in [`pubblicazione.md`](pubblicazione.md).

## Licenza

EUPL-1.2, come da file [`LICENSE`](LICENSE).
