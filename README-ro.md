**Articol tradus din fr în ro cu gpt-6.1-sol.**

# Babel Fish AI - Extensie de transcriere vocală și traducere cu IA

<img src="images/icon128.png" alt="Pictograma Babel Fish AI" width="128" height="128">

**Site oficial: [babelfishai.jls42.org](https://babelfishai.jls42.org/)**

[🇸🇦 العربية](README-ar.md) | [🇩🇪 Deutsch](README-de.md) | [🇺🇸 English](README-en.md) | [🇪🇸 Español](README-es.md) | [🇮🇳 हिन्दी](README-hi.md) | [🇮🇹 Italiano](README-it.md) | [🇯🇵 日本語](README-ja.md) | [🇰🇷 한국어](README-ko.md) | [🇳🇱 Nederlands](README-nl.md) | [🇵🇱 Polski](README-pl.md) | [🇵🇹 Português](README-pt.md) | [🇷🇴 Română](README-ro.md) | [🇸🇪 Svenska](README-sv.md) | [🇨🇳 中文](README-zh.md)

**Pentru a utiliza extensia, veți avea nevoie de o cheie API de la unul dintre providerii acceptați:**

|                             Provider                             | Obținerea unei chei API                                                                            |
| :--------------------------------------------------------------: | :------------------------------------------------------------------------------------------------ |
| <img src="images/mistral-logo.png" alt="Mistral AI" height="30"> | **Mistral AI**: [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)               |
|   <img src="images/openai-logo.png" alt="OpenAI" height="30">    | **OpenAI**: [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys) |
|   <img src="images/gemini-logo.png" alt="Gemini" height="30">    | **Gemini (Google)**: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)            |
|                                🚅                                | **Custom/LiteLLM**: Pentru a utiliza propriile endpoint-uri API                                     |

Babel Fish AI este o extensie de browser inovatoare, concepută pentru a oferi transcriere vocală performantă, cu suport multi-provider. Transformați-vă vocea în text cu o precizie remarcabilă datorită API-urilor de transcriere de la Mistral AI (Voxtral), OpenAI (gpt-transcribe) sau Gemini (Gemini Transcribe 1) și beneficiați opțional de traducere automată în timp real. Puteți utiliza Babel Fish AI exclusiv pentru transcriere sau puteți activa traducerea din mers, în funcție de nevoi.

[![CodeFactor](https://www.codefactor.io/repository/github/jls42/babelfishai/badge)](https://www.codefactor.io/repository/github/jls42/babelfishai) [![Insignă Codacy](https://app.codacy.com/project/badge/Grade/59bfe4cd13444ee1b4cffa58300dd043)](https://app.codacy.com/gh/jls42/BabelFishAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)

[![Starea pragului de calitate](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Evaluarea securității](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Evaluarea mentenabilității](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Vulnerabilități](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Probleme de cod](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Datorie tehnică](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_index)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Linii de cod](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=ncloc)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI)

## 🌟 Funcționalități

- **Transcriere vocală avansată**

    - Captură audio de înaltă calitate prin microfonul dispozitivului.
    - Transcriere precisă prin API-urile Voxtral (Mistral AI), gpt-transcribe (OpenAI) sau Gemini Transcribe 1 (Google).
    - Suport multi-provider: alegeți liber între Mistral AI, OpenAI, Gemini sau un endpoint personalizat.
    - Suport multilingv pentru recunoașterea vocală și afișarea textului, permițând transcrierea înregistrărilor vocale în diferite limbi și afișarea rezultatelor (transcriere și traducere, dacă este activată) în limba dorită.
    - Inserarea automată a textului în câmpul activ sau afișarea într-o casetă de dialog dedicată.

- **Traducere și reformulare inteligente**

    - Traducerea imediată a transcrierilor în diverse limbi, cu activare la nevoie.
    - Reformularea textului pentru îmbunătățirea stilului și a clarității.
    - Utilizarea unui model de IA avansat pentru a garanta o traducere fidelă sensului original.
    - Libertatea de a utiliza exclusiv transcrierea sau de a combina transcrierea cu traducerea.

- **Meniu contextual performant**

    - Opțiunea "Reformulează selecția" pentru îmbunătățirea instantanee a textelor selectate.
    - Opțiunea "Tradu selecția", cu un submeniu care conține toate limbile disponibile.
    - Opțiunea "Corectează ortografia" pentru corectarea greșelilor de ortografie, gramatică și punctuație.
    - Înlocuirea directă a textului selectat cu versiunea sa tradusă, reformulată sau corectată.
    - Integrare perfectă în interfața nativă a browserului.

- **Interfață intuitivă și personalizabilă**

    - Mod de afișare flexibil: câmp de introducere activ sau fereastră de dialog flotantă.
    - Bară de stare configurabilă, cu posibilitatea de a alege culorile, opacitatea și durata afișării.
    - Comandă rapidă de la tastatură (Ctrl+Shift+1 sau ⌘+Shift+1 pe Mac) pentru pornirea/oprirea înregistrării.
    - În Firefox, „comandă rapidă prioritară” pentru site-urile al căror editor de pagină interceptează combinația (ChatGPT, Notion…): activă de la instalare, poate fi dezactivată din opțiuni (consultați [PRIVACY.md](PRIVACY.md)).
    - Opțiunea "Păstrează deschis" pentru a controla durata afișării rezultatelor.
    - Pictogramă personalizată, care integrează un microfon și numărul "42", pentru recunoaștere imediată.

- **Opțiuni avansate**
    - Suport multi-provider: Mistral AI, OpenAI, Gemini și Custom/LiteLLM pentru flexibilitate maximă.
    - Posibilitatea de a personaliza modelele de transcriere și traducere pentru fiecare provider.
    - Modele OpenAI disponibile: **GPT-6 Luna** (implicit, fără raționament pentru răspunsuri rapide), **GPT-6.1 Terra** și **GPT-6.2 Sol** (raționament redus), precum și GPT-5.4 mini. Transcriere: **gpt-transcribe**.
    - Modele Mistral disponibile: Mistral Small (implicit), Mistral Large (raționament redus) și **Ministral 3 (3B/8B/14B)**. Transcriere: Voxtral Mini. Sunt acceptate răspunsurile modelelor Mistral care raționează (blocuri de raționament).
    - Modele Gemini disponibile: **Gemini 3.5 Flash-Lite** (implicit, cel mai rapid și mai ieftin), **Gemini Helium** și **Gemini 3.8 Flash** (raționament redus). Transcriere: **Gemini Transcribe 1**, prin API-ul Interactions de la Google, fără a salva dictările în istoricul acestui API (`store: false`, consultați [docs/providers/gemini.md](docs/providers/gemini.md)).
    - Setările care foloseau un model eliminat din listă se modifică automat la actualizare. Modele retrase de furnizorul lor: gpt-4o, gpt-4o-mini, gpt-4.1, gpt-4.1-mini (retragere la 14/01/2027), gpt-5.4-nano (01/04/2027) și gpt-4.1-nano (23/10/2026) trec la gpt-6-luna, whisper-1, gpt-4o-transcribe și gpt-4o-mini-transcribe (26/02/2027) la gpt-transcribe, Codestral (31/12/2026) la Mistral Small și Mistral Medium (30/04/2027) la Mistral Large. Modele înlocuite cu un model mai nou și mai ieftin: GPT-5.6 Luna, Terra și Sol trec la gpt-6-luna, gpt-6.1-terra și gpt-6.2-sol, GPT-5.4 la gpt-6.2-sol, iar Gemini 3.5 Transcribe la Gemini Transcribe 1; dacă sunt adăugate manual în modelele personalizate, acestea pot fi utilizate în continuare. Modelele providerului Custom/LiteLLM nu se modifică.
    - Selectarea independentă a providerului pentru transcriere și pentru traducere/reformulare.
    - Compatibilitate cu LiteLLM Proxy prin providerul Custom pentru conectarea la modele alternative.
    - Gestionarea completă a internaționalizării prin fișierele de limbă (\_locales), oferind o interfață și suport vocal în mai multe limbi.

## 🌐 Limbi acceptate

Iată lista limbilor acceptate de Babel Fish AI, cu linkuri către videoclipuri demonstrative:

- [Arabă](https://www.youtube.com/watch?v=onzOGx7nbUE)
- [Germană](https://www.youtube.com/watch?v=G1QVF1NTQYE)
- [Engleză](https://www.youtube.com/watch?v=QC8WiIszn3Q)
- [Spaniolă](https://www.youtube.com/watch?v=nA93pis4vDQ)
- [Franceză](https://www.youtube.com/watch?v=ITNFjx7Mgo4)
- [Hindi](https://www.youtube.com/watch?v=FMEYdwCqoPg)
- [Italiană](https://www.youtube.com/watch?v=QgYZt8myods)
- [Japoneză](https://www.youtube.com/watch?v=noHEJCnocH8)
- [Coreeană](https://www.youtube.com/watch?v=YrYN75YSH3w)
- [Neerlandeză](https://www.youtube.com/watch?v=OnAZHzbd2NQ)
- [Poloneză](https://www.youtube.com/watch?v=E5AVNjZYOxM)
- [Portugheză](https://www.youtube.com/watch?v=st0XwCV1tvo)
- [Română](https://www.youtube.com/watch?v=H2IMpU5_Hew)
- [Suedeză](https://www.youtube.com/watch?v=HMMzGyW8000)
- [Chineză](https://www.youtube.com/watch?v=OJe6oVA_Y0s)

## 🚀 Instalare

### Chrome

1.  **Descărcare și instalare:**

    - Clonați acest depozit de pe GitHub sau descărcați manual dosarul extensiei.
    - **Sau instalați extensia direct din [Chrome Web Store](https://chromewebstore.google.com/detail/babelfishai-by-jls42org/aahodplbenfmijbeahnhoklpdnmfdmbk)**
    - Deschideți Chrome și accesați `chrome://extensions/`.
    - Activați „Modul dezvoltator” în dreapta sus.
    - Faceți clic pe „Încarcă extensia neîmpachetată” și selectați dosarul Babel Fish AI.

2.  **Verificare:**
    - Asigurați-vă că extensia apare în bara de instrumente a browserului cu pictograma personalizată.

### Firefox

1.  **Descărcare și instalare:**

    - **Firefox 140 sau o versiune ulterioară** (pe computer) este necesar începând cu versiunea 1.2.0. La instalare și la actualizarea la versiunea 1.2.0, Firefox afișează datele pe care extensia le transmite providerului configurat: vocea dvs., textul selectat sau dictat și cheia API (consultați [PRIVACY.md](PRIVACY.md)).
    - **Instalați extensia direct din [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/babelfishai-by-jls42-org/)**
    - Sau, pentru instalarea manuală: clonați acest depozit de pe GitHub, apoi rulați `./scripts/build.sh firefox`, care pregătește `dist/firefox/` cu manifestul Firefox redenumit în `manifest.json`.
    - Deschideți Firefox și accesați `about:debugging#/runtime/this-firefox` (nu „Instalează un supliment dintr-un fișier” din `about:addons`, opțiune rezervată extensiilor semnate).
    - Faceți clic pe „Încarcă un supliment temporar...”.
    - Selectați fișierul `dist/firefox/manifest.json`.

2.  **Verificare:**
    - Asigurați-vă că extensia apare în bara de instrumente Firefox cu pictograma personalizată.

## ⚙️ Configurare

1.  **Configurarea providerului de IA:**

    - Faceți clic pe pictograma extensiei pentru a accesa opțiunile.
    - Selectați providerul din meniul derulant (Mistral AI, OpenAI, Gemini sau Custom/LiteLLM).
    - Introduceți cheia API:
        - **Mistral AI**: disponibilă pe [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)
        - **OpenAI**: disponibilă pe [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys)
        - **Gemini**: disponibilă pe [aistudio.google.com/apikey](https://aistudio.google.com/apikey). Preferați o cheie dintr-un proiect cu facturare activată: cu o cheie gratuită, dacă vă aflați în afara Spațiului Economic European, a Elveției și a Regatului Unit, Google poate utiliza dictările dvs. și textele trimise pentru a-și îmbunătăți produsele, cu posibilitatea unei verificări umane; nu trimiteți nicio informație personală, sensibilă sau confidențială. Restricționați cheia la API-ul Gemini (setarea implicită pentru cheile noi), niciodată la site-uri web: în Chrome, cererile sunt trimise de pe pagina în care dictați.
    - Activați providerul folosind toggle-ul de lângă meniul derulant.

2.  **Personalizarea opțiunilor:**

    - Alegeți modul de afișare (câmp activ sau casetă de dialog).
    - Configurați culoarea, opacitatea și durata afișării barei de stare.
    - Selectați limbile pentru transcriere (intrare vocală) și pentru afișarea textului.
    - Activați sau dezactivați funcția de traducere în funcție de nevoi.

3.  **(Opțional) Configurarea avansată a modelelor:**

    - În opțiunile fiecărui provider, faceți clic pe "Configurarea modelelor" pentru a personaliza modelele utilizate.
    - Puteți adăuga modele personalizate pentru transcriere și traducere/reformulare.
    - Dacă sunt activați mai mulți provideri, puteți alege pe care să îl utilizați pentru fiecare serviciu (transcriere și traducere).

4.  **Mai multe dispozitive sincronizate:**
    - Actualizați extensia pe toate dispozitivele. O versiune anterioară versiunii 1.2.0 nu recunoaște Gemini: dacă este selectat Gemini, aceasta utilizează un provider mai vechi pe care l-ați activat sau nu trimite nimic.
    - Dacă o versiune mai nouă a extensiei a salvat un provider pe care versiunea dvs. încă nu îl recunoaște, pagina de opțiuni semnalează acest lucru în secțiunea „Provideri dintr-o versiune mai nouă”, cu un buton pentru ștergerea setărilor acestuia de pe toate dispozitivele.
    - Dacă browserul refuză să salveze opțiunile (de exemplu, o valoare prea lungă), pagina afișează eroarea în loc de „Opțiuni salvate!” și nu salvează nimic.

## 🚀 Utilizare cu LiteLLM Proxy sau endpoint-uri personalizate

Babel Fish AI este compatibil cu [LiteLLM Proxy](https://litellm.ai/) și cu alte proxy-uri API compatibile cu OpenAI, permițând utilizarea unor modele de limbaj alternative.

### Configurare

1.  **Instalați și configurați proxy-ul:** Urmați instrucțiunile serviciului pe care îl utilizați (LiteLLM etc.).
2.  **Configurați extensia Babel Fish AI:**
    - În opțiunile extensiei, selectați providerul **Custom/LiteLLM** din meniul derulant.
    - Introduceți cheia API (dacă este necesară).
    - Configurați URL-urile API-urilor:
        - **URL de transcriere**: de exemplu `http://localhost:4000/v1/audio/transcriptions`
        - **URL Chat**: de exemplu `http://localhost:4000/v1/chat/completions`
    - Activați providerul folosind toggle-ul.
    - Bifați opțiunea **"NoLog"** dacă doriți să dezactivați înregistrarea cererilor în jurnalele LiteLLM.

**Important:** Opțiunea "NoLog" este disponibilă **doar** în providerul Custom/LiteLLM. Nu este compatibilă cu API-urile oficiale OpenAI, Mistral AI sau Gemini.

## 🛠️ Funcționare tehnică

### Arhitectura extensiei

Extensia este alcătuită din mai multe fișiere JavaScript care interacționează între ele:

#### Fișiere principale

- **`manifest.json`:** Fișierul principal de configurare al extensiei. Definește permisiunile, scripturile, resursele accesibile etc. Utilizează versiunea 3 a manifestului și declară permisiunile `activeTab`, `storage`, `commands`, `scripting` și `contextMenus`.
- **`background.js`:** Componenta service worker care rulează în fundal. Gestionează evenimentele (clic pe pictogramă, comenzi rapide de la tastatură, meniu contextual), injectează `content script` dacă este necesar și comunică cu `content script`.
- **`content.js`:** Scriptul principal injectat în paginile web. Coordonează diferitele module utilitare și gestionează fluxul general al extensiei.
- **`src/constants.js`:** Definește constante pentru configurare, stări, acțiuni etc.

#### Module utilitare

Extensia utilizează o arhitectură modulară, cu mai multe fișiere utilitare specializate:

##### Gestionarea providerilor și a API-urilor

- **`src/utils/providers.js`:** Registrul providerilor de IA (Mistral AI, OpenAI, Gemini, Custom/LiteLLM), cu configurațiile, modelele și URL-urile lor implicite.
- **`src/utils/provider-store.js`:** Citirea setărilor providerilor din stocare și verificarea faptului că o cheie API este trimisă doar către adresele providerului său.
- **`src/utils/provider-adapters.js`:** Formatele API-urilor providerilor: autentificare, corpul cererilor, citirea răspunsurilor și a erorilor.
- **`src/utils/api-utils.js`:** Funcții pentru interacțiunea cu API-urile externe, rezolvarea configurației multi-provider și transcrierea audio.
- **`src/utils/text-processing.js`:** Funcții de procesare a textului: traducere, reformulare, corectare ortografică.

##### Interfață și interacțiune cu utilizatorul

- **`src/utils/ui.js`:** Funcții utilitare generale pentru interfața cu utilizatorul.
- **`src/utils/banner-utils.js`:** Gestionează bara de stare, comenzile acesteia și selectorul de limbă.
- **`src/utils/focus-utils.js`:** Gestionează salvarea și restabilirea focusului și a selecției de text.
- **`src/utils/transcription-display.js`:** Gestionează afișarea rezultatelor transcrierii.
- **`src/utils/error-utils.js`:** Gestionează afișarea și tratarea erorilor.
- **`src/styles/content.css`:** Stiluri CSS pentru interfața injectată în paginile web.

##### Înregistrare și evenimente

- **`src/utils/recording-utils.js`:** Gestionează înregistrarea audio prin microfon și procesarea datelor audio.
- **`src/utils/event-handlers.js`:** Conține gestionarii de evenimente pentru interacțiunile utilizatorului.

##### Internaționalizare și limbi

- **`src/utils/languages.js`:** Definește limbile acceptate de extensie.
- **`src/utils/languages-shared.js`:** Definește lista limbilor acceptate pentru contextul paginii web.
- **`src/utils/languages-data.js`:** Definește lista limbilor acceptate pentru service worker.
- **`src/utils/i18n.js`:** Gestionează internaționalizarea interfeței cu utilizatorul.

##### Pagina de opțiuni

- **`src/pages/options/`:** Conține fișierele pentru pagina de opțiuni a extensiei (HTML, CSS, JavaScript).
### Procesul de transcriere și traducere

#### Funcționalitatea principală de transcriere vocală

1.  **Pornirea înregistrării:** Utilizatorul pornește înregistrarea făcând clic pe pictograma extensiei sau folosind combinația de taste (Ctrl+Shift+1 sau ⌘+Shift+1 pe Mac). `background script` trimite un mesaj către `content script` pentru a porni înregistrarea.
2.  **Captarea audio:** `content script` utilizează API-ul `navigator.mediaDevices.getUserMedia` pentru a accesa microfonul și a înregistra sunetul prin API-ul MediaRecorder.
3.  **Transcriere:** `content script` utilizează funcția `transcribeAudio` (`src/utils/api-utils.js`) pentru a trimite înregistrarea audio către API-ul de transcriere al providerului configurat (Voxtral pentru Mistral AI, gpt-transcribe pentru OpenAI, Gemini Transcribe 1 pentru Gemini). API-ul returnează textul transcris.
4.  **Traducere sau reformulare (opțională):**

- Dacă opțiunea de traducere este activată, `content script` utilizează funcția `translateText` (`src/utils/text-processing.js`) pentru a trimite textul transcris către API-ul de chat al providerului configurat.
- Dacă opțiunea de reformulare este activată, funcția `rephraseText` este utilizată pentru a îmbunătăți textul transcris.

5.  **Afișare:** `content script` afișează textul procesat fie în elementul activ al paginii (dacă acesta este un câmp de text sau un element editabil), fie într-o casetă de dialog personalizată.

#### Funcționalitatea meniului contextual

1. **Selectarea textului:** Utilizatorul selectează text pe o pagină web.
2. **Meniu contextual:** Un clic dreapta afișează opțiunile:
    - "Reformulează selecția" pentru a îmbunătăți stilul și claritatea
    - "Tradu selecția" cu un submeniu al limbilor disponibile
    - "Corectează ortografia" pentru a corecta greșelile
3. **Procesare:** În funcție de opțiunea aleasă:
    - Textul este trimis pentru reformulare prin funcția `rephraseText`
    - Textul este trimis pentru traducere prin funcția `translateText` cu limba țintă selectată
    - Textul este trimis pentru corectare prin funcția `correctText`
4. **Afișare:** Rezultatul înlocuiește selecția inițială în elementul în care se află textul selectat.

### Comunicare

Comunicarea dintre `background script` și `content script` se realizează prin API-ul de mesagerie Chrome (`chrome.runtime.sendMessage` și `chrome.runtime.onMessage`).

### Stocarea datelor

Extensia utilizează `chrome.storage.sync` pentru a stoca:

- Configurația providerilor IA (chei API, modele selectate, URL-uri personalizate). Gemini, adăugat în 1.2.0, are propria cheie de stocare (`extraProvider.gemini`), pe care versiunile anterioare o ignoră.
- Opțiunile extensiei (afișare, traducere, culorile bannerului etc.).
- Preferințele de limbă pentru traducere.

Aceste date sunt stocate local pe computerul dumneavoastră, în spațiul de stocare al extensiei din browser.

### Gestionarea erorilor

Erorile posibile (cheie API lipsă, eroare de transcriere etc.) sunt definite în fișierul `constants.js`. Funcțiile `api-utils.js` și `text-processing.js` gestionează erorile potențiale ale apelurilor API cu mesaje îmbunătățite în funcție de codul HTTP. `content.js` afișează mesajele de eroare utilizatorului printr-un banner în partea de jos a paginii.

## 🛡️ Securitate și confidențialitate

- **Protecția datelor:**
    - Cheia API este stocată în siguranță în browser.
    - Extensia nu păstrează datele dumneavoastră audio; toate procesările se efectuează în timp real.
    - Comunicarea cu API-urile se realizează prin conexiuni HTTPS securizate.

Pentru informații complete despre modul în care BabelFishAI gestionează datele dumneavoastră, vă rugăm să consultați [Politica noastră de confidențialitate](PRIVACY.md).

## 🔧 Depanare

- **Probleme cu microfonul:**

    - Verificați permisiunile de acces la microfon în browser.
    - Asigurați-vă că nicio altă aplicație nu utilizează microfonul simultan.

- **Erori de transcriere/traducere:**
    - Verificați dacă cheia API este validă și activă.
    - Asigurați-vă că aveți o conexiune stabilă la internet.
    - Consultați consola browserului pentru a obține loguri detaliate în caz de eroare.

## 🤝 Contribuții

Contribuțiile și sugestiile sunt binevenite. Pentru a contribui:

- Raportați bugurile în secțiunea Issues de pe GitHub.
- Propuneți îmbunătățiri sau funcționalități noi.
- Trimiteți propriile pull requests.

## 📄 Licență

Această extensie este distribuită sub licența GNU Affero General Public License v3.0 (AGPL-3.0). Consultați fișierul LICENSE pentru mai multe detalii.

## 💝 Susținere

## Dacă apreciați această extensie, puteți susține dezvoltarea ei făcând o donație prin [PayPal](https://paypal.me/jls).

Dezvoltat de jls42.org cu pasiune și inovație, Babel Fish AI propulsează transcrierea și traducerea către noi orizonturi datorită inteligenței artificiale de ultimă generație.
