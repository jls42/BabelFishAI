**مقال مترجم من الفرنسية إلى العربية باستخدام gpt-6.1-sol.**

# Babel Fish AI - إضافة للتفريغ الصوتي والترجمة بالذكاء الاصطناعي

<img src="images/icon128.png" alt="أيقونة Babel Fish AI" width="128" height="128">

**الموقع الرسمي: [babelfishai.jls42.org](https://babelfishai.jls42.org/)**

[🇸🇦 العربية](README-ar.md) | [🇩🇪 Deutsch](README-de.md) | [🇺🇸 English](README-en.md) | [🇪🇸 Español](README-es.md) | [🇮🇳 हिन्दी](README-hi.md) | [🇮🇹 Italiano](README-it.md) | [🇯🇵 日本語](README-ja.md) | [🇰🇷 한국어](README-ko.md) | [🇳🇱 Nederlands](README-nl.md) | [🇵🇱 Polski](README-pl.md) | [🇵🇹 Português](README-pt.md) | [🇷🇴 Română](README-ro.md) | [🇸🇪 Svenska](README-sv.md) | [🇨🇳 中文](README-zh.md)

**لاستخدام الإضافة، ستحتاج إلى مفتاح API من أحد المزوّدين المدعومين:**

|                             المزوّد                             | الحصول على مفتاح API                                                                               |
| :--------------------------------------------------------------: | :------------------------------------------------------------------------------------------------ |
| <img src="images/mistral-logo.png" alt="Mistral AI" height="30"> | **Mistral AI**: [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)               |
|   <img src="images/openai-logo.png" alt="OpenAI" height="30">    | **OpenAI**: [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys) |
|   <img src="images/gemini-logo.png" alt="Gemini" height="30">    | **Gemini (Google)**: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)            |
|                                🚅                                | **Custom/LiteLLM**: لاستخدام نقاط نهاية API الخاصة بك                                      |

Babel Fish AI إضافة مبتكرة للمتصفح صُمّمت لتوفير تفريغ صوتي قوي مع دعم مزوّدين متعددين. حوّل صوتك إلى نص بدقة فائقة بفضل واجهات API للتفريغ الصوتي من Mistral AI ‏(Voxtral) أو OpenAI ‏(gpt-transcribe) أو Gemini ‏(Gemini Transcribe 1)، واستفد اختيارياً من الترجمة الآلية في الوقت الفعلي. يمكنك استخدام Babel Fish AI للتفريغ الصوتي وحده أو تفعيل الترجمة الفورية حسب احتياجاتك.

[![CodeFactor](https://www.codefactor.io/repository/github/jls42/babelfishai/badge)](https://www.codefactor.io/repository/github/jls42/babelfishai) [![شارة Codacy](https://app.codacy.com/project/badge/Grade/59bfe4cd13444ee1b4cffa58300dd043)](https://app.codacy.com/gh/jls42/BabelFishAI/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)

[![حالة بوابة الجودة](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![تقييم الأمان](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![تقييم قابلية الصيانة](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![الثغرات الأمنية](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![مؤشرات ضعف الشيفرة](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![الدين التقني](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=sqale_index)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI) [![أسطر الشيفرة](https://sonarcloud.io/api/project_badges/measure?project=jls42_BabelFishAI&metric=ncloc)](https://sonarcloud.io/summary/new_code?id=jls42_BabelFishAI)

## 🌟 الميزات

- **التفريغ الصوتي المتقدم**

    - التقاط صوت عالي الجودة عبر ميكروفون جهازك.
    - تفريغ دقيق عبر واجهات API الخاصة بـ Voxtral ‏(Mistral AI) أو gpt-transcribe ‏(OpenAI) أو Gemini Transcribe 1 ‏(Google).
    - دعم مزوّدين متعددين: اختر بحرية بين Mistral AI أو OpenAI أو Gemini أو نقطة نهاية مخصصة.
    - دعم لغات متعددة للتعرف على الكلام وعرض النص، مما يتيح تفريغ المدخلات الصوتية بلغات مختلفة وعرض النتائج (التفريغ والترجمة، إذا كانت مفعّلة) باللغة التي تختارها.
    - إدراج النص تلقائياً في الحقل النشط أو عرضه في مربع حوار مخصص.

- **الترجمة وإعادة الصياغة الذكيتان**

    - ترجمة فورية للنصوص المفرّغة إلى لغات متعددة، تُفعّل عند الحاجة.
    - إعادة صياغة النص لتحسين أسلوبه ووضوحه.
    - استخدام نموذج ذكاء اصطناعي متقدم لضمان ترجمة أمينة للمعنى الأصلي.
    - حرية الاختيار بين استخدام التفريغ الصوتي وحده أو الجمع بين التفريغ والترجمة.

- **قائمة سياق قوية**

    - خيار "إعادة صياغة النص المحدد" لتحسين نصوصك المحددة فوراً.
    - خيار "ترجمة النص المحدد" مع قائمة فرعية تضم جميع اللغات المتاحة.
    - خيار "تصحيح الإملاء" لتصحيح الأخطاء الإملائية والنحوية وأخطاء علامات الترقيم.
    - استبدال النص المحدد مباشرة بنسخته المترجمة أو المعاد صياغتها أو المصححة.
    - تكامل تام مع واجهة المستخدم الأصلية للمتصفح.

- **واجهة مستخدم سهلة الاستخدام وقابلة للتخصيص**

    - وضع عرض مرن: حقل الإدخال النشط أو نافذة حوار عائمة.
    - شريط حالة قابل للضبط مع إمكانية اختيار الألوان والعتامة ومدة العرض.
    - اختصار لوحة مفاتيح (Ctrl+Shift+1 أو ⌘+Shift+1 على Mac) لبدء التسجيل وإيقافه.
    - في Firefox، «اختصار ذو أولوية» للمواقع التي يعترض محرر صفحاتها مجموعة المفاتيح هذه (ChatGPT، Notion…): يُفعّل منذ التثبيت، ويمكن تعطيله من الخيارات (انظر [PRIVACY.md](PRIVACY.md)).
    - خيار "إبقاء مفتوحاً" للتحكم في مدة عرض النتائج.
    - أيقونة مخصصة تضم ميكروفوناً والعدد "42" لتمييزها فوراً.

- **خيارات متقدمة**
    - دعم مزوّدين متعددين: Mistral AI وOpenAI وGemini وCustom/LiteLLM لتوفير أقصى قدر من المرونة.
    - إمكانية تخصيص نماذج التفريغ والترجمة لكل مزوّد.
    - نماذج OpenAI المتاحة: **GPT-6 Luna** (الافتراضي، دون تفكير للاستجابة بسرعة)، و**GPT-6.1 Terra** و**GPT-6.2 Sol** (بتفكير محدود)، وGPT-5.4 mini. التفريغ الصوتي: **gpt-transcribe**.
    - نماذج Mistral المتاحة: Mistral Small (الافتراضي)، وMistral Large (بتفكير محدود)، و**Ministral 3 (3B/8B/14B)**. التفريغ الصوتي: Voxtral Mini. تُدعم استجابات نماذج Mistral التي تستخدم الاستدلال (كتل التفكير).
    - نماذج Gemini المتاحة: **Gemini 3.5 Flash-Lite** (الافتراضي، الأسرع والأقل تكلفة)، و**Gemini Helium** و**Gemini 3.8 Flash** (بتفكير محدود). التفريغ الصوتي: **Gemini Transcribe 1**، عبر API Interactions من Google، دون حفظ الإملاءات في سجل هذه الواجهة (`store: false`، انظر [docs/providers/gemini.md](docs/providers/gemini.md)).
    - تتغير الإعدادات التي كانت تستخدم نموذجاً أُزيل من القائمة تلقائياً عند التحديث. النماذج التي أوقفها مزوّدوها: تنتقل gpt-4o وgpt-4o-mini وgpt-4.1 وgpt-4.1-mini (الإيقاف في 14/01/2027)، وgpt-5.4-nano ‏(01/04/2027) وgpt-4.1-nano ‏(23/10/2026) إلى gpt-6-luna، وتنتقل whisper-1 وgpt-4o-transcribe وgpt-4o-mini-transcribe ‏(26/02/2027) إلى gpt-transcribe، وCodestral ‏(31/12/2026) إلى Mistral Small، وMistral Medium ‏(30/04/2027) إلى Mistral Large. النماذج المستبدلة بنماذج أحدث وأقل تكلفة: تنتقل GPT-5.6 Luna وTerra وSol إلى gpt-6-luna وgpt-6.1-terra وgpt-6.2-sol، وينتقل GPT-5.4 إلى gpt-6.2-sol، وGemini 3.5 Transcribe إلى Gemini Transcribe 1؛ وتظل قابلة للاستخدام إذا أضفتها يدوياً إلى نماذجك المخصصة. لا تتغير نماذج المزوّد Custom/LiteLLM.
    - اختيار مستقل للمزوّد المستخدم في التفريغ الصوتي والمزوّد المستخدم في الترجمة وإعادة الصياغة.
    - التوافق مع LiteLLM Proxy عبر المزوّد Custom للاتصال بنماذج بديلة.
    - إدارة شاملة للتدويل بفضل ملفات اللغات (\_locales)، مما يوفر واجهة ودعماً صوتياً بلغات متعددة.

## 🌐 اللغات المدعومة

فيما يلي قائمة اللغات التي يدعمها Babel Fish AI، مع روابط إلى مقاطع فيديو توضيحية:

- [العربية](https://www.youtube.com/watch?v=onzOGx7nbUE)
- [الألمانية](https://www.youtube.com/watch?v=G1QVF1NTQYE)
- [الإنجليزية](https://www.youtube.com/watch?v=QC8WiIszn3Q)
- [الإسبانية](https://www.youtube.com/watch?v=nA93pis4vDQ)
- [الفرنسية](https://www.youtube.com/watch?v=ITNFjx7Mgo4)
- [الهندية](https://www.youtube.com/watch?v=FMEYdwCqoPg)
- [الإيطالية](https://www.youtube.com/watch?v=QgYZt8myods)
- [اليابانية](https://www.youtube.com/watch?v=noHEJCnocH8)
- [الكورية](https://www.youtube.com/watch?v=YrYN75YSH3w)
- [الهولندية](https://www.youtube.com/watch?v=OnAZHzbd2NQ)
- [البولندية](https://www.youtube.com/watch?v=E5AVNjZYOxM)
- [البرتغالية](https://www.youtube.com/watch?v=st0XwCV1tvo)
- [الرومانية](https://www.youtube.com/watch?v=H2IMpU5_Hew)
- [السويدية](https://www.youtube.com/watch?v=HMMzGyW8000)
- [الصينية](https://www.youtube.com/watch?v=OJe6oVA_Y0s)

## 🚀 التثبيت

### Chrome

1.  **التنزيل والتثبيت:**

    - استنسخ هذا المستودع من GitHub أو نزّل مجلد الإضافة يدوياً.
    - **أو ثبّت الإضافة مباشرة من [Chrome Web Store](https://chromewebstore.google.com/detail/babelfishai-by-jls42org/aahodplbenfmijbeahnhoklpdnmfdmbk)**
    - افتح Chrome وانتقل إلى `chrome://extensions/`.
    - فعّل «وضع المطوّر» في أعلى اليمين.
    - انقر على «تحميل إضافة غير مضغوطة» وحدد مجلد Babel Fish AI.

2.  **التحقق:**
    - تأكد من ظهور الإضافة في شريط أدوات المتصفح بأيقونتها المخصصة.

### Firefox

1.  **التنزيل والتثبيت:**

    - يلزم **Firefox 140 أو أحدث** (على الحاسوب) اعتباراً من الإصدار 1.2.0. عند التثبيت، وعند التحديث إلى الإصدار 1.2.0، يعرض Firefox البيانات التي ترسلها الإضافة إلى المزوّد الذي تضبطه: صوتك، والنص المحدد أو المملى، ومفتاح API الخاص بك (انظر [PRIVACY.md](PRIVACY.md)).
    - **ثبّت الإضافة مباشرة من [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/babelfishai-by-jls42-org/)**
    - أو للتثبيت اليدوي: استنسخ هذا المستودع من GitHub، ثم شغّل `./scripts/build.sh firefox`، الذي يجهّز `dist/firefox/` مع إعادة تسمية ملف manifest الخاص بـ Firefox إلى `manifest.json`.
    - افتح Firefox وانتقل إلى `about:debugging#/runtime/this-firefox` (وليس «تثبيت إضافة من ملف» في `about:addons`، المخصص للإضافات الموقّعة).
    - انقر على «تحميل إضافة مؤقتة...».
    - حدد الملف `dist/firefox/manifest.json`.

2.  **التحقق:**
    - تأكد من ظهور الإضافة في شريط أدوات Firefox بأيقونتها المخصصة.

## ⚙️ الإعداد

1.  **إعداد مزوّد الذكاء الاصطناعي:**

    - انقر على أيقونة الإضافة للوصول إلى الخيارات.
    - حدد المزوّد من القائمة المنسدلة (Mistral AI أو OpenAI أو Gemini أو Custom/LiteLLM).
    - أدخل مفتاح API الخاص بك:
        - **Mistral AI**: متاح على [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)
        - **OpenAI**: متاح على [platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys)
        - **Gemini**: متاح على [aistudio.google.com/apikey](https://aistudio.google.com/apikey). يُفضّل استخدام مفتاح لمشروع مفعّلة فيه الفوترة: عند استخدام مفتاح مجاني، إذا كنت خارج المنطقة الاقتصادية الأوروبية وسويسرا والمملكة المتحدة، فقد تستخدم Google إملاءاتك والنصوص المرسلة لتحسين منتجاتها، مع احتمال مراجعتها بشرياً؛ فلا ترسل أي معلومات شخصية أو حساسة أو سرية. قيّد المفتاح بواجهة API الخاصة بـ Gemini (الإعداد الافتراضي للمفاتيح الجديدة)، ولا تقيّده بمواقع ويب أبداً: ففي Chrome، تنطلق الطلبات من الصفحة التي تملي فيها.
    - فعّل المزوّد باستخدام مفتاح التبديل بجانب القائمة المنسدلة.

2.  **تخصيص الخيارات:**

    - اختر وضع العرض (الحقل النشط أو مربع الحوار).
    - اضبط لون شريط الحالة وعتامته ومدة عرضه.
    - حدد لغات التفريغ الصوتي (الإدخال الصوتي) وعرض النص.
    - فعّل ميزة الترجمة أو عطّلها حسب احتياجاتك.

3.  **(اختياري) الإعداد المتقدم للنماذج:**

    - في خيارات كل مزوّد، انقر على "إعداد النماذج" لتخصيص النماذج المستخدمة.
    - يمكنك إضافة نماذج مخصصة للتفريغ الصوتي والترجمة وإعادة الصياغة.
    - إذا كان هناك عدة مزوّدين مفعّلين، يمكنك اختيار المزوّد المستخدم لكل خدمة (التفريغ الصوتي والترجمة).

4.  **أجهزة متعددة متزامنة:**
    - حدّث الإضافة على جميع أجهزتك. الإصدارات الأقدم من 1.2.0 لا تتعرف على Gemini: إذا كان Gemini محدداً، فإنها تستخدم مزوّداً قديماً فعّلته، أو لا ترسل شيئاً.
    - إذا سجّل إصدار أحدث من الإضافة مزوّداً لا يتعرف عليه إصدارك بعد، فستشير صفحة الخيارات إلى ذلك في قسم «مزوّدو إصدار أحدث»، مع زر لمسح إعداداته من جميع أجهزتك.
    - إذا رفض المتصفح حفظ خياراتك (مثلاً بسبب قيمة طويلة جداً)، فستعرض الصفحة الخطأ بدلاً من «تم حفظ الخيارات!» ولن تحفظ شيئاً.

## 🚀 الاستخدام مع LiteLLM Proxy أو نقاط نهاية مخصصة

يتوافق Babel Fish AI مع [LiteLLM Proxy](https://litellm.ai/) وخوادم وسيطة أخرى لواجهات API متوافقة مع OpenAI، مما يتيح استخدام نماذج لغوية بديلة.

### الإعداد

1.  **ثبّت الخادم الوسيط واضبطه:** اتبع تعليمات الخدمة التي تستخدمها (LiteLLM، إلخ).
2.  **اضبط إضافة Babel Fish AI:**
    - في خيارات الإضافة، حدد المزوّد **Custom/LiteLLM** من القائمة المنسدلة.
    - أدخل مفتاح API الخاص بك (إذا لزم الأمر).
    - اضبط عناوين URL لواجهات API:
        - **URL التفريغ الصوتي**: مثلاً `http://localhost:4000/v1/audio/transcriptions`
        - **URL الدردشة**: مثلاً `http://localhost:4000/v1/chat/completions`
    - فعّل المزوّد باستخدام مفتاح التبديل.
    - حدد الخيار **"NoLog"** إذا كنت ترغب في تعطيل تسجيل الطلبات بواسطة LiteLLM.

**مهم:** يتوفر خيار "NoLog" **حصرياً** لدى المزوّد Custom/LiteLLM. وهو غير متوافق مع واجهات API الرسمية الخاصة بـ OpenAI أو Mistral AI أو Gemini.

## 🛠️ آلية العمل التقنية

### بنية الإضافة

تتكون الإضافة من عدة ملفات JavaScript تتفاعل فيما بينها:

#### الملفات الرئيسية

- **`manifest.json`:** ملف الإعداد الرئيسي للإضافة. يحدد الأذونات والبرامج النصية والموارد التي يمكن الوصول إليها، إلخ. يستخدم الإصدار 3 من manifest ويعلن عن الأذونات `activeTab` و`storage` و`commands` و`scripting` و`contextMenus`.
- **`background.js`:** هو service worker الذي يعمل في الخلفية. يدير الأحداث (النقر على الأيقونة، واختصارات لوحة المفاتيح، وقائمة السياق)، ويحقن `content script` عند الحاجة، ويتواصل مع `content script`.
- **`content.js`:** البرنامج النصي الرئيسي الذي يُحقن في صفحات الويب. ينسق بين الوحدات المساعدة المختلفة ويدير سير العمل العام للإضافة.
- **`src/constants.js`:** يحدد ثوابت الإعداد والحالات والإجراءات، إلخ.

#### الوحدات المساعدة

تستخدم الإضافة بنية معيارية تضم عدة ملفات مساعدة متخصصة:

##### إدارة المزوّدين وواجهات API

- **`src/utils/providers.js`:** سجل مزوّدي الذكاء الاصطناعي (Mistral AI وOpenAI وGemini وCustom/LiteLLM) مع إعداداتهم ونماذجهم وعناوين URL الافتراضية.
- **`src/utils/provider-store.js`:** قراءة إعدادات المزوّدين من التخزين، والتحقق من أن مفتاح API لا يُرسل إلا إلى عناوين مزوّده.
- **`src/utils/provider-adapters.js`:** تنسيقات واجهات API للمزوّدين: المصادقة ومحتويات الطلبات وقراءة الاستجابات والأخطاء.
- **`src/utils/api-utils.js`:** دوال للتفاعل مع واجهات API الخارجية، وتحديد الإعداد الفعلي عند استخدام مزوّدين متعددين، والتفريغ الصوتي.
- **`src/utils/text-processing.js`:** دوال معالجة النصوص: الترجمة وإعادة الصياغة والتصحيح الإملائي.

##### واجهة المستخدم والتفاعل

- **`src/utils/ui.js`:** دوال مساعدة عامة لواجهة المستخدم.
- **`src/utils/banner-utils.js`:** يدير شريط الحالة وعناصر التحكم فيه ومحدد اللغة.
- **`src/utils/focus-utils.js`:** يدير حفظ التركيز وتحديد النص واستعادتهما.
- **`src/utils/transcription-display.js`:** يدير عرض نتائج التفريغ الصوتي.
- **`src/utils/error-utils.js`:** يدير عرض الأخطاء ومعالجتها.
- **`src/styles/content.css`:** أنماط CSS لواجهة المستخدم المحقونة في صفحات الويب.

##### التسجيل والأحداث

- **`src/utils/recording-utils.js`:** يدير تسجيل الصوت عبر الميكروفون ومعالجة البيانات الصوتية.
- **`src/utils/event-handlers.js`:** يحتوي على معالجات أحداث تفاعلات المستخدم.

##### التدويل واللغات

- **`src/utils/languages.js`:** يحدد اللغات التي تدعمها الإضافة.
- **`src/utils/languages-shared.js`:** يحدد قائمة اللغات المدعومة في سياق صفحة الويب.
- **`src/utils/languages-data.js`:** يحدد قائمة اللغات المدعومة في service worker.
- **`src/utils/i18n.js`:** يدير تدويل واجهة المستخدم.

##### صفحة الخيارات

- **`src/pages/options/`:** يحتوي على ملفات صفحة خيارات الإضافة (HTML، CSS، JavaScript).
### عملية التفريغ الصوتي والترجمة

#### الوظيفة الرئيسية للتفريغ الصوتي

1.  **بدء التسجيل :** يبدأ المستخدم التسجيل بالنقر على أيقونة الإضافة أو باستخدام اختصار لوحة المفاتيح (Ctrl+Shift+1 أو ⌘+Shift+1 على Mac). يرسل `background script` رسالة إلى `content script` لبدء التسجيل.
2.  **التقاط الصوت :** يستخدم `content script` واجهة API `navigator.mediaDevices.getUserMedia` للوصول إلى الميكروفون وتسجيل الصوت عبر واجهة API MediaRecorder.
3.  **التفريغ الصوتي :** يستخدم `content script` الدالة `transcribeAudio` (`src/utils/api-utils.js`) لإرسال الصوت إلى واجهة API للتفريغ الصوتي لدى المزوّد الذي جرى إعداده (Voxtral لدى Mistral AI، وgpt-transcribe لدى OpenAI، وGemini Transcribe 1 لدى Gemini). تعيد واجهة API النص المفرّغ.
4.  **الترجمة أو إعادة الصياغة (اختياري) :**

- إذا كان خيار الترجمة مفعّلًا، يستخدم `content script` الدالة `translateText` (`src/utils/text-processing.js`) لإرسال النص المفرّغ إلى واجهة API للدردشة لدى المزوّد الذي جرى إعداده.
- إذا كان خيار إعادة الصياغة مفعّلًا، تُستخدم الدالة `rephraseText` لتحسين النص المفرّغ.

5.  **العرض :** يعرض `content script` النص المعالَج إما في العنصر النشط في الصفحة (إذا كان حقلًا نصيًا أو عنصرًا قابلًا للتحرير)، وإما في مربع حوار مخصص.

#### وظيفة القائمة السياقية

1. **تحديد النص :** يحدد المستخدم نصًا على صفحة ويب.
2. **القائمة السياقية :** يؤدي النقر بزر الفأرة الأيمن إلى عرض الخيارات التالية:
    - "إعادة صياغة النص المحدد" لتحسين الأسلوب والوضوح
    - "ترجمة النص المحدد" مع قائمة فرعية باللغات المتاحة
    - "تصحيح الإملاء" لتصحيح الأخطاء
3. **المعالجة :** بحسب الخيار المحدد:
    - يُرسل النص لإعادة صياغته عبر الدالة `rephraseText`
    - يُرسل النص لترجمته عبر الدالة `translateText` مع تحديد اللغة المستهدفة المختارة
    - يُرسل النص لتصحيحه عبر الدالة `correctText`
4. **العرض :** تحل النتيجة محل النص المحدد الأصلي في العنصر الذي يحتوي عليه.

### الاتصال

يتم الاتصال بين `background script` و`content script` عبر واجهة API للمراسلة في Chrome (`chrome.runtime.sendMessage` و`chrome.runtime.onMessage`).

### تخزين البيانات

تستخدم الإضافة `chrome.storage.sync` لتخزين:

- إعدادات مزوّدي الذكاء الاصطناعي (مفاتيح API، والنماذج المختارة، وعناوين URL المخصصة). لدى Gemini، الذي أُضيف في الإصدار 1.2.0، مفتاح تخزين خاص به (`extraProvider.gemini`)، تتجاهله الإصدارات السابقة.
- خيارات الإضافة (العرض، والترجمة، وألوان الشريط، وما إلى ذلك).
- تفضيلات لغة الترجمة.

تُخزَّن هذه البيانات محليًا على حاسوبك، ضمن مساحة تخزين الإضافة في المتصفح.

### معالجة الأخطاء

الأخطاء المحتملة (غياب مفتاح API، وخطأ في التفريغ الصوتي، وما إلى ذلك) معرّفة في الملف `constants.js`. تتعامل الدالتان `api-utils.js` و`text-processing.js` مع الأخطاء المحتملة لاستدعاءات API برسائل محسّنة بحسب رمز HTTP. يعرض `content.js` رسائل الخطأ للمستخدم عبر شريط في أسفل الصفحة.

## 🛡️ الأمان والخصوصية

- **حماية البيانات :**
    - يُخزَّن مفتاح API بأمان في المتصفح.
    - لا تحتفظ الإضافة ببياناتك الصوتية؛ تُجرى جميع عمليات المعالجة في الوقت الفعلي.
    - يتم الاتصال بواجهات API عبر اتصالات HTTPS آمنة.

للحصول على معلومات كاملة حول كيفية تعامل BabelFishAI مع بياناتك، يُرجى الاطلاع على [سياسة الخصوصية](PRIVACY.md) الخاصة بنا.

## 🔧 استكشاف الأخطاء وإصلاحها

- **مشكلات الميكروفون :**

    - تحقّق من أذونات الوصول إلى الميكروفون في متصفحك.
    - تأكّد من عدم استخدام أي تطبيق آخر للميكروفون في الوقت نفسه.

- **أخطاء التفريغ الصوتي/الترجمة :**
    - تحقّق من أن مفتاح API صالح ونشط.
    - تأكّد من استقرار اتصالك بالإنترنت.
    - راجع وحدة تحكم المتصفح للحصول على سجلات تفصيلية عند حدوث خطأ.

## 🤝 المساهمة

نرحّب بالمساهمات والاقتراحات. للمساهمة:

- أبلغ عن الأخطاء عبر قسم المشكلات على GitHub.
- اقترح تحسينات أو ميزات جديدة.
- قدّم طلبات السحب الخاصة بك.

## 📄 الترخيص

تُوزَّع هذه الإضافة بموجب رخصة GNU Affero General Public License v3.0 (AGPL-3.0). راجع الملف LICENSE لمزيد من التفاصيل.

## 💝 الدعم

## إذا أعجبتك هذه الإضافة، يمكنك دعم تطويرها بالتبرع عبر [PayPal](https://paypal.me/jls).

طُوّرت Babel Fish AI على يد jls42.org بشغف وابتكار، وهي ترتقي بالتفريغ الصوتي والترجمة إلى آفاق جديدة بفضل تقنيات الذكاء الاصطناعي المتقدمة.
