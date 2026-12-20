# La Guida Alpina — Tema Shopify Dawn

- Riusa le sezioni e gli snippet Liquid esistenti. Per le etichette dell'interfaccia, aggiorna le traduzioni interessate in `locales/it.json` e `locales/en.default.json`.
- Per modifiche a date, disponibilità e modulo di contatto, consulta la [guida alle edizioni](docs/product_editions.md). Verifica anche i prodotti con il formato precedente di `my_fields.events`, durante il passaggio al formato pubblicato da `laguidalpinabackend`.
- Esegui `npx shopify theme check`. Verifica le modifiche visibili sul tema di sviluppo con `npx shopify theme dev`, sulle pagine interessate in italiano e inglese.
- Per ogni pubblicazione autorizzata, verifica negozio e ID del tema di destinazione prima di procedere.

## Compatibilità con Dawn upstream

- Consulta [l’inventario delle personalizzazioni](docs/dawn-customizations.md) prima di intervenire. Per gli audit confronta il tag Dawn incorporato, il lavoro locale inclusi i file non tracciati e una lettura aggiornata del tema MAIN. Mantieni le copie di confronto fuori dal progetto.
- Preferisci dati Shopify, metafield, metaobject e publisher Rails per le regole commerciali. Prima di modificare Dawn verifica se bastano le impostazioni del tema o una sezione già disponibile.
- Riusa i componenti dedicati esistenti. Per nuovi file specifici del negozio usa il prefisso lga- in sezioni, snippet, CSS e JavaScript. Conserva i nomi già referenziati. Limita CSS e caricamento degli script alle pagine interessate.
- Nei file originali mantieni minimi i punti di integrazione, con render e parametri espliciti quando possibile. Documenta ogni eccezione e le dipendenze. Evita copie integrali dei componenti upstream e modifiche di sola formattazione.
- Prima di un aggiornamento verifica che le personalizzazioni pubblicate siano registrate in Git. Integra il tag ufficiale in un ramo dedicato. Riconcilia impostazioni live, Markets, traduzioni e template dell’editor file per file. Verifica l’anteprima IT/EN con la checklist dell’inventario e prepara un ripristino prima del rilascio autorizzato.
- Aggiorna nella stessa attività inventario, report di origine e piano esistente con data, perimetro, esito, verifiche e lavoro residuo. Distingui sempre codice locale e produzione. Estendi i controlli a tutte le famiglie di pagine interessate e registra la copertura.
