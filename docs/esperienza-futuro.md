# Esperienza Futuro — scelte tecniche

La nuova pagina `futuro.html` è un concept immersivo separato dagli altri sette siti, accessibile dal selettore principale come **08 FUTURO**.

## Direzione

- Palette richiesta: `#1787A3`, `#FFFFFF`, `#F1D418`, `#392F5A`, `#329F5B`.
- Racconto verticale: arrivo del pacco, apertura progressiva, scansione, esploso del motore e famiglie merceologiche.
- Quattro categorie animate: cuscinetti, pneumatica, trasmissione, materiali.
- Contatti tramite email; nessun checkout, prezzo, stock o disponibilità inventati.

## Motion stack

- GSAP 3.12.5 + ScrollTrigger: timeline agganciata allo scroll, apertura delle alette, cambio di scena e barra di avanzamento.
- Lenis 1.1.20: scorrimento morbido, mantenendo lo scroll nativo.
- Three.js 0.160.0: motore elettrico procedurale con corpo, rotore, albero, coperchi, cuscinetti e bulloni che si separano durante lo scroll.
- CSS 3D: confezione di spedizione e illustrazioni animate delle famiglie.

Le librerie sono caricate da jsDelivr con versioni fissate. Se WebGL non è disponibile viene mostrato un fallback testuale; con `prefers-reduced-motion` le animazioni vengono ridotte.

## Skill di riferimento

Ricerca GitHub: [qualixar/brief2motion](https://github.com/qualixar/brief2motion)

La skill è dichiarata MIT e descrive un flusso route → spec → build → check → fix → deliver, con stack GSAP/ScrollTrigger/Lenis e Three.js, test su mobile, accessibilità, reduced motion e fallback WebGL. È stata usata come riferimento operativo; non è stata copiata integralmente perché richiede anche il suo kit e i suoi script ausiliari.

Altri riferimenti:
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Lenis](https://github.com/darkroomengineering/lenis)
- [Three.js GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html)
- [Esempio scroll 3D prodotto](https://github.com/Dieg0arc/3D-scrolling-practice)

## Limiti del prototipo

Il motore è un modello geometrico procedurale, non un modello CAD di un motore reale. Le illustrazioni delle altre categorie sono demo visive, non rappresentazioni tecniche certificate. Le animazioni richiedono JavaScript e, per la scena motore, WebGL; il contenuto testuale e le categorie restano disponibili anche senza la scena 3D.
