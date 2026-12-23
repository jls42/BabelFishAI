**Artikel översatt från fr till sv med gpt-6.1-sol.**

# Babel Fish AI - Tillägg för taltranskribering och översättning med AI

<img src="images/icon128.png" alt="Babel Fish AI-ikon" width="128" height="128">

**Officiell webbplats: [babelfishai.jls42.org](https://babelfishai.jls42.org/)**

[🇸🇦 العربية](README-ar.md) | [🇩🇪 Deutsch](README-de.md) | [🇺🇸 English](README-en.md) | [🇪🇸 Español](README-es.md) | [🇮🇳 हिन्दी](README-hi.md) | [🇮🇹 Italiano](README-it.md) | [🇯🇵 日本語](README-ja.md) | [🇰🇷 한국어](README-ko.md) | [🇳🇱 Nederlands](README-nl.md) | [🇵🇱 Polski](README-pl.md) | [🇵🇹 Português](README-pt.md) | [🇷🇴 Română](README-ro.md) | [🇸🇪 Svenska](README-sv.md) | [🇨🇳 中文](README-zh.md)

**För att använda tillägget behöver du en API-nyckel från någon av de leverantörer som stöds:**

|                             Leverantör                             | Skaffa en API-nyckel                                                                               |
| :--------------------------------------------------------------: | :------------------------------------------------------------------------------------------------ |
| <img src="images/mistral-logo.png" alt="Mistral AI" height="30"> | **Mistral AI**: [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)               |
|   <img src="images/openai-logo.png" alt="OpenAI" height="30">    | **OpenAI**: [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys) |
|   <img src="images/gemini-logo.png" alt="Gemini" height="30">    | **Gemini (Google)**: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)            |
|                                🚅                                | **Custom/LiteLLM**: För att använda egna API-endpoints                                      |

Babel Fish AI är ett innovativt webbläsartillägg som ger kraftfull taltranskribering med stöd för flera leverantörer. Omvandla ditt tal till text med hög precision tack vare transkriberings-API:erna från Mistral AI (Voxtral), OpenAI (gpt-transcribe) eller Gemini (Gemini Transcribe 1), och aktivera automatisk översättning i realtid om du vill. Du kan använda Babel Fish AI enbart för transkribering eller aktivera översättning direkt efter behov.

[![CodeFactor](https://www.codefactor.io/repository/github/jls42/babelfishai/badge)](https://www.codefactor.io/repository/github/jls42/babelfishai) [![Codacy-märke](https://app.codacy.com/project/badge/Grade/59bfe4cd13444ee1b4cffa58300dd043)](https://app.codacy.com/gh/jls42/BabelFishAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)

[![Status för kvalitetsgrind](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Säkerhetsbetyg](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Betyg för underhållbarhet](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Sårbarheter](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Code Smells](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Teknisk skuld](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_index)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Kodrader](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=ncloc)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI)

## 🌟 Funktioner

- **Avancerad taltranskribering**

    - Ljudinspelning med hög kvalitet via enhetens mikrofon.
    - Exakt transkribering via API:erna Voxtral (Mistral AI), gpt-transcribe (OpenAI) eller Gemini Transcribe 1 (Google).
    - Stöd för flera leverantörer: välj fritt mellan Mistral AI, OpenAI, Gemini eller en anpassad endpoint.
    - Flerspråkigt stöd för taligenkänning och textvisning, så att du kan transkribera tal på olika språk och visa resultaten (transkribering och översättning, om den är aktiverad) på valfritt språk.
    - Automatisk infogning av text i det aktiva fältet eller visning i en särskild dialogruta.

- **Intelligent översättning och omformulering**

    - Omedelbar översättning av transkriberingar till olika språk, som kan aktiveras vid behov.
    - Omformulering av text för att förbättra stil och tydlighet.
    - Användning av en avancerad AI-modell för att säkerställa en översättning som är trogen originalets innebörd.
    - Fritt val mellan att enbart använda transkribering eller att kombinera transkribering och översättning.

- **Kraftfull snabbmeny**

    - Alternativet "Omformulera markeringen" för att omedelbart förbättra markerade texter.
    - Alternativet "Översätt markeringen" med en undermeny för alla tillgängliga språk.
    - Alternativet "Korrigera stavning" för att korrigera stavfel, grammatik och interpunktion.
    - Direkt ersättning av den markerade texten med dess översatta, omformulerade eller korrigerade version.
    - Sömlös integrering i webbläsarens inbyggda användargränssnitt.

- **Intuitivt och anpassningsbart användargränssnitt**

    - Flexibelt visningsläge: aktivt inmatningsfält eller flytande dialogruta.
    - Konfigurerbar statusrad med val av färger, opacitet och visningstid.
    - Kortkommando (Ctrl+Shift+1 eller ⌘+Shift+1 på Mac) för att starta/stoppa inspelningen.
    - I Firefox finns ett ”prioriterat kortkommando” för webbplatser vars sidredigerare fångar upp tangentkombinationen (ChatGPT, Notion…): aktivt från installationen och kan inaktiveras i inställningarna (se [PRIVACY.md](PRIVACY.md)).
    - Alternativet "Behåll öppet" för att styra hur länge resultaten visas.
    - Anpassad ikon med en mikrofon och talet "42" för omedelbar igenkänning.

- **Avancerade alternativ**
    - Stöd för flera leverantörer: Mistral AI, OpenAI, Gemini och Custom/LiteLLM för maximal flexibilitet.
    - Möjlighet att anpassa modellerna för transkribering och översättning för varje leverantör.
    - Tillgängliga OpenAI-modeller: **GPT-6 Luna** (standard, utan resonemang för snabba svar), **GPT-6.1 Terra** och **GPT-6.2 Sol** (reducerat resonemang), samt GPT-5.4 mini. Transkribering: **gpt-transcribe**.
    - Tillgängliga Mistral-modeller: Mistral Small (standard), Mistral Large (reducerat resonemang) och **Ministral 3 (3B/8B/14B)**. Transkribering: Voxtral Mini. Svar från resonerande Mistral-modeller (resonemangsblock) stöds.
    - Tillgängliga Gemini-modeller: **Gemini 3.5 Flash-Lite** (standard, snabbast och billigast), **Gemini Helium** och **Gemini 3.8 Flash** (reducerat resonemang). Transkribering: **Gemini Transcribe 1**, via Googles Interactions-API, utan att spara dikteringar i detta API:s historik (`store: false`, se [docs/providers/gemini.md](docs/providers/gemini.md)).
    - Inställningar som använde en modell som tagits bort från listan ändras automatiskt vid uppdateringen. Modeller som avvecklas av sin leverantör: gpt-4o, gpt-4o-mini, gpt-4.1, gpt-4.1-mini (avvecklas den 2027-01-14), gpt-5.4-nano (2027-04-01) och gpt-4.1-nano (2026-10-23) byts till gpt-6-luna, whisper-1, gpt-4o-transcribe och gpt-4o-mini-transcribe (2027-02-26) till gpt-transcribe, Codestral (2026-12-31) till Mistral Small och Mistral Medium (2027-04-30) till Mistral Large. Modeller som ersätts av en nyare och billigare modell: GPT-5.6 Luna, Terra och Sol byts till gpt-6-luna, gpt-6.1-terra och gpt-6.2-sol, GPT-5.4 till gpt-6.2-sol och Gemini 3.5 Transcribe till Gemini Transcribe 1; om du lägger till dem manuellt bland dina anpassade modeller kan de fortfarande användas. Modeller från leverantören Custom/LiteLLM ändras inte.
    - Separat val av leverantör för transkribering och översättning/omformulering.
    - Kompatibilitet med LiteLLM Proxy via leverantören Custom för att ansluta till alternativa modeller.
    - Fullständig hantering av internationalisering genom språkfilerna (\_locales), som ger ett gränssnitt och talstöd på flera språk.

## 🌐 Språk som stöds

Här är listan över språk som stöds av Babel Fish AI, med länkar till demonstrationsvideor:

- [Arabiska](https://www.youtube.com/watch?v=onzOGx7nbUE)
- [Tyska](https://www.youtube.com/watch?v=G1QVF1NTQYE)
- [Engelska](https://www.youtube.com/watch?v=QC8WiIszn3Q)
- [Spanska](https://www.youtube.com/watch?v=nA93pis4vDQ)
- [Franska](https://www.youtube.com/watch?v=ITNFjx7Mgo4)
- [Hindi](https://www.youtube.com/watch?v=FMEYdwCqoPg)
- [Italienska](https://www.youtube.com/watch?v=QgYZt8myods)
- [Japanska](https://www.youtube.com/watch?v=noHEJCnocH8)
- [Koreanska](https://www.youtube.com/watch?v=YrYN75YSH3w)
- [Nederländska](https://www.youtube.com/watch?v=OnAZHzbd2NQ)
- [Polska](https://www.youtube.com/watch?v=E5AVNjZYOxM)
- [Portugisiska](https://www.youtube.com/watch?v=st0XwCV1tvo)
- [Rumänska](https://www.youtube.com/watch?v=H2IMpU5_Hew)
- [Svenska](https://www.youtube.com/watch?v=HMMzGyW8000)
- [Kinesiska](https://www.youtube.com/watch?v=OJe6oVA_Y0s)

## 🚀 Installation

### Chrome

1.  **Nedladdning och installation:**

    - Klona detta repository från GitHub eller ladda ned tilläggets mapp manuellt.
    - **Eller installera tillägget direkt från [Chrome Web Store](https://chromewebstore.google.com/detail/babelfishai-by-jls42org/aahodplbenfmijbeahnhoklpdnmfdmbk)**
    - Öppna Chrome och gå till `chrome://extensions/`.
    - Aktivera ”Utvecklarläge” uppe till höger.
    - Klicka på ”Läs in okomprimerat tillägg” och välj mappen för Babel Fish AI.

2.  **Kontroll:**
    - Kontrollera att tillägget visas i webbläsarens verktygsfält med den anpassade ikonen.

### Firefox

1.  **Nedladdning och installation:**

    - **Firefox 140 eller senare** (dator) krävs sedan version 1.2.0. Vid installation och vid uppdatering till 1.2.0 visar Firefox vilka uppgifter tillägget skickar till den leverantör du konfigurerar: din röst, markerad eller dikterad text och din API-nyckel (se [PRIVACY.md](PRIVACY.md)).
    - **Installera tillägget direkt från [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/babelfishai-by-jls42-org/)**
    - Eller för manuell installation: klona detta repository från GitHub och kör sedan `./scripts/build.sh firefox`, som förbereder `dist/firefox/` med Firefox-manifestet omdöpt till `manifest.json`.
    - Öppna Firefox och gå till `about:debugging#/runtime/this-firefox` (inte ”Installera tillägg från fil” i `about:addons`, som är avsett för signerade tillägg).
    - Klicka på ”Läs in tillfälligt tillägg...”.
    - Välj filen `dist/firefox/manifest.json`.

2.  **Kontroll:**
    - Kontrollera att tillägget visas i Firefox verktygsfält med den anpassade ikonen.

## ⚙️ Konfiguration

1.  **Konfiguration av AI-leverantör:**

    - Klicka på tilläggets ikon för att öppna inställningarna.
    - Välj din leverantör i rullgardinsmenyn (Mistral AI, OpenAI, Gemini eller Custom/LiteLLM).
    - Ange din API-nyckel:
        - **Mistral AI**: finns på [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)
        - **OpenAI**: finns på [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys)
        - **Gemini**: finns på [aistudio.google.com/apikey](https://aistudio.google.com/apikey). Välj helst en nyckel från ett projekt med fakturering: med en kostnadsfri nyckel kan Google, om du befinner dig utanför Europeiska ekonomiska samarbetsområdet, Schweiz och Storbritannien, använda dina dikteringar och inskickade texter för att förbättra sina produkter, med eventuell mänsklig granskning; skicka ingen personlig, känslig eller konfidentiell information dit. Begränsa nyckeln till Gemini-API:et (standardinställningen för nya nycklar), aldrig till webbplatser: i Chrome skickas förfrågningarna från sidan där du dikterar.
    - Aktivera leverantören med reglaget bredvid rullgardinsmenyn.

2.  **Anpassning av alternativ:**

    - Välj visningsläge (aktivt fält eller dialogruta).
    - Konfigurera statusradens färg, opacitet och visningstid.
    - Välj språk för transkribering (talinmatning) och för textvisning.
    - Aktivera eller inaktivera översättningsfunktionen efter behov.

3.  **(Valfritt) Avancerad modellkonfiguration:**

    - Klicka på "Modellkonfiguration" i varje leverantörs inställningar för att anpassa modellerna som används.
    - Du kan lägga till anpassade modeller för transkribering och översättning/omformulering.
    - Om flera leverantörer är aktiverade kan du välja vilken som ska användas för varje tjänst (transkribering och översättning).

4.  **Flera synkroniserade enheter:**
    - Uppdatera tillägget på alla dina enheter. En version äldre än 1.2.0 känner inte till Gemini: om Gemini är valt använder den en äldre leverantör som du har aktiverat, eller skickar ingenting.
    - Om en nyare version av tillägget har sparat en leverantör som din version ännu inte känner till, visar inställningssidan detta i avsnittet ”Leverantörer från en nyare version”, med en knapp för att radera leverantörens inställningar från alla dina enheter.
    - Om webbläsaren vägrar att spara dina inställningar (till exempel ett för långt värde), visar sidan felet i stället för ”Inställningarna har sparats!” och sparar ingenting.

## 🚀 Användning med LiteLLM Proxy eller anpassade endpoints

Babel Fish AI är kompatibelt med [LiteLLM Proxy](https://litellm.ai/) och andra OpenAI-kompatibla API-proxyer, vilket gör det möjligt att använda alternativa språkmodeller.

### Konfiguration

1.  **Installera och konfigurera din proxy:** Följ instruktionerna för tjänsten du använder (LiteLLM osv.).
2.  **Konfigurera tillägget Babel Fish AI:**
    - Välj leverantören **Custom/LiteLLM** i rullgardinsmenyn i tilläggets inställningar.
    - Ange din API-nyckel (om det behövs).
    - Konfigurera API:ernas URL:er:
        - **URL för transkribering**: till exempel `http://localhost:4000/v1/audio/transcriptions`
        - **URL för chatt**: till exempel `http://localhost:4000/v1/chat/completions`
    - Aktivera leverantören med reglaget.
    - Markera alternativet **"NoLog"** om du vill inaktivera LiteLLM:s loggning av förfrågningar.

**Viktigt:** Alternativet "NoLog" är **endast** tillgängligt för leverantören Custom/LiteLLM. Det är inte kompatibelt med de officiella API:erna från OpenAI, Mistral AI eller Gemini.

## 🛠️ Teknisk funktion

### Tilläggets arkitektur

Tillägget består av flera JavaScript-filer som samverkar:

#### Huvudfiler

- **`manifest.json`:** Tilläggets huvudsakliga konfigurationsfil. Den definierar behörigheter, skript, tillgängliga resurser osv. Den använder manifestversion 3 och deklarerar behörigheterna `activeTab`, `storage`, `commands`, `scripting` och `contextMenus`.
- **`background.js`:** Den service worker som körs i bakgrunden. Den hanterar händelser (klick på ikonen, kortkommandon, snabbmeny), injicerar `content script` vid behov och kommunicerar med `content script`.
- **`content.js`:** Huvudskriptet som injiceras på webbsidor. Det samordnar de olika hjälpmodulerna och hanterar tilläggets övergripande flöde.
- **`src/constants.js`:** Definierar konstanter för konfiguration, tillstånd, åtgärder osv.

#### Hjälpmoduler

Tillägget använder en modulär arkitektur med flera specialiserade hjälpfiler:

##### Hantering av leverantörer och API:er

- **`src/utils/providers.js`:** Register över AI-leverantörer (Mistral AI, OpenAI, Gemini, Custom/LiteLLM) med deras standardkonfigurationer, modeller och URL:er.
- **`src/utils/provider-store.js`:** Läser leverantörernas inställningar från lagringen och kontrollerar att en API-nyckel endast skickas till den egna leverantörens adresser.
- **`src/utils/provider-adapters.js`:** Leverantörernas API-format: autentisering, förfrågningsinnehåll samt läsning av svar och fel.
- **`src/utils/api-utils.js`:** Funktioner för interaktion med externa API:er, fastställande av konfiguration för flera leverantörer och ljudtranskribering.
- **`src/utils/text-processing.js`:** Funktioner för textbearbetning: översättning, omformulering, stavningskorrigering.

##### Användargränssnitt och interaktion

- **`src/utils/ui.js`:** Allmänna hjälpfunktioner för användargränssnittet.
- **`src/utils/banner-utils.js`:** Hanterar statusfältet, dess kontroller och språkvalet.
- **`src/utils/focus-utils.js`:** Hanterar sparande och återställning av fokus och textmarkering.
- **`src/utils/transcription-display.js`:** Hanterar visningen av transkriberingsresultat.
- **`src/utils/error-utils.js`:** Hanterar visning och behandling av fel.
- **`src/styles/content.css`:** CSS-stilar för användargränssnittet som injiceras på webbsidor.

##### Inspelning och händelser

- **`src/utils/recording-utils.js`:** Hanterar ljudinspelning via mikrofonen och bearbetning av ljuddata.
- **`src/utils/event-handlers.js`:** Innehåller händelsehanterare för användarinteraktioner.

##### Internationalisering och språk

- **`src/utils/languages.js`:** Definierar de språk som tillägget stöder.
- **`src/utils/languages-shared.js`:** Definierar listan över språk som stöds i webbsidans kontext.
- **`src/utils/languages-data.js`:** Definierar listan över språk som stöds för service worker.
- **`src/utils/i18n.js`:** Hanterar internationalisering av användargränssnittet.

##### Inställningssida

- **`src/pages/options/`:** Innehåller filerna för tilläggets inställningssida (HTML, CSS, JavaScript).
### Process för transkribering och översättning

#### Huvudfunktion för taltranskribering

1.  **Start av inspelningen:** Användaren startar inspelningen genom att klicka på tilläggets ikon eller använda tangentbordsgenvägen (Ctrl+Shift+1 eller ⌘+Shift+1 på Mac). `background script` skickar ett meddelande till `content script` för att starta inspelningen.
2.  **Ljudinspelning:** `content script` använder API:et `navigator.mediaDevices.getUserMedia` för att komma åt mikrofonen och spela in ljud via MediaRecorder-API:et.
3.  **Transkribering:** `content script` använder funktionen `transcribeAudio` (`src/utils/api-utils.js`) för att skicka ljudet till den konfigurerade providerns API för transkribering (Voxtral för Mistral AI, gpt-transcribe för OpenAI, Gemini Transcribe 1 för Gemini). API:et returnerar den transkriberade texten.
4.  **Översättning eller omformulering (valfritt):**

- Om översättningsalternativet är aktiverat använder `content script` funktionen `translateText` (`src/utils/text-processing.js`) för att skicka den transkriberade texten till den konfigurerade providerns chatt-API.
- Om omformuleringsalternativet är aktiverat används funktionen `rephraseText` för att förbättra den transkriberade texten.

5.  **Visning:** `content script` visar den bearbetade texten antingen i sidans aktiva element (om det är ett textfält eller ett redigerbart element) eller i en anpassad dialogruta.

#### Snabbmenyfunktion

1. **Textmarkering:** Användaren markerar text på en webbsida.
2. **Snabbmeny:** Ett högerklick visar alternativen:
    - "Omformulera markeringen" för att förbättra stil och tydlighet
    - "Översätt markeringen" med en undermeny över tillgängliga språk
    - "Rätta stavningen" för att rätta stavfel
3. **Bearbetning:** Beroende på valt alternativ:
    - Texten skickas för omformulering via funktionen `rephraseText`
    - Texten skickas för översättning via funktionen `translateText` med det valda målspråket
    - Texten skickas för rättning via funktionen `correctText`
4. **Visning:** Resultatet ersätter den ursprungliga markeringen i elementet där den markerade texten finns.

### Kommunikation

Kommunikationen mellan `background script` och `content script` sker via Chromes meddelande-API (`chrome.runtime.sendMessage` och `chrome.runtime.onMessage`).

### Datalagring

Tillägget använder `chrome.storage.sync` för att lagra:

- Konfigurationen för IA-providers (API-nycklar, valda modeller, anpassade URL:er). Gemini, som lades till i 1.2.0, har en egen lagringsnyckel (`extraProvider.gemini`), som ignoreras av tidigare versioner.
- Tilläggets inställningar (visning, översättning, bannerns färger osv.).
- Språkinställningarna för översättning.

Dessa uppgifter lagras lokalt på din dator, i webbläsartilläggets lagringsutrymme.

### Felhantering

Möjliga fel (saknad API-nyckel, transkriberingsfel osv.) definieras i filen `constants.js`. Funktionerna `api-utils.js` och `text-processing.js` hanterar potentiella fel vid API-anrop med förbättrade meddelanden utifrån HTTP-koden. `content.js` visar felmeddelanden för användaren via en banner längst ned på sidan.

## 🛡️ Säkerhet och integritet

- **Dataskydd:**
    - API-nyckeln lagras säkert i webbläsaren.
    - Tillägget sparar inte dina ljuddata; all bearbetning sker i realtid.
    - Kommunikationen med API:erna sker via säkra HTTPS-anslutningar.

För fullständig information om hur BabelFishAI hanterar dina uppgifter, se vår [Integritetspolicy](PRIVACY.md).

## 🔧 Felsökning

- **Mikrofonproblem:**

    - Kontrollera behörigheterna för mikrofonåtkomst i din webbläsare.
    - Se till att ingen annan applikation använder mikrofonen samtidigt.

- **Fel vid transkribering/översättning:**
    - Kontrollera att API-nyckeln är giltig och aktiv.
    - Se till att du har en stabil internetanslutning.
    - Se webbläsarens konsol för detaljerade loggar vid fel.

## 🤝 Bidrag

Bidrag och förslag är välkomna. Så här bidrar du:

- Rapportera buggar via avsnittet Issues på GitHub.
- Föreslå förbättringar eller nya funktioner.
- Skicka in dina pull requests.

## 📄 Licens

Det här tillägget distribueras under licensen GNU Affero General Public License v3.0 (AGPL-3.0). Se filen LICENSE för mer information.

## 💝 Stöd

## Om du uppskattar det här tillägget kan du stödja utvecklingen genom att donera via [PayPal](https://paypal.me/jls).

Babel Fish AI är utvecklat av jls42.org med passion och innovation och tar transkribering och översättning till nya horisonter med hjälp av banbrytande artificiell intelligens.
