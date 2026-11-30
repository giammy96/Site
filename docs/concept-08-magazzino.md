# Concept 08 — Magazzino

## Direzione creativa
L'utente entra idealmente in un magazzino industriale: grande fotografia/illustrazione d'ambiente, corridoio centrale, scaffali, reparti e segnaletica. La navigazione verticale racconta l'esplorazione senza WebGL, Three.js, Canvas 3D o modelli 3D.

## Riferimenti studiati
- [Industrial Website Hero — Dribbble](https://dribbble.com/shots/27786394-Industrial-Website-Hero-Section-Scroll-Animation): narrazione scroll-first per un fornitore industriale, prodotti che attraversano l'ambiente e CTA per le famiglie.
- [Free GSAP Effects — GitHub](https://github.com/jaydickinson/free-gsap-effects): libreria MIT di effetti e template; riferimenti usati per reveal fotografici, progress indicator, parallax e scroll storytelling.
- [GSAP ScrollTrigger patterns — GitHub](https://github.com/discover-dmc/motionstack/tree/main/.claude/skills/gsap-scrolltrigger/assets/examples): esempi pratici di pinning, reveal e orizzontale controllato dallo scroll.
- [GSAP ScrollTrigger docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/): animazioni legate alla posizione dello scroll.

## Implementazione nel repository
- `magazzino.html`: nuova esperienza indipendente, pubblicata come concept 08.
- `assets/warehouse-hero.svg`: illustrazione originale del corridoio industriale.
- `assets/category-*.svg`: sei illustrazioni originali per le famiglie merceologiche.
- GSAP + ScrollTrigger: barra di avanzamento, reveal, ingresso progressivo degli scaffali, parallax leggero.
- Layout responsive e fallback `prefers-reduced-motion`.
- Nessun prezzo, stock o disponibilità inventati. Le famiglie sono presentate come aree merceologiche; i link conducono ai magazzini demo già presenti.

## Scelte di design
Palette richiesta: `#1787A3`, `#FFFFFF`, `#F1D418`, `#392F5A`, `#329F5B`.
La pagina usa un tono da magazzino reale e contemporaneo: blu scaffale, giallo segnaletica, grandi titoli editoriali, fotografia/illustrazioni a tutta larghezza e sezioni alternate chiare/scure.
