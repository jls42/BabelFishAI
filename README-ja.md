**gpt-6.1-solでフランス語から日本語に翻訳された記事。**

# Babel Fish AI - AI による音声文字起こし・翻訳拡張機能

<img src="images/icon128.png" alt="Babel Fish AI のアイコン" width="128" height="128">

**公式サイト：[babelfishai.jls42.org](https://babelfishai.jls42.org/)**

[🇸🇦 العربية](README-ar.md) | [🇩🇪 Deutsch](README-de.md) | [🇺🇸 English](README-en.md) | [🇪🇸 Español](README-es.md) | [🇮🇳 हिन्दी](README-hi.md) | [🇮🇹 Italiano](README-it.md) | [🇯🇵 日本語](README-ja.md) | [🇰🇷 한국어](README-ko.md) | [🇳🇱 Nederlands](README-nl.md) | [🇵🇱 Polski](README-pl.md) | [🇵🇹 Português](README-pt.md) | [🇷🇴 Română](README-ro.md) | [🇸🇪 Svenska](README-sv.md) | [🇨🇳 中文](README-zh.md)

**この拡張機能を使用するには、対応プロバイダーのいずれかの API キーが必要です：**

|                             プロバイダー                             | API キーの取得                                                                               |
| :--------------------------------------------------------------: | :------------------------------------------------------------------------------------------------ |
| <img src="images/mistral-logo.png" alt="Mistral AI" height="30"> | **Mistral AI**：[console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)               |
|   <img src="images/openai-logo.png" alt="OpenAI" height="30">    | **OpenAI**：[platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys) |
|   <img src="images/gemini-logo.png" alt="Gemini" height="30">    | **Gemini (Google)**：[aistudio.google.com/apikey](https://aistudio.google.com/apikey)            |
|                                🚅                                | **Custom/LiteLLM**：独自の API エンドポイントを使用する場合                                      |

Babel Fish AI は、複数のプロバイダーに対応した高性能な音声文字起こしを提供する革新的なブラウザー拡張機能です。Mistral AI（Voxtral）、OpenAI（gpt-transcribe）、Gemini（Gemini Transcribe 1）の文字起こし API により、音声を高精度でテキストに変換でき、必要に応じてリアルタイムの自動翻訳も利用できます。Babel Fish AI は文字起こしだけでも使用でき、用途に応じてその場で翻訳を有効にすることもできます。

[![CodeFactor](https://www.codefactor.io/repository/github/jls42/babelfishai/badge)](https://www.codefactor.io/repository/github/jls42/babelfishai) [![Codacy バッジ](https://app.codacy.com/project/badge/Grade/59bfe4cd13444ee1b4cffa58300dd043)](https://app.codacy.com/gh/jls42/BabelFishAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)

[![品質ゲートの状態](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![セキュリティ評価](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![保守性評価](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![脆弱性](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![コードの問題箇所](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![技術的負債](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_index)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![コード行数](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=ncloc)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI)

## 🌟 機能

- **高度な音声文字起こし**

    - デバイスのマイクを使用した高品質な音声収録。
    - Voxtral（Mistral AI）、gpt-transcribe（OpenAI）、Gemini Transcribe 1（Google）の API による高精度な文字起こし。
    - 複数のプロバイダーに対応し、Mistral AI、OpenAI、Gemini、カスタムエンドポイントから自由に選択可能。
    - 音声認識とテキスト表示の多言語対応により、さまざまな言語の音声入力を文字起こしし、結果（文字起こしと、有効にした場合は翻訳）を希望する言語で表示。
    - アクティブな入力欄へのテキストの自動挿入、または専用ダイアログでの表示。

- **インテリジェントな翻訳と言い換え**

    - 必要に応じて有効にできる、文字起こし結果のさまざまな言語への即時翻訳。
    - 文章の表現と明瞭さを改善するテキストの言い換え。
    - 高度な AI モデルを使用し、原文の意味に忠実な翻訳を実現。
    - 文字起こしだけの利用と、文字起こしと翻訳を組み合わせた利用を自由に選択可能。

- **強力なコンテキストメニュー**

    - 選択したテキストを即座に改善する「選択範囲を言い換える」オプション。
    - 利用可能なすべての言語をサブメニューに備えた「選択範囲を翻訳する」オプション。
    - 誤字、文法、句読点の誤りを修正する「スペルを修正する」オプション。
    - 選択したテキストを、翻訳、言い換え、修正後のテキストで直接置換。
    - ブラウザー標準のユーザーインターフェースへのシームレスな統合。

- **直感的でカスタマイズ可能なユーザーインターフェース**

    - アクティブな入力欄またはフローティングダイアログを選べる柔軟な表示モード。
    - 色、不透明度、表示時間を設定できるステータスバナー。
    - 録音の開始・停止用キーボードショートカット（Ctrl+Shift+1、Mac では ⌘+Shift+1）。
    - Firefox では、ページ内のエディターがキーの組み合わせを先に処理するサイト（ChatGPT、Notion など）向けの「優先ショートカット」を用意。インストール直後から有効で、オプションから無効化可能（[PRIVACY.md](PRIVACY.md) を参照）。
    - 結果の表示時間を制御する「開いたままにする」オプション。
    - マイクと数字の「42」を組み合わせ、ひと目で識別できる独自のアイコン。

- **高度なオプション**
    - Mistral AI、OpenAI、Gemini、Custom/LiteLLM など複数のプロバイダーに対応し、最大限の柔軟性を提供。
    - プロバイダーごとに文字起こしモデルと翻訳モデルをカスタマイズ可能。
    - 利用可能な OpenAI モデル：**GPT-6 Luna**（既定、高速応答のため推論なし）、**GPT-6.1 Terra** と **GPT-6.2 Sol**（推論を抑えた設定）、GPT-5.4 mini。文字起こし：**gpt-transcribe**。
    - 利用可能な Mistral モデル：Mistral Small（既定）、Mistral Large（推論を抑えた設定）、**Ministral 3 (3B/8B/14B)**。文字起こし：Voxtral Mini。推論を行う Mistral モデルの応答（思考ブロック）にも対応。
    - 利用可能な Gemini モデル：**Gemini 3.5 Flash-Lite**（既定、最も高速かつ低価格）、**Gemini Helium** と **Gemini 3.8 Flash**（推論を抑えた設定）。文字起こし：**Gemini Transcribe 1**。Google の Interactions API を使用し、音声入力をこの API の履歴に保存しません（`store: false`、[docs/providers/gemini.md](docs/providers/gemini.md) を参照）。
    - リストから削除されたモデルを使用していた設定は、アップデート時に自動的に変更されます。提供元が提供を終了したモデルについては、gpt-4o、gpt-4o-mini、gpt-4.1、gpt-4.1-mini（2027年1月14日 に提供終了）、gpt-5.4-nano（2027年4月1日）、gpt-4.1-nano（2026年10月23日）が gpt-6-luna に、whisper-1、gpt-4o-transcribe、gpt-4o-mini-transcribe（2027年2月26日）が gpt-transcribe に、Codestral（2026年12月31日）が Mistral Small に、Mistral Medium（2027年4月30日）が Mistral Large に切り替わります。より新しく低価格なモデルに置き換えられたモデルについては、GPT-5.6 Luna、Terra、Sol がそれぞれ gpt-6-luna、gpt-6.1-terra、gpt-6.2-sol に、GPT-5.4 が gpt-6.2-sol に、Gemini 3.5 Transcribe が Gemini Transcribe 1 に切り替わります。これらはカスタムモデルとして手動で追加すれば引き続き使用できます。Custom/LiteLLM プロバイダーのモデルは変更されません。
    - 文字起こしと翻訳・言い換えで、プロバイダーを個別に選択可能。
    - Custom プロバイダー経由で LiteLLM Proxy に対応し、ほかのモデルに接続可能。
    - 言語ファイル（\_locales）による包括的な国際化管理により、多言語のインターフェースと音声サポートを提供。

## 🌐 対応言語

Babel Fish AI の対応言語と、デモ動画へのリンクは以下のとおりです：

- [アラビア語](https://www.youtube.com/watch?v=onzOGx7nbUE)
- [ドイツ語](https://www.youtube.com/watch?v=G1QVF1NTQYE)
- [英語](https://www.youtube.com/watch?v=QC8WiIszn3Q)
- [スペイン語](https://www.youtube.com/watch?v=nA93pis4vDQ)
- [フランス語](https://www.youtube.com/watch?v=ITNFjx7Mgo4)
- [ヒンディー語](https://www.youtube.com/watch?v=FMEYdwCqoPg)
- [イタリア語](https://www.youtube.com/watch?v=QgYZt8myods)
- [日本語](https://www.youtube.com/watch?v=noHEJCnocH8)
- [韓国語](https://www.youtube.com/watch?v=YrYN75YSH3w)
- [オランダ語](https://www.youtube.com/watch?v=OnAZHzbd2NQ)
- [ポーランド語](https://www.youtube.com/watch?v=E5AVNjZYOxM)
- [ポルトガル語](https://www.youtube.com/watch?v=st0XwCV1tvo)
- [ルーマニア語](https://www.youtube.com/watch?v=H2IMpU5_Hew)
- [スウェーデン語](https://www.youtube.com/watch?v=HMMzGyW8000)
- [中国語](https://www.youtube.com/watch?v=OJe6oVA_Y0s)

## 🚀 インストール

### Chrome

1.  **ダウンロードとインストール：**

    - GitHub からこのリポジトリをクローンするか、拡張機能のフォルダーを手動でダウンロードします。
    - **または、[Chrome Web Store](https://chromewebstore.google.com/detail/babelfishai-by-jls42org/aahodplbenfmijbeahnhoklpdnmfdmbk) から拡張機能を直接インストールします。**
    - Chrome を開き、`chrome://extensions/` にアクセスします。
    - 右上の「デベロッパーモード」を有効にします。
    - 「パッケージ化されていない拡張機能を読み込む」をクリックし、Babel Fish AI のフォルダーを選択します。

2.  **確認：**
    - ブラウザーのツールバーに拡張機能の独自アイコンが表示されていることを確認します。

### Firefox

1.  **ダウンロードとインストール：**

    - バージョン 1.2.0 以降は、**Firefox 140 以上**（パソコン版）が必要です。インストール時および 1.2.0 へのアップデート時に、Firefox は拡張機能が設定したプロバイダーに送信するデータを表示します。対象となるのは、音声、選択したテキストまたは音声入力したテキスト、API キーです（[PRIVACY.md](PRIVACY.md) を参照）。
    - **[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/babelfishai-by-jls42-org/) から拡張機能を直接インストールします。**
    - または、手動でインストールする場合は、GitHub からこのリポジトリをクローンし、`./scripts/build.sh firefox` を実行します。これにより、Firefox 用のマニフェストを `manifest.json` に名前変更した `dist/firefox/` が準備されます。
    - Firefox を開き、`about:debugging#/runtime/this-firefox` にアクセスします（`about:addons` にある「ファイルからアドオンをインストール」は署名済み拡張機能専用のため、使用しません）。
    - 「一時的なアドオンを読み込む...」をクリックします。
    - `dist/firefox/manifest.json` ファイルを選択します。

2.  **確認：**
    - Firefox のツールバーに拡張機能の独自アイコンが表示されていることを確認します。

## ⚙️ 設定

1.  **AI プロバイダーの設定：**

    - 拡張機能のアイコンをクリックしてオプションを開きます。
    - ドロップダウンメニューからプロバイダー（Mistral AI、OpenAI、Gemini、Custom/LiteLLM）を選択します。
    - API キーを入力します：
        - **Mistral AI**：[console.mistral.ai/api-keys](https://console.mistral.ai/api-keys) から取得可能
        - **OpenAI**：[platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys) から取得可能
        - **Gemini**：[aistudio.google.com/apikey](https://aistudio.google.com/apikey) から取得可能。課金を有効にしたプロジェクトのキーを推奨します。無料のキーを使用し、欧州経済領域、スイス、英国以外にいる場合、Google は音声入力や送信されたテキストを製品の改善に利用する可能性があり、人間による確認が行われる場合もあります。個人情報、機微情報、機密情報は送信しないでください。キーの制限先は Gemini API にしてください（新規キーの既定設定）。ウェブサイトによる制限は設定しないでください。Chrome では、音声入力しているページからリクエストが送信されます。
    - ドロップダウンメニューの横にある切り替えスイッチでプロバイダーを有効にします。

2.  **オプションのカスタマイズ：**

    - 表示モード（アクティブな入力欄またはダイアログ）を選択します。
    - ステータスバナーの色、不透明度、表示時間を設定します。
    - 文字起こし（音声入力）とテキスト表示の言語を選択します。
    - 必要に応じて翻訳機能を有効または無効にします。

3.  **（任意）モデルの詳細設定：**

    - 各プロバイダーのオプションで「モデル設定」をクリックし、使用するモデルをカスタマイズします。
    - 文字起こしおよび翻訳・言い換え用のカスタムモデルを追加できます。
    - 複数のプロバイダーが有効な場合は、サービス（文字起こしと翻訳）ごとに使用するプロバイダーを選択できます。

4.  **複数のデバイス間での同期：**
    - すべてのデバイスで拡張機能をアップデートしてください。1.2.0 より前のバージョンは Gemini に対応していません。Gemini が選択されている場合は、以前から有効にしているプロバイダーを使用するか、何も送信しません。
    - 新しいバージョンの拡張機能が、現在のバージョンではまだ認識できないプロバイダーを保存している場合、オプションページの「新しいバージョンのプロバイダー」セクションに表示されます。そこには、すべてのデバイスからその設定を削除するボタンもあります。
    - ブラウザーがオプションの保存を拒否した場合（値が長すぎる場合など）、ページには「オプションを保存しました！」の代わりにエラーが表示され、何も保存されません。

## 🚀 LiteLLM Proxy またはカスタムエンドポイントでの利用

Babel Fish AI は [LiteLLM Proxy](https://litellm.ai/) およびその他の OpenAI 互換 API プロキシに対応しており、ほかの言語モデルを使用できます。

### 設定

1.  **プロキシをインストールして設定します：** 使用するサービス（LiteLLM など）の手順に従ってください。
2.  **Babel Fish AI 拡張機能を設定します：**
    - 拡張機能のオプションで、ドロップダウンメニューから **Custom/LiteLLM** プロバイダーを選択します。
    - API キーを入力します（必要な場合）。
    - API の URL を設定します：
        - **文字起こし URL**：例 `http://localhost:4000/v1/audio/transcriptions`
        - **チャット URL**：例 `http://localhost:4000/v1/chat/completions`
    - 切り替えスイッチでプロバイダーを有効にします。
    - LiteLLM によるリクエストのログ記録を無効にする場合は、**「NoLog」**オプションをオンにします。

**重要：**「NoLog」オプションは、Custom/LiteLLM プロバイダーで**のみ**利用できます。OpenAI、Mistral AI、Gemini の公式 API には対応していません。

## 🛠️ 技術的な仕組み

### 拡張機能のアーキテクチャ

この拡張機能は、相互に連携する複数の JavaScript ファイルで構成されています：

#### 主要ファイル

- **`manifest.json`:** 拡張機能のメイン設定ファイルです。権限、スクリプト、アクセス可能なリソースなどを定義します。マニフェストのバージョン 3 を使用し、権限 `activeTab`、`storage`、`commands`、`scripting`、`contextMenus` を宣言します。
- **`background.js`:** バックグラウンドで実行されるサービスワーカーです。イベント（アイコンのクリック、キーボードショートカット、コンテキストメニュー）を管理し、必要に応じて `content script` を挿入し、`content script` と通信します。
- **`content.js`:** ウェブページに挿入されるメインスクリプトです。各ユーティリティモジュールを連携させ、拡張機能全体の処理の流れを管理します。
- **`src/constants.js`:** 設定、状態、アクションなどの定数を定義します。

#### ユーティリティモジュール

この拡張機能は、用途別のユーティリティファイルを備えたモジュール構成を採用しています：

##### プロバイダーと API の管理

- **`src/utils/providers.js`:** AI プロバイダー（Mistral AI、OpenAI、Gemini、Custom/LiteLLM）の設定、モデル、既定の URL を含む登録情報です。
- **`src/utils/provider-store.js`:** ストレージからプロバイダーの設定を読み取り、API キーがそのプロバイダーのアドレスにのみ送信されることを確認します。
- **`src/utils/provider-adapters.js`:** プロバイダーの API 形式を扱います。認証、リクエスト本文、レスポンスとエラーの読み取りを管理します。
- **`src/utils/api-utils.js`:** 外部 API との連携、複数プロバイダーの設定の解決、音声文字起こしのための関数です。
- **`src/utils/text-processing.js`:** 翻訳、言い換え、スペル修正などのテキスト処理関数です。

##### ユーザーインターフェースと操作

- **`src/utils/ui.js`:** ユーザーインターフェース用の汎用ユーティリティ関数です。
- **`src/utils/banner-utils.js`:** ステータスバナー、その操作部品、言語選択機能を管理します。
- **`src/utils/focus-utils.js`:** フォーカスとテキスト選択範囲の保存・復元を管理します。
- **`src/utils/transcription-display.js`:** 文字起こし結果の表示を管理します。
- **`src/utils/error-utils.js`:** エラーの表示と処理を管理します。
- **`src/styles/content.css`:** ウェブページに挿入されるユーザーインターフェースの CSS スタイルです。

##### 録音とイベント

- **`src/utils/recording-utils.js`:** マイクによる録音と音声データの処理を管理します。
- **`src/utils/event-handlers.js`:** ユーザー操作に対応するイベントハンドラーを格納します。

##### 国際化と言語

- **`src/utils/languages.js`:** 拡張機能の対応言語を定義します。
- **`src/utils/languages-shared.js`:** ウェブページのコンテキストで対応する言語の一覧を定義します。
- **`src/utils/languages-data.js`:** サービスワーカーで対応する言語の一覧を定義します。
- **`src/utils/i18n.js`:** ユーザーインターフェースの国際化を管理します。

##### オプションページ

- **`src/pages/options/`:** 拡張機能のオプションページ用ファイル（HTML、CSS、JavaScript）を格納します。
### 文字起こしと翻訳の処理

#### 音声文字起こしの主な機能

1.  **録音の開始：** ユーザーは、拡張機能のアイコンをクリックするか、キーボードショートカット（Ctrl+Shift+1、Mac では ⌘+Shift+1）を使用して録音を開始します。`background script` は、録音を開始するために `content script` にメッセージを送信します。
2.  **音声の取り込み：** `content script` は `navigator.mediaDevices.getUserMedia` API を使用してマイクにアクセスし、MediaRecorder API で音声を録音します。
3.  **文字起こし：** `content script` は `transcribeAudio` 関数（`src/utils/api-utils.js`）を使用して、設定されたプロバイダーの文字起こし API（Mistral AI では Voxtral、OpenAI では gpt-transcribe、Gemini では Gemini Transcribe 1）に音声を送信します。API は文字起こしされたテキストを返します。
4.  **翻訳または文章の書き換え（任意）：**

- 翻訳オプションが有効な場合、`content script` は `translateText` 関数（`src/utils/text-processing.js`）を使用して、設定されたプロバイダーのチャット API に文字起こしされたテキストを送信します。
- 書き換えオプションが有効な場合、`rephraseText` 関数を使用して文字起こしされたテキストを改善します。

5.  **表示：** `content script` は、ページ内のアクティブな要素（テキストフィールドまたは編集可能な要素の場合）、またはカスタムダイアログに処理済みのテキストを表示します。

#### コンテキストメニュー機能

1. **テキストの選択：** ユーザーはウェブページ上のテキストを選択します。
2. **コンテキストメニュー：** 右クリックすると、次のオプションが表示されます：
    - "選択したテキストを書き換える"：文章の表現とわかりやすさを改善
    - "選択したテキストを翻訳する"：利用可能な言語のサブメニューを表示
    - "スペルを修正する"：誤字を修正
3. **処理：** 選択したオプションに応じて、次の処理を行います：
    - `rephraseText` 関数を介して、書き換えのためにテキストを送信します
    - `translateText` 関数を介して、選択した翻訳先の言語を指定し、翻訳のためにテキストを送信します
    - `correctText` 関数を介して、修正のためにテキストを送信します
4. **表示：** 選択したテキストが含まれる要素内で、元の選択範囲を処理結果に置き換えます。

### 通信

`background script` と `content script` 間の通信は、Chrome のメッセージング API（`chrome.runtime.sendMessage` および `chrome.runtime.onMessage`）を介して行われます。

### データの保存

拡張機能は `chrome.storage.sync` を使用して、以下の情報を保存します：

- AI プロバイダーの設定（API キー、選択したモデル、カスタム URL）。1.2.0 で追加された Gemini には独自のストレージキー（`extraProvider.gemini`）があり、以前のバージョンではこのキーは無視されます。
- 拡張機能のオプション（表示、翻訳、バナーの色など）。
- 翻訳先の言語設定。

これらのデータは、ユーザーのコンピューター上にあるブラウザーの拡張機能用ストレージにローカル保存されます。

### エラー処理

発生しうるエラー（API キーの未設定、文字起こしエラーなど）は、`constants.js` ファイルで定義されています。`api-utils.js` 関数と `text-processing.js` 関数は、HTTP コードに応じたわかりやすいメッセージを用いて、API 呼び出し時に発生する可能性のあるエラーを処理します。`content.js` は、ページ下部のバナーを通じてユーザーにエラーメッセージを表示します。

## 🛡️ セキュリティとプライバシー

- **データの保護：**
    - API キーはブラウザー内に安全に保存されます。
    - 拡張機能は音声データを保持しません。すべての処理はリアルタイムで行われます。
    - API との通信には、安全な HTTPS 接続を使用します。

BabelFishAI によるデータの取り扱いについて詳しくは、[プライバシーポリシー](PRIVACY.md)をご覧ください。

## 🔧 トラブルシューティング

- **マイクの問題：**

    - ブラウザーのマイクへのアクセス許可を確認してください。
    - 他のアプリケーションが同時にマイクを使用していないことを確認してください。

- **文字起こし／翻訳のエラー：**
    - API キーが有効で、利用可能な状態になっていることを確認してください。
    - インターネット接続が安定していることを確認してください。
    - エラーが発生した場合は、ブラウザーのコンソールで詳細なログを確認してください。

## 🤝 開発への協力

開発へのご協力やご提案を歓迎します。参加するには、以下の方法があります：

- GitHub の Issues セクションからバグを報告してください。
- 改善案や新機能を提案してください。
- プルリクエストを送信してください。

## 📄 ライセンス

この拡張機能は GNU Affero General Public License v3.0 (AGPL-3.0) の下で配布されています。詳細は LICENSE ファイルをご覧ください。

## 💝 支援

## この拡張機能を気に入っていただけたら、[PayPal](https://paypal.me/jls) を通じた寄付で開発を支援できます。

情熱と革新をもって jls42.org により開発された Babel Fish AI は、最先端の人工知能によって文字起こしと翻訳を新たな地平へと導きます。
