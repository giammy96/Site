# Pavone Warehouse — concept 08

La pagina `futuro.html` è ora una visita interattiva a un magazzino tecnico tridimensionale, separata dai sette concept commerciali e raggiungibile dal selettore come **08 FUTURO**.

## Direzione creativa

- Il visitatore entra in un hub industriale notturno, con corsie profonde, scaffalature alte, segnaletica a pavimento, baie di ricevimento e spedizione.
- Il magazzino è il contenuto e l'interfaccia, non uno sfondo decorativo.
- Palette: `#1787A3`, `#FFFFFF`, `#F1D418`, `#392F5A`, `#329F5B`.
- La visita comprende sei aree: ricevimento, cuscinetti, pneumatica, trasmissione, materiali tecnici e preparazione ordini.
- Ogni scaffale è selezionabile e apre una scheda con descrizione e collegamento al catalogo del concept più pertinente.
- Tour guidato, vista panoramica, orbita automatica, reset e navigazione per aree.
- Dati e attività sono dimostrativi: non rappresentano giacenze o ordini reali.

## Ricerca e riferimenti

Il riferimento principale è [hiobuy/warehouse-journey-3d](https://github.com/hiobuy/warehouse-journey-3d), progetto pubblico MIT con warehouse 3D, corsie, scaffalature, postazioni operative, veicoli, aree selezionabili e tour di un pacco tra ricevimento, stoccaggio, controllo e spedizione. La sua impostazione "ambiente prima della dashboard" e l'interazione di esplorazione hanno ispirato la struttura, non è stato incorporato il suo codice sorgente.

Altri riferimenti:
- [Elfoslav/3d-virtual-store](https://github.com/Elfoslav/3d-virtual-store): navigazione 3D in prima persona e scaffali esplorabili.
- [KelvinW918/digital-twin-threejs](https://github.com/KelvinW918/digital-twin-threejs): magazzino digitale con oggetti selezionabili e stato visivo.
- [Three.js](https://threejs.org/docs/): motore 3D e geometrie procedurali.

## Implementazione

- Three.js 0.160.0 con geometrie procedurali, materiali metallici, illuminazione, ombre, nebbia e tone mapping.
- OrbitControls per ruotare, zoomare e osservare l'ambiente.
- Scaffalature modulari con ripiani, montanti, pallet, contenitori e componenti differenti per famiglia.
- Carrello elevatore, operatori stilizzati, rulliera, segnaletica e punti di interesse animati.
- Raycasting per selezionare scaffali e aree.
- UI HTML sovrapposta alla scena: mappa, dettagli, tour e controlli.
- Layout adattivo e rispetto di `prefers-reduced-motion`.

## Limiti della demo

La scena è costruita con geometrie procedurali low-poly, non è un rilievo CAD o una riproduzione fedele di un magazzino reale. Le quantità, gli oggetti e i movimenti sono simulati. I collegamenti portano ai cataloghi demo già presenti nel sito.