**文章由 gpt-6.1-sol 从法语翻译成中文。**

# Babel Fish AI - 人工智能语音转写与翻译扩展

<img src="images/icon128.png" alt="Babel Fish AI 图标" width="128" height="128">

**官方网站：[babelfishai.jls42.org](https://babelfishai.jls42.org/)**

[🇸🇦 العربية](README-ar.md) | [🇩🇪 Deutsch](README-de.md) | [🇺🇸 English](README-en.md) | [🇪🇸 Español](README-es.md) | [🇮🇳 हिन्दी](README-hi.md) | [🇮🇹 Italiano](README-it.md) | [🇯🇵 日本語](README-ja.md) | [🇰🇷 한국어](README-ko.md) | [🇳🇱 Nederlands](README-nl.md) | [🇵🇱 Polski](README-pl.md) | [🇵🇹 Português](README-pt.md) | [🇷🇴 Română](README-ro.md) | [🇸🇪 Svenska](README-sv.md) | [🇨🇳 中文](README-zh.md)

**要使用此扩展，您需要获取一家受支持服务提供商的 API 密钥：**

|                             服务提供商                             | 获取 API 密钥                                                                               |
| :--------------------------------------------------------------: | :------------------------------------------------------------------------------------------------ |
| <img src="images/mistral-logo.png" alt="Mistral AI" height="30"> | **Mistral AI**：[console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)               |
|   <img src="images/openai-logo.png" alt="OpenAI" height="30">    | **OpenAI**：[platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys) |
|   <img src="images/gemini-logo.png" alt="Gemini" height="30">    | **Gemini (Google)**：[aistudio.google.com/apikey](https://aistudio.google.com/apikey)            |
|                                🚅                                | **Custom/LiteLLM**：用于连接您自己的 API 端点                                      |

Babel Fish AI 是一款创新的浏览器扩展，支持多家服务提供商，提供强大的语音转写功能。借助 Mistral AI（Voxtral）、OpenAI（gpt-transcribe）或 Gemini（Gemini Transcribe 1）的转写 API，将您的语音高精度地转换为文本，并可选择启用实时自动翻译。您可以仅使用 Babel Fish AI 进行转写，也可以根据需要随时启用翻译。

[![CodeFactor](https://www.codefactor.io/repository/github/jls42/babelfishai/badge)](https://www.codefactor.io/repository/github/jls42/babelfishai) [![Codacy 徽章](https://app.codacy.com/project/badge/Grade/59bfe4cd13444ee1b4cffa58300dd043)](https://app.codacy.com/gh/jls42/BabelFishAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)

[![质量门禁状态](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![安全评级](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![可维护性评级](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![漏洞](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![代码异味](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![技术债务](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_index)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![代码行数](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=ncloc)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI)

## 🌟 功能

- **高级语音转写**

    - 通过设备麦克风采集高质量音频。
    - 通过 Voxtral（Mistral AI）、gpt-transcribe（OpenAI）或 Gemini Transcribe 1（Google）API 进行精准转写。
    - 支持多家服务提供商：可自由选择 Mistral AI、OpenAI、Gemini 或自定义端点。
    - 支持多语言语音识别和文本显示，能够转写不同语言的语音输入，并以您选择的语言显示结果（转写以及启用时的翻译）。
    - 自动将文本插入当前输入框，或在专用对话框中显示。

- **智能翻译与改写**

    - 即时将转写内容翻译为多种语言，可按需启用。
    - 改写文本，改善文风和表达的清晰度。
    - 使用先进的人工智能模型，确保译文忠实于原意。
    - 可自由选择仅使用转写，或结合使用转写与翻译。

- **强大的右键菜单**

    - “改写所选内容”选项可即时改善您选中的文本。
    - “翻译所选内容”选项提供包含所有可用语言的子菜单。
    - “纠正拼写”选项可纠正拼写、语法和标点错误。
    - 直接将所选文本替换为翻译、改写或纠正后的版本。
    - 与浏览器原生用户界面无缝集成。

- **直观且可自定义的用户界面**

    - 灵活的显示模式：当前输入框或浮动对话框。
    - 可配置状态栏的颜色、不透明度和显示时长。
    - 使用键盘快捷键（Ctrl+Shift+1，Mac 上为 ⌘+Shift+1）开始或停止录音。
    - 在 Firefox 中，对于页面编辑器会拦截该组合键的网站（ChatGPT、Notion 等），提供“优先快捷键”：安装后即启用，可在选项中关闭（参见 [PRIVACY.md](PRIVACY.md)）。
    - “保持打开”选项可控制结果的显示时长。
    - 自定义图标融合了麦克风和数字“42”，便于快速识别。

- **高级选项**
    - 支持多家服务提供商：Mistral AI、OpenAI、Gemini 和 Custom/LiteLLM，提供充分的灵活性。
    - 可为每家服务提供商自定义转写和翻译模型。
    - 可用的 OpenAI 模型：**GPT-6 Luna**（默认，不进行思考以快速响应）、**GPT-6.1 Terra** 和 **GPT-6.2 Sol**（降低思考强度），以及 GPT-5.4 mini。转写模型：**gpt-transcribe**。
    - 可用的 Mistral 模型：Mistral Small（默认）、Mistral Large（降低思考强度）和 **Ministral 3 (3B/8B/14B)**。转写模型：Voxtral Mini。支持 Mistral 推理模型的响应（思考块）。
    - 可用的 Gemini 模型：**Gemini 3.5 Flash-Lite**（默认，速度最快且价格最低）、**Gemini Helium** 和 **Gemini 3.8 Flash**（降低思考强度）。转写模型：**Gemini Transcribe 1**，通过 Google 的 Interactions API 使用，不会将口述内容保存到该 API 的历史记录中（`store: false`，参见 [docs/providers/gemini.md](docs/providers/gemini.md)）。
    - 如果设置中使用的模型已从列表中移除，更新时会自动调整这些设置。服务提供商已停用的模型：gpt-4o、gpt-4o-mini、gpt-4.1、gpt-4.1-mini（于 2027年1月14日 停用）、gpt-5.4-nano（2027年4月1日）和 gpt-4.1-nano（2026年10月23日）改用 gpt-6-luna，whisper-1、gpt-4o-transcribe 和 gpt-4o-mini-transcribe（2027年2月26日）改用 gpt-transcribe，Codestral（2026年12月31日）改用 Mistral Small，Mistral Medium（2027年4月30日）改用 Mistral Large。由更新且更便宜的模型替代的模型：GPT-5.6 Luna、Terra 和 Sol 分别改用 gpt-6-luna、gpt-6.1-terra 和 gpt-6.2-sol，GPT-5.4 改用 gpt-6.2-sol，Gemini 3.5 Transcribe 改用 Gemini Transcribe 1；如果手动将这些模型添加到自定义模型中，仍可使用。Custom/LiteLLM 服务提供商的模型保持不变。
    - 可分别为转写和翻译／改写选择服务提供商。
    - 通过 Custom 服务提供商兼容 LiteLLM Proxy，可连接其他模型。
    - 通过语言文件（\_locales）全面管理国际化，提供多语言界面和语音支持。

## 🌐 支持的语言

以下是 Babel Fish AI 支持的语言及其演示视频链接：

- [阿拉伯语](https://www.youtube.com/watch?v=onzOGx7nbUE)
- [德语](https://www.youtube.com/watch?v=G1QVF1NTQYE)
- [英语](https://www.youtube.com/watch?v=QC8WiIszn3Q)
- [西班牙语](https://www.youtube.com/watch?v=nA93pis4vDQ)
- [法语](https://www.youtube.com/watch?v=ITNFjx7Mgo4)
- [印地语](https://www.youtube.com/watch?v=FMEYdwCqoPg)
- [意大利语](https://www.youtube.com/watch?v=QgYZt8myods)
- [日语](https://www.youtube.com/watch?v=noHEJCnocH8)
- [韩语](https://www.youtube.com/watch?v=YrYN75YSH3w)
- [荷兰语](https://www.youtube.com/watch?v=OnAZHzbd2NQ)
- [波兰语](https://www.youtube.com/watch?v=E5AVNjZYOxM)
- [葡萄牙语](https://www.youtube.com/watch?v=st0XwCV1tvo)
- [罗马尼亚语](https://www.youtube.com/watch?v=H2IMpU5_Hew)
- [瑞典语](https://www.youtube.com/watch?v=HMMzGyW8000)
- [中文](https://www.youtube.com/watch?v=OJe6oVA_Y0s)

## 🚀 安装

### Chrome

1.  **下载与安装：**

    - 从 GitHub 克隆此仓库，或手动下载扩展文件夹。
    - **也可直接从 [Chrome Web Store](https://chromewebstore.google.com/detail/babelfishai-by-jls42org/aahodplbenfmijbeahnhoklpdnmfdmbk) 安装扩展**
    - 打开 Chrome 并前往 `chrome://extensions/`。
    - 启用右上角的“开发者模式”。
    - 点击“加载已解压的扩展程序”，然后选择 Babel Fish AI 文件夹。

2.  **验证：**
    - 确认扩展及其自定义图标已显示在浏览器工具栏中。

### Firefox

1.  **下载与安装：**

    - 自 1.2.0 版本起，需要使用 **Firefox 140 或更高版本**（桌面版）。安装时以及更新到 1.2.0 时，Firefox 会显示扩展向您配置的服务提供商传输哪些数据：您的语音、所选或口述的文本，以及您的 API 密钥（参见 [PRIVACY.md](PRIVACY.md)）。
    - **直接从 [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/babelfishai-by-jls42-org/) 安装扩展**
    - 如需手动安装：从 GitHub 克隆此仓库，然后运行 `./scripts/build.sh firefox`，该命令会准备好 `dist/firefox/`，并将其中的 Firefox 扩展清单重命名为 `manifest.json`。
    - 打开 Firefox 并前往 `about:debugging#/runtime/this-firefox`（不要使用 `about:addons` 中的“从文件安装附加组件”，该功能仅适用于已签名的扩展）。
    - 点击“临时载入附加组件……”。
    - 选择 `dist/firefox/manifest.json` 文件。

2.  **验证：**
    - 确认扩展及其自定义图标已显示在 Firefox 工具栏中。

## ⚙️ 配置

1.  **配置人工智能服务提供商：**

    - 点击扩展图标以访问选项。
    - 在下拉菜单中选择服务提供商（Mistral AI、OpenAI、Gemini 或 Custom/LiteLLM）。
    - 输入您的 API 密钥：
        - **Mistral AI**：可在 [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys) 获取
        - **OpenAI**：可在 [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys) 获取
        - **Gemini**：可在 [aistudio.google.com/apikey](https://aistudio.google.com/apikey) 获取。建议使用已启用结算的项目的密钥：使用免费密钥时，如果您位于欧洲经济区、瑞士和英国以外的地区，Google 可能会使用您的口述内容和发送的文本来改进其产品，也可能由人工审阅；请勿发送任何个人、敏感或机密信息。将密钥限制为仅可用于 Gemini API（新密钥的默认设置），切勿限制为特定网站：在 Chrome 中，请求会从您进行口述的页面发出。
    - 使用下拉菜单旁的开关启用服务提供商。

2.  **自定义选项：**

    - 选择显示模式（当前输入框或对话框）。
    - 配置状态栏的颜色、不透明度和显示时长。
    - 选择转写（语音输入）和文本显示所用的语言。
    - 根据需要启用或关闭翻译功能。

3.  **（可选）高级模型配置：**

    - 在各服务提供商的选项中，点击“模型配置”以自定义所用模型。
    - 您可以添加自定义转写和翻译／改写模型。
    - 如果启用了多家服务提供商，可以为每项服务（转写和翻译）选择使用哪一家。

4.  **多设备同步：**
    - 在所有设备上更新扩展。早于 1.2.0 的版本不支持 Gemini：如果选择了 Gemini，旧版本会使用您已启用的某家旧服务提供商，或不发送任何内容。
    - 如果较新版本的扩展保存了您当前版本尚不支持的服务提供商，选项页面会在“较新版本的服务提供商”部分中提示，并提供按钮，以便从所有设备中删除其设置。
    - 如果浏览器拒绝保存选项（例如某个值过长），页面会显示错误，而不会显示“选项已保存！”，并且不会保存任何内容。

## 🚀 结合 LiteLLM Proxy 或自定义端点使用

Babel Fish AI 兼容 [LiteLLM Proxy](https://litellm.ai/) 以及其他兼容 OpenAI 的 API 代理，可用于连接其他语言模型。

### 配置

1.  **安装并配置代理：** 按照您所用服务（LiteLLM 等）的说明操作。
2.  **配置 Babel Fish AI 扩展：**
    - 在扩展选项的下拉菜单中，选择 **Custom/LiteLLM** 服务提供商。
    - 输入您的 API 密钥（如有需要）。
    - 配置 API URL：
        - **转写 URL**：例如 `http://localhost:4000/v1/audio/transcriptions`
        - **聊天 URL**：例如 `http://localhost:4000/v1/chat/completions`
    - 使用开关启用服务提供商。
    - 如果希望禁止 LiteLLM 记录请求日志，请勾选 **“NoLog”** 选项。

**重要提示：**“NoLog”选项**仅**在 Custom/LiteLLM 服务提供商中可用。它不兼容 OpenAI、Mistral AI 或 Gemini 的官方 API。

## 🛠️ 技术原理

### 扩展架构

此扩展由多个相互协作的 JavaScript 文件组成：

#### 主要文件

- **`manifest.json`:** 扩展的主要配置文件。它定义权限、脚本、可访问资源等。使用第 3 版扩展清单，并声明 `activeTab`、`storage`、`commands`、`scripting` 和 `contextMenus` 权限。
- **`background.js`:** 在后台运行的 service worker。它负责处理事件（点击图标、键盘快捷键、右键菜单），在需要时注入 `content script`，并与 `content script` 通信。
- **`content.js`:** 注入网页的主脚本。它协调各个工具模块，并管理扩展的整体流程。
- **`src/constants.js`:** 定义配置、状态、操作等常量。

#### 工具模块

扩展采用模块化架构，包含多个各司其职的工具文件：

##### 服务提供商与 API 管理

- **`src/utils/providers.js`:** 人工智能服务提供商（Mistral AI、OpenAI、Gemini、Custom/LiteLLM）注册表，包含其配置、模型和默认 URL。
- **`src/utils/provider-store.js`:** 从存储中读取服务提供商设置，并确保 API 密钥仅发送至所属服务提供商的地址。
- **`src/utils/provider-adapters.js`:** 服务提供商的 API 格式：身份验证、请求体、响应及错误解析。
- **`src/utils/api-utils.js`:** 提供与外部 API 交互、解析多服务提供商配置以及音频转写的函数。
- **`src/utils/text-processing.js`:** 文本处理函数：翻译、改写、拼写纠正。

##### 用户界面与交互

- **`src/utils/ui.js`:** 用户界面的通用工具函数。
- **`src/utils/banner-utils.js`:** 管理状态栏、其控件以及语言选择器。
- **`src/utils/focus-utils.js`:** 管理焦点和文本选区的保存与恢复。
- **`src/utils/transcription-display.js`:** 管理转写结果的显示。
- **`src/utils/error-utils.js`:** 管理错误的显示与处理。
- **`src/styles/content.css`:** 注入网页的用户界面所用的 CSS 样式。

##### 录音与事件

- **`src/utils/recording-utils.js`:** 管理麦克风录音和音频数据处理。
- **`src/utils/event-handlers.js`:** 包含用户交互的事件处理程序。

##### 国际化与语言

- **`src/utils/languages.js`:** 定义扩展支持的语言。
- **`src/utils/languages-shared.js`:** 定义网页上下文支持的语言列表。
- **`src/utils/languages-data.js`:** 定义 service worker 支持的语言列表。
- **`src/utils/i18n.js`:** 管理用户界面的国际化。

##### 选项页面

- **`src/pages/options/`:** 包含扩展选项页面的文件（HTML、CSS、JavaScript）。
### 转录与翻译流程

#### 语音转录核心功能

1.  **开始录音：** 用户点击扩展图标或使用键盘快捷键（Ctrl+Shift+1，Mac 上为 ⌘+Shift+1）开始录音。`background script` 向 `content script` 发送消息以开始录音。
2.  **音频采集：** `content script` 使用 `navigator.mediaDevices.getUserMedia` API 访问麦克风，并通过 MediaRecorder API 录制音频。
3.  **转录：** `content script` 使用 `transcribeAudio` 函数（`src/utils/api-utils.js`）将音频发送到已配置服务提供商的转录 API（Mistral AI 使用 Voxtral，OpenAI 使用 gpt-transcribe，Gemini 使用 Gemini Transcribe 1）。API 返回转录文本。
4.  **翻译或改写（可选）：**

- 如果启用了翻译选项，`content script` 会使用 `translateText` 函数（`src/utils/text-processing.js`）将转录文本发送到已配置服务提供商的聊天 API。
- 如果启用了改写选项，则使用 `rephraseText` 函数来改善转录文本。

5.  **显示：** `content script` 将处理后的文本显示在页面当前焦点所在的元素中（如果该元素是文本框或可编辑元素），或显示在自定义对话框中。

#### 右键菜单功能

1. **选择文本：** 用户在网页上选择文本。
2. **右键菜单：** 点击鼠标右键会显示以下选项：
    - “改写所选文本”，用于改善文风和清晰度
    - “翻译所选文本”，附带可用语言的子菜单
    - “纠正拼写”，用于修正拼写错误
3. **处理：** 根据所选选项：
    - 通过 `rephraseText` 函数发送文本进行改写
    - 通过 `translateText` 函数发送文本，翻译为所选目标语言
    - 通过 `correctText` 函数发送文本进行纠错
4. **显示：** 处理结果会在所选文本所在的元素中替换原始选区内容。

### 通信

`background script` 与 `content script` 通过 Chrome 消息 API（`chrome.runtime.sendMessage` 和 `chrome.runtime.onMessage`）进行通信。

### 数据存储

扩展使用 `chrome.storage.sync` 存储以下内容：

- 人工智能服务提供商的配置（API 密钥、所选模型、自定义 URL）。在 1.2.0 版本中新增的 Gemini 拥有独立的存储键（`extraProvider.gemini`），旧版本会忽略此键。
- 扩展选项（显示、翻译、横幅颜色等）。
- 翻译语言偏好。

这些数据保存在您计算机上的浏览器扩展本地存储中。

### 错误处理

可能出现的错误（缺少 API 密钥、转录错误等）在 `constants.js` 文件中定义。`api-utils.js` 和 `text-processing.js` 函数负责处理 API 调用中可能出现的错误，并根据 HTTP 状态码提供更清晰的提示。`content.js` 通过页面底部的横幅向用户显示错误消息。

## 🛡️ 安全与隐私

- **数据保护：**
    - API 密钥安全地存储在浏览器中。
    - 扩展不会保留您的音频数据；所有处理均实时进行。
    - 与 API 的通信通过安全的 HTTPS 连接进行。

有关 BabelFishAI 如何处理您的数据的完整信息，请参阅我们的[隐私政策](PRIVACY.md)。

## 🔧 故障排查

- **麦克风问题：**

    - 检查浏览器中的麦克风访问权限。
    - 确保没有其他应用程序同时使用麦克风。

- **转录或翻译错误：**
    - 检查 API 密钥是否有效且已启用。
    - 确保网络连接稳定。
    - 出现错误时，请查看浏览器控制台中的详细日志。

## 🤝 贡献

欢迎贡献和建议。您可以通过以下方式参与：

- 通过 GitHub 的问题页面报告缺陷。
- 提出改进建议或新功能。
- 提交拉取请求。

## 📄 许可证

本扩展依据 GNU Affero 通用公共许可证 v3.0（AGPL-3.0）分发。更多详情请参阅 LICENSE 文件。

## 💝 支持

## 如果您喜欢此扩展，可以通过 [PayPal](https://paypal.me/jls) 捐款，支持其开发。

Babel Fish AI 由 jls42.org 秉持热情与创新精神开发，借助先进的人工智能技术，将转录与翻译推向新的境界。
