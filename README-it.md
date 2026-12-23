**Articolo tradotto dal francese all’italiano con gpt-6.1-sol.**

# Babel Fish AI - Estensione di Trascrizione Vocale e Traduzione con IA

<img src="images/icon128.png" alt="Icona di Babel Fish AI" width="128" height="128">

**Sito ufficiale: [babelfishai.jls42.org](https://babelfishai.jls42.org/)**

[🇸🇦 العربية](README-ar.md) | [🇩🇪 Deutsch](README-de.md) | [🇺🇸 English](README-en.md) | [🇪🇸 Español](README-es.md) | [🇮🇳 हिन्दी](README-hi.md) | [🇮🇹 Italiano](README-it.md) | [🇯🇵 日本語](README-ja.md) | [🇰🇷 한국어](README-ko.md) | [🇳🇱 Nederlands](README-nl.md) | [🇵🇱 Polski](README-pl.md) | [🇵🇹 Português](README-pt.md) | [🇷🇴 Română](README-ro.md) | [🇸🇪 Svenska](README-sv.md) | [🇨🇳 中文](README-zh.md)

**Per utilizzare l'estensione, avrai bisogno di una chiave API di uno dei provider supportati:**

|                             Provider                             | Ottenere una chiave API                                                                               |
| :--------------------------------------------------------------: | :------------------------------------------------------------------------------------------------ |
| <img src="images/mistral-logo.png" alt="Mistral AI" height="30"> | **Mistral AI**: [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)               |
|   <img src="images/openai-logo.png" alt="OpenAI" height="30">    | **OpenAI**: [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys) |
|   <img src="images/gemini-logo.png" alt="Gemini" height="30">    | **Gemini (Google)**: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)            |
|                                🚅                                | **Custom/LiteLLM**: Per utilizzare i tuoi endpoint API                                      |

Babel Fish AI è un'estensione del browser innovativa progettata per offrire una trascrizione vocale potente con supporto multi-provider. Trasforma la tua voce in testo con una precisione notevole grazie alle API di trascrizione di Mistral AI (Voxtral), OpenAI (gpt-transcribe) o Gemini (Gemini Transcribe 1) e usufruisci, se lo desideri, della traduzione automatica in tempo reale. Puoi utilizzare Babel Fish AI esclusivamente per la trascrizione o attivare la traduzione al volo in base alle tue esigenze.

[![CodeFactor](https://www.codefactor.io/repository/github/jls42/babelfishai/badge)](https://www.codefactor.io/repository/github/jls42/babelfishai) [![Badge Codacy](https://app.codacy.com/project/badge/Grade/59bfe4cd13444ee1b4cffa58300dd043)](https://app.codacy.com/gh/jls42/BabelFishAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)

[![Stato del Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Valutazione della sicurezza](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Valutazione della manutenibilità](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Vulnerabilità](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Code Smells](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Debito tecnico](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_index)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Righe di codice](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=ncloc)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI)

## 🌟 Funzionalità

- **Trascrizione Vocale Avanzata**

    - Acquisizione audio di alta qualità tramite il microfono del tuo dispositivo.
    - Trascrizione precisa tramite le API Voxtral (Mistral AI), gpt-transcribe (OpenAI) o Gemini Transcribe 1 (Google).
    - Supporto multi-provider: scegli liberamente tra Mistral AI, OpenAI, Gemini o un endpoint personalizzato.
    - Supporto multilingue per il riconoscimento vocale e la visualizzazione del testo, che consente di trascrivere contenuti vocali in diverse lingue e visualizzare i risultati (trascrizione e traduzione, se attivata) nella lingua che preferisci.
    - Inserimento automatico del testo nel campo attivo o visualizzazione in una finestra di dialogo dedicata.

- **Traduzione e Riformulazione Intelligenti**

    - Traduzione immediata delle trascrizioni in diverse lingue, da attivare se necessario.
    - Riformulazione del testo per migliorarne lo stile e la chiarezza.
    - Utilizzo di un modello di IA avanzato per garantire una traduzione fedele al significato originale.
    - Libertà di scegliere se utilizzare esclusivamente la trascrizione o combinare trascrizione e traduzione.

- **Menu Contestuale Potente**

    - Opzione "Riformula la selezione" per migliorare all'istante i testi selezionati.
    - Opzione "Traduci la selezione" con un sottomenu di tutte le lingue disponibili.
    - Opzione "Correggi l'ortografia" per correggere gli errori di ortografia, grammatica e punteggiatura.
    - Sostituzione diretta del testo selezionato con la sua versione tradotta, riformulata o corretta.
    - Perfetta integrazione nell'interfaccia utente nativa del browser.

- **Interfaccia Utente Intuitiva e Personalizzabile**

    - Modalità di visualizzazione flessibile: campo di immissione attivo o finestra di dialogo flottante.
    - Barra di stato configurabile con scelta dei colori, dell'opacità e della durata di visualizzazione.
    - Scorciatoia da tastiera (Ctrl+Shift+1 o ⌘+Shift+1 su Mac) per avviare/interrompere la registrazione.
    - Su Firefox, «scorciatoia prioritaria» per i siti il cui editor di pagina intercetta la combinazione (ChatGPT, Notion…): attiva fin dall'installazione, disattivabile dalle opzioni (vedi [PRIVACY.md](PRIVACY.md)).
    - Opzione "Mantieni aperto" per controllare la durata di visualizzazione dei risultati.
    - Icona personalizzata, che integra un microfono e il numero "42", per un riconoscimento immediato.

- **Opzioni Avanzate**
    - Supporto multi-provider: Mistral AI, OpenAI, Gemini e Custom/LiteLLM per la massima flessibilità.
    - Possibilità di personalizzare i modelli di trascrizione e traduzione per ciascun provider.
    - Modelli OpenAI disponibili: **GPT-6 Luna** (predefinito, senza ragionamento per rispondere rapidamente), **GPT-6.1 Terra** e **GPT-6.2 Sol** (ragionamento ridotto), e GPT-5.4 mini. Trascrizione: **gpt-transcribe**.
    - Modelli Mistral disponibili: Mistral Small (predefinito), Mistral Large (ragionamento ridotto) e **Ministral 3 (3B/8B/14B)**. Trascrizione: Voxtral Mini. Sono supportate le risposte dei modelli Mistral che ragionano (blocchi di ragionamento).
    - Modelli Gemini disponibili: **Gemini 3.5 Flash-Lite** (predefinito, il più veloce e il meno costoso), **Gemini Helium** e **Gemini 3.8 Flash** (ragionamento ridotto). Trascrizione: **Gemini Transcribe 1**, tramite l'API Interactions di Google, senza salvare i dettati nella cronologia di questa API (`store: false`, vedi [docs/providers/gemini.md](docs/providers/gemini.md)).
    - Le impostazioni che utilizzavano un modello rimosso dall'elenco cambiano automaticamente durante l'aggiornamento. Modelli dismessi dai rispettivi fornitori: gpt-4o, gpt-4o-mini, gpt-4.1, gpt-4.1-mini (dismissione il 14/01/2027), gpt-5.4-nano (01/04/2027) e gpt-4.1-nano (23/10/2026) passano a gpt-6-luna, whisper-1, gpt-4o-transcribe e gpt-4o-mini-transcribe (26/02/2027) a gpt-transcribe, Codestral (31/12/2026) a Mistral Small e Mistral Medium (30/04/2027) a Mistral Large. Modelli sostituiti da un modello più recente e meno costoso: GPT-5.6 Luna, Terra e Sol passano a gpt-6-luna, gpt-6.1-terra e gpt-6.2-sol, GPT-5.4 a gpt-6.2-sol e Gemini 3.5 Transcribe a Gemini Transcribe 1; se aggiunti manualmente ai tuoi modelli personalizzati, rimangono utilizzabili. I modelli del provider Custom/LiteLLM non cambiano.
    - Selezione indipendente del provider per la trascrizione e la traduzione/riformulazione.
    - Compatibilità con LiteLLM Proxy tramite il provider Custom per connetterti a modelli alternativi.
    - Gestione completa dell'internazionalizzazione grazie ai file di lingua (\_locales), che offrono un'interfaccia e un supporto vocale in più lingue.

## 🌐 Lingue Supportate

Ecco l'elenco delle lingue supportate da Babel Fish AI, con i link ai video dimostrativi:

- [Arabo](https://www.youtube.com/watch?v=onzOGx7nbUE)
- [Tedesco](https://www.youtube.com/watch?v=G1QVF1NTQYE)
- [Inglese](https://www.youtube.com/watch?v=QC8WiIszn3Q)
- [Spagnolo](https://www.youtube.com/watch?v=nA93pis4vDQ)
- [Francese](https://www.youtube.com/watch?v=ITNFjx7Mgo4)
- [Hindi](https://www.youtube.com/watch?v=FMEYdwCqoPg)
- [Italiano](https://www.youtube.com/watch?v=QgYZt8myods)
- [Giapponese](https://www.youtube.com/watch?v=noHEJCnocH8)
- [Coreano](https://www.youtube.com/watch?v=YrYN75YSH3w)
- [Neerlandese](https://www.youtube.com/watch?v=OnAZHzbd2NQ)
- [Polacco](https://www.youtube.com/watch?v=E5AVNjZYOxM)
- [Portoghese](https://www.youtube.com/watch?v=st0XwCV1tvo)
- [Romeno](https://www.youtube.com/watch?v=H2IMpU5_Hew)
- [Svedese](https://www.youtube.com/watch?v=HMMzGyW8000)
- [Cinese](https://www.youtube.com/watch?v=OJe6oVA_Y0s)

## 🚀 Installazione

### Chrome

1.  **Download e Installazione:**

    - Clona questo repository da GitHub o scarica manualmente la cartella dell'estensione.
    - **Oppure installa direttamente l'estensione dal [Chrome Web Store](https://chromewebstore.google.com/detail/babelfishai-by-jls42org/aahodplbenfmijbeahnhoklpdnmfdmbk)**
    - Apri Chrome e accedi a `chrome://extensions/`.
    - Attiva la «Modalità sviluppatore» in alto a destra.
    - Fai clic su «Carica estensione non pacchettizzata» e seleziona la cartella di Babel Fish AI.

2.  **Verifica:**
    - Assicurati che l'estensione compaia nella barra degli strumenti del browser con l'icona personalizzata.

### Firefox

1.  **Download e Installazione:**

    - **Firefox 140 o successivo** (computer) è necessario dalla versione 1.2.0. Durante l'installazione e l'aggiornamento alla versione 1.2.0, Firefox mostra i dati che l'estensione trasmette al provider che configuri: la tua voce, il testo selezionato o dettato e la tua chiave API (vedi [PRIVACY.md](PRIVACY.md)).
    - **Installa direttamente l'estensione da [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/babelfishai-by-jls42-org/)**
    - Oppure, per l'installazione manuale: clona questo repository da GitHub, quindi esegui `./scripts/build.sh firefox`, che prepara `dist/firefox/` con il manifest Firefox rinominato in `manifest.json`.
    - Apri Firefox e accedi a `about:debugging#/runtime/this-firefox` (e non a «Installa componente aggiuntivo da file» in `about:addons`, riservato alle estensioni firmate).
    - Fai clic su «Carica componente aggiuntivo temporaneo...».
    - Seleziona il file `dist/firefox/manifest.json`.

2.  **Verifica:**
    - Assicurati che l'estensione compaia nella barra degli strumenti di Firefox con l'icona personalizzata.

## ⚙️ Configurazione

1.  **Configurazione del Provider IA:**

    - Fai clic sull'icona dell'estensione per accedere alle opzioni.
    - Seleziona il tuo provider nel menu a discesa (Mistral AI, OpenAI, Gemini o Custom/LiteLLM).
    - Inserisci la tua chiave API:
        - **Mistral AI**: disponibile su [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)
        - **OpenAI**: disponibile su [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys)
        - **Gemini**: disponibile su [aistudio.google.com/apikey](https://aistudio.google.com/apikey). Preferisci una chiave di un progetto con fatturazione attiva: con una chiave gratuita, se ti trovi al di fuori dello Spazio economico europeo, della Svizzera e del Regno Unito, Google può utilizzare i tuoi dettati e i testi inviati per migliorare i propri prodotti, con possibile revisione umana; non inviare informazioni personali, sensibili o riservate. Limita la chiave all'API Gemini (impostazione predefinita delle nuove chiavi), mai ai siti web: su Chrome, le richieste partono dalla pagina in cui detti.
    - Attiva il provider con il toggle accanto al menu a discesa.

2.  **Personalizzazione delle Opzioni:**

    - Scegli la modalità di visualizzazione (campo attivo o finestra di dialogo).
    - Configura il colore, l'opacità e la durata di visualizzazione della barra di stato.
    - Seleziona le lingue per la trascrizione (input vocale) e per la visualizzazione del testo.
    - Attiva o disattiva la funzionalità di traduzione in base alle tue esigenze.

3.  **(Facoltativo) Configurazione avanzata dei modelli:**

    - Nelle opzioni di ciascun provider, fai clic su "Configurazione dei modelli" per personalizzare i modelli utilizzati.
    - Puoi aggiungere modelli personalizzati per la trascrizione e la traduzione/riformulazione.
    - Se sono attivi più provider, puoi scegliere quale utilizzare per ciascun servizio (trascrizione e traduzione).

4.  **Più dispositivi sincronizzati:**
    - Aggiorna l'estensione su tutti i tuoi dispositivi. Una versione precedente alla 1.2.0 non riconosce Gemini: se viene scelto Gemini, utilizza un vecchio provider che hai attivato oppure non invia nulla.
    - Se una versione più recente dell'estensione ha salvato un provider che la tua versione non riconosce ancora, la pagina delle opzioni lo segnala nella sezione «Provider di una versione più recente», con un pulsante per cancellarne le impostazioni da tutti i tuoi dispositivi.
    - Se il browser rifiuta di salvare le opzioni (ad esempio per un valore troppo lungo), la pagina mostra l'errore anziché «Opzioni salvate!» e non salva nulla.

## 🚀 Utilizzo con LiteLLM Proxy o Endpoint Personalizzati

Babel Fish AI è compatibile con [LiteLLM Proxy](https://litellm.ai/) e altri proxy API compatibili con OpenAI, consentendo di utilizzare modelli linguistici alternativi.

### Configurazione

1.  **Installa e configura il tuo proxy:** Segui le istruzioni del servizio che utilizzi (LiteLLM, ecc.).
2.  **Configura l'estensione Babel Fish AI:**
    - Nelle opzioni dell'estensione, seleziona il provider **Custom/LiteLLM** nel menu a discesa.
    - Inserisci la tua chiave API (se necessario).
    - Configura gli URL delle API:
        - **URL Trascrizione**: ad esempio `http://localhost:4000/v1/audio/transcriptions`
        - **URL Chat**: ad esempio `http://localhost:4000/v1/chat/completions`
    - Attiva il provider con il toggle.
    - Seleziona l'opzione **"NoLog"** se desideri disattivare la registrazione delle richieste da parte di LiteLLM.

**Importante:** L'opzione "NoLog" è disponibile **solo** nel provider Custom/LiteLLM. Non è compatibile con le API ufficiali di OpenAI, Mistral AI o Gemini.

## 🛠️ Funzionamento Tecnico

### Architettura dell'Estensione

L'estensione è composta da diversi file JavaScript che interagiscono tra loro:

#### File Principali

- **`manifest.json`:** Il file di configurazione principale dell'estensione. Definisce i permessi, gli script, le risorse accessibili, ecc. Utilizza la versione 3 del manifest e dichiara i permessi `activeTab`, `storage`, `commands`, `scripting` e `contextMenus`.
- **`background.js`:** Il service worker che viene eseguito in background. Gestisce gli eventi (clic sull'icona, scorciatoie da tastiera, menu contestuale), inietta il `content script` se necessario e comunica con il `content script`.
- **`content.js`:** Lo script principale che viene iniettato nelle pagine web. Coordina i diversi moduli di utilità e gestisce il flusso globale dell'estensione.
- **`src/constants.js`:** Definisce le costanti per la configurazione, gli stati, le azioni, ecc.

#### Moduli di Utilità

L'estensione utilizza un'architettura modulare con diversi file di utilità specializzati:

##### Gestione dei Provider e delle API

- **`src/utils/providers.js`:** Registro dei provider IA (Mistral AI, OpenAI, Gemini, Custom/LiteLLM) con le relative configurazioni, i modelli e gli URL predefiniti.
- **`src/utils/provider-store.js`:** Lettura delle impostazioni dei provider dai dati archiviati e controllo che una chiave API venga inviata solo agli indirizzi del relativo provider.
- **`src/utils/provider-adapters.js`:** Formati delle API dei provider: autenticazione, corpo delle richieste, lettura delle risposte e degli errori.
- **`src/utils/api-utils.js`:** Funzioni per l'interazione con le API esterne, la risoluzione della configurazione multi-provider e la trascrizione audio.
- **`src/utils/text-processing.js`:** Funzioni di elaborazione del testo: traduzione, riformulazione, correzione ortografica.

##### Interfaccia Utente e Interazione

- **`src/utils/ui.js`:** Funzioni di utilità generali per l'interfaccia utente.
- **`src/utils/banner-utils.js`:** Gestisce il banner di stato, i relativi controlli e il selettore della lingua.
- **`src/utils/focus-utils.js`:** Gestisce il salvataggio e il ripristino del focus e della selezione del testo.
- **`src/utils/transcription-display.js`:** Gestisce la visualizzazione dei risultati della trascrizione.
- **`src/utils/error-utils.js`:** Gestisce la visualizzazione e il trattamento degli errori.
- **`src/styles/content.css`:** Stili CSS per l'interfaccia utente iniettata nelle pagine web.

##### Registrazione ed Eventi

- **`src/utils/recording-utils.js`:** Gestisce la registrazione audio tramite il microfono e l'elaborazione dei dati audio.
- **`src/utils/event-handlers.js`:** Contiene i gestori degli eventi per le interazioni dell'utente.

##### Internazionalizzazione e Lingue

- **`src/utils/languages.js`:** Definisce le lingue supportate dall'estensione.
- **`src/utils/languages-shared.js`:** Definisce l'elenco delle lingue supportate per il contesto della pagina web.
- **`src/utils/languages-data.js`:** Definisce l'elenco delle lingue supportate per il service worker.
- **`src/utils/i18n.js`:** Gestisce l'internazionalizzazione dell'interfaccia utente.

##### Pagina delle Opzioni

- **`src/pages/options/`:** Contiene i file per la pagina delle opzioni dell'estensione (HTML, CSS, JavaScript).
### Processo di trascrizione e traduzione

#### Funzionalità principale di trascrizione vocale

1.  **Avvio della registrazione:** L'utente avvia la registrazione facendo clic sull'icona dell'estensione o utilizzando la scorciatoia da tastiera (Ctrl+Shift+1 o ⌘+Shift+1 su Mac). Il `background script` invia un messaggio al `content script` per avviare la registrazione.
2.  **Acquisizione audio:** Il `content script` utilizza l'API `navigator.mediaDevices.getUserMedia` per accedere al microfono e registrare l'audio tramite l'API MediaRecorder.
3.  **Trascrizione:** Il `content script` utilizza la funzione `transcribeAudio` (`src/utils/api-utils.js`) per inviare l'audio all'API di trascrizione del provider configurato (Voxtral per Mistral AI, gpt-transcribe per OpenAI, Gemini Transcribe 1 per Gemini). L'API restituisce il testo trascritto.
4.  **Traduzione o riformulazione (opzionale):**

- Se l'opzione di traduzione è attivata, il `content script` utilizza la funzione `translateText` (`src/utils/text-processing.js`) per inviare il testo trascritto all'API di chat del provider configurato.
- Se l'opzione di riformulazione è attivata, la funzione `rephraseText` viene utilizzata per migliorare il testo trascritto.

5.  **Visualizzazione:** Il `content script` mostra il testo elaborato nell'elemento attivo della pagina (se è un campo di testo o un elemento modificabile), oppure in una finestra di dialogo personalizzata.

#### Funzionalità del menu contestuale

1. **Selezione del testo:** L'utente seleziona del testo su una pagina web.
2. **Menu contestuale:** Un clic con il tasto destro mostra le opzioni:
    - "Riformula la selezione" per migliorare lo stile e la chiarezza
    - "Traduci la selezione" con un sottomenu delle lingue disponibili
    - "Correggi l'ortografia" per correggere gli errori
3. **Elaborazione:** In base all'opzione scelta:
    - Il testo viene inviato per la riformulazione tramite la funzione `rephraseText`
    - Il testo viene inviato per la traduzione tramite la funzione `translateText` con la lingua di destinazione selezionata
    - Il testo viene inviato per la correzione tramite la funzione `correctText`
4. **Visualizzazione:** Il risultato sostituisce la selezione originale nell'elemento in cui si trova il testo selezionato.

### Comunicazione

La comunicazione tra il `background script` e il `content script` avviene tramite l'API di messaggistica di Chrome (`chrome.runtime.sendMessage` e `chrome.runtime.onMessage`).

### Archiviazione dei dati

L'estensione utilizza `chrome.storage.sync` per memorizzare:

- La configurazione dei provider IA (chiavi API, modelli selezionati, URL personalizzati). Gemini, aggiunto nella versione 1.2.0, ha una propria chiave di archiviazione (`extraProvider.gemini`), che le versioni precedenti ignorano.
- Le opzioni dell'estensione (visualizzazione, traduzione, colori del banner, ecc.).
- Le preferenze linguistiche per la traduzione.

Questi dati sono archiviati localmente sul tuo computer, nello spazio di archiviazione dell'estensione del browser.

### Gestione degli errori

I possibili errori (chiave API mancante, errore di trascrizione, ecc.) sono definiti nel file `constants.js`. Le funzioni `api-utils.js` e `text-processing.js` gestiscono i potenziali errori delle chiamate API con messaggi migliorati in base al codice HTTP. Il `content.js` mostra i messaggi di errore all'utente tramite un banner in fondo alla pagina.

## 🛡️ Sicurezza e privacy

- **Protezione dei dati:**
    - La chiave API è memorizzata in modo sicuro nel browser.
    - L'estensione non conserva i tuoi dati audio; tutte le elaborazioni avvengono in tempo reale.
    - La comunicazione con le API avviene tramite connessioni HTTPS sicure.

Per informazioni complete su come BabelFishAI gestisce i tuoi dati, consulta la nostra [Informativa sulla privacy](PRIVACY.md).

## 🔧 Risoluzione dei problemi

- **Problemi con il microfono:**

    - Verifica le autorizzazioni di accesso al microfono nel browser.
    - Assicurati che nessun'altra applicazione utilizzi il microfono contemporaneamente.

- **Errori di trascrizione/traduzione:**
    - Verifica che la chiave API sia valida e attiva.
    - Assicurati di avere una connessione internet stabile.
    - Consulta la console del browser per ottenere logs dettagliati in caso di errore.

## 🤝 Contributi

I contributi e i suggerimenti sono benvenuti. Per contribuire:

- Segnala i bugs tramite la sezione Issues su GitHub.
- Proponi miglioramenti o nuove funzionalità.
- Invia le tue pull requests.

## 📄 Licenza

Questa estensione è distribuita con licenza GNU Affero General Public License v3.0 (AGPL-3.0). Consulta il file LICENSE per maggiori dettagli.

## 💝 Sostegno

## Se apprezzi questa estensione, puoi sostenerne lo sviluppo facendo una donazione tramite [PayPal](https://paypal.me/jls).

Sviluppato da jls42.org con passione e innovazione, Babel Fish AI porta la trascrizione e la traduzione verso nuovi orizzonti grazie all'intelligenza artificiale all'avanguardia.
