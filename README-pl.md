**Artykuł przetłumaczony z francuskiego na polski za pomocą gpt-6.1-sol.**

# Babel Fish AI - Rozszerzenie do transkrypcji głosu i tłumaczenia z AI

<img src="images/icon128.png" alt="Ikona Babel Fish AI" width="128" height="128">

**Oficjalna strona: [babelfishai.jls42.org](https://babelfishai.jls42.org/)**

[🇸🇦 العربية](README-ar.md) | [🇩🇪 Deutsch](README-de.md) | [🇺🇸 English](README-en.md) | [🇪🇸 Español](README-es.md) | [🇮🇳 हिन्दी](README-hi.md) | [🇮🇹 Italiano](README-it.md) | [🇯🇵 日本語](README-ja.md) | [🇰🇷 한국어](README-ko.md) | [🇳🇱 Nederlands](README-nl.md) | [🇵🇱 Polski](README-pl.md) | [🇵🇹 Português](README-pt.md) | [🇷🇴 Română](README-ro.md) | [🇸🇪 Svenska](README-sv.md) | [🇨🇳 中文](README-zh.md)

**Aby korzystać z rozszerzenia, potrzebujesz klucza API jednego z obsługiwanych dostawców:**

|                             Dostawca                             | Uzyskanie klucza API                                                                               |
| :--------------------------------------------------------------: | :------------------------------------------------------------------------------------------------ |
| <img src="images/mistral-logo.png" alt="Mistral AI" height="30"> | **Mistral AI**: [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)               |
|   <img src="images/openai-logo.png" alt="OpenAI" height="30">    | **OpenAI**: [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys) |
|   <img src="images/gemini-logo.png" alt="Gemini" height="30">    | **Gemini (Google)**: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)            |
|                                🚅                                | **Custom/LiteLLM**: Do korzystania z własnych endpointów API                                      |

Babel Fish AI to innowacyjne rozszerzenie przeglądarki oferujące zaawansowaną transkrypcję głosu z obsługą wielu dostawców. Zamieniaj głos na tekst z niezwykłą precyzją dzięki API transkrypcji Mistral AI (Voxtral), OpenAI (gpt-transcribe) lub Gemini (Gemini Transcribe 1) i opcjonalnie korzystaj z automatycznego tłumaczenia w czasie rzeczywistym. Możesz używać Babel Fish AI wyłącznie do transkrypcji lub włączyć tłumaczenie na bieżąco, zależnie od potrzeb.

[![CodeFactor](https://www.codefactor.io/repository/github/jls42/babelfishai/badge)](https://www.codefactor.io/repository/github/jls42/babelfishai) [![Odznaka Codacy](https://app.codacy.com/project/badge/Grade/59bfe4cd13444ee1b4cffa58300dd043)](https://app.codacy.com/gh/jls42/BabelFishAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)

[![Status kontroli jakości](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Ocena bezpieczeństwa](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Ocena łatwości utrzymania](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Podatności](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Problemy z jakością kodu](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Dług techniczny](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_index)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Liczba wierszy kodu](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=ncloc)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI)

## 🌟 Funkcje

- **Zaawansowana transkrypcja głosu**

    - Nagrywanie dźwięku wysokiej jakości za pomocą mikrofonu urządzenia.
    - Dokładna transkrypcja za pośrednictwem API Voxtral (Mistral AI), gpt-transcribe (OpenAI) lub Gemini Transcribe 1 (Google).
    - Obsługa wielu dostawców: swobodny wybór między Mistral AI, OpenAI, Gemini lub własnym endpointem.
    - Wielojęzyczna obsługa rozpoznawania mowy i wyświetlania tekstu, umożliwiająca transkrypcję wypowiedzi w różnych językach oraz wyświetlanie wyników (transkrypcji i tłumaczenia, jeśli jest włączone) w wybranym języku.
    - Automatyczne wstawianie tekstu do aktywnego pola lub wyświetlanie go w osobnym oknie dialogowym.

- **Inteligentne tłumaczenie i przeredagowywanie**

    - Natychmiastowe tłumaczenie transkrypcji na różne języki, włączane w razie potrzeby.
    - Przeredagowywanie tekstu w celu poprawy jego stylu i przejrzystości.
    - Wykorzystanie zaawansowanego modelu AI w celu zapewnienia tłumaczenia wiernego oryginalnemu znaczeniu.
    - Swobodny wybór między korzystaniem wyłącznie z transkrypcji a łączeniem jej z tłumaczeniem.

- **Rozbudowane menu kontekstowe**

    - Opcja „Przeredaguj zaznaczenie” umożliwiająca natychmiastową poprawę zaznaczonych tekstów.
    - Opcja „Przetłumacz zaznaczenie” z podmenu wszystkich dostępnych języków.
    - Opcja „Popraw pisownię” umożliwiająca poprawianie błędów ortograficznych, gramatycznych i interpunkcyjnych.
    - Bezpośrednie zastępowanie zaznaczonego tekstu jego przetłumaczoną, przeredagowaną lub poprawioną wersją.
    - Pełna integracja z natywnym interfejsem użytkownika przeglądarki.

- **Intuicyjny interfejs użytkownika z możliwością dostosowania**

    - Elastyczny tryb wyświetlania: aktywne pole tekstowe lub pływające okno dialogowe.
    - Konfigurowalny pasek stanu z wyborem kolorów, przezroczystości i czasu wyświetlania.
    - Skrót klawiaturowy (Ctrl+Shift+1 lub ⌘+Shift+1 na Macu) do rozpoczynania i zatrzymywania nagrywania.
    - W przeglądarce Firefox „skrót priorytetowy” dla stron, których edytor przechwytuje tę kombinację klawiszy (ChatGPT, Notion…): aktywny od momentu instalacji, z możliwością wyłączenia w opcjach (zobacz [PRIVACY.md](PRIVACY.md)).
    - Opcja „Pozostaw otwarte” umożliwiająca kontrolowanie czasu wyświetlania wyników.
    - Własna ikona z mikrofonem i liczbą „42”, ułatwiająca natychmiastowe rozpoznanie rozszerzenia.

- **Opcje zaawansowane**
    - Obsługa wielu dostawców: Mistral AI, OpenAI, Gemini i Custom/LiteLLM dla maksymalnej elastyczności.
    - Możliwość dostosowania modeli transkrypcji i tłumaczenia dla każdego dostawcy.
    - Dostępne modele OpenAI: **GPT-6 Luna** (domyślny, bez rozumowania, aby szybko odpowiadać), **GPT-6.1 Terra** i **GPT-6.2 Sol** (z ograniczonym rozumowaniem) oraz GPT-5.4 mini. Transkrypcja: **gpt-transcribe**.
    - Dostępne modele Mistral: Mistral Small (domyślny), Mistral Large (z ograniczonym rozumowaniem) i **Ministral 3 (3B/8B/14B)**. Transkrypcja: Voxtral Mini. Obsługiwane są odpowiedzi modeli Mistral korzystających z rozumowania (bloki rozumowania).
    - Dostępne modele Gemini: **Gemini 3.5 Flash-Lite** (domyślny, najszybszy i najtańszy), **Gemini Helium** i **Gemini 3.8 Flash** (z ograniczonym rozumowaniem). Transkrypcja: **Gemini Transcribe 1**, za pośrednictwem API Interactions firmy Google, bez zapisywania dyktowanych treści w historii tego API (`store: false`, zobacz [docs/providers/gemini.md](docs/providers/gemini.md)).
    - Ustawienia korzystające z modelu usuniętego z listy zmieniają się automatycznie podczas aktualizacji. Modele wycofane przez dostawcę: gpt-4o, gpt-4o-mini, gpt-4.1, gpt-4.1-mini (wycofanie 14/01/2027), gpt-5.4-nano (01/04/2027) i gpt-4.1-nano (23/10/2026) są zastępowane przez gpt-6-luna; whisper-1, gpt-4o-transcribe i gpt-4o-mini-transcribe (26/02/2027) przez gpt-transcribe; Codestral (31/12/2026) przez Mistral Small, a Mistral Medium (30/04/2027) przez Mistral Large. Modele zastępowane nowszym i tańszym modelem: GPT-5.6 Luna, Terra i Sol są zastępowane przez gpt-6-luna, gpt-6.1-terra i gpt-6.2-sol, GPT-5.4 przez gpt-6.2-sol, a Gemini 3.5 Transcribe przez Gemini Transcribe 1; po ręcznym dodaniu do modeli niestandardowych nadal można z nich korzystać. Modele dostawcy Custom/LiteLLM nie zmieniają się.
    - Niezależny wybór dostawcy dla transkrypcji i tłumaczenia/przeredagowywania.
    - Zgodność z LiteLLM Proxy za pośrednictwem dostawcy Custom, umożliwiająca łączenie się z alternatywnymi modelami.
    - Pełne zarządzanie internacjonalizacją za pomocą plików językowych (\_locales), zapewniające interfejs i obsługę głosową w wielu językach.

## 🌐 Obsługiwane języki

Oto lista języków obsługiwanych przez Babel Fish AI wraz z linkami do filmów demonstracyjnych:

- [Arabski](https://www.youtube.com/watch?v=onzOGx7nbUE)
- [Niemiecki](https://www.youtube.com/watch?v=G1QVF1NTQYE)
- [Angielski](https://www.youtube.com/watch?v=QC8WiIszn3Q)
- [Hiszpański](https://www.youtube.com/watch?v=nA93pis4vDQ)
- [Francuski](https://www.youtube.com/watch?v=ITNFjx7Mgo4)
- [Hindi](https://www.youtube.com/watch?v=FMEYdwCqoPg)
- [Włoski](https://www.youtube.com/watch?v=QgYZt8myods)
- [Japoński](https://www.youtube.com/watch?v=noHEJCnocH8)
- [Koreański](https://www.youtube.com/watch?v=YrYN75YSH3w)
- [Niderlandzki](https://www.youtube.com/watch?v=OnAZHzbd2NQ)
- [Polski](https://www.youtube.com/watch?v=E5AVNjZYOxM)
- [Portugalski](https://www.youtube.com/watch?v=st0XwCV1tvo)
- [Rumuński](https://www.youtube.com/watch?v=H2IMpU5_Hew)
- [Szwedzki](https://www.youtube.com/watch?v=HMMzGyW8000)
- [Chiński](https://www.youtube.com/watch?v=OJe6oVA_Y0s)

## 🚀 Instalacja

### Chrome

1.  **Pobieranie i instalacja:**

    - Sklonuj to repozytorium z GitHub lub ręcznie pobierz folder rozszerzenia.
    - **Lub zainstaluj rozszerzenie bezpośrednio z [Chrome Web Store](https://chromewebstore.google.com/detail/babelfishai-by-jls42org/aahodplbenfmijbeahnhoklpdnmfdmbk)**
    - Otwórz Chrome i przejdź do `chrome://extensions/`.
    - Włącz „Tryb dewelopera” w prawym górnym rogu.
    - Kliknij „Załaduj rozpakowane” i wybierz folder Babel Fish AI.

2.  **Weryfikacja:**
    - Upewnij się, że rozszerzenie jest widoczne na pasku narzędzi przeglądarki z własną ikoną.

### Firefox

1.  **Pobieranie i instalacja:**

    - Od wersji 1.2.0 wymagany jest **Firefox 140 lub nowszy** (na komputerze). Podczas instalacji oraz aktualizacji do wersji 1.2.0 Firefox wyświetla informacje o danych, które rozszerzenie przesyła do skonfigurowanego dostawcy: Twoim głosie, zaznaczonym lub podyktowanym tekście oraz kluczu API (zobacz [PRIVACY.md](PRIVACY.md)).
    - **Zainstaluj rozszerzenie bezpośrednio z [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/babelfishai-by-jls42-org/)**
    - Lub zainstaluj ręcznie: sklonuj to repozytorium z GitHub, a następnie uruchom `./scripts/build.sh firefox`, co przygotuje `dist/firefox/` z manifestem dla przeglądarki Firefox przemianowanym na `manifest.json`.
    - Otwórz Firefox i przejdź do `about:debugging#/runtime/this-firefox` (nie do opcji „Zainstaluj dodatek z pliku” w `about:addons`, przeznaczonej dla podpisanych rozszerzeń).
    - Kliknij „Wczytaj tymczasowy dodatek…”.
    - Wybierz plik `dist/firefox/manifest.json`.

2.  **Weryfikacja:**
    - Upewnij się, że rozszerzenie jest widoczne na pasku narzędzi przeglądarki Firefox z własną ikoną.

## ⚙️ Konfiguracja

1.  **Konfiguracja dostawcy AI:**

    - Kliknij ikonę rozszerzenia, aby przejść do opcji.
    - Wybierz dostawcę z menu rozwijanego (Mistral AI, OpenAI, Gemini lub Custom/LiteLLM).
    - Wprowadź klucz API:
        - **Mistral AI**: dostępny na [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)
        - **OpenAI**: dostępny na [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys)
        - **Gemini**: dostępny na [aistudio.google.com/apikey](https://aistudio.google.com/apikey). Wybierz klucz z projektu z włączonym rozliczaniem: w przypadku bezpłatnego klucza, jeśli znajdujesz się poza Europejskim Obszarem Gospodarczym, Szwajcarią i Wielką Brytanią, Google może wykorzystywać dyktowane treści i przesyłane teksty do ulepszania swoich produktów, z możliwością ich przeglądania przez ludzi; nie przesyłaj żadnych danych osobowych, wrażliwych ani poufnych. Ogranicz klucz do API Gemini (domyślne ustawienie nowych kluczy), nigdy do witryn internetowych: w Chrome żądania są wysyłane ze strony, na której dyktujesz.
    - Włącz dostawcę przełącznikiem obok menu rozwijanego.

2.  **Dostosowanie opcji:**

    - Wybierz tryb wyświetlania (aktywne pole lub okno dialogowe).
    - Skonfiguruj kolor, przezroczystość i czas wyświetlania paska stanu.
    - Wybierz języki transkrypcji (wprowadzania głosowego) i wyświetlania tekstu.
    - Włącz lub wyłącz funkcję tłumaczenia zależnie od potrzeb.

3.  **(Opcjonalnie) Zaawansowana konfiguracja modeli:**

    - W opcjach każdego dostawcy kliknij „Konfiguracja modeli”, aby dostosować używane modele.
    - Możesz dodawać niestandardowe modele do transkrypcji i tłumaczenia/przeredagowywania.
    - Jeśli włączonych jest kilku dostawców, możesz wybrać, którego używać do każdej usługi (transkrypcji i tłumaczenia).

4.  **Wiele zsynchronizowanych urządzeń:**
    - Zaktualizuj rozszerzenie na wszystkich urządzeniach. Wersja starsza niż 1.2.0 nie rozpoznaje Gemini: jeśli wybrano Gemini, używa wcześniej włączonego dostawcy lub niczego nie wysyła.
    - Jeśli nowsza wersja rozszerzenia zapisała dostawcę, którego Twoja wersja jeszcze nie rozpoznaje, strona opcji informuje o tym w sekcji „Dostawcy z nowszej wersji”, z przyciskiem umożliwiającym usunięcie jego ustawień ze wszystkich urządzeń.
    - Jeśli przeglądarka odmówi zapisania opcji (na przykład z powodu zbyt długiej wartości), strona wyświetli błąd zamiast komunikatu „Opcje zapisane!” i niczego nie zapisze.

## 🚀 Korzystanie z LiteLLM Proxy lub własnych endpointów

Babel Fish AI jest zgodne z [LiteLLM Proxy](https://litellm.ai/) i innymi serwerami proxy API zgodnymi z OpenAI, co umożliwia korzystanie z alternatywnych modeli językowych.

### Konfiguracja

1.  **Zainstaluj i skonfiguruj serwer proxy:** Postępuj zgodnie z instrukcjami używanej usługi (LiteLLM itp.).
2.  **Skonfiguruj rozszerzenie Babel Fish AI:**
    - W opcjach rozszerzenia wybierz dostawcę **Custom/LiteLLM** z menu rozwijanego.
    - Wprowadź klucz API (jeśli jest wymagany).
    - Skonfiguruj adresy URL API:
        - **URL transkrypcji**: na przykład `http://localhost:4000/v1/audio/transcriptions`
        - **URL czatu**: na przykład `http://localhost:4000/v1/chat/completions`
    - Włącz dostawcę przełącznikiem.
    - Zaznacz opcję **"NoLog"**, jeśli chcesz wyłączyć rejestrowanie żądań przez LiteLLM.

**Ważne:** Opcja "NoLog" jest dostępna **wyłącznie** dla dostawcy Custom/LiteLLM. Nie jest zgodna z oficjalnymi API OpenAI, Mistral AI ani Gemini.

## 🛠️ Działanie techniczne

### Architektura rozszerzenia

Rozszerzenie składa się z kilku współdziałających ze sobą plików JavaScript:

#### Główne pliki

- **`manifest.json`:** Główny plik konfiguracyjny rozszerzenia. Definiuje uprawnienia, skrypty, dostępne zasoby itp. Korzysta z wersji 3 manifestu i deklaruje uprawnienia `activeTab`, `storage`, `commands`, `scripting` i `contextMenus`.
- **`background.js`:** Service worker działający w tle. Obsługuje zdarzenia (kliknięcie ikony, skróty klawiaturowe, menu kontekstowe), w razie potrzeby wstrzykuje `content script` i komunikuje się z `content script`.
- **`content.js`:** Główny skrypt wstrzykiwany do stron internetowych. Koordynuje różne moduły pomocnicze i zarządza ogólnym przepływem działania rozszerzenia.
- **`src/constants.js`:** Definiuje stałe dotyczące konfiguracji, stanów, działań itp.

#### Moduły pomocnicze

Rozszerzenie wykorzystuje architekturę modułową z kilkoma wyspecjalizowanymi plikami pomocniczymi:

##### Zarządzanie dostawcami i API

- **`src/utils/providers.js`:** Rejestr dostawców AI (Mistral AI, OpenAI, Gemini, Custom/LiteLLM) wraz z ich konfiguracjami, modelami i domyślnymi adresami URL.
- **`src/utils/provider-store.js`:** Odczytywanie ustawień dostawców z pamięci oraz sprawdzanie, czy klucz API jest wysyłany wyłącznie na adresy jego dostawcy.
- **`src/utils/provider-adapters.js`:** Formaty API dostawców: uwierzytelnianie, treść żądań, odczytywanie odpowiedzi i błędów.
- **`src/utils/api-utils.js`:** Funkcje do komunikacji z zewnętrznymi API, ustalania konfiguracji dla wielu dostawców i transkrypcji dźwięku.
- **`src/utils/text-processing.js`:** Funkcje przetwarzania tekstu: tłumaczenie, przeredagowywanie, poprawianie pisowni.

##### Interfejs użytkownika i interakcja

- **`src/utils/ui.js`:** Ogólne funkcje pomocnicze interfejsu użytkownika.
- **`src/utils/banner-utils.js`:** Zarządza paskiem stanu, jego elementami sterującymi i selektorem języka.
- **`src/utils/focus-utils.js`:** Zarządza zapisywaniem i przywracaniem fokusu oraz zaznaczenia tekstu.
- **`src/utils/transcription-display.js`:** Zarządza wyświetlaniem wyników transkrypcji.
- **`src/utils/error-utils.js`:** Zarządza wyświetlaniem i obsługą błędów.
- **`src/styles/content.css`:** Style CSS interfejsu użytkownika wstrzykiwanego do stron internetowych.

##### Nagrywanie i zdarzenia

- **`src/utils/recording-utils.js`:** Zarządza nagrywaniem dźwięku za pomocą mikrofonu i przetwarzaniem danych audio.
- **`src/utils/event-handlers.js`:** Zawiera procedury obsługi zdarzeń związanych z interakcjami użytkownika.

##### Internacjonalizacja i języki

- **`src/utils/languages.js`:** Definiuje języki obsługiwane przez rozszerzenie.
- **`src/utils/languages-shared.js`:** Definiuje listę języków obsługiwanych w kontekście strony internetowej.
- **`src/utils/languages-data.js`:** Definiuje listę języków obsługiwanych przez service worker.
- **`src/utils/i18n.js`:** Zarządza internacjonalizacją interfejsu użytkownika.

##### Strona opcji

- **`src/pages/options/`:** Zawiera pliki strony opcji rozszerzenia (HTML, CSS, JavaScript).
### Proces transkrypcji i tłumaczenia

#### Główna funkcja transkrypcji mowy

1.  **Rozpoczęcie nagrywania:** Użytkownik rozpoczyna nagrywanie, klikając ikonę rozszerzenia lub używając skrótu klawiaturowego (Ctrl+Shift+1 lub ⌘+Shift+1 na Macu). `background script` wysyła wiadomość do `content script`, aby rozpocząć nagrywanie.
2.  **Przechwytywanie dźwięku:** `content script` korzysta z API `navigator.mediaDevices.getUserMedia`, aby uzyskać dostęp do mikrofonu i nagrywać dźwięk za pomocą API MediaRecorder.
3.  **Transkrypcja:** `content script` korzysta z funkcji `transcribeAudio` (`src/utils/api-utils.js`), aby wysłać dźwięk do API transkrypcji skonfigurowanego dostawcy (Voxtral dla Mistral AI, gpt-transcribe dla OpenAI, Gemini Transcribe 1 dla Gemini). API zwraca transkrypcję tekstową.
4.  **Tłumaczenie lub przeredagowanie (opcjonalnie):**

- Jeśli opcja tłumaczenia jest włączona, `content script` korzysta z funkcji `translateText` (`src/utils/text-processing.js`), aby wysłać transkrybowany tekst do API czatu skonfigurowanego dostawcy.
- Jeśli opcja przeredagowania jest włączona, funkcja `rephraseText` służy do ulepszenia transkrybowanego tekstu.

5.  **Wyświetlanie:** `content script` wyświetla przetworzony tekst w aktywnym elemencie strony (jeśli jest to pole tekstowe lub element edytowalny) albo w niestandardowym oknie dialogowym.

#### Funkcja menu kontekstowego

1. **Zaznaczanie tekstu:** Użytkownik zaznacza tekst na stronie internetowej.
2. **Menu kontekstowe:** Kliknięcie prawym przyciskiem myszy wyświetla opcje:
    - „Przeredaguj zaznaczenie”, aby poprawić styl i przejrzystość
    - „Przetłumacz zaznaczenie” z podmenu dostępnych języków
    - „Popraw pisownię”, aby poprawić błędy
3. **Przetwarzanie:** W zależności od wybranej opcji:
    - Tekst jest wysyłany do przeredagowania za pomocą funkcji `rephraseText`
    - Tekst jest wysyłany do tłumaczenia za pomocą funkcji `translateText` z wybranym językiem docelowym
    - Tekst jest wysyłany do korekty za pomocą funkcji `correctText`
4. **Wyświetlanie:** Wynik zastępuje pierwotne zaznaczenie w elemencie zawierającym zaznaczony tekst.

### Komunikacja

Komunikacja między `background script` a `content script` odbywa się za pośrednictwem API przesyłania wiadomości Chrome (`chrome.runtime.sendMessage` i `chrome.runtime.onMessage`).

### Przechowywanie danych

Rozszerzenie korzysta z `chrome.storage.sync` do przechowywania:

- Konfiguracji dostawców IA (klucze API, wybrane modele, niestandardowe adresy URL). Gemini, dodany w wersji 1.2.0, ma własny klucz przechowywania (`extraProvider.gemini`), który wcześniejsze wersje ignorują.
- Opcji rozszerzenia (wyświetlanie, tłumaczenie, kolory paska itp.).
- Preferencji językowych dotyczących tłumaczenia.

Dane te są przechowywane lokalnie na Twoim komputerze, w pamięci rozszerzenia przeglądarki.

### Obsługa błędów

Możliwe błędy (brak klucza API, błąd transkrypcji itp.) są zdefiniowane w pliku `constants.js`. Funkcje `api-utils.js` i `text-processing.js` obsługują potencjalne błędy wywołań API za pomocą ulepszonych komunikatów dostosowanych do kodu HTTP. `content.js` wyświetla użytkownikowi komunikaty o błędach za pomocą banera na dole strony.

## 🛡️ Bezpieczeństwo i prywatność

- **Ochrona danych:**
    - Klucz API jest bezpiecznie przechowywany w przeglądarce.
    - Rozszerzenie nie przechowuje Twoich danych dźwiękowych; całe przetwarzanie odbywa się w czasie rzeczywistym.
    - Komunikacja z API odbywa się za pośrednictwem bezpiecznych połączeń HTTPS.

Pełne informacje o tym, jak BabelFishAI zarządza Twoimi danymi, znajdziesz w naszej [Polityce prywatności](PRIVACY.md).

## 🔧 Rozwiązywanie problemów

- **Problemy z mikrofonem:**

    - Sprawdź uprawnienia dostępu do mikrofonu w przeglądarce.
    - Upewnij się, że żadna inna aplikacja nie korzysta jednocześnie z mikrofonu.

- **Błędy transkrypcji/tłumaczenia:**
    - Sprawdź, czy klucz API jest prawidłowy i aktywny.
    - Upewnij się, że masz stabilne połączenie z internetem.
    - Sprawdź konsolę przeglądarki, aby uzyskać szczegółowe logi w przypadku błędu.

## 🤝 Współtworzenie

Wkład w rozwój i sugestie są mile widziane. Aby wnieść swój wkład:

- Zgłaszaj błędy w sekcji Issues na GitHub.
- Proponuj ulepszenia lub nowe funkcje.
- Przesyłaj swoje pull requests.

## 📄 Licencja

To rozszerzenie jest udostępniane na licencji GNU Affero General Public License v3.0 (AGPL-3.0). Więcej szczegółów znajdziesz w pliku LICENSE.

## 💝 Wsparcie

## Jeśli podoba Ci się to rozszerzenie, możesz wesprzeć jego rozwój, przekazując darowiznę przez [PayPal](https://paypal.me/jls).

Babel Fish AI, stworzone przez jls42.org z pasją i innowacyjnym podejściem, wyznacza nowe horyzonty transkrypcji i tłumaczenia dzięki najnowocześniejszej sztucznej inteligencji.
