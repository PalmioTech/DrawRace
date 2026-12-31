# Rimozione dei giochi DrawRace dagli store (App Store / Google Play)

Note di ricerca — compilate il 2026-12-31. Ogni affermazione è marcata come **fatto citato** (con fonte e data) o **inferenza**. Durante la ricerca l'Internet Archive / Wayback Machine era a tratti offline o con rate-limit ("Temporarily Offline", errore 429 — verificato il 2026-12-31), quindi il bracketing fine delle date di rimozione tramite snapshot non è stato completabile: le lacune sono segnalate.

Correzione preliminare alla premessa dell'incarico: **DrawRace 3 non è del 2014**. Il titolo completo è *DrawRace 3: World Championship* ed è andato in **soft launch verso la fine del 2016** (mai in release mondiale documentata) — vedi domanda 4.

## 1. Quando è sparito ciascun titolo da App Store / Google Play?

### Takeaway
Tutti e tre i titoli risultano oggi (31-12-2026) assenti da App Store e Google Play: la pagina US di DrawRace 2 restituisce 404, il pacchetto Android di DrawRace 3 restituisce 404, e la pagina sviluppatore Ubisoft su App Store non elenca alcun DrawRace. Le date esatte di delisting di DrawRace 1 e 2 non sono documentate da nessuna fonte trovata; per DrawRace 3 la finestra più probabile è intorno alla chiusura dei server (15 gennaio 2018).

### Cited Findings
- DrawRace 2, pagina US App Store (id433127774): **HTTP 404 il 31-12-2026** — verifica diretta: [apps.apple.com/us/app/drawrace-2/id433127774](https://apps.apple.com/us/app/drawrace-2/id433127774)
- Google Play, pacchetto `com.ubisoft.drawrace3` (DrawRace 3): **HTTP 404 il 31-12-2026** — verifica diretta: [play.google.com/store/apps/details?id=com.ubisoft.drawrace3](https://play.google.com/store/apps/details?id=com.ubisoft.drawrace3)
- La pagina sviluppatore Ubisoft su App Store US (id317644720) elenca 15 app al 31-12-2026 (Assassin's Creed Mirage, Just Dance Now, Hungry Shark ecc.): **nessun titolo DrawRace** — [apps.apple.com/us/developer/-/id317644720](https://apps.apple.com/us/developer/-/id317644720)
- Pocket Gamer include **DrawRace 2** (voce n. 15, dev. Ubisoft RedLynx, publisher Chillingo, iOS+Android) nella lista "Gone but not forgotten: 18 games pulled from the App Store before their time" (aggiornata 16-01-2024, autore originale Danny Russell); la voce **non indica né data né motivo** della rimozione — [Pocket Gamer](https://www.pocketgamer.com/features/gone-but-not-forgotten-18-games-pulled-from-the-ap)
- La stessa lista esisteva in una versione precedente intitolata "11 games pulled from the App Store before their time" (stesso ID articolo 061984); la data di pubblicazione originale non è indicata nella pagina attuale — [Pocket Gamer (URL versione 11 giochi)](https://www.pocketgamer.com/articles/061984/gone-but-not-forgotten-11-games-pulled-from-the-app-store-before-their-time/)
- Frammenti CDX della Wayback Machine (estratti il 31-12-2026 prima che l'archivio andasse offline), pagine iTunes: `drawrace-2/id433127774` catturata con **status 200 il 28-09-2011 e il 21-11-2011**, poi solo **redirect 301 il 18-10-2015 e il 26-11-2022**; `drawrace-2-hd/id433128163` con 200 il 20-10-2011 e 07-11-2011, poi 301 il 14-12-2019; `drawrace-2-free-multiplayer/id472307683` (HotSeat) con 200 l'11-02-2012 — [Wayback CDX API](https://web.archive.org/cdx/search/cdx?url=itunes.apple.com/app/drawrace-2/*). Nota: lo status 301 su iTunes indica di norma una normalizzazione di URL, **non** prova la rimozione.
- Release di partenza (per il bracketing): DrawRace uscito su iOS nel **2009** (recensione Pocket Gamer 10-07-2009, 8/10); DrawRace 2 uscito il **1° settembre 2011** (comunicato stampa via Gamasutra citato da Wikipedia) — [Wikipedia: DrawRace](https://en.wikipedia.org/wiki/DrawRace)

### Inferences
- L'inclusione di DrawRace 2 in una lista di giochi "pulled from the App Store" conferma che la rimozione è avvenuta ben prima del gennaio 2024; se DrawRace 2 era già nella versione "11 giochi" della lista (metà anni 2010), la rimozione sarebbe molto precedente alla purga 32-bit del 2017 — ma l'appartenenza alla lista originale non è verificata.
- L'assenza di qualunque copertura stampa sulla rimozione di DrawRace 1/2 suggerisce un delisting silenzioso (tipico delle pulizie di catalogo Chillingo/Ubisoft e della rimozione Apple delle app abbandonate), non un evento annunciato.

### Gaps
- **Data esatta di sparizione di DrawRace (Turbo Edition) e DrawRace 2 non trovata in alcuna fonte.** Nessun tracker tipo AppShopper consultabile, Wayback Machine offline/rate-limited durante la sessione. Da ritentare: snapshot Wayback delle pagine itunes.apple.com (id433127774, id433128163, id472307683, e l'id dell'originale DrawRace, non recuperato) per trovare la prima cattura che mostra "non disponibile".
- Nessuna verifica diretta dello stato dell'app originale DrawRace / DrawRace Turbo Edition (ID App Store non recuperato in sessione).

## 2. Esistono annunci UFFICIALI di Ubisoft/RedLynx (delisting o chiusura server)? DrawRace 3 compare nelle liste di decommissioning Ubisoft?

### Takeaway
L'unico annuncio ufficiale trovato è un post della pagina Facebook ufficiale DrawRace che annunciava la chiusura dei server per il **15 gennaio 2018** (riferito a DrawRace 3). Nessun titolo DrawRace compare nelle liste pubbliche di "online services decommissioning" di Ubisoft (2022, 2023/24), che riguardano quasi solo titoli console/PC.

### Cited Findings
- Un post della pagina Facebook ufficiale del gioco dice che il team avrebbe **chiuso i server il 15 gennaio 2018** — [Facebook: DrawRace](https://www.facebook.com/DrawRace/). **Avvertenza**: il testo è emerso dall'indice del motore di ricerca (ricerca "DrawRace 3 World Championship", 31-12-2026); la pagina Facebook è dietro login e il post non è stato aperto direttamente. Da trattare come fonte ufficiale riportata di seconda mano, da verificare.
- Lista decommissioning Ubisoft del 31-08-2022 ("Decommissioning some online services — an update": Anno 2070, Far Cry 3, Driver San Francisco ecc.): **nessun DrawRace menzionato** — [news.ubisoft.com](https://news.ubisoft.com/en-us/article/hSeUzlOfqN8ZLYSIw6u34/decommissioning-some-online-services-an-update)
- Lista decommissioning Ubisoft del 27-10-2023 (servizi chiusi il 25-01-2024): **nessun DrawRace menzionato** — [news.ubisoft.com](https://news.ubisoft.com/en-us/article/64NYEKbdiuRMqFE0YXvWCN/decommissioning-some-online-services-in-january)
- Copertura della chiusura dei servizi online di oltre 90 giochi Ubisoft (titoli fino all'era PS2): **nessun DrawRace nelle sintesi stampa** — [VGC](https://www.videogameschronicle.com/news/ubisoft-has-officially-shut-down-online-services-for-over-90-games); [TechRadar](https://techradar.com/news/ubisoft-has-shut-down-online-multiplayer-for-90-games-and-theres-a-few-surprises)

### Inferences
- La chiusura server di DrawRace 3 (gennaio 2018) è avvenuta **prima** delle grandi ondate pubbliche di decommissioning Ubisoft (2021-2024) ed è stata gestita come i tanti spegnimenti silenziosi di soft-launch mobile: annuncio solo sui canali social del gioco, nessun comunicato corporate.
- Nessuna evidenza che DrawRace 1/2 avessero servizi online lato Ubisoft da "decommissionare" (il multiplayer online di DrawRace 2 passava per Game Center/servizi Chillingo "Crystal" dell'epoca): per questi titoli il delisting dallo store, non la chiusura server, è l'evento terminale. (Inferenza: la componente "Crystal" non è stata verificata in questa sessione.)

### Gaps
- Non è stato possibile consultare la pagina di supporto Ubisoft con l'elenco completo dei servizi dismessi (né una copia archiviata) per cercare DrawRace 3 esplicitamente; i risultati disponibili erano articoli di news che citano solo titoli console/PC.
- Testo esatto e data di pubblicazione del post Facebook di chiusura server non verificati (pagina dietro login).

## 3. La transizione 32-bit → 64-bit (iOS 11, settembre 2017) ha ucciso DrawRace 1/2? Evidenze

### Takeaway
È documentato che iOS 11 (19-09-2017) ha eliminato il supporto alle app 32-bit e che le app non aggiornate hanno smesso di avviarsi; è documentato che DrawRace (2009) e DrawRace 2 (2011) erano titoli pre-era-64-bit mai più recensiti/aggiornati dopo il 2012. Il collegamento specifico "DrawRace rimosso a causa della purga 32-bit" però **non è affermato da nessuna fonte trovata**: resta un'inferenza plausibile, e c'è anzi un indizio che DrawRace 2 fosse già stato ritirato prima.

### Cited Findings
- Con iOS 11 (rilasciato il 19-09-2017) le app 32-bit non si avviano più; in iOS 10 compariva solo un avviso, in iOS 11 l'app non si apre affatto — [MacRumors, 18-09-2017](https://www.macrumors.com/2017/09/18/ios-11-no-32-bit-app-support/); [MacRumors, 06-06-2017](https://www.macrumors.com/2017/06/06/32-bit-apps-no-longer-supported-in-ios-11/amp/)
- Apple (Technical Q&A QA1971, "Updating Your Apps To Support 64-bit in iOS 11"): "Support for 32-bit apps is not available in iOS 11, and all 32-bit apps previously installed on a user's device will not launch" — [developer.apple.com](https://developer.apple.com/library/archive/qa/qa1971/_index.html)
- La stampa collegò la mossa alla volontà di Apple di rimuovere "problematic and abandoned apps" dallo store — [Fortune, 19-09-2017](https://fortune.com/2017/09/19/apple-ios-11-32-bit-apps)
- DrawRace: iOS, 2009, RedLynx. DrawRace 2: iOS, 1° settembre 2011, publisher Chillingo. La voce Wikipedia non registra alcun aggiornamento o versione successiva — [Wikipedia: DrawRace](https://en.wikipedia.org/wiki/DrawRace); [Wikipedia: DrawRace 2](https://en.wikipedia.org/wiki/DrawRace_2)
- Le schede TouchArcade dei giochi (DrawRace – Turbo Edition $0.99; DrawRace 2 $0.99/$2.99; DrawRace 2 HD; DrawRace 2 HotSeat) sono ferme ai prezzi d'epoca, senza alcuna notizia di aggiornamenti post-2012 — [TouchArcade: DrawRace](https://toucharcade.com/games/drawrace); [TouchArcade: DrawRace 2](https://toucharcade.com/games/drawrace-2)

### Inferences
- DrawRace 1/2, mai aggiornati a 64-bit (nessuna traccia di update dopo il 2011-2012), **hanno smesso di funzionare sui dispositivi aggiornati a iOS 11 il 19-09-2017** anche per chi li possedeva già: questo è il "colpo di grazia" tecnico, indipendente dal delisting.
- La rimozione dallo store potrebbe però essere **precedente** alla purga 32-bit: l'inclusione nella lista Pocket Gamer dei giochi "pulled before their time" (la cui prima versione è di metà anni 2010) e il rapporto publisher anomalo (sviluppatore comprato da Ubisoft nel 2011, publisher Chillingo di proprietà EA) rendono plausibile un ritiro commerciale già nel 2013-2016. Nessuna fonte lo data con precisione.

### Gaps
- Nessuna fonte trovata che nomini esplicitamente DrawRace tra le vittime della purga 32-bit / della pulizia App Store del 2016-2017.
- Non verificato se esistesse una versione Android di DrawRace 2 (Pocket Gamer la dà "iOS + Android") né quando sia sparita da Google Play.

## 4. DrawRace 3 richiedeva servizi online? Quando sono stati spenti?

### Takeaway
DrawRace 3: World Championship era un free-to-play Ubisoft **online-centrico** (multiplayer in tempo reale, economia a carte), andato in **soft launch (~fine 2016)** in Australia, Nuova Zelanda, Finlandia e Romania su iOS e Android, **mai arrivato alla release mondiale**; i server sono stati spenti il **15 gennaio 2018** secondo l'annuncio della pagina Facebook ufficiale, rendendo il gioco morto a prescindere dal delisting.

### Cited Findings
- Annuncio e soft launch: "Ubisoft's New Game DrawRace 3: World Championship Now in Soft Launch" in "regions including Australia, New Zealand, Finland and Romania"; tag Android/iPhone/iPad; il post N4G è marcato "10 years ago" visto dal 2026 (≈ 2016) — [N4G](https://n4g.com/news/2044496/ubisofts-new-game-drawrace-3-world-championship-now-in-soft-launch) (fonte originale: [moboplay.com](https://www.moboplay.com/m/news/ubisoft-s-new-game-drawrace-3-world-championship-now-in-soft-launch-94.html), dominio oggi irraggiungibile — DNS non risolto il 31-12-2026)
- Il portfolio di un designer che ci ha lavorato data il progetto **2016** e lo descrive: "Draw Race 3 is a mobile racing game from Ubisoft's RedLynx studio" con "real-time multiplayer races on real circuits like Hockenheim and Barcelona" e una "card-based upgrade economy" — [stefandinca.ro/dr3.html](https://www.stefandinca.ro/dr3.html)
- Gratuito: la scheda aggregatore mostra "Price free", provider Ubisoft, versione 1.1.9, App Store ID **969514438** — [appstor.io](https://drawrace-3-world-championship.appstor.io/)
- Chiusura server: post della pagina Facebook ufficiale DrawRace → **server spenti il 15 gennaio 2018** — [facebook.com/DrawRace](https://www.facebook.com/DrawRace/) (testo visto via indice di ricerca, post non apribile direttamente: vedi avvertenza alla domanda 2)
- Il pacchetto Android `com.ubisoft.drawrace3` sopravvive solo su mirror APK, ultima versione **1.1.10** — [APKCombo](https://apkcombo.com/drawrace-3-world-championship/com.ubisoft.drawrace3/); versione 1.1.9 su [apkvision](https://apkvision.org/games/racing/drawrace-3-world-championship-14892/)
- Google Play oggi: 404 (31-12-2026) — [play.google.com](https://play.google.com/store/apps/details?id=com.ubisoft.drawrace3)
- Nessuna recensione mai pubblicata da TouchArcade/Pocket Gamer/148Apps (ricerche mirate il 31-12-2026 su quei domini: zero risultati su DrawRace 3): coerente con un titolo rimasto confinato al soft launch.
- Ancora a gennaio 2024 Pocket Gamer scriveva, nella voce DrawRace 2 della lista dei giochi rimossi: "RedLynx is still around … so we retain the faintest hope of a DrawRace 3" — segno che la release mondiale non è mai stata percepita come avvenuta — [Pocket Gamer](https://www.pocketgamer.com/features/gone-but-not-forgotten-18-games-pulled-from-the-ap)

### Inferences
- Essendo un F2P multiplayer in tempo reale, **la chiusura dei server (15-01-2018) equivale alla morte del gioco**: i client ancora installati o scaricati da mirror APK non possono giocare. Il delisting dagli store è verosimilmente avvenuto tra fine 2017 e inizio 2018, contestualmente all'annuncio.
- Il soft launch 2016 → spegnimento gennaio 2018 (≈ 13-15 mesi) rientra nel pattern Ubisoft dell'epoca di uccidere i soft launch mobile che non raggiungevano le metriche, senza release mondiale né comunicato corporate.
- La data "2014" nella premessa dell'incarico è quasi certamente errata; l'ID App Store 969514438 è coerente con una registrazione dell'app nel 2015 e un soft launch 2016 (inferenza dalla sequenzialità degli ID Apple, non documentata).

### Gaps
- Data esatta di inizio soft launch (giorno/mese 2016) non trovata: la fonte primaria (moboplay) è irraggiungibile e N4G non mostra la data piena.
- Data esatta del delisting dagli store (vs. data di chiusura server) non documentata.
- Non verificato se il client richiedesse la connessione già all'avvio (quasi certo per un F2P multiplayer Ubisoft, ma non citabile).

## 5. Reazione della community e tentativi di revival

### Takeaway
La reazione documentata è scarsa e nostalgica più che organizzata: la serie compare stabilmente nelle liste "giochi dell'App Store che rimpiangiamo" di Pocket Gamer, e la conservazione passa dai mirror APK di DrawRace 3. Non sono emersi thread Reddit/TouchArcade specifici sulla sparizione né progetti di re-release ufficiali; il contesto societario (RedLynx in chiusura dal 14-10-2026) rende un revival ufficiale improbabile.

### Cited Findings
- Pocket Gamer tiene DrawRace 2 nella lista dei giochi "pulled from the App Store before their time" e definisce DrawRace "arguably the pinnacle of the genre" dei line-drawing game, sperando ancora in un seguito (lista aggiornata 16-01-2024) — [Pocket Gamer](https://www.pocketgamer.com/features/gone-but-not-forgotten-18-games-pulled-from-the-ap)
- Conservazione non ufficiale del client Android di DrawRace 3 (v1.1.9/1.1.10) su mirror APK — [APKCombo](https://apkcombo.com/drawrace-3-world-championship/com.ubisoft.drawrace3/); [apkvision](https://apkvision.org/games/racing/drawrace-3-world-championship-14892/)
- Contesto studio: Ubisoft ha acquisito RedLynx nel **novembre 2011** — [PocketGamer.biz](https://www.pocketgamer.biz/news/34909/ubisoft-acquires-trials-and-drawrace-developer-redlynx/); nell'**ottobre 2025** Ubisoft ha proposto di ristrutturare RedLynx verso gli "small screens" con ~60 esuberi — [Wccftech](https://wccftech.com/trials-rising-developer-ubisoft-redlynx-layoff-60-developers-amidst-shift-to-small-screens/amp/); il **14 ottobre 2026** Ubisoft ha annunciato la proposta di **chiudere RedLynx** (fino a 52 posizioni coinvolte, negoziazione secondo la legge finlandese in corso) — [VGC](https://www.videogameschronicle.com/news/ubisoft-is-planning-to-shut-down-trials-studio-redlynx-and-lay-off-70-ubisoft-singapore-staff/); [Game Developer](https://www.gamedeveloper.com/business/ubisoft-to-close-trials-studio-redlynx-downsize-ubisoft-singapore)

### Inferences
- Il mancato rilascio mondiale di DrawRace 3 e la rifocalizzazione di RedLynx su Trials (ultimo titolo: Trials Rising, 2019, poi studio di supporto) spiegano perché la serie non abbia mai avuto né manutenzione né re-release 64-bit: dal 2016 in poi nessuno in Ubisoft aveva DrawRace in portafoglio attivo.
- Con la chiusura di RedLynx in corso (proposta del 14-10-2026), un revival ufficiale della serie è di fatto escluso nel breve periodo; la riproposta del gameplay resta terreno di progetti indipendenti.

### Gaps
- **Nessun thread trovato** su Reddit (r/iosgaming, r/TipOfMyJoystick) o sui forum TouchArcade che chieda specificamente dove siano finiti i DrawRace: le ricerche mirate del 31-12-2026 non hanno restituito risultati pertinenti. Possibile che esistano ma non siano indicizzati bene; da ritentare con la ricerca interna dei forum TouchArcade e di Reddit.
- Nessuna evidenza di petizioni, progetti di preservazione dedicati o server privati per DrawRace 3.
