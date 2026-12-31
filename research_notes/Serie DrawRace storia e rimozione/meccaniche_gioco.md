# Meccaniche di gioco della serie DrawRace (DrawRace 2009, DrawRace 2 2011, DrawRace 3 2014)

Note di ricerca per una specifica meccanica ricostruita da recensioni, guide e schede store. Ogni meccanica è attribuita al titolo specifico. Le parti incerte o ricostruite da evidenza indiretta sono segnalate esplicitamente.

**Limiti delle fonti**: TouchArcade (403), TouchTapPlay (403) e web.archive.org (bloccato dal tool) non erano accessibili direttamente; dove citati, i contenuti vengono da estratti/snippet di ricerca. La copertura stampa di DrawRace 3 è molto scarsa negli indici attuali (gioco F2P rimosso, server chiusi nel 2018), quindi la sezione DR3 è la più lacunosa.

---

## Q1. EXACTLY how did drawing work? (trace once, finger speed = car speed, corners, lifting finger, redraw)

### Takeaway
In tutti e tre i giochi tracci la linea di gara col dito sul tracciato visto dall'alto, una sola volta e per tutti i giri richiesti, PRIMA che la gara avvenga; la velocità del dito durante il tracciamento è la velocità dell'auto su quel segmento (dito veloce = accelerazione, dito lento = frenata). Curvare troppo veloce produce sbandata/skid che fa perdere tempo mentre l'auto si corregge. Nessuna fonte trovata documenta le regole su sollevamento del dito, taglio di curva o ridisegno.

### Cited Findings
- **DR1**: "Races don't occur in real-time, but follow from the lines you outline on the screen" — [Pocket Gamer, recensione DrawRace](https://www.pocketgamer.com/drawrace/review/)
- **DR1**: "The rate at which you slide your finger correlates to the speed of your car in the race" — [Pocket Gamer](https://www.pocketgamer.com/drawrace/review/)
- **DR1**: l'auto si adatta alle curve che disegni e alla velocità dello swipe in ogni piega — [Pocket Gamer](https://www.pocketgamer.com/drawrace/review/)
- **DR1**: "Rounding a turn at high speed results in your vehicle skidding, losing precious time as your car corrects itself" — [Pocket Gamer](https://www.pocketgamer.com/drawrace/review/)
- **DR1**: "Turns must be taken carefully, your finger slowly moving through bends to prevent future skidding" — [Pocket Gamer](https://www.pocketgamer.com/drawrace/review/)
- **DR1**: si disegna il percorso dall'inizio alla fine **inclusi tutti i giri richiesti**; "drawing faster will accelerate your vehicle", disegnare più lentamente frena — [AppSpy, recensione DrawRace](https://www.appspy.com/drawrace/review/)
- **DR1**: "Instead of actually controlling the car, you simply trace the path around the track your car should take"; tracciata la linea, l'auto corre da sola — recensione The Appera citata da [Wikipedia: DrawRace](https://en.wikipedia.org/wiki/DrawRace)
- **DR2**: "players must draw lines around the race track in order to determine the racing path"; "players must draw the line faster or slower depending on the speed they want to travel" — [148Apps, recensione DrawRace 2](https://www.148apps.com/reviews/drawrace-2-review/)
- **DR2**: "Moving your finger quickly when drawing will make your car travel faster", più lento "will cause it to brake" — [Gamezebo, recensione DrawRace 2](https://www.gamezebo.com/2011/09/06/drawrace-2-review/)
- **DR2**: "your speed is controlled by how fast you draw the path"; si disegna su una vista top-down e una piccola auto 3D segue la linea — [VideoGamer, recensione DrawRace 2](https://www.videogamer.com/reviews/drawrace-2-review)
- **DR2**: gare su due giri: "draw a line around two laps" (la linea copre entrambi i giri in un unico tracciamento) — [VideoGamer](https://www.videogamer.com/reviews/drawrace-2-review)
- **DR2**: problema di precisione su schermi piccoli (iPhone/iPod touch): poco spazio per percorsi accurati sui livelli difficili — [148Apps](https://www.148apps.com/reviews/drawrace-2-review/)
- **DR2 (strategia curve)**: una velocità sbagliata in curva costa più tempo per la sbandata che prendere la curva troppo lenta — [GameRevolution, cheats DrawRace 2 HD](https://www.gamerevolution.com/guides/58900-drawrace-2-hd-iphone-cheats) (da snippet di ricerca)
- **DR3**: "In DrawRace 3 you draw your own racing line. And then you race" — descrizione ufficiale riportata nei listing Android, es. [APKCombo: DrawRace 3 World Championship](https://apkcombo.com/drawrace-3-world-championship/com.ubisoft.drawrace3/) (pagina ora 410; testo da snippet di ricerca)
- **DR3**: "a deep physics engine running things" — descrizione store via [mirror appstor.io](https://drawrace-3-world-championship.appstor.io/)

### Inferences
- La linea è disegnata UNA volta prima della gara, in una fase separata dalla riproduzione: tutte le recensioni descrivono "disegna, poi guarda la gara". Il loop di DR2 descritto come "start-pause-restart cycles" (VideoGamer) implica che il ridisegno avviene riavviando il tentativo, non correggendo la linea a metà.
- Il requisito AppSpy di coprire "every lap required" in DR1 + "draw a line around two laps" in DR2 implica che non si disegna un giro riutilizzato: la linea del giro 2 può (e deve) differire da quella del giro 1 — coerente con la nota VideoGamer che il secondo giro è il più difficile da azzeccare.
- La "corner-cutting rule" implicita: uscire dal tracciato/toccare i guardrail penalizza (Gamezebo: "cars can lose control or careen into obstacles like guardrails to set them back"), quindi il taglio è fisicamente scoraggiato più che vietato da una regola esplicita. Ricostruzione da evidenza indiretta.

### Gaps
- Cosa succede esattamente se sollevi il dito a metà tracciamento (annullo? pausa? la linea riparte?) — nessuna recensione trovata lo documenta.
- Regole formali di taglio curva (se esiste un vincolo che la linea resti sul tracciato o uno snap ai bordi) — non documentato nelle fonti raggiungibili.
- Se in DR1/DR2 esistesse un limite di tempo per disegnare, o un'anteprima della velocità durante il tracciamento (colore della linea ecc.) — non trovato.

---

## Q2. Race execution: simultaneous replay vs turn-based? ghosts? collisions? camera?

### Takeaway
L'esecuzione è "disegna a turno, poi guarda tutti insieme": in hot-seat ogni giocatore traccia la propria linea in segreto, poi tutte le auto corrono simultaneamente nella stessa riproduzione. Niente collisioni tra auto (in DR2 si attraversano); collisioni solo con l'ambiente (guardrail). In DR2 la camera zooma e segue l'azione sul tracciato 3D; DR1 era interamente a vista dall'alto. Il multiplayer online è asincrono/a ghost in tutta la serie.

### Cited Findings
- **DR1**: "Up to three players can take turns drawing lines on any of the tracks"; dopo che tutti hanno disegnato, le linee si giocano insieme in un'unica gara — [Pocket Gamer](https://www.pocketgamer.com/drawrace/review/)
- **DR1**: ghost data si sblocca dopo aver battuto un tracciato in single-player contro il computer; i ghost sono avversari casuali, non si può "choose a specific ghost from a leaderboard" — [Pocket Gamer](https://www.pocketgamer.com/drawrace/review/)
- **DR1**: vista dall'alto (overhead), "stylish, bright and well designed graphics for the tracks" — [AppSpy](https://www.appspy.com/drawrace/review/)
- **DR2**: dopo il disegno il giocatore guarda la gara svolgersi; "cars can lose control or careen into obstacles like guardrails to set them back" — [Gamezebo](https://www.gamezebo.com/2011/09/06/drawrace-2-review/)
- **DR2**: NESSUNA collisione auto-auto: "cars simply phase through each other on the track when overlapping" — [Gamezebo](https://www.gamezebo.com/2011/09/06/drawrace-2-review/)
- **DR2**: la camera "zooms to follow the action"; il recensore avrebbe voluto più angoli di visuale; occasionali cali di framerate durante le gare — [Gamezebo](https://www.gamezebo.com/2011/09/06/drawrace-2-review/)
- **DR2**: piste e auto aggiornate a modelli 3D (recensione TouchArcade, 4.5 stelle, titolo "The Sequel the Original Deserves"; definito "more of a puzzle game than a racing one") — [TouchArcade](https://toucharcade.com/2011/09/02/drawrace-2-review/) (da snippet di ricerca; pagina 403)
- **DR2**: "two attempts are rarely the same" e il loop è fatto di "start-pause-restart cycles" — [VideoGamer](https://www.videogamer.com/reviews/drawrace-2-review)
- **DR3**: "DrawRace 3 features asynchronous multiplayer. You always race against seven other players' ghosts but you aren't racing them directly" — descrizione/copertura riportata negli store listing ([APKCombo](https://apkcombo.com/drawrace-3-world-championship/com.ubisoft.drawrace3/), testo da snippet di ricerca)
- **DR3**: "You ALWAYS compete with a real player in a head to head challenge"; "An Internet connection is required to play" — descrizione store via [appstor.io](https://drawrace-3-world-championship.appstor.io/)
- **DR3 (v1.1.9)**: "racing rule change: the first car across the finish line wins" — note di versione via [appstor.io](https://drawrace-3-world-championship.appstor.io/)

### Inferences
- La gara è una SIMULAZIONE deterministica della linea disegnata, non una gara in tempo reale: Pocket Gamer lo dice esplicitamente per DR1 e tutte le altre fonti sono coerenti. Il giocatore è spettatore durante la riproduzione (con l'unica eccezione del pulsante turbo in DR2, vedi Q3).
- L'assenza di collisioni auto-auto (confermata per DR2) vale quasi certamente per DR1 e DR3: il modello "ghost simultanei" lo richiede. Per DR1 e DR3 è ricostruzione da evidenza indiretta.
- La nota DR3 v1.1.9 "first car across the finish line wins" come *cambiamento di regola* implica che al lancio DR3 NON decidesse il vincitore col semplice ordine di arrivo (forse punteggio/tempo corretto o regole di challenge diverse). Incerto: nessuna fonte spiega la regola precedente.

### Gaps
- Numero massimo di auto a schermo in DR2 (il career arriva a 3 avversari + giocatore = 4; non confermato se World League mostrasse più ghost).
- Se in DR1/DR2 l'intero tracciato fosse sempre visibile durante il DISEGNO (probabile, vista top-down) vs. durante la riproduzione (DR2 zooma): non documentato per DR1.
- Dettagli della camera/replay di DR3 (DrawRace TV lascia intuire replay condivisi, ma nessun dettaglio trovato).

---

## Q3. Boost/turbo systems

### Takeaway
Il turbo è l'aggiunta che definisce DR2: un pulsante premuto manualmente DURANTE la riproduzione, alimentato da un metro che si carica frenando e percorrendo le curve; usato in uscita di curva mentre l'auto accelera dà vantaggio, premuto troppo presto o nel momento sbagliato fa perdere aderenza e testacoda. L'originale lo ricevette a posteriori con l'update "Turbo Edition". Per DR3 non ho trovato documentazione affidabile del sistema di boost.

### Cited Findings
- **DR1 (Turbo Edition)**: l'update/riedizione "DrawRace - Turbo Edition" aggiunge al gioco originale il "long-awaited turbo boost" — [TouchArcade, scheda DrawRace](https://toucharcade.com/games/drawrace) (da snippet di ricerca); esiste una recensione AppSpy "DrawRace - Turbo Edition Review" citata da [Wikipedia](https://en.wikipedia.org/wiki/DrawRace); publisher RedLynx su [Metacritic (legacy)](https://legacy.prod.metacritic.com/game/ios/drawrace---turbo-edition)
- **DR2**: "there's now a turbo boost that charges up as players brake and round corners" — [148Apps](https://www.148apps.com/reviews/drawrace-2-review/)
- **DR2**: "Boost charges as you take corners"; si spende in uscita di curva o sui rettilinei per guadagnare sugli avversari AI — [VideoGamer](https://www.videogamer.com/reviews/drawrace-2-review)
- **DR2**: il turbo è un pulsante che dà una spinta "while the race plays out" (cioè durante la riproduzione, non durante il disegno) — [Gamezebo](https://www.gamezebo.com/2011/09/06/drawrace-2-review/)
- **DR2**: il turbo è una decisione di timing: premerlo nel momento sbagliato "and you can easily spin off or overshoot a corner" — copertura recensioni aggregata nei risultati di ricerca (fonte precisa non raggiungibile; coerente con GameRevolution sotto)
- **DR2 HD (guida)**: usare il turbo per spingere FUORI dalla curva, ma solo mentre si sta già accelerando; attivarlo troppo presto manda l'auto in testacoda — [GameRevolution, DrawRace 2 HD cheats](https://www.gamerevolution.com/guides/58900-drawrace-2-hd-iphone-cheats) (da snippet di ricerca)

### Inferences
- Il turbo di DR2 è l'UNICO input in tempo reale del gioco: tutto il resto è pre-committed nella linea. Questo spiega perché le recensioni lo descrivono come l'aggiunta che trasforma la riproduzione da passiva ad attiva.
- "Si carica frenando e in curva" + "si spende in rettilineo/uscita curva" = economia rischio/ricompensa: guidare pulito e lento in curva ricarica la risorsa che ripaga il tempo perso. Design ricostruito ma ben supportato dalle due citazioni (148Apps + VideoGamer).
- Non ho trovato NESSUNA menzione di "overheating" (surriscaldamento) come meccanica formale: il costo dell'abuso è la perdita di aderenza/testacoda, non un metro di calore. Se la specifica di ricreazione prevede overheating, va trattato come non confermato.

### Gaps
- Capienza/segmentazione del metro turbo di DR2 (quanti boost per giro, durata di un boost) — non documentato nelle fonti raggiungibili.
- Come funzionava il turbo nella Turbo Edition di DR1 (identico a DR2? attivazione automatica?) — la recensione AppSpy della Turbo Edition non era nella pagina raggiunta.
- Sistema boost di DR3: nessuna fonte trovata lo descrive (né se esista un pulsante manuale, né modifiche). Gap totale.

---

## Q4. Modes, content, progression, monetization

### Takeaway
DR1: 20 tracciati, hot-seat fino a 3 giocatori, ghost online, time-trial; premium poi gratuito (+5 tracciati) prima del sequel. DR2: premium (0,99$ iPhone / 2,99$ HD iPad), career di 180+ challenge sbloccate a medaglie d'oro con avversari crescenti (1→2→3), pass-and-play, World League online asincrona con 4 sfide che ruotano ogni 24h e rank di abilità, leghe custom con amici Game Center; classi auto legate al tipo di pista (stock car, F1, rally su neve). DR3 (World Championship, Ubisoft, F2P, sempre online): 1v1 asincrono contro veri giocatori + ghost, tuning/parti raccolte in gioco, livree, reputazione, leghe e club con scambio parti, DrawRace TV; server chiusi il 15/1/2018.

### Cited Findings
- **DR1**: 20 tracciati; hot-seat "up to three players"; ghost sbloccati battendo l'IA; "network options" — [Pocket Gamer](https://www.pocketgamer.com/drawrace/review/)
- **DR1**: gioco online o pass-the-phone; time-trial contro amici — [AppSpy](https://www.appspy.com/drawrace/review/)
- **DR1**: diventato gratuito con 5 nuovi tracciati in vista del sequel — [Pocket Gamer news](https://www.pocketgamer.com/drawrace/iphone-racer-drawrace-gets-new-tracks-in-update-goes-free-ahead-of-supercharged)
- **DR1**: voti: Pocket Gamer 8/10 ("A simple innovation gives DrawRace enormous appeal"), AppSafari 4.5/5, AppSpy 4/5 — [Wikipedia](https://en.wikipedia.org/wiki/DrawRace); "not much meat", "quick time-waster" — [AppSpy](https://www.appspy.com/drawrace/review/)
- **DR2**: sviluppato da Ubisoft RedLynx, pubblicato da EA Chillingo, uscito su iOS l'1/9/2011; "DrawRace 2 Free Multiplayer" uscito l'8/11/2011 — [Wikipedia: DrawRace 2](https://en.wikipedia.org/wiki/DrawRace_2)
- **DR2**: Metacritic 89/100 da 20 recensioni — [Metacritic (legacy)](https://legacy.prod.metacritic.com/game/ios/drawrace-2/critic-reviews)
- **DR2**: prezzi al lancio $0.99 (iPhone) / $2.99 (HD) — [TouchArcade, scheda recensione](https://toucharcade.com/2011/09/02/drawrace-2-review/) (dai metadati del risultato di ricerca)
- **DR2**: "over 180 challenges", ognuna su un singolo tracciato; si parte battendo 1 avversario, poi 2, poi 3; serve "place first and earn a gold medal" per sbloccare le challenge successive — [Gamezebo](https://www.gamezebo.com/2011/09/06/drawrace-2-review/)
- **DR2**: campagna con "dozens of events", ogni evento rivisitato più volte contro un numero crescente di avversari; ~metà campagna completata in due settimane dal recensore — [VideoGamer](https://www.videogamer.com/reviews/drawrace-2-review)
- **DR2**: World League = 4 sfide di gara che ruotano ogni 24 ore; si sale di skill rank battendo i tempi di almeno due giocatori di rank superiore; leghe custom per gareggiare a tempo contro amici Game Center — [148Apps](https://www.148apps.com/reviews/drawrace-2-review/)
- **DR2**: classi veicolo per tipo di tracciato: stock car, F1, auto da rally su neve; alcune auto con livree sponsor di Trials 2 (RedLynx); pass-and-play locale presente — [Gamezebo](https://www.gamezebo.com/2011/09/06/drawrace-2-review/)
- **DR2**: tracciati innevati indicati come i più frustranti (grip diverso) — [VideoGamer](https://www.videogamer.com/reviews/drawrace-2-review)
- **DR2**: varianti a catalogo: DrawRace 2 HD (iPad) e DrawRace 2 HotSeat / Free Multiplayer — schede [TouchArcade DrawRace 2 HD](https://toucharcade.com/games/drawrace-2-hd), [TouchArcade DrawRace 2 HotSeat](https://toucharcade.com/games/drawrace-2-free-multiplayer)
- **DR3**: titolo completo "DrawRace 3: World Championship", package Android com.ubisoft.drawrace3, publisher Ubisoft, gratuito — [APKCombo](https://apkcombo.com/drawrace-3-world-championship/com.ubisoft.drawrace3/), [appstor.io](https://drawrace-3-world-championship.appstor.io/)
- **DR3**: "You ALWAYS compete with a real player in a head to head challenge"; connessione Internet obbligatoria — [appstor.io](https://drawrace-3-world-championship.appstor.io/)
- **DR3**: asincrono, "you always race against seven other players' ghosts but you aren't racing them directly" — testo riportato nei listing ([APKCombo](https://apkcombo.com/drawrace-3-world-championship/com.ubisoft.drawrace3/), da snippet)
- **DR3**: tuning di motore, ruote e componente posteriore; upgrade con parti raccolte in gioco; personalizzazione con decal e vernici; reputazione, leghe e club ("team racing groups" dove i membri si scambiano parti e corrono per la squadra); DrawRace TV per guardare gare; location a tema ("Roam and see the world") — [appstor.io](https://drawrace-3-world-championship.appstor.io/)
- **DR3**: v1.1.9: nuove regole 1v1 "with high stakes", regola "first car across the finish line wins", nuove specialità delle parti auto — [appstor.io](https://drawrace-3-world-championship.appstor.io/); ultima versione Android nota 1.1.10 — [APKGK](https://apkgk.com/pt/com.ubisoft.drawrace3)
- **DR3**: chiusura server annunciata sulla pagina Facebook ufficiale: "the DrawRace 3: World Championship journey is coming to an end... shutting down the servers on January 15th 2018" — [Facebook DrawRace](https://www.facebook.com/DrawRace/) (da snippet di ricerca)

### Inferences
- La discrepanza "180+ challenges" (Gamezebo) vs "dozens of events" (VideoGamer) si risolve così: decine di tracciati/eventi, ciascuno rigiocato in più challenge (vs 1, 2, 3 avversari ecc.) per un totale di 180+ challenge. Ricostruzione coerente con entrambe le fonti.
- Monetizzazione DR3: il gating F2P passa quasi certamente dalle PARTI di upgrade raccolte/scambiate (loop tipo carte/pezzi con club), non da un classico sistema benzina — la descrizione ufficiale enfatizza parti, scambio nei club e "high stakes" 1v1. NON ho però trovato alcuna fonte che documenti valute, timer o acquisti in-app specifici: trattare ogni dettaglio di monetizzazione DR3 come non confermato.
- Il requisito di connessione permanente + chiusura server 2018 implica che DR3 oggi è integralmente ingiocabile (campagna inclusa), il che spiega la quasi totale assenza di fonti dettagliate.

### Gaps
- Numero di tracciati di DR2 e DR3 — nessuna fonte raggiungibile dà un conteggio.
- Dettaglio completo della monetizzazione DR3 (prezzi IAP, valute, timer/energia) — non trovato; le recensioni TouchArcade/PocketGamer di DR3, se esistono, non sono indicizzate o sono irraggiungibili (403).
- Data di uscita precisa di DR3 (il brief dice 2014; i listing trovati non riportano la data di lancio originale) — non confermata da fonte raggiunta.
- Numero giocatori del pass-and-play di DR2 (DR1 era 3; per DR2 "non dichiarato" in Gamezebo).

---

## Q5. UI/feel details worth copying (line visualization, laps, timing, tutorials)

### Takeaway
Dettagli confermati: vista dall'alto per il disegno; in DR2 la linea copre due giri e il secondo giro richiede una linea diversa dal primo; la riproduzione è uno spettacolo con camera che zooma sull'azione; il loop emotivo è "one more go" con riavvii rapidissimi (start-pause-restart). La sbandata è il feedback centrale: costa tempo visibile mentre l'auto si corregge. Quasi tutto il resto (colore/spessore della linea, countdown, tutorial) non è documentato nelle fonti raggiunte.

### Cited Findings
- **DR1**: overhead view; grafica "stylish, bright and well designed"; però "visually repetitive" alla lunga — [AppSpy](https://www.appspy.com/drawrace/review/)
- **DR1**: estetica disegnata a mano e colonna sonora veloce (AppSafari via [Wikipedia](https://en.wikipedia.org/wiki/DrawRace)); look "simple, cartoony" — [Gamezebo](https://www.gamezebo.com/2011/09/06/drawrace-2-review/)
- **DR1**: la sbandata = perdita di tempo mentre l'auto si corregge (feedback leggibile dell'errore) — [Pocket Gamer](https://www.pocketgamer.com/drawrace/review/)
- **DR2**: gare a 2 giri in un'unica linea; il secondo giro è il punto difficile; "two attempts are rarely the same" — [VideoGamer](https://www.videogamer.com/reviews/drawrace-2-review)
- **DR2**: ambienti 3D, camera che zooma e segue l'azione (con richiesta, inevasa, di più angoli); stutter di framerate = costo del 3D — [Gamezebo](https://www.gamezebo.com/2011/09/06/drawrace-2-review/)
- **DR2**: definito "more of a puzzle game than a racing one"; passa "from a casual distraction to a painfully difficult obsession" — [TouchArcade](https://toucharcade.com/2011/09/02/drawrace-2-review/) (da snippet)
- **DR2**: loop "start-pause-restart cycles"; successo tipicamente dopo molti tentativi — [VideoGamer](https://www.videogamer.com/reviews/drawrace-2-review)
- **DR2**: "one more go is never, ever enough" — [Pocket Gamer, recensione DrawRace 2](https://www.pocketgamer.com/drawrace-2/review/) (da snippet di ricerca)
- **DR1**: "The perfect 'line' may be elusive" (la caccia alla linea perfetta come motore del gioco) — AppSpy via [Wikipedia](https://en.wikipedia.org/wiki/DrawRace)
- **DR3**: "DrawRace TV" per guardare gare altrui; location a tema da "girare per il mondo" — [appstor.io](https://drawrace-3-world-championship.appstor.io/)

### Inferences
- Per una ricreazione fedele i punti UI chiave supportati dalle fonti sono: (1) disegno sul tracciato intero visibile dall'alto; (2) riproduzione immediata con restart a un tocco; (3) feedback di sbandata vistoso e costoso in tempo; (4) medaglie/oro come gate (DR2); (5) pulsante turbo grande utilizzabile solo in riproduzione (DR2).
- Il posizionamento "puzzle game" (TouchArcade) suggerisce che il tempo bersaglio per medaglia è tarato stretto: la difficoltà sta nell'ottimizzare la linea, non nei riflessi.

### Gaps
- Come veniva visualizzata la linea disegnata (colore, codifica della velocità sul tratto, persistenza durante la gara) — nessuna fonte testuale lo descrive; servirebbe analisi di video gameplay (non consultabili con i tool disponibili in questa sessione).
- Tutorial/onboarding di ciascun titolo — non documentato.
- Conteggio giri in DR1 (AppSpy dice solo "all the laps required") e DR3 — non documentato.
- HUD di gara (timer, posizioni, minimappa) — non documentato.

---

## Q6. What changed between the three games

### Takeaway
DR1 (2009): concetto puro premium — traccia la linea, guarda la gara, 2D top-down, 20 piste, hot-seat a 3 e ghost; poi update Turbo Edition aggiunge il turbo. DR2 (2011): stessa base con ambienti/auto 3D, turbo manuale in riproduzione, career a 180+ challenge con medaglie, classi auto per superficie, World League asincrona a rotazione giornaliera — il "prodotto finito". DR3 (World Championship, Ubisoft, F2P): online obbligatorio, 1v1 asincrono contro giocatori reali via ghost (7 ghost in gara), metagame di tuning/parti/club/leghe, DrawRace TV; chiuso nel gennaio 2018.

### Cited Findings
- **DR1→DR2**: il primo aveva "a handful of tracks" e look "simple, cartoony"; DR2 aggiunge 180+ challenge, selezione auto molto più ampia, ambienti 3D, pulsante turbo e World League — [Gamezebo](https://www.gamezebo.com/2011/09/06/drawrace-2-review/)
- **DR1→DR2**: "the first game was a prototype and the sequel is the finished product" — [Gamezebo](https://www.gamezebo.com/reviews/drawrace-2-review/) (frase dal verdetto, via snippet)
- **DR1**: "novel concept" che "lacked the oomph to stand out"; DR2 = boost + "a few considered nips and tucks" — [VideoGamer](https://www.videogamer.com/reviews/drawrace-2-review)
- **DR1 Turbo Edition**: il turbo arrivò già all'originale come update/riedizione — [TouchArcade scheda](https://toucharcade.com/games/drawrace), [Metacritic Turbo Edition](https://legacy.prod.metacritic.com/game/ios/drawrace---turbo-edition)
- **DR2**: giudizio dell'epoca: "very hard to imagine what RedLynx could possibly add for DrawRace 3" — [VideoGamer](https://www.videogamer.com/reviews/drawrace-2-review)
- **DR2→DR3**: la risposta fu il pivot a service game: F2P Ubisoft, online-only, 1v1 contro giocatori reali, gare asincrone contro 7 ghost, tuning/parti/club/leghe/DrawRace TV — [appstor.io](https://drawrace-3-world-championship.appstor.io/) + [APKCombo](https://apkcombo.com/drawrace-3-world-championship/com.ubisoft.drawrace3/)
- **DR3 fine vita**: server spenti il 15 gennaio 2018 — [Facebook DrawRace](https://www.facebook.com/DrawRace/) (da snippet)
- **Editori**: DR1 RedLynx in proprio ([Wikipedia](https://en.wikipedia.org/wiki/DrawRace)); DR2 Ubisoft RedLynx + EA Chillingo ([Wikipedia DR2](https://en.wikipedia.org/wiki/DrawRace_2)); DR2 HD venduto da Ubisoft dopo l'acquisizione, ultimo update ottobre 2013 ([TouchArcade DR2 HD](https://toucharcade.com/games/drawrace-2-hd)); DR3 pubblicato direttamente da Ubisoft ([appstor.io](https://drawrace-3-world-championship.appstor.io/))
- **Riconoscimenti**: DR2 citato con un premio Pocket Gamer 2012 nel listing TapTap — [TapTap DrawRace 2](https://www.taptap.io/app/26799) (da snippet; dettaglio non verificato)

### Inferences
- Linea evolutiva del CORE: identico in tutta la serie (traccia la linea, velocità del dito = velocità auto, sbandata come penalità). Le differenze stanno in: (a) input in tempo reale aggiunto (turbo, da Turbo Edition in poi); (b) presentazione (2D→3D); (c) struttura (piste libere → career a medaglie → ladder PvP asincrona); (d) modello di business (premium → premium+varianti → F2P online-only).
- La citata regola v1.1.9 di DR3 e le "new 1-vs-1 competition rules with high stakes" indicano che il bilanciamento PvP di DR3 fu rimaneggiato in corsa — utile avvertenza: le descrizioni di DR3 dipendono fortemente dalla versione.

### Gaps
- Interviste agli sviluppatori RedLynx sul design di DrawRace (Gamasutra/GameDeveloper, podcast): non trovate nelle ricerche effettuate; Wikipedia cita solo un comunicato stampa Gamasutra per l'uscita di DR2. Gap sul "perché" delle scelte di design.
- Recensioni dedicate a DR3: nessuna indicizzata/raggiungibile (TouchArcade e TouchTapPlay in 403, Pocket Gamer senza pagina DR3 trovata). La ricostruzione DR3 poggia su descrizioni store e snippet: da trattare con cautela.
- Analisi di video gameplay YouTube: non eseguibile con i tool di questa sessione (nessun accesso video); i dettagli visivi fini (colore linea, HUD) restano scoperti.
