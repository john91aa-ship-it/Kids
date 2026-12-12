# Tante Chantal installeren

## Ontwikkelen en testen

De app gebruikt gewone HTML, CSS en JavaScript zonder bouwstap. De code onder `src/` bevat de missieconfiguratie, leerlogica en spelterugkoppeling. Start lokaal een eenvoudige webserver:

```bash
python3 -m http.server 8080
```

Open daarna `http://localhost:8080`. Voer de belangrijkste logische tests uit met:

```bash
node tests/learning.test.js
```

Tante Chantal is een Progressive Web App (PWA). De app werkt op Android en iPhone/iPad en blijft na de eerste installatie offline bruikbaar.

## Productopbouw

- **Bouwclub:** het centrale startpunt met Chantal, bouwmunten, verzorgingsacties en het sleutelvangspel.
- **Avontuur:** doorlopende reddingsreizen van vijf hoofdstukken. Na de finale kan een kind onbeperkt een nieuwe reis starten; sterren, munten en resultaten blijven behouden.
- **Oefenplein:** losse training per leerdoel; oefenresultaten tellen mee, maar veranderen de campagne niet.
- **Heldenboek:** voortgang, beheersing en persoonlijk leeradvies.
- **Instellingen:** spelers, stem, toegankelijkheid, privacy en back-ups.

De spel- en leerlogica staat in kleine modules onder `src/`. `campaign.js` beheert de hoofdstukken en ontgrendeling, `config.js` de leerlijnen, `learning.js` de hints en `gameplay.js` de spelterugkoppeling.

`questions.js` maakt en controleert alle rekenvragen en zorgt dat het juiste antwoord altijd tussen de antwoordknoppen blijft staan. `config.js` bevat één gecontroleerde leerlijn voor groep 2 tot en met 8; het Oefenplein en de avonturen gebruiken diezelfde bron. `character.js` bevat leeftijdsgerichte, winterse en kindvriendelijke hypotheekteksten. `voice.js` vergrendelt de app op één Chantal-profiel, wacht op de Nederlandse stemmen van het toestel en kiest de natuurlijkste beschikbare stem. De illustratie staat in `assets/tante-chantal.png`.

De Web Speech-techniek levert op ieder apparaat dezelfde snelheid, uitspraak en toonhoogte, maar niet gegarandeerd exact hetzelfde stemgeluid. Een volledig identieke offline stem vereist een meegeleverd opgenomen audiopakket of een lokaal spraakmodel.

## Kwaliteitscontrole

```bash
node tests/learning.test.js
node tests/questions.test.js
node tests/curriculum.test.js
node tests/campaign.test.js
node tests/game-ui.test.js
node tests/pet-ui.test.js
node tests/character.test.js
node tests/voice.test.js
```

Voor elke release worden daarnaast alle vijf campagnemodi, het Oefenplein, de offline cache, mobiele navigatie en de instellingen handmatig gecontroleerd. De volledige checklist staat in `QUALITY.md`.

## Android

1. Open de beveiligde website in Chrome.
2. Tik op **App installeren** of kies **App installeren** in het browsermenu.
3. Open Tante Chantal voortaan via het pictogram op het startscherm.

## iPhone en iPad

1. Open de beveiligde website in **Safari**.
2. Tik op **Delen**.
3. Kies **Zet op beginscherm** en daarna **Voeg toe**.

## Publiceren

Upload de volledige inhoud van deze map naar een webhost met HTTPS. Een service worker werkt niet betrouwbaar wanneer `index.html` rechtstreeks als lokaal bestand wordt geopend. Geschikte eenvoudige hosts zijn onder andere GitHub Pages, Netlify, Cloudflare Pages en een eigen HTTPS-webserver.

Voor publicatie in de Apple App Store of Google Play Store kan dezelfde PWA later met Capacitor worden verpakt. Hiervoor zijn ontwikkelaarsaccounts en store-review nodig.

## Copyright

© 2026 Jan Brink. Alle rechten voorbehouden. De software, vormgeving, teksten en oefeningen mogen niet zonder voorafgaande schriftelijke toestemming worden gekopieerd, aangepast, verspreid of commercieel gebruikt.
