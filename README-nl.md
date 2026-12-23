**Artikel vertaald van het Frans naar het Nederlands met gpt-6.1-sol.**

# Babel Fish AI - Extensie voor spraaktranscriptie en vertaling met AI

<img src="images/icon128.png" alt="Babel Fish AI-pictogram" width="128" height="128">

**Officiële website: [babelfishai.jls42.org](https://babelfishai.jls42.org/)**

[🇸🇦 العربية](README-ar.md) | [🇩🇪 Deutsch](README-de.md) | [🇺🇸 English](README-en.md) | [🇪🇸 Español](README-es.md) | [🇮🇳 हिन्दी](README-hi.md) | [🇮🇹 Italiano](README-it.md) | [🇯🇵 日本語](README-ja.md) | [🇰🇷 한국어](README-ko.md) | [🇳🇱 Nederlands](README-nl.md) | [🇵🇱 Polski](README-pl.md) | [🇵🇹 Português](README-pt.md) | [🇷🇴 Română](README-ro.md) | [🇸🇪 Svenska](README-sv.md) | [🇨🇳 中文](README-zh.md)

**Om de extensie te gebruiken, hebt u een API-sleutel van een van de ondersteunde providers nodig:**

|                             Provider                             | Een API-sleutel verkrijgen                                                                        |
| :--------------------------------------------------------------: | :------------------------------------------------------------------------------------------------ |
| <img src="images/mistral-logo.png" alt="Mistral AI" height="30"> | **Mistral AI**: [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)               |
|   <img src="images/openai-logo.png" alt="OpenAI" height="30">    | **OpenAI**: [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys) |
|   <img src="images/gemini-logo.png" alt="Gemini" height="30">    | **Gemini (Google)**: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)            |
|                                🚅                                | **Custom/LiteLLM**: Om uw eigen API-endpoints te gebruiken                                          |

Babel Fish AI is een innovatieve browserextensie die krachtige spraaktranscriptie biedt met ondersteuning voor meerdere providers. Zet uw stem met opmerkelijke nauwkeurigheid om in tekst dankzij de transcriptie-API's van Mistral AI (Voxtral), OpenAI (gpt-transcribe) of Gemini (Gemini Transcribe 1), en profiteer desgewenst van automatische vertaling in realtime. U kunt Babel Fish AI uitsluitend voor transcriptie gebruiken of de vertaling direct inschakelen wanneer u die nodig hebt.

[![CodeFactor](https://www.codefactor.io/repository/github/jls42/babelfishai/badge)](https://www.codefactor.io/repository/github/jls42/babelfishai) [![Codacy-badge](https://app.codacy.com/project/badge/Grade/59bfe4cd13444ee1b4cffa58300dd043)](https://app.codacy.com/gh/jls42/BabelFishAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)

[![Status van Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Beveiligingsbeoordeling](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Onderhoudbaarheidsbeoordeling](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Kwetsbaarheden](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Code Smells](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Technische schuld](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_index)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Aantal coderegels](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=ncloc)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI)

## 🌟 Functies

- **Geavanceerde spraaktranscriptie**

    - Audio-opname van hoge kwaliteit via de microfoon van uw apparaat.
    - Nauwkeurige transcriptie via de API's van Voxtral (Mistral AI), gpt-transcribe (OpenAI) of Gemini Transcribe 1 (Google).
    - Ondersteuning voor meerdere providers: kies vrij tussen Mistral AI, OpenAI, Gemini of een aangepast endpoint.
    - Meertalige ondersteuning voor spraakherkenning en tekstweergave, waarmee u spraakinvoer in verschillende talen kunt transcriberen en de resultaten (transcriptie en vertaling, indien ingeschakeld) in de taal van uw keuze kunt weergeven.
    - Automatische invoeging van tekst in het actieve veld of weergave in een speciaal dialoogvenster.

- **Intelligente vertaling en herformulering**

    - Directe vertaling van transcripties naar verschillende talen, naar behoefte in te schakelen.
    - Herformulering van tekst om de stijl en duidelijkheid te verbeteren.
    - Gebruik van een geavanceerd AI-model om een vertaling te garanderen die trouw blijft aan de oorspronkelijke betekenis.
    - Vrije keuze om uitsluitend transcriptie te gebruiken of transcriptie en vertaling te combineren.

- **Krachtig contextmenu**

    - Optie "Selectie herformuleren" om uw geselecteerde teksten direct te verbeteren.
    - Optie "Selectie vertalen" met een submenu met alle beschikbare talen.
    - Optie "Spelling corrigeren" om fouten in spelling, grammatica en interpunctie te corrigeren.
    - Directe vervanging van de geselecteerde tekst door de vertaalde, geherformuleerde of gecorrigeerde versie.
    - Naadloze integratie in de eigen gebruikersinterface van de browser.

- **Intuïtieve en aanpasbare gebruikersinterface**

    - Flexibele weergavemodus: actief invoerveld of zwevend dialoogvenster.
    - Instelbare statusbanner met keuze uit kleuren, dekking en weergaveduur.
    - Sneltoets (Ctrl+Shift+1 of ⌘+Shift+1 op Mac) om de opname te starten/stoppen.
    - In Firefox een « sneltoets met voorrang » voor websites waarvan de pagina-editor de toetsencombinatie onderschept (ChatGPT, Notion…): actief vanaf de installatie, uit te schakelen via de opties (zie [PRIVACY.md](PRIVACY.md)).
    - Optie "Openhouden" om de weergaveduur van de resultaten te bepalen.
    - Aangepast pictogram met een microfoon en het getal "42" voor directe herkenning.

- **Geavanceerde opties**
    - Ondersteuning voor meerdere providers: Mistral AI, OpenAI, Gemini en Custom/LiteLLM voor maximale flexibiliteit.
    - Mogelijkheid om de transcriptie- en vertaalmodellen per provider aan te passen.
    - Beschikbare OpenAI-modellen: **GPT-6 Luna** (standaard, zonder nadenken om snel te antwoorden), **GPT-6.1 Terra** en **GPT-6.2 Sol** (minder nadenken), en GPT-5.4 mini. Transcriptie: **gpt-transcribe**.
    - Beschikbare Mistral-modellen: Mistral Small (standaard), Mistral Large (minder nadenken) en **Ministral 3 (3B/8B/14B)**. Transcriptie: Voxtral Mini. Antwoorden van redenerende Mistral-modellen (denkblokken) worden ondersteund.
    - Beschikbare Gemini-modellen: **Gemini 3.5 Flash-Lite** (standaard, het snelste en goedkoopste), **Gemini Helium** en **Gemini 3.8 Flash** (minder nadenken). Transcriptie: **Gemini Transcribe 1**, via de Interactions-API van Google, zonder dictaten op te slaan in de geschiedenis van deze API (`store: false`, zie [docs/providers/gemini.md](docs/providers/gemini.md)).
    - Instellingen die een model gebruiken dat uit de lijst is verwijderd, worden bij de update automatisch gewijzigd. Modellen die door hun leverancier zijn stopgezet: gpt-4o, gpt-4o-mini, gpt-4.1, gpt-4.1-mini (stopgezet op 14-01-2027), gpt-5.4-nano (01-04-2027) en gpt-4.1-nano (23-10-2026) worden vervangen door gpt-6-luna; whisper-1, gpt-4o-transcribe en gpt-4o-mini-transcribe (26-02-2027) door gpt-transcribe; Codestral (31-12-2026) door Mistral Small en Mistral Medium (30-04-2027) door Mistral Large. Modellen die door een nieuwer en goedkoper model worden vervangen: GPT-5.6 Luna, Terra en Sol worden vervangen door gpt-6-luna, gpt-6.1-terra en gpt-6.2-sol, GPT-5.4 door gpt-6.2-sol, en Gemini 3.5 Transcribe door Gemini Transcribe 1; als u ze handmatig aan uw aangepaste modellen toevoegt, blijven ze bruikbaar. De modellen van de provider Custom/LiteLLM veranderen niet.
    - Afzonderlijke keuze van de provider voor transcriptie en vertaling/herformulering.
    - Compatibiliteit met LiteLLM Proxy via de provider Custom om verbinding te maken met alternatieve modellen.
    - Volledig beheer van internationalisatie dankzij taalbestanden (\_locales), met een interface en spraakondersteuning in meerdere talen.

## 🌐 Ondersteunde talen

Hieronder vindt u de lijst met talen die Babel Fish AI ondersteunt, met links naar demonstratievideo's:

- [Arabisch](https://www.youtube.com/watch?v=onzOGx7nbUE)
- [Duits](https://www.youtube.com/watch?v=G1QVF1NTQYE)
- [Engels](https://www.youtube.com/watch?v=QC8WiIszn3Q)
- [Spaans](https://www.youtube.com/watch?v=nA93pis4vDQ)
- [Frans](https://www.youtube.com/watch?v=ITNFjx7Mgo4)
- [Hindi](https://www.youtube.com/watch?v=FMEYdwCqoPg)
- [Italiaans](https://www.youtube.com/watch?v=QgYZt8myods)
- [Japans](https://www.youtube.com/watch?v=noHEJCnocH8)
- [Koreaans](https://www.youtube.com/watch?v=YrYN75YSH3w)
- [Nederlands](https://www.youtube.com/watch?v=OnAZHzbd2NQ)
- [Pools](https://www.youtube.com/watch?v=E5AVNjZYOxM)
- [Portugees](https://www.youtube.com/watch?v=st0XwCV1tvo)
- [Roemeens](https://www.youtube.com/watch?v=H2IMpU5_Hew)
- [Zweeds](https://www.youtube.com/watch?v=HMMzGyW8000)
- [Chinees](https://www.youtube.com/watch?v=OJe6oVA_Y0s)

## 🚀 Installatie

### Chrome

1.  **Downloaden en installeren:**

    - Kloon deze repository vanuit GitHub of download de map van de extensie handmatig.
    - **Of installeer de extensie rechtstreeks vanuit de [Chrome Web Store](https://chromewebstore.google.com/detail/babelfishai-by-jls42org/aahodplbenfmijbeahnhoklpdnmfdmbk)**
    - Open Chrome en ga naar `chrome://extensions/`.
    - Schakel rechtsboven de « Ontwikkelaarsmodus » in.
    - Klik op « Uitgepakte extensie laden » en selecteer de map van Babel Fish AI.

2.  **Controle:**
    - Controleer of de extensie met het aangepaste pictogram in de werkbalk van de browser verschijnt.

### Firefox

1.  **Downloaden en installeren:**

    - **Firefox 140 of hoger** (computer) is vereist vanaf versie 1.2.0. Tijdens de installatie en bij de update naar versie 1.2.0 toont Firefox welke gegevens de extensie verstuurt naar de provider die u instelt: uw stem, de geselecteerde of gedicteerde tekst en uw API-sleutel (zie [PRIVACY.md](PRIVACY.md)).
    - **Installeer de extensie rechtstreeks vanuit [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/babelfishai-by-jls42-org/)**
    - Of voor handmatige installatie: kloon deze repository vanuit GitHub en voer vervolgens `./scripts/build.sh firefox` uit, waarmee `dist/firefox/` wordt voorbereid met het Firefox-manifest hernoemd naar `manifest.json`.
    - Open Firefox en ga naar `about:debugging#/runtime/this-firefox` (en niet naar « Add-on installeren via bestand » in `about:addons`, dat is voorbehouden aan ondertekende extensies).
    - Klik op « Tijdelijke add-on laden... ».
    - Selecteer het bestand `dist/firefox/manifest.json`.

2.  **Controle:**
    - Controleer of de extensie met het aangepaste pictogram in de werkbalk van Firefox verschijnt.

## ⚙️ Configuratie

1.  **Configuratie van de AI-provider:**

    - Klik op het pictogram van de extensie om de opties te openen.
    - Selecteer uw provider in het keuzemenu (Mistral AI, OpenAI, Gemini of Custom/LiteLLM).
    - Voer uw API-sleutel in:
        - **Mistral AI**: beschikbaar op [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)
        - **OpenAI**: beschikbaar op [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys)
        - **Gemini**: beschikbaar op [aistudio.google.com/apikey](https://aistudio.google.com/apikey). Gebruik bij voorkeur een sleutel van een project waarvoor facturering is ingeschakeld: met een gratis sleutel kan Google, als u zich buiten de Europese Economische Ruimte, Zwitserland en het Verenigd Koninkrijk bevindt, uw dictaten en de verzonden teksten gebruiken om zijn producten te verbeteren, waarbij menselijke beoordeling mogelijk is; verstuur hiermee geen persoonlijke, gevoelige of vertrouwelijke informatie. Beperk de sleutel tot de Gemini-API (de standaardinstelling voor nieuwe sleutels), nooit tot websites: in Chrome worden de verzoeken verstuurd vanuit de pagina waarop u dicteert.
    - Activeer de provider met de schakelaar naast het keuzemenu.

2.  **Opties aanpassen:**

    - Kies de weergavemodus (actief veld of dialoogvenster).
    - Stel de kleur, dekking en weergaveduur van de statusbanner in.
    - Selecteer de talen voor transcriptie (spraakinvoer) en tekstweergave.
    - Schakel de vertaalfunctie naar behoefte in of uit.

3.  **(Optioneel) Geavanceerde configuratie van modellen:**

    - Klik in de opties van elke provider op "Modelconfiguratie" om de gebruikte modellen aan te passen.
    - U kunt aangepaste modellen toevoegen voor transcriptie en vertaling/herformulering.
    - Als meerdere providers zijn geactiveerd, kunt u voor elke dienst (transcriptie en vertaling) kiezen welke u wilt gebruiken.

4.  **Meerdere gesynchroniseerde apparaten:**
    - Werk de extensie op al uw apparaten bij. Een versie ouder dan 1.2.0 kent Gemini niet: als Gemini is geselecteerd, gebruikt deze een eerdere provider die u hebt geactiveerd, of wordt er niets verstuurd.
    - Als een nieuwere versie van de extensie een provider heeft opgeslagen die uw versie nog niet kent, meldt de optiepagina dit in het gedeelte « Providers uit een nieuwere versie », met een knop om de instellingen van die provider op al uw apparaten te wissen.
    - Als de browser weigert uw opties op te slaan (bijvoorbeeld omdat een waarde te lang is), toont de pagina de fout in plaats van « Opties opgeslagen! » en wordt er niets opgeslagen.

## 🚀 Gebruik met LiteLLM Proxy of aangepaste endpoints

Babel Fish AI is compatibel met [LiteLLM Proxy](https://litellm.ai/) en andere API-proxy's die compatibel zijn met OpenAI, zodat u alternatieve taalmodellen kunt gebruiken.

### Configuratie

1.  **Installeer en configureer uw proxy:** Volg de instructies van de dienst die u gebruikt (LiteLLM, enz.).
2.  **Configureer de extensie Babel Fish AI:**
    - Selecteer in de opties van de extensie de provider **Custom/LiteLLM** in het keuzemenu.
    - Voer uw API-sleutel in (indien nodig).
    - Stel de URL's van de API's in:
        - **Transcriptie-URL**: bijvoorbeeld `http://localhost:4000/v1/audio/transcriptions`
        - **Chat-URL**: bijvoorbeeld `http://localhost:4000/v1/chat/completions`
    - Activeer de provider met de schakelaar.
    - Vink de optie **"NoLog"** aan als u het loggen van verzoeken door LiteLLM wilt uitschakelen.

**Belangrijk:** De optie "NoLog" is **uitsluitend** beschikbaar bij de provider Custom/LiteLLM. Deze is niet compatibel met de officiële API's van OpenAI, Mistral AI of Gemini.

## 🛠️ Technische werking

### Architectuur van de extensie

De extensie bestaat uit meerdere JavaScript-bestanden die met elkaar samenwerken:

#### Belangrijkste bestanden

- **`manifest.json`:** Het belangrijkste configuratiebestand van de extensie. Het definieert de machtigingen, scripts, toegankelijke bronnen, enz. Het gebruikt versie 3 van het manifest en declareert de machtigingen `activeTab`, `storage`, `commands`, `scripting` en `contextMenus`.
- **`background.js`:** De service worker die op de achtergrond wordt uitgevoerd. Deze beheert gebeurtenissen (klikken op het pictogram, sneltoetsen, contextmenu), injecteert indien nodig `content script` en communiceert met `content script`.
- **`content.js`:** Het hoofdscript dat in webpagina's wordt geïnjecteerd. Het coördineert de verschillende hulpmodules en beheert de algemene werking van de extensie.
- **`src/constants.js`:** Definieert constanten voor de configuratie, toestanden, acties, enz.

#### Hulpmodules

De extensie gebruikt een modulaire architectuur met meerdere gespecialiseerde hulpbestanden:

##### Beheer van providers en API's

- **`src/utils/providers.js`:** Register van AI-providers (Mistral AI, OpenAI, Gemini, Custom/LiteLLM) met hun standaardconfiguraties, modellen en URL's.
- **`src/utils/provider-store.js`:** Leest de instellingen van providers uit de opslag en controleert of een API-sleutel alleen naar de adressen van de bijbehorende provider wordt verstuurd.
- **`src/utils/provider-adapters.js`:** Formaten van de API's van providers: authenticatie, inhoud van verzoeken, uitlezen van antwoorden en fouten.
- **`src/utils/api-utils.js`:** Functies voor interactie met externe API's, het bepalen van de configuratie voor meerdere providers en audiotranscriptie.
- **`src/utils/text-processing.js`:** Functies voor tekstverwerking: vertaling, herformulering, spellingcorrectie.

##### Gebruikersinterface en interactie

- **`src/utils/ui.js`:** Algemene hulpfuncties voor de gebruikersinterface.
- **`src/utils/banner-utils.js`:** Beheert de statusbanner, de bedieningselementen ervan en de taalselectie.
- **`src/utils/focus-utils.js`:** Beheert het opslaan en herstellen van de focus en de tekstselectie.
- **`src/utils/transcription-display.js`:** Beheert de weergave van transcriptieresultaten.
- **`src/utils/error-utils.js`:** Beheert de weergave en afhandeling van fouten.
- **`src/styles/content.css`:** CSS-stijlen voor de gebruikersinterface die in webpagina's wordt geïnjecteerd.

##### Opname en gebeurtenissen

- **`src/utils/recording-utils.js`:** Beheert audio-opname via de microfoon en de verwerking van audiogegevens.
- **`src/utils/event-handlers.js`:** Bevat de gebeurtenishandlers voor gebruikersinteracties.

##### Internationalisatie en talen

- **`src/utils/languages.js`:** Definieert de talen die de extensie ondersteunt.
- **`src/utils/languages-shared.js`:** Definieert de lijst met ondersteunde talen voor de context van de webpagina.
- **`src/utils/languages-data.js`:** Definieert de lijst met ondersteunde talen voor de service worker.
- **`src/utils/i18n.js`:** Beheert de internationalisatie van de gebruikersinterface.

##### Optiepagina

- **`src/pages/options/`:** Bevat de bestanden voor de optiepagina van de extensie (HTML, CSS, JavaScript).
### Transcriptie- en vertaalproces

#### Hoofdfunctie voor spraaktranscriptie

1.  **Opname starten:** De gebruiker start de opname door op het pictogram van de extensie te klikken of de sneltoets te gebruiken (Ctrl+Shift+1 of ⌘+Shift+1 op Mac). De `background script` stuurt een bericht naar de `content script` om de opname te starten.
2.  **Audio opnemen:** De `content script` gebruikt de API `navigator.mediaDevices.getUserMedia` om toegang te krijgen tot de microfoon en audio op te nemen via de MediaRecorder-API.
3.  **Transcriptie:** De `content script` gebruikt de functie `transcribeAudio` (`src/utils/api-utils.js`) om de audio naar de transcriptie-API van de ingestelde provider te sturen (Voxtral voor Mistral AI, gpt-transcribe voor OpenAI, Gemini Transcribe 1 voor Gemini). De API retourneert de getranscribeerde tekst.
4.  **Vertaling of herformulering (optioneel):**

- Als de vertaaloptie is ingeschakeld, gebruikt de `content script` de functie `translateText` (`src/utils/text-processing.js`) om de getranscribeerde tekst naar de chat-API van de ingestelde provider te sturen.
- Als de optie voor herformulering is ingeschakeld, wordt de functie `rephraseText` gebruikt om de getranscribeerde tekst te verbeteren.

5.  **Weergave:** De `content script` toont de verwerkte tekst in het actieve element van de pagina (als dit een tekstveld of een bewerkbaar element is) of in een aangepast dialoogvenster.

#### Functionaliteit van het contextmenu

1. **Tekst selecteren:** De gebruiker selecteert tekst op een webpagina.
2. **Contextmenu:** Met een rechtermuisklik worden de volgende opties weergegeven:
    - "Selectie herformuleren" om de stijl en duidelijkheid te verbeteren
    - "Selectie vertalen" met een submenu met de beschikbare talen
    - "Spelling corrigeren" om fouten te corrigeren
3. **Verwerking:** Afhankelijk van de gekozen optie:
    - De tekst wordt verzonden voor herformulering via de functie `rephraseText`
    - De tekst wordt verzonden voor vertaling via de functie `translateText` met de geselecteerde doeltaal
    - De tekst wordt verzonden voor correctie via de functie `correctText`
4. **Weergave:** Het resultaat vervangt de oorspronkelijke selectie in het element waarin de geselecteerde tekst zich bevindt.

### Communicatie

De communicatie tussen de `background script` en de `content script` verloopt via de berichten-API van Chrome (`chrome.runtime.sendMessage` en `chrome.runtime.onMessage`).

### Gegevensopslag

De extensie gebruikt `chrome.storage.sync` om het volgende op te slaan:

- De configuratie van de IA-providers (API-sleutels, geselecteerde modellen, aangepaste URL's). Gemini, toegevoegd in 1.2.0, heeft een eigen opslagsleutel (`extraProvider.gemini`), die door eerdere versies wordt genegeerd.
- De opties van de extensie (weergave, vertaling, bannerkleuren, enz.).
- De taalvoorkeuren voor vertalingen.

Deze gegevens worden lokaal op uw computer opgeslagen, in de opslag van de browserextensie.

### Foutafhandeling

Mogelijke fouten (ontbrekende API-sleutel, transcriptiefout, enz.) zijn gedefinieerd in het bestand `constants.js`. De functies `api-utils.js` en `text-processing.js` handelen mogelijke fouten bij API-aanroepen af met verbeterde meldingen op basis van de HTTP-code. De `content.js` toont foutmeldingen aan de gebruiker via een banner onderaan de pagina.

## 🛡️ Beveiliging en privacy

- **Gegevensbescherming:**
    - De API-sleutel wordt veilig in de browser opgeslagen.
    - De extensie bewaart uw audiogegevens niet; alle verwerking vindt in realtime plaats.
    - De communicatie met de API's verloopt via beveiligde HTTPS-verbindingen.

Raadpleeg ons [Privacybeleid](PRIVACY.md) voor volledige informatie over hoe BabelFishAI met uw gegevens omgaat.

## 🔧 Problemen oplossen

- **Microfoonproblemen:**

    - Controleer de machtigingen voor toegang tot de microfoon in uw browser.
    - Zorg ervoor dat geen andere toepassing de microfoon tegelijkertijd gebruikt.

- **Transcriptie-/vertaalfouten:**
    - Controleer of de API-sleutel geldig en actief is.
    - Zorg voor een stabiele internetverbinding.
    - Raadpleeg de browserconsole voor gedetailleerde logs wanneer er een fout optreedt.

## 🤝 Bijdragen

Bijdragen en suggesties zijn welkom. U kunt als volgt bijdragen:

- Meld bugs via de sectie Issues op GitHub.
- Stel verbeteringen of nieuwe functies voor.
- Dien uw pull requests in.

## 📄 Licentie

Deze extensie wordt verspreid onder de GNU Affero General Public License v3.0 (AGPL-3.0). Raadpleeg het bestand LICENSE voor meer informatie.

## 💝 Ondersteuning

## Als u deze extensie waardeert, kunt u de ontwikkeling ervan steunen met een donatie via [PayPal](https://paypal.me/jls).

Babel Fish AI, met passie en innovatie ontwikkeld door jls42.org, brengt transcriptie en vertaling naar nieuwe horizonten dankzij geavanceerde kunstmatige intelligentie.
