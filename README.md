# Pavone — nuova base del sito

Sito aziendale statico, riprogettato da zero. Un HTML, un CSS, un marchio SVG locale. Nessun framework, JavaScript runtime, CDN o font remoto.

## Avvio

```sh
python3 -m http.server 4173
```

Su Windows utilizzare `python` al posto di `python3`, con Python 3 disponibile nel PATH. Aprire http://localhost:4173. Per il QA: `npm install`, `npx playwright install chromium`, `npm test`.

## Regole per il collaboratore

- `index.html`: struttura, testi, navigazione e sezioni.
- `assets/site.css`: palette, tipografia, layout e stati di interazione.
- `assets/pavone-mark.svg`: marchio locale, proveniente dal precedente `image.svg`; non alterarne il disegno senza approvazione.
- `docs/`: inventari storici di riferimento, non pubblicati e non utilizzati a runtime.
- `tests/site.spec.js`: QA del nuovo sito, non dei concept ritirati.

La direzione visiva usa la grafite e il blu del marchio più recente, una composizione editoriale, spaziature fluide e navigazione evidente. Il marchio è il visual iniziale; fotografie autentiche e catalogo reale verranno introdotti quando approvati. Nessuna scheda, codice prodotto, giacenza, promessa commerciale o recapito inventato. I contenuti e le famiglie merceologiche sono una prima proposta, da confermare con Pavone. Il collegamento ai recapiti rimanda al sito storico durante la transizione; sostituirlo con una sezione locale verificata prima del passaggio del dominio.

Aggiungere nuove pagine o interazioni solo se necessarie. Le varianti sperimentali sono conservate nella storia Git precedente al redesign. La migrazione degli URL non è attiva. La pubblicazione finale sul dominio aziendale richiede approvazione dei contenuti, test e configurazione del routing.

## Pubblicazione

GitHub Actions prepara `_site`, esegue Playwright direttamente sulla directory che sarà pubblicata e autorizza il deploy di main solo dopo il successo. Pubblica solo l'HTML, il CSS e il logo. Non espone le bozze nell'artefatto Pages. Il repository è pubblico, quindi le bozze restano consultabili su GitHub.
