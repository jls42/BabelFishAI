**Artikel mit gpt-6.1-sol aus dem Französischen ins Deutsche übersetzt.**

# Babel Fish AI - Erweiterung zur Sprachtranskription und Übersetzung mit KI

<img src="images/icon128.png" alt="Babel Fish AI-Symbol" width="128" height="128">

**Offizielle Website: [babelfishai.jls42.org](https://babelfishai.jls42.org/)**

[🇸🇦 العربية](README-ar.md) | [🇩🇪 Deutsch](README-de.md) | [🇺🇸 English](README-en.md) | [🇪🇸 Español](README-es.md) | [🇮🇳 हिन्दी](README-hi.md) | [🇮🇹 Italiano](README-it.md) | [🇯🇵 日本語](README-ja.md) | [🇰🇷 한국어](README-ko.md) | [🇳🇱 Nederlands](README-nl.md) | [🇵🇱 Polski](README-pl.md) | [🇵🇹 Português](README-pt.md) | [🇷🇴 Română](README-ro.md) | [🇸🇪 Svenska](README-sv.md) | [🇨🇳 中文](README-zh.md)

**Um die Erweiterung zu verwenden, benötigen Sie einen API-Schlüssel eines der unterstützten Provider:**

|                             Provider                             | API-Schlüssel erhalten                                                                               |
| :--------------------------------------------------------------: | :------------------------------------------------------------------------------------------------ |
| <img src="images/mistral-logo.png" alt="Mistral AI" height="30"> | **Mistral AI**: [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)               |
|   <img src="images/openai-logo.png" alt="OpenAI" height="30">    | **OpenAI**: [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys) |
|   <img src="images/gemini-logo.png" alt="Gemini" height="30">    | **Gemini (Google)**: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)            |
|                                🚅                                | **Custom/LiteLLM**: Zur Verwendung Ihrer eigenen API-Endpoints                                      |

Babel Fish AI ist eine innovative Browsererweiterung für leistungsstarke Sprachtranskription mit Unterstützung mehrerer Provider. Wandeln Sie Ihre Stimme dank der Transkriptions-APIs von Mistral AI (Voxtral), OpenAI (gpt-transcribe) oder Gemini (Gemini Transcribe 1) mit bemerkenswerter Genauigkeit in Text um und nutzen Sie optional die automatische Übersetzung in Echtzeit. Sie können Babel Fish AI ausschließlich zur Transkription verwenden oder die Übersetzung bei Bedarf direkt zuschalten.

[![CodeFactor](https://www.codefactor.io/repository/github/jls42/babelfishai/badge)](https://www.codefactor.io/repository/github/jls42/babelfishai) [![Codacy-Abzeichen](https://app.codacy.com/project/badge/Grade/59bfe4cd13444ee1b4cffa58300dd043)](https://app.codacy.com/gh/jls42/BabelFishAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)

[![Status des Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Sicherheitsbewertung](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Wartbarkeitsbewertung](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Sicherheitslücken](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Code Smells](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Technische Schulden](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_index)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![Codezeilen](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=ncloc)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI)

## 🌟 Funktionen

- **Erweiterte Sprachtranskription**

    - Hochwertige Audioaufnahme über das Mikrofon Ihres Geräts.
    - Präzise Transkription über die APIs von Voxtral (Mistral AI), gpt-transcribe (OpenAI) oder Gemini Transcribe 1 (Google).
    - Unterstützung mehrerer Provider: Wählen Sie frei zwischen Mistral AI, OpenAI, Gemini oder einem benutzerdefinierten Endpoint.
    - Mehrsprachige Unterstützung für Spracherkennung und Textanzeige, um Spracheingaben in verschiedenen Sprachen zu transkribieren und die Ergebnisse (Transkription und Übersetzung, sofern aktiviert) in der Sprache Ihrer Wahl anzuzeigen.
    - Automatisches Einfügen des Textes in das aktive Feld oder Anzeige in einem eigenen Dialogfenster.

- **Intelligente Übersetzung und Umformulierung**

    - Sofortige Übersetzung der Transkriptionen in verschiedene Sprachen, bei Bedarf aktivierbar.
    - Umformulierung des Textes zur Verbesserung von Stil und Verständlichkeit.
    - Verwendung eines fortschrittlichen KI-Modells, um eine dem ursprünglichen Sinn entsprechende Übersetzung zu gewährleisten.
    - Freie Wahl zwischen ausschließlicher Transkription oder einer Kombination aus Transkription und Übersetzung.

- **Leistungsstarkes Kontextmenü**

    - Option "Auswahl umformulieren", um Ihre ausgewählten Texte sofort zu verbessern.
    - Option "Auswahl übersetzen" mit einem Untermenü aller verfügbaren Sprachen.
    - Option "Rechtschreibung korrigieren", um Rechtschreib-, Grammatik- und Zeichensetzungsfehler zu korrigieren.
    - Direktes Ersetzen des ausgewählten Textes durch seine übersetzte, umformulierte oder korrigierte Fassung.
    - Nahtlose Integration in die native Benutzeroberfläche des Browsers.

- **Intuitive und anpassbare Benutzeroberfläche**

    - Flexibler Anzeigemodus: aktives Eingabefeld oder schwebendes Dialogfenster.
    - Konfigurierbare Statusleiste mit Auswahl von Farben, Deckkraft und Anzeigedauer.
    - Tastenkürzel (Ctrl+Shift+1 oder ⌘+Shift+1 auf dem Mac) zum Starten/Stoppen der Aufnahme.
    - Unter Firefox ein „vorrangiges Tastenkürzel“ für Websites, deren Seiteneditor die Tastenkombination abfängt (ChatGPT, Notion…): ab der Installation aktiv, in den Optionen deaktivierbar (siehe [PRIVACY.md](PRIVACY.md)).
    - Option "Geöffnet lassen" zur Steuerung der Anzeigedauer der Ergebnisse.
    - Eigenes Symbol mit einem Mikrofon und der Zahl "42" für sofortige Wiedererkennung.

- **Erweiterte Optionen**
    - Unterstützung mehrerer Provider: Mistral AI, OpenAI, Gemini und Custom/LiteLLM für maximale Flexibilität.
    - Möglichkeit, die Transkriptions- und Übersetzungsmodelle für jeden Provider anzupassen.
    - Verfügbare OpenAI-Modelle: **GPT-6 Luna** (standardmäßig, ohne Reasoning für schnelle Antworten), **GPT-6.1 Terra** und **GPT-6.2 Sol** (mit reduziertem Reasoning) sowie GPT-5.4 mini. Transkription: **gpt-transcribe**.
    - Verfügbare Mistral-Modelle: Mistral Small (standardmäßig), Mistral Large (mit reduziertem Reasoning) und **Ministral 3 (3B/8B/14B)**. Transkription: Voxtral Mini. Die Antworten der Mistral-Modelle mit Reasoning (Reasoning-Blöcke) werden unterstützt.
    - Verfügbare Gemini-Modelle: **Gemini 3.5 Flash-Lite** (standardmäßig, am schnellsten und günstigsten), **Gemini Helium** und **Gemini 3.8 Flash** (mit reduziertem Reasoning). Transkription: **Gemini Transcribe 1**, über die Interactions API von Google, ohne die Diktate im Verlauf dieser API zu speichern (`store: false`, siehe [docs/providers/gemini.md](docs/providers/gemini.md)).
    - Einstellungen, die ein aus der Liste entferntes Modell verwendet haben, werden beim Update automatisch geändert. Vom Anbieter eingestellte Modelle: gpt-4o, gpt-4o-mini, gpt-4.1, gpt-4.1-mini (Einstellung am 14.01.2027), gpt-5.4-nano (01.04.2027) und gpt-4.1-nano (23.10.2026) werden auf gpt-6-luna umgestellt, whisper-1, gpt-4o-transcribe und gpt-4o-mini-transcribe (26.02.2027) auf gpt-transcribe, Codestral (31.12.2026) auf Mistral Small und Mistral Medium (30.04.2027) auf Mistral Large. Durch ein neueres und günstigeres Modell ersetzte Modelle: GPT-5.6 Luna, Terra und Sol werden auf gpt-6-luna, gpt-6.1-terra und gpt-6.2-sol umgestellt, GPT-5.4 auf gpt-6.2-sol und Gemini 3.5 Transcribe auf Gemini Transcribe 1; wenn Sie sie manuell zu Ihren benutzerdefinierten Modellen hinzufügen, bleiben sie nutzbar. Die Modelle des Providers Custom/LiteLLM ändern sich nicht.
    - Unabhängige Auswahl des Providers für Transkription und Übersetzung/Umformulierung.
    - Kompatibilität mit LiteLLM Proxy über den Provider Custom, um eine Verbindung zu alternativen Modellen herzustellen.
    - Vollständige Verwaltung der Internationalisierung über Sprachdateien (\_locales), die eine Benutzeroberfläche und Sprachunterstützung in mehreren Sprachen bieten.

## 🌐 Unterstützte Sprachen

Hier finden Sie die Liste der von Babel Fish AI unterstützten Sprachen mit Links zu Demonstrationsvideos:

- [Arabisch](https://www.youtube.com/watch?v=onzOGx7nbUE)
- [Deutsch](https://www.youtube.com/watch?v=G1QVF1NTQYE)
- [Englisch](https://www.youtube.com/watch?v=QC8WiIszn3Q)
- [Spanisch](https://www.youtube.com/watch?v=nA93pis4vDQ)
- [Französisch](https://www.youtube.com/watch?v=ITNFjx7Mgo4)
- [Hindi](https://www.youtube.com/watch?v=FMEYdwCqoPg)
- [Italienisch](https://www.youtube.com/watch?v=QgYZt8myods)
- [Japanisch](https://www.youtube.com/watch?v=noHEJCnocH8)
- [Koreanisch](https://www.youtube.com/watch?v=YrYN75YSH3w)
- [Niederländisch](https://www.youtube.com/watch?v=OnAZHzbd2NQ)
- [Polnisch](https://www.youtube.com/watch?v=E5AVNjZYOxM)
- [Portugiesisch](https://www.youtube.com/watch?v=st0XwCV1tvo)
- [Rumänisch](https://www.youtube.com/watch?v=H2IMpU5_Hew)
- [Schwedisch](https://www.youtube.com/watch?v=HMMzGyW8000)
- [Chinesisch](https://www.youtube.com/watch?v=OJe6oVA_Y0s)

## 🚀 Installation

### Chrome

1.  **Download und Installation:**

    - Klonen Sie dieses Repository von GitHub oder laden Sie den Ordner der Erweiterung manuell herunter.
    - **Oder installieren Sie die Erweiterung direkt aus dem [Chrome Web Store](https://chromewebstore.google.com/detail/babelfishai-by-jls42org/aahodplbenfmijbeahnhoklpdnmfdmbk)**
    - Öffnen Sie Chrome und rufen Sie `chrome://extensions/` auf.
    - Aktivieren Sie oben rechts den „Entwicklermodus“.
    - Klicken Sie auf „Entpackte Erweiterung laden“ und wählen Sie den Ordner von Babel Fish AI aus.

2.  **Überprüfung:**
    - Stellen Sie sicher, dass die Erweiterung mit dem eigenen Symbol in der Symbolleiste des Browsers angezeigt wird.

### Firefox

1.  **Download und Installation:**

    - **Firefox 140 oder höher** (Desktop) ist seit Version 1.2.0 erforderlich. Bei der Installation und beim Update auf 1.2.0 zeigt Firefox die Daten an, die die Erweiterung an den von Ihnen konfigurierten Provider übermittelt: Ihre Stimme, den ausgewählten oder diktierten Text und Ihren API-Schlüssel (siehe [PRIVACY.md](PRIVACY.md)).
    - **Installieren Sie die Erweiterung direkt über [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/babelfishai-by-jls42-org/)**
    - Oder für die manuelle Installation: Klonen Sie dieses Repository von GitHub und führen Sie anschließend `./scripts/build.sh firefox` aus. Dadurch wird `dist/firefox/` vorbereitet und das Firefox-Manifest in `manifest.json` umbenannt.
    - Öffnen Sie Firefox und rufen Sie `about:debugging#/runtime/this-firefox` auf (und nicht „Add-on aus Datei installieren“ unter `about:addons`, da dies signierten Erweiterungen vorbehalten ist).
    - Klicken Sie auf „Temporäres Add-on laden...“.
    - Wählen Sie die Datei `dist/firefox/manifest.json` aus.

2.  **Überprüfung:**
    - Stellen Sie sicher, dass die Erweiterung mit dem eigenen Symbol in der Symbolleiste von Firefox angezeigt wird.

## ⚙️ Konfiguration

1.  **Konfiguration des KI-Providers:**

    - Klicken Sie auf das Symbol der Erweiterung, um die Optionen aufzurufen.
    - Wählen Sie Ihren Provider im Dropdown-Menü aus (Mistral AI, OpenAI, Gemini oder Custom/LiteLLM).
    - Geben Sie Ihren API-Schlüssel ein:
        - **Mistral AI**: erhältlich unter [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)
        - **OpenAI**: erhältlich unter [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys)
        - **Gemini**: erhältlich unter [aistudio.google.com/apikey](https://aistudio.google.com/apikey). Verwenden Sie vorzugsweise einen Schlüssel aus einem Projekt mit aktivierter Abrechnung: Wenn Sie einen kostenlosen Schlüssel verwenden und sich außerhalb des Europäischen Wirtschaftsraums, der Schweiz und des Vereinigten Königreichs befinden, kann Google Ihre Diktate und die gesendeten Texte zur Verbesserung seiner Produkte verwenden, wobei eine Prüfung durch Menschen möglich ist; senden Sie daher keine persönlichen, sensiblen oder vertraulichen Informationen. Beschränken Sie den Schlüssel auf die Gemini API (Standardeinstellung neuer Schlüssel), niemals auf Websites: Unter Chrome werden die Anfragen von der Seite aus gesendet, auf der Sie diktieren.
    - Aktivieren Sie den Provider über den Schalter neben dem Dropdown-Menü.

2.  **Anpassung der Optionen:**

    - Wählen Sie den Anzeigemodus (aktives Eingabefeld oder Dialogfenster).
    - Konfigurieren Sie Farbe, Deckkraft und Anzeigedauer der Statusleiste.
    - Wählen Sie die Sprachen für die Transkription (Spracheingabe) und die Textanzeige aus.
    - Aktivieren oder deaktivieren Sie die Übersetzungsfunktion nach Bedarf.

3.  **(Optional) Erweiterte Modellkonfiguration:**

    - Klicken Sie in den Optionen des jeweiligen Providers auf "Modellkonfiguration", um die verwendeten Modelle anzupassen.
    - Sie können benutzerdefinierte Modelle für die Transkription und die Übersetzung/Umformulierung hinzufügen.
    - Wenn mehrere Provider aktiviert sind, können Sie auswählen, welcher für den jeweiligen Dienst (Transkription und Übersetzung) verwendet werden soll.

4.  **Mehrere synchronisierte Geräte:**
    - Aktualisieren Sie die Erweiterung auf allen Ihren Geräten. Eine Version vor 1.2.0 kennt Gemini nicht: Wenn Gemini ausgewählt ist, verwendet sie einen älteren Provider, den Sie aktiviert haben, oder sendet nichts.
    - Wenn eine neuere Version der Erweiterung einen Provider gespeichert hat, den Ihre Version noch nicht kennt, weist die Optionsseite im Abschnitt „Provider einer neueren Version“ darauf hin und bietet eine Schaltfläche, um dessen Einstellungen von allen Ihren Geräten zu löschen.
    - Wenn der Browser Ihre Optionen nicht speichern kann (beispielsweise wegen eines zu langen Werts), zeigt die Seite den Fehler anstelle von „Optionen gespeichert!“ an und speichert nichts.

## 🚀 Verwendung mit LiteLLM Proxy oder benutzerdefinierten Endpoints

Babel Fish AI ist mit [LiteLLM Proxy](https://litellm.ai/) und anderen OpenAI-kompatiblen API-Proxys kompatibel und ermöglicht so die Verwendung alternativer Sprachmodelle.

### Konfiguration

1.  **Installieren und konfigurieren Sie Ihren Proxy:** Folgen Sie den Anweisungen des von Ihnen verwendeten Dienstes (LiteLLM usw.).
2.  **Konfigurieren Sie die Erweiterung Babel Fish AI:**
    - Wählen Sie in den Optionen der Erweiterung den Provider **Custom/LiteLLM** im Dropdown-Menü aus.
    - Geben Sie Ihren API-Schlüssel ein (falls erforderlich).
    - Konfigurieren Sie die API-URLs:
        - **Transkriptions-URL**: beispielsweise `http://localhost:4000/v1/audio/transcriptions`
        - **Chat-URL**: beispielsweise `http://localhost:4000/v1/chat/completions`
    - Aktivieren Sie den Provider über den Schalter.
    - Aktivieren Sie die Option **"NoLog"**, wenn Sie die Protokollierung der Anfragen durch LiteLLM deaktivieren möchten.

**Wichtig:** Die Option "NoLog" ist **ausschließlich** beim Provider Custom/LiteLLM verfügbar. Sie ist nicht mit den offiziellen APIs von OpenAI, Mistral AI oder Gemini kompatibel.

## 🛠️ Technische Funktionsweise

### Architektur der Erweiterung

Die Erweiterung besteht aus mehreren JavaScript-Dateien, die miteinander interagieren:

#### Hauptdateien

- **`manifest.json`:** Die Hauptkonfigurationsdatei der Erweiterung. Sie definiert die Berechtigungen, Skripte, zugänglichen Ressourcen usw. Sie verwendet Manifest-Version 3 und deklariert die Berechtigungen `activeTab`, `storage`, `commands`, `scripting` und `contextMenus`.
- **`background.js`:** Der Service Worker, der im Hintergrund ausgeführt wird. Er verwaltet die Ereignisse (Klick auf das Symbol, Tastenkürzel, Kontextmenü), injiziert bei Bedarf `content script` und kommuniziert mit `content script`.
- **`content.js`:** Das Hauptskript, das in die Webseiten injiziert wird. Es koordiniert die verschiedenen Hilfsmodule und verwaltet den Gesamtablauf der Erweiterung.
- **`src/constants.js`:** Definiert Konstanten für die Konfiguration, Zustände, Aktionen usw.

#### Hilfsmodule

Die Erweiterung verwendet eine modulare Architektur mit mehreren spezialisierten Hilfsdateien:

##### Verwaltung der Provider und APIs

- **`src/utils/providers.js`:** Register der KI-Provider (Mistral AI, OpenAI, Gemini, Custom/LiteLLM) mit ihren Konfigurationen, Modellen und Standard-URLs.
- **`src/utils/provider-store.js`:** Auslesen der Provider-Einstellungen aus dem Speicher und Prüfung, dass ein API-Schlüssel nur an die Adressen seines Providers gesendet wird.
- **`src/utils/provider-adapters.js`:** API-Formate der Provider: Authentifizierung, Anfrageinhalte, Auslesen von Antworten und Fehlern.
- **`src/utils/api-utils.js`:** Funktionen für die Interaktion mit externen APIs, Ermittlung der Konfiguration für mehrere Provider und Audiotranskription.
- **`src/utils/text-processing.js`:** Funktionen zur Textverarbeitung: Übersetzung, Umformulierung, Rechtschreibkorrektur.

##### Benutzeroberfläche und Interaktion

- **`src/utils/ui.js`:** Allgemeine Hilfsfunktionen für die Benutzeroberfläche.
- **`src/utils/banner-utils.js`:** Verwaltet die Statusleiste, ihre Bedienelemente und die Sprachauswahl.
- **`src/utils/focus-utils.js`:** Verwaltet das Speichern und Wiederherstellen des Fokus und der Textauswahl.
- **`src/utils/transcription-display.js`:** Verwaltet die Anzeige der Transkriptionsergebnisse.
- **`src/utils/error-utils.js`:** Verwaltet die Anzeige und Behandlung von Fehlern.
- **`src/styles/content.css`:** CSS-Stile für die in Webseiten injizierte Benutzeroberfläche.

##### Aufnahme und Ereignisse

- **`src/utils/recording-utils.js`:** Verwaltet die Audioaufnahme über das Mikrofon und die Verarbeitung der Audiodaten.
- **`src/utils/event-handlers.js`:** Enthält die Ereignishandler für Benutzerinteraktionen.

##### Internationalisierung und Sprachen

- **`src/utils/languages.js`:** Definiert die von der Erweiterung unterstützten Sprachen.
- **`src/utils/languages-shared.js`:** Definiert die Liste der unterstützten Sprachen für den Kontext der Webseite.
- **`src/utils/languages-data.js`:** Definiert die Liste der unterstützten Sprachen für den Service Worker.
- **`src/utils/i18n.js`:** Verwaltet die Internationalisierung der Benutzeroberfläche.

##### Optionsseite

- **`src/pages/options/`:** Enthält die Dateien für die Optionsseite der Erweiterung (HTML, CSS, JavaScript).
### Transkriptions- und Übersetzungsprozess

#### Hauptfunktion zur Sprachtranskription

1.  **Starten der Aufnahme:** Der Benutzer startet die Aufnahme durch Klicken auf das Erweiterungssymbol oder mit der Tastenkombination (Ctrl+Shift+1 oder ⌘+Shift+1 auf dem Mac). `background script` sendet eine Nachricht an `content script`, um die Aufnahme zu starten.
2.  **Audioaufnahme:** `content script` verwendet die API `navigator.mediaDevices.getUserMedia`, um auf das Mikrofon zuzugreifen und Audio über die MediaRecorder-API aufzunehmen.
3.  **Transkription:** `content script` verwendet die Funktion `transcribeAudio` (`src/utils/api-utils.js`), um die Audiodaten an die Transkriptions-API des konfigurierten Providers zu senden (Voxtral für Mistral AI, gpt-transcribe für OpenAI, Gemini Transcribe 1 für Gemini). Die API gibt den transkribierten Text zurück.
4.  **Übersetzung oder Umformulierung (optional):**

- Wenn die Übersetzungsoption aktiviert ist, verwendet `content script` die Funktion `translateText` (`src/utils/text-processing.js`), um den transkribierten Text an die Chat-API des konfigurierten Providers zu senden.
- Wenn die Umformulierungsoption aktiviert ist, wird die Funktion `rephraseText` verwendet, um den transkribierten Text zu verbessern.

5.  **Anzeige:** `content script` zeigt den verarbeiteten Text entweder im aktiven Element der Seite (wenn es sich um ein Textfeld oder ein bearbeitbares Element handelt) oder in einem benutzerdefinierten Dialogfeld an.

#### Funktionen des Kontextmenüs

1. **Textauswahl:** Der Benutzer wählt Text auf einer Webseite aus.
2. **Kontextmenü:** Ein Rechtsklick zeigt folgende Optionen an:
    - "Auswahl umformulieren", um Stil und Verständlichkeit zu verbessern
    - "Auswahl übersetzen" mit einem Untermenü der verfügbaren Sprachen
    - "Rechtschreibung korrigieren", um Fehler zu korrigieren
3. **Verarbeitung:** Je nach gewählter Option:
    - Der Text wird über die Funktion `rephraseText` zur Umformulierung gesendet
    - Der Text wird über die Funktion `translateText` mit der ausgewählten Zielsprache zur Übersetzung gesendet
    - Der Text wird über die Funktion `correctText` zur Korrektur gesendet
4. **Anzeige:** Das Ergebnis ersetzt die ursprüngliche Auswahl in dem Element, in dem sich der ausgewählte Text befindet.

### Kommunikation

Die Kommunikation zwischen `background script` und `content script` erfolgt über die Nachrichten-API von Chrome (`chrome.runtime.sendMessage` und `chrome.runtime.onMessage`).

### Datenspeicherung

Die Erweiterung verwendet `chrome.storage.sync`, um Folgendes zu speichern:

- Die Konfiguration der IA-Provider (API-Schlüssel, ausgewählte Modelle, benutzerdefinierte URLs). Gemini, das in 1.2.0 hinzugefügt wurde, hat einen eigenen Speicherschlüssel (`extraProvider.gemini`), den frühere Versionen ignorieren.
- Die Optionen der Erweiterung (Anzeige, Übersetzung, Farben des Banners usw.).
- Die Spracheinstellungen für die Übersetzung.

Diese Daten werden lokal auf Ihrem Computer im Erweiterungsspeicher des Browsers gespeichert.

### Fehlerbehandlung

Mögliche Fehler (fehlender API-Schlüssel, Transkriptionsfehler usw.) sind in der Datei `constants.js` definiert. Die Funktionen `api-utils.js` und `text-processing.js` behandeln mögliche Fehler bei API-Aufrufen mit verbesserten, auf den HTTP-Code abgestimmten Meldungen. `content.js` zeigt dem Benutzer die Fehlermeldungen über ein Banner am unteren Rand der Seite an.

## 🛡️ Sicherheit und Datenschutz

- **Datenschutz:**
    - Der API-Schlüssel wird sicher im Browser gespeichert.
    - Die Erweiterung bewahrt Ihre Audiodaten nicht auf; alle Verarbeitungsschritte erfolgen in Echtzeit.
    - Die Kommunikation mit den APIs erfolgt über sichere HTTPS-Verbindungen.

Ausführliche Informationen dazu, wie BabelFishAI mit Ihren Daten umgeht, finden Sie in unserer [Datenschutzerklärung](PRIVACY.md).

## 🔧 Fehlerbehebung

- **Mikrofonprobleme:**

    - Überprüfen Sie die Zugriffsberechtigungen für das Mikrofon in Ihrem Browser.
    - Stellen Sie sicher, dass keine andere Anwendung gleichzeitig das Mikrofon verwendet.

- **Transkriptions-/Übersetzungsfehler:**
    - Überprüfen Sie, ob der API-Schlüssel gültig und aktiv ist.
    - Stellen Sie sicher, dass Sie über eine stabile Internetverbindung verfügen.
    - Prüfen Sie bei Fehlern die Browserkonsole auf detaillierte Logs.

## 🤝 Mitwirkung

Beiträge und Vorschläge sind willkommen. So können Sie mitwirken:

- Melden Sie Bugs über den Bereich Issues auf GitHub.
- Schlagen Sie Verbesserungen oder neue Funktionen vor.
- Reichen Sie Ihre Pull Requests ein.

## 📄 Lizenz

Diese Erweiterung wird unter der GNU Affero General Public License v3.0 (AGPL-3.0) vertrieben. Weitere Einzelheiten finden Sie in der Datei LICENSE.

## 💝 Unterstützung

## Wenn Ihnen diese Erweiterung gefällt, können Sie ihre Entwicklung mit einer Spende über [PayPal](https://paypal.me/jls) unterstützen.

Von jls42.org mit Leidenschaft und Innovationsgeist entwickelt, erschließt Babel Fish AI dank modernster künstlicher Intelligenz neue Horizonte für Transkription und Übersetzung.
