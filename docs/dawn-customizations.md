# Dawn — inventario e aggiornamenti di La Guida Alpina

## Verifica del 20 dicembre 2026

Confronto in sola lettura fra [Dawn v16.1.1](https://github.com/Shopify/dawn/tree/v16.1.1) (tag upstream verificato, e9ac9c0f, secondo genitore del merge 0fce8bef), main locale 34c6f9e5 con le modifiche di lavoro e tema principale laguidalpina-15, ID 120610914437, dominio laguidalpina.it. La base è la versione incorporata nel fork. Per questa verifica è stato usato il contenuto su disco, incluso il lavoro fuori da Git.

| Confronto | Risultato |
|---|---|
| File distribuibili | 346 upstream, 382 locali, 382 in produzione |
| Locale rispetto a Dawn | 264 identici, 36 aggiunti, 82 originali differenti. Tutti gli originali sono presenti |
| 82 originali differenti | 50 JSON equivalenti dopo parsing, 16 JSON con valori o struttura diversi, 16 file Liquid o CSS |
| Locale rispetto al live | 380 checksum MD5 coincidenti. Per markets.json e settings_data.json i contenuti restituiti da Shopify sono equivalenti dopo parsing JSON |
| Stato Git prima della documentazione | 4 file modificati e 6 nuovi fuori da HEAD. Tutti e dieci coincidono con il live |

Metodo ripetibile. Verificare il tag con git ls-remote e la parentela con git rev-parse. Confrontare i blob del tag e i file locali nelle directory del tema. Leggere il ruolo MAIN e paginare theme.files da Shopify Admin GraphQL fino a hasNextPage falso. Confrontare filename e checksumMd5, poi leggere il corpo delle differenze. Per i JSON ignorare il commento iniziale, gli spazi e l'ordine delle chiavi degli oggetti, mantenendo l'ordine degli array. I conteggi riguardano il codice e la configurazione. Il confronto non certifica l’esecuzione di app esterne, i valori dei metafield, l’assegnazione effettiva dei template o la resa visiva.

## Priorità prima del prossimo aggiornamento

1. **Consolidare la copia locale.** Il solo HEAD perderebbe parti del flusso di contatto, del riepilogo e del blog. Rivedere insieme le dieci righe marcate M o ?? e registrarle in un commit dedicato prima del prossimo merge. Nessun commit eseguito durante l’audit.
2. **Isolare le integrazioni più estese.** main-product (+123/−1 righe), contact-form (+114/−4) e card-product (+67/−2) sono i primi punti da controllare. Estrarre solo logica autonoma. Mantenere nel chiamante i dati che servono dopo render e verificare il contratto fra card e ordinamento della collezione.
3. **Ridurre il lavoro sui file condivisi.** Alla prima modifica pertinente, valutare CSS circoscritto e script dedicato per la griglia. Evitare riscritture dei 50 JSON equivalenti. Conservare i testi my nelle traduzioni IT/EN. Esaminare separatamente il titolo nascosto in main-page, gli script globali e il template haloroar. Il loro impatto SEO o prestazionale richiede misure.
4. **Provare il prossimo tag in isolamento.** Usare un ramo dedicato da una base consolidata. Confrontare anche il live aggiornato, preservare configurazione e personalizzazioni dell’editor, eseguire Theme Check e verificare in anteprima IT/EN su mobile e desktop. Controllare home, ricerca, collezioni, blog, pagine e tutti i template prodotto assegnati. Provare selettore, date singole e multiweekend, CTA arancione, modulo, canonical, hreflang, JSON-LD e prezzi. Registrare risultati e rollback prima di ogni pubblicazione autorizzata.

## Inventario dei 118 file del tema differenti da upstream

La priorità di revisione è una stima. Alta per codice condiviso e impostazioni attive, media per dati e dipendenze condivise, bassa per file dedicati o differenze di serializzazione. M indica modifiche locali e ?? file ancora da registrare. I nomi delle sezioni JSON indicano i tipi configurati, anche se disabilitati.

| File | Rispetto a Dawn | Git | Revisione | Funzione o controllo |
|---|---|---|---|---|
| `assets/base.css` | Originale modificato | — | Alta | Nasconde i prezzi nelle card e imposta a 18 px i link titolo. Verificare anche la ricerca. |
| `assets/component-card.css` | Originale modificato | — | Alta | Regole di trasformazione per la continuità del gradiente. Controllare hover e immagini. |
| `assets/component-product-variant-picker.css` | Originale modificato | — | Alta | Allineamento e spaziatura delle icone nelle opzioni. Provare la selezione. |
| `assets/contact-analytics.js` | Aggiunta | ?? | Bassa | Eventi di apertura e conferma del modulo. Controllare duplicazioni in ambiente di prova. |
| `assets/guided-activity-selection.js` | Aggiunta | ?? | Bassa | Sincronizza selezione attività e modulo. Cambiare variante e data. |
| `assets/icon-people.svg` | Aggiunta | — | Bassa | Pittogramma di gruppo nel selettore. |
| `assets/my-product-logistic.css` | Aggiunta | — | Bassa | Spaziature della logistica. Verificare margini e icone. |
| `assets/section-main-product.css` | Originale modificato | — | Alta | Stili delle date e delle schede di partenza. Controllare il layout mobile. |
| `config/markets.json` | Aggiunta | — | Bassa | Configurazione Markets del negozio. Verificare mercati e lingue. |
| `config/settings_data.json` | Originale modificato | — | Alta | Impostazioni attive e preset del negozio. Preservare i valori live. |
| `config/settings_schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `layout/theme.liquid` | Originale modificato | M | Alta | Script shopoe.net, contact-analytics e integrazione WhatsApp. Verificare caricamento singolo e sovrapposizioni. |
| `locales/bg.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/cs.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/cs.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/da.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/da.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/de.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/de.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/el.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/en.default.json` | Originale modificato | — | Media | Traduzioni e chiavi my. Controllare FAQ, modulo e schede. |
| `locales/en.default.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/es.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/es.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/fi.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/fi.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/fr.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/fr.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/hr.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/hu.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/id.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/it.json` | Originale modificato | — | Media | Traduzioni e chiavi my. Controllare FAQ, modulo e schede. |
| `locales/it.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/ja.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/ja.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/ko.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/ko.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/lt.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/nb.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/nb.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/nl.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/nl.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/pl.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/pl.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/pt-BR.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/pt-BR.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/pt-PT.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/pt-PT.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/ro.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/ru.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/sk.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/sl.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/sv.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/sv.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/th.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/th.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/tr.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/tr.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/vi.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/zh-CN.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/zh-CN.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/zh-TW.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `locales/zh-TW.schema.json` | Originale modificato | — | Bassa | JSON equivalente. Evitare di riscriverlo. |
| `sections/announcement-bar-contacts.liquid` | Aggiunta | — | Bassa | Barra annunci e contatti. Controllare mobile e lingua. |
| `sections/collapsible-content.liquid` | Originale modificato | — | Alta | Adattamenti FAQ e intestazioni localizzate. Verificare blocchi aperti e chiusi. |
| `sections/contact-form.liquid` | Originale modificato | M | Alta | Ancora MyContactForm, partenza, eventi e conferma. Verificare campi e messaggi. |
| `sections/footer-group.json` | Originale modificato | — | Media | Sezioni configurate — footer |
| `sections/footer.liquid` | Originale modificato | — | Alta | Credito personalizzato nel piè di pagina. |
| `sections/header-group.json` | Originale modificato | — | Media | Sezioni configurate — announcement-bar, header |
| `sections/header.liquid` | Originale modificato | — | Alta | Visibilità del carrello legata agli account cliente. Controllare menu e carrello. |
| `sections/main-article.liquid` | Originale modificato | M | Alta | Richiamo article-guided-activity. Provare articoli con e senza collegamento. |
| `sections/main-collection-product-grid.liquid` | Originale modificato | — | Alta | Riordino JavaScript per data delle card presenti nella griglia. Verificare filtri e paginazione. |
| `sections/main-page.liquid` | Originale modificato | — | Alta | H1 nascosto con display:none. Verificare titolo visibile e accessibile per ciascun modello. |
| `sections/main-product.liquid` | Originale modificato | M | Alta | Integra introduzione, riepilogo, date e richiesta informazioni. Provare attività con e senza date e cambio variante. |
| `sections/my-logistica.liquid` | Aggiunta | — | Bassa | Logistica delle attività. Verificare ritrovo, orari e collegamenti alle mappe. |
| `sections/my-socials-links.liquid` | Aggiunta | — | Bassa | Sezione social dedicata. Verificare destinazioni e icone. |
| `snippets/article-guided-activity.liquid` | Aggiunta | ?? | Bassa | Tre articoli collegati per handle a due prodotti. Riprovare dopo cambi URL. |
| `snippets/card-product.liquid` | Originale modificato | — | Alta | Calcola prossima edizione e durata, espone i dati per ordinare la griglia. Controllare partenze già iniziate. |
| `snippets/collapsible-tab-events-legacy.liquid` | Aggiunta | — | Bassa | Compatibilità del calendario precedente. Provare dati storici. |
| `snippets/collapsible-tab-events-lista-eventi.liquid` | Aggiunta | — | Bassa | Elenco edizioni e giornate. Verificare corsi su più weekend. |
| `snippets/guided-activity-intro.liquid` | Aggiunta | ?? | Bassa | Introduzione attività. Verificare titolo e assenza di doppioni. |
| `snippets/guided-activity-summary.liquid` | Aggiunta | ?? | Bassa | Riepilogo, durata, edizioni e selezione. Verificare fallback dei metafield. |
| `snippets/icon-whatsapp.liquid` | Aggiunta | — | Bassa | Icona WhatsApp usata dai social. |
| `snippets/my-button-request-info.liquid` | Aggiunta | — | Bassa | Pulsante di contatto e scorrimento. Controllare destinazione e colore. |
| `snippets/product-variant-options.liquid` | Originale modificato | — | Alta | Scelta icona in base al nome variante. Verificare anche le etichette EN. |
| `snippets/social-icons.liquid` | Originale modificato | — | Alta | Link WhatsApp esplicito. Controllare destinazione e accessibilità. |
| `templates/404.json` | Originale modificato | — | Media | Sezioni configurate — main-404 |
| `templates/agents.md.liquid` | Aggiunta | ?? | Bassa | Istruzioni bilingui per agenti su attività, richiesta e conferma. Verificare /agents.md. |
| `templates/article.json` | Originale modificato | — | Media | Sezioni configurate — main-article |
| `templates/cart.json` | Originale modificato | — | Media | Sezioni configurate — main-cart-items, main-cart-footer, featured-collection |
| `templates/collection.json` | Originale modificato | — | Media | Sezioni configurate — main-collection-banner, main-collection-product-grid |
| `templates/index.haloroar.liquid` | Aggiunta | — | Bassa | Template con layout none e lettura della query da content_for_header. Identificare app e utilizzo prima di intervenire. |
| `templates/index.json` | Originale modificato | — | Media | Sezioni configurate — image-banner, featured-collection, slideshow, featured-product, collection-list, image-with-text, multicolumn, featured-blog, newsletter, rich-text |
| `templates/list-collections.json` | Originale modificato | — | Media | Sezioni configurate — main-list-collections, newsletter |
| `templates/page.chisono.json` | Aggiunta | — | Bassa | Sezioni configurate — image-banner, main-page, collection-list |
| `templates/page.contact.json` | Originale modificato | — | Media | Sezioni configurate — main-page, image-banner, my-socials-links, contact-form, collection-list, newsletter |
| `templates/page.json` | Originale modificato | — | Media | Sezioni configurate — image-banner, main-page, collection-list |
| `templates/password.json` | Originale modificato | — | Media | Sezioni configurate — email-signup-banner |
| `templates/product.altamontagna.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, featured-collection, collection-list, newsletter |
| `templates/product.arrampicatasportiva.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.arvaday.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.attivita_di_un_giorno.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multirow, multicolumn, image-with-text, my-logistica, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.cascata.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, featured-collection, collection-list, newsletter |
| `templates/product.ciapolata.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.corsoalpinismobase.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.corsoarrampicata.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.corsoferratedolomiti.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.corsoferratelagodigarda.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.corsoscialpinismo.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.ferrata.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, featured-collection, collection-list, newsletter |
| `templates/product.json` | Originale modificato | — | Media | Sezioni configurate — main-product, image-with-text, multicolumn, related-products |
| `templates/product.multipitch.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.multipitchgenerico.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, image-with-text, multicolumn, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.scialpinismo.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.scialpinismogenerico.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.vajo.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/product.vianormale.json` | Aggiunta | — | Bassa | Sezioni configurate — main-product, multicolumn, image-with-text, collapsible-content, contact-form, collection-list, featured-collection, newsletter |
| `templates/search.json` | Originale modificato | — | Media | Sezioni configurate — main-search, collection-list, image-banner, newsletter |

## File di progetto esclusi dal pacchetto Shopify

Le differenze rispetto al tag includono .ruby-version e .ruby-gemset per Ruby, package.json e package-lock.json per gli strumenti Node, dawn.code-workspace per l’editor, README.md, AGENTS.md e docs/product_editions.md per istruzioni e contratto delle edizioni. In .theme-check.yml è disabilitato ContentForHeaderModification. Verificare il motivo e le dipendenze prima di cambiare questa regola. Questo inventario è stato aggiunto durante l’audit.

## Consolidamento del 20 dicembre 2026

Il commit locale `17aa4654` su main registra i quattro file M e i sei ?? indicati nella fotografia iniziale. I dieci blob Git coincidono con i checksum del tema MAIN. Theme Check segnala 37 avvisi e due errori UnknownFilter per applicable_disclosures in snippets/cart-disclosure-indicator.liquid e snippets/product-disclosures.liquid. Entrambi coincidono con il tag upstream. Nessuna pubblicazione effettuata.

## Stato attività

- [x] Consolidati i dieci file già pubblicati.
- [x] [Mappati i 102 prodotti](product-template-map.md). Un solo template assegnato su 19.
- [ ] Verificare le dipendenze delle app prima di rimuovere o rinominare file.
- [x] 20 dicembre 2026. Template prodotto comune, tre prove su sette URL. [Report mobile](/home/cristiano/.codex/worktrees/d69f974c-61eb-494f-a573-bbe51bebf10e/laguidalpinabackend/docs/reports/09-core-web-vitals-mobile.md).
- [x] 20 dicembre 2026. Confrontate quattro configurazioni locali su sette URL, 84 prove.
- [x] Anteprima prodotto e Lighthouse ripetuti con le foto aggiornate.
- [x] Prima misura degli altri template IT ed EN il 20 dicembre 2026. Vedi anteprima contenuti.
- [x] Anteprima contenuti approvata e pubblicata il 20 dicembre 2026.
- [ ] Verificare separatamente il CLS delle collezioni.
- [x] 20 dicembre 2026. Foto mancante ripristinata nella pagina Shopify IT del popup e verificata su Pelmo e Sentiero. Nessun rilascio Dawn.
- [ ] Verificare le integrazioni a ogni aggiornamento e annotare qui cambiamenti, test e stato live.

## 20 dicembre 2026 · Modifiche locali successive alla fotografia Git

Nessuna pubblicazione. [Risultati e prove](/home/cristiano/.codex/worktrees/d69f974c-61eb-494f-a573-bbe51bebf10e/laguidalpinabackend/docs/reports/09-core-web-vitals-mobile.md).

- `templates/product.attivita_di_un_giorno.json` · CSS della sezione Domande, stessa immagine con width=960 fino a 749 px. Ricontrollare dopo salvataggi nell'editor.
- `sections/main-product.liquid` · una riga di collegamento allo snippet dedicato `snippets/lga-popup-content.liquid`. Solo popup_e4hKdV. Verificare ID se si ricrea il blocco, attributo open di Dawn e HTML della pagina. Ogni immagine mantiene il proprio loading se già presente. Alle altre viene aggiunto lazy.
- `snippets/product-thumbnail.liquid` · cinque righe per fetchpriority sulla foto in posizione 1 del template attività. Ricontrollare al merge la posizione fornita da product-media-gallery e se upstream fornisce già la priorità.
- Theme Check su HEAD e copia modificata, stessi 39 rilievi per file, regola e messaggio, inclusi due errori UnknownFilter su applicable_disclosures. Per annullare, ripristinare solo i tre interventi indicati e rimuovere lo snippet dedicato insieme al render.

### Collaudo del 20 dicembre 2026

[Anteprima separata](https://laguidalpina.it/products/pelmo-via-normale?preview_theme_id=212689584477) 212689584477, non pubblicata. Verificati i quattro file indicati sopra. Il JSON riletto omette soltanto content e page vuoti nel blocco date. Confrontate 204 URL, verificate 170 seconde tariffe e 40 selezioni di partenza. Tre giri Lighthouse su sette URL, mediana complessiva LCP da 5,56 a 3,92 s. Garda EN da 3,70 a 3,85 s. Vedi report mobile collegato sopra. Prima del rilascio, validare l'anteprima e confrontare nuovamente i file MAIN con 9327347c. Non sostituire l’intero tema. Per il ripristino riprendere i tre file originali dalla copia immediatamente precedente al rilascio e rimuovere lo snippet soltanto dopo aver tolto il render.

### Produzione · 20 dicembre 2026, 16:54 CET

Dopo la validazione del titolare, i quattro file del commit `6747d14f` sono stati caricati sul tema MAIN 120610914437. Backup `~/.local/share/laguidalpina-backups/MAIN-120610914437-20261220-fdQEC8.tar.gz`. Confronto integrale prima e dopo, 382 → 383 file. I soli quattro file interessati coincidono con l’anteprima. Ripristino secondo le indicazioni precedenti.

[Report e prove di produzione](/home/cristiano/.codex/worktrees/d69f974c-61eb-494f-a573-bbe51bebf10e/laguidalpinabackend/docs/reports/09-core-web-vitals-mobile.md). Verificate 204 URL, 170 cambi tariffa, 40 selezioni di partenza e 14 interazioni mobile. LCP mediano su 21 misure da 5,56 a 3,62 s, Garda EN da 3,70 a 3,47 s. Restano aperti gli altri template.

## 20 dicembre 2026 · anteprima contenuti

Copia validata 212692631901. Rilascio su MAIN documentato di seguito. [Prove e attività aperte](/home/cristiano/.codex/worktrees/d69f974c-61eb-494f-a573-bbe51bebf10e/laguidalpinabackend/docs/reports/dawn-contenuti-2026-12-20.md).

- `templates/index.json` limita tre sfondi a 1920 px. In caso di modifiche da editor riapplicare solo le tre regole CSS alla versione aggiornata. Non sovrascrivere l’intero template.
- `sections/main-list-collections.liquid` passa colonne mobile e posizione a `snippets/card-collection.liquid`. Verificare anche la resa con una colonna. Gli altri chiamanti mantengono la dimensione precedente.
- `sections/main-blog.liquid` usa il parametro lazy_load di `snippets/article-card.liquid` per dare priorità alla prima copertina.
- `sections/main-article.liquid` e `sections/main-page.liquid` delegano il contenuto a `snippets/lga-body-images.liquid`. Controllare articoli con e senza copertina, immagini con loading esplicito e margini del vecchio editor. Lo snippet riconosce i tag img minuscoli seguiti da spazio. Per rimuoverlo ripristinare prima le due stampe originali di article.content e page.content.
- Dopo aggiornamenti Dawn verificare se le funzioni native sostituiscono le modifiche, ripetere Theme Check e il confronto tra produzione e anteprima. Nessuna modifica ad app o file prodotto.

### Produzione · 20 dicembre 2026 ore 18:25 CET

Pubblicati solo gli otto file del tema del commit `8fd1637a` sul tema live 120610914437. Verificati 383 file prima e 384 dopo. Sette modificati, uno aggiunto. Per il ripristino confrontare prima eventuali modifiche successive, poi recuperare i sette originali da `~/.local/share/laguidalpina-backups/MAIN-120610914437-20261220-P2.tar.gz`. Rimuovere lo snippet nuovo solo dopo aver verificato che nessuna sezione lo richiami. Esiti nel report collegato sopra.

## 20 dicembre sera · prova locale LCP e CLS

Nessuna nuova pubblicazione. [Riprova e dati per URL](/home/cristiano/.codex/worktrees/d69f974c-61eb-494f-a573-bbe51bebf10e/laguidalpinabackend/docs/reports/dawn-lcp-cls-2026-12-20.md).

- `sections/image-banner.liquid` passa preload al primo image_tag solo per banner singolo in prima posizione sulla home. Conservare srcset, sizes e priorità nativa. Se Dawn fornisce la stessa funzione, eliminare variabile e parametro personalizzati.
- `layout/theme.liquid` anticipa insieme il carattere del testo e il grassetto sulle collezioni con strong e variante disponibile. Il flag collection_fonts_preloaded evita il secondo link nativo del carattere normale. Al ripristino togliere sia il blocco sia la condizione aggiuntiva. Non toccare il font dei titoli.
- [x] Verificati gli header Link e le richieste su copia il 20 dicembre. Esito sotto.

### Esito della copia 212695548253, 20 dicembre

[Prove per URL e decisioni](/home/cristiano/.codex/worktrees/d69f974c-61eb-494f-a573-bbe51bebf10e/laguidalpinabackend/docs/reports/dawn-anteprima-2026-12-20.md). Rimosso il preload aggiunto a sections/image-banner.liquid dopo il doppio download della copertina su mobile. Resta in prova esclusivamente layout/theme.liquid per le collezioni. La copia finale coincide con il tema di partenza per gli altri 383 file. Produzione invariata.
- [x] Valutato il compromesso e autorizzato il rilascio dei caratteri.
- [ ] Per la home cercare una soluzione senza precaricamento duplicato.

### Produzione · 20 dicembre 2026, ore 23:00 CET

Pubblicato su MAIN 120610914437 solo `layout/theme.liquid` della versione 30882349. Riletti 384 file. Unica differenza rispetto al backup, il layout. Nessuna modifica alla copertina. Per il ripristino confrontare eventuali interventi successivi e recuperare solo il layout da `~/.local/share/laguidalpina-backups/MAIN-120610914437-20261220-fonts.tar.gz`. [Prove sul dominio pubblico](/home/cristiano/.codex/worktrees/d69f974c-61eb-494f-a573-bbe51bebf10e/laguidalpinabackend/docs/reports/dawn-anteprima-2026-12-20.md).

## 21 dicembre 2026 · sfondi della home, solo anteprima

[Collaudo IT/EN](/home/cristiano/.codex/worktrees/d69f974c-61eb-494f-a573-bbe51bebf10e/laguidalpinabackend/docs/reports/home-2026-12-21.md). Il tema di prova 212695548253 ora contiene questa modifica rispetto al pubblico 120610914437. Nessuna scrittura sul tema pubblico.

- `layout/theme.liquid` richiama `snippets/lga-home-backgrounds.liquid` solo sulla home fuori dall’editor. Il CSS temporaneo conserva il fondo scuro mentre IntersectionObserver attende che la sezione si avvicini a 1400 px dal viewport. Al primo ingresso si ripristinano le regole originali di templates/index.json. Senza JS o IntersectionObserver gli sfondi sono subito disponibili.
- Dopo modifiche da editor o aggiornamenti di Dawn ricontrollare le sezioni 1637184043c5d56bf1, d1a870ca-28fd-4e08-a27f-ad378d145849 e rich_text, il loro contenitore e i selettori. Se cambiano ID, riprovare scaricamenti e visibilità. Non duplicare gli URL nel codice. Per annullare rimuovere prima il richiamo e poi lo snippet.
- [x] Validazione del titolare e autorizzazione ricevute. Rilascio del 21 dicembre alle 08:13 CET sul tema MAIN 120610914437. Vedi verifica di produzione sotto.

### Produzione · 21 dicembre 2026

Pubblicati solo il layout e lo snippet del commit `a96b070a`. Riletti 385 file identici alla copia validata. [Prove pubbliche e misure](/home/cristiano/.codex/worktrees/d69f974c-61eb-494f-a573-bbe51bebf10e/laguidalpinabackend/docs/reports/home-2026-12-21.md). Backup verificato `~/.local/share/laguidalpina-backups/MAIN-120610914437-20261221-home.tar.gz`. Per il ripristino confrontare eventuali interventi successivi, ripristinare il solo richiamo nel layout allo stato precedente e rimuovere lo snippet dopo avere verificato che non sia più richiamato.

## 21 dicembre 2026 · Contatti IT ed EN, dalla copia 212695548253 a MAIN

In `templates/page.contact.json` la sezione image-banner 16378694532ffa68ba usa image_behavior none invece di ambient. Nessun cambiamento a sezioni Liquid, foto originali o modulo. Controllare inquadratura su telefono e desktop. Se l’editor modifica il template, riapplicare solo il singolo valore sulla versione corrente. Ripristino con ambient. [Misure e stato](/home/cristiano/.codex/worktrees/d69f974c-61eb-494f-a573-bbe51bebf10e/laguidalpinabackend/docs/reports/contatti-2026-12-21.md).
- [x] 21 dicembre 2026 ore 08:34 CET. Approvato e pubblicato solo templates/page.contact.json del commit 10b6c96b sul tema 120610914437. Riletti 385 file identici alla copia validata. Backup verificato ~/.local/share/laguidalpina-backups/MAIN-120610914437-20261221-contatti.tar.gz. Verifiche IT ed EN nel report collegato.

## 27 dicembre 2026 · Attività correlate, solo locale

La sezione sections/lga-related-activities.liquid e assets/lga-related-activities.css usano la lista Shopify Search & Discovery related_products, primi due riferimenti distinti diversi dalla scheda. Nessun JS. Durata come guided-activity-summary, prezzo minimo della scheda e URL del prodotto. Rivedere i ritagli CSS Fusetti e Ra Pegna se cambiano foto o handle. Conservare lga_related nelle traduzioni it ed en.default e nell'ordine di product.attivita_di_un_giorno.json fra contatto e newsletter. Per rimuoverla eliminare la voce e il riferimento nell'ordine. Nessun rilascio. Prima del rilascio verificare sul tema di sviluppo HTML, prezzi, lingua e modulo. Report backend docs/reports/fase5c-correlati-2026-12-27.md.

## 27 dicembre 2026 · Rilascio attività correlate

Supera lo stato locale precedente. Backup e rilettura di laguidalpina-15 (120610914437), anteprima 212791886173. Le sole differenze di configurazione iniziali erano content e page vuoti nel blocco eventi locale, rimossi per rispettare il tema live. Riconosciuto anche il tipo tradotto «via ferrata». Pubblicati solo sezione, CSS, template dedicato e due locale. Riscaricati tutti e cinque i file, equivalenti in JSON e testo. Theme Check mantiene i due UnknownFilter preesistenti di applicable_disclosures.

Playwright sul tema di prova e poi sul dominio, 204/204 URL per ambiente, due collegamenti attesi dopo il modulo, struttura a 390 e 1280 px. Dettagli ed evidenze nel backend docs/reports/rilascio-2026-12-27.md. Nessuna modifica alle sezioni Dawn originali. Nel prossimo merge conservare lga_related e la precedenza delle prime due voci nei riferimenti. Per ripristinare, rimuovere prima l'innesto nel template, poi le chiavi dedicate e i due file custom. Non sovrascrivere modifiche successive. Riferimenti preesistenti e procedura nel report del backend.

## 27 dicembre 2026 · Accessibilità del modulo

Eccezione minima in sections/contact-form.liquid. Aggiunto required al campo email già indicato obbligatorio e aria-label tramite traduzioni esistenti a prodotto, data storica ed edizione. Nessuna variazione al payload o alle opzioni. Dopo la prova su 12 URL e il deploy del singolo file, rilettura identica. Primo passaggio 141/206, secondo passaggio 206/206 con controlli nativi ed etichette. Nessun invio al negozio. Preservare questi attributi al prossimo merge. Prove nel report del backend rilascio-2026-12-27/modulo.csv. Per il ripristino riprendere la versione del file di 6ca27efe.

## SEO-002, SEO-003 e SEO-004 · 27 dicembre 2026

Base 0f9776e3. Anteprima 212791886173 e live 120610914437. Evidenze e operazioni Admin nel backend, docs/reports/seo-001-010-2026-12-27/README.md.

- layout/theme.liquid delega il tag description a snippets/lga-page-description.liquid. Mantiene page_description, salvo indice collezioni duplicato della home. Su catalogo generale e due policy usa testi IT/EN solo se manca la descrizione. Contatti, FAQ e indice blog usano Shopify.
- templates/article.json porta la condivisione IT a Condividi, con traduzione EN Share registrata separatamente. snippets/share-button.liquid legge general.share.lga_label da locales/it.json ed en.default.json per i soli valori standard Share e Condividi nelle due lingue. Conserva testi personalizzati e altre lingue. Al prossimo merge Dawn preservare il pulsante e il fallback summary.
- Shopify CLI 4.3.0 con --only e --nodelete. Riletti i sei file, JSON confrontati senza intestazioni generate. Theme Check invariato rispetto alla base (2 errori UnknownFilter, 37 avvisi). DOM a 1280 px su 252 URL, a 390 px su 50 incluse le 30 pagine articolo. Per il ripristino autorizzato confrontare le revisioni live con Git, ripristinare i file della base prima di togliere il nuovo snippet, ripristinare separatamente le traduzioni Admin e ricontrollare le due lingue.

## SEO-012 · 28 dicembre 2026 · B locale

Base e34580cf, sezioni originali uguali al tag e9ac9c0f e al tema 120610914437. Template e impostazioni confrontati in JSON con il tema live prima del lavoro. Nessuna pubblicazione. Registro Rails in docs/reports/seo-012-home/README.md.

Quattro istanze in templates/index.json usano image-banner, image-with-text, collection-list e rich-text nativi. Le sezioni chiamano snippets/lga-home-visibility.liquid. Su index EN la chiave dopo __ identifica le sezioni lga_en_hero, lga_en_profile, lga_en_trips e lga_en_contact. Sono escluse nelle altre lingue. Le istanze image_banner e 1637184043c5d56bf1 sono escluse solo in inglese. Non rinominare o duplicare le istanze senza aggiornare lo snippet. Il banner carica assets/lga-home-en.css e priorità alta per la foto. Nessuno script aggiunto. Link e dati delle collezioni risolti da Shopify. CTA alla pagina contacts. Dopo aggiornamenti Dawn verificare gli agganci prima di schema, le chiavi e la precedenza dei CSS. Ripristino del solo intervento con revert e verifica del template corrente prima di eventuale rilascio.

### SEO-012 · 28 dicembre · Anteprima Shopify B

Copia non pubblicata 212814070109 del MAIN 120610914437. Il banner nativo accetta un solo blocco text. Il nome e la località sono il primo strong del titolo con stile dedicato nel CSS EN. Conservare il grassetto nell’editor. Sette file riletti dalla copia e verificati. Evidenze e limiti nel registro Rails SEO-012. Nessun aggiornamento del tema pubblico.

### SEO-012 · Revisione anteprima EN 28 dicembre 2026

Solo sulla home EN, featured-blog e multicolumn usano lga_home.blog e lga_home.reviews per gli ID 1637868191e6ce6287 e d1a870ca-28fd-4e08-a27f-ad378d145849. Mantenere tali ID e le chiavi dei locali. Stili in lga-home-en.css vincolati alle recensioni, contenuti originali. Profilo lga_en_profile con foto Punta Anna da Files e testo estate/inverno. Prove nel registro Rails SEO-012.

### SEO-012 · Copertina e ritratto EN, 28 dicembre 2026

Nella copia B il banner usa la foto Becco di Mezzodì 0 e il testo sui cinque giorni. Su mobile Dawn mette il testo sotto la foto. Il profilo torna a IMG_20180911_144242.jpg mantenendo il testo stagionale. La featured-collection piccole-dolomiti conserva impostazioni e ordine con ID lga_piccole_dolomiti per separarla dalla traduzione del precedente ID 16389893349c91de9a. Conservare il nome proprio anche nelle future traduzioni. Registro Rails SEO-012.

### SEO-012 · Testo annuale, 28 dicembre 2026

Il messaggio del banner lga_en_hero in templates/index.json presenta le attività estive e invernali. Sostituisce il riferimento ai cinque giorni. Titolo, foto, CTA e profilo invariati. Evidenze nel registro Rails SEO-012.

### SEO-015 · Contatti IT/EN, 28 dicembre 2026

Solo page.contact.json usa my-socials-links. Stili confinati alla sezione personalizzata, qualifica lga_contact.qualification nei due locali, H1 col nome e recapiti tel/mailto. Banner nativo a due colonne anche su mobile con altezza limitata da custom_css. Mantenere privo di blocchi il banner fotografico. Social da impostazioni esistenti, WhatsApp invariato. Modulo indipendente. Base 8828446c, prove nel registro Rails SEO-015.

## 30 dicembre 2026 · Filtri Ferrate · SEO-016

In sections/main-collection-product-grid.liquid la variabile lga_enable_filtering conserva l'impostazione della sezione e abilita i filtri per la collezione con handle ferrate. Usa il modulo nativo facets e lascia l'impostazione originale per le altre collezioni. La condizione va riconciliata al prossimo aggiornamento della griglia upstream. Un template alternativo tramite view funziona al primo rendering, mentre facets.js ricostruisce le richieste della sezione senza view.

Rilasciato sul tema 120610914437 dopo test nella bozza 212814070109. Rilettura del file identica al rilascio, zero nuovi rilievi Theme Check. Test live IT e EN a 390 e 1280 px e regressione Ciaspolate. Registro Rails SEO-016 per conteggi, eccezione Trincee e ripristino.

## 1° gennaio 2027 · Template viaggio su misura · SEO-019

Il template templates/page.lga-trip.json riusa main-page con titolo visibile e il solo corpo della pagina. L'opzione show_page_title nella sezione ha default false e conserva il comportamento dei template preesistenti. Caricato nella bozza 212814070109. Theme Check confrontato prima e dopo, 60 rilievi identici. Collaudo Playwright con view=lga-trip sulla risorsa Contatti e controllo del modulo esistente senza view, a 390 e 1280 px in IT ed EN. Riferimento al registro SEO-019 nel backend per la pagina nascosta e il rilascio.

SEO-019 pubblicato il 1° gennaio 2027 sul tema 120610914437. Il pulsante della home EN in templates/index.json, blocco lga_en_hero.blocks.ask, punta alla pagina Shopify plan-your-dolomites-trip. La pagina usa il template lga-trip in entrambe le lingue. Link provato nella bozza prima del rilascio, rilettura 3/3 dopo il rilascio. Verifiche e ripristino nel registro SEO-019 del backend.
