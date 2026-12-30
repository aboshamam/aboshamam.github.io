# مخطط قاعدة أسعار الخامات والسلع (Schema v1.4)

قاعدة يقرأها برنامج ملف السلامة ليعرض **سعرًا استرشاديًا** جانب كل خانة سعر يدخلها المستخدم، ويقارن به. كل رقم في القاعدة له مصدر وتاريخ، ولا يوجد رقم بلا سند.

## 1. الملفات والإصدارات

```
prices/
  SCHEMA.md                     هذا الملف
  manifest.json                 فهرس الإصدارات (الأحدث + كل النسخ السابقة)
  global/prices-global-2026-12.json    المرجع العالمي (USD)
  EG/prices-EG-2026-12.json            طبقة البلد: مصر (EGP)
  SA/prices-SA-2026-12.json            السعودية (SAR)
  AE/prices-AE-2026-12.json            الإمارات (AED)
  data_EG.txt … build.py … validate.py  أدوات البناء والتحقق (لا يقرأها البرنامج)
```

- اسم الملف يحمل الإصدار: `prices-<CC>-<YYYY-MM>.json`. إصدار الشهر الجديد يُضاف كملف جديد ولا يُحذف القديم.
- **الإصدار المنشور مجمّد:** أداة البناء لا تعيد كتابة أي إصدار أقدم من الإصدار الحالي؛ رقمه وبصمته (sha256) يفضلوا زي ما اتنشروا.
- `manifest.json` هو نقطة الدخول: فيه `latest` لكل بلد و`releases` بكل الإصدارات المتاحة.
- **الرجوع للنسخة القديمة (fallback):** إن تعذّر تحميل/قراءة الإصدار الأحدث أو كان بند فيه `null`، يقرأ البرنامج الإصدار السابق من `releases` لنفس البلد. لا يُستبدل ملف أبدًا.
- كل إصدار يحمل `release.version` و`release.generated_at` و`release.supersedes`.

## 2. الهيكل العام للملف

```json
{
  "schema_version": "1.1",
  "layer": "country | global",
  "country": {"code": "EG", "name_ar": "مصر", "name_en": "Egypt",
               "currency": "EGP", "currency_ar": "جنيه مصري"},
  "region_default": "القاهرة الكبرى",
  "release": {"version": "2026-12", "generated_at": "2026-12-30T17:35:00+02:00",
               "price_period": "2026-12", "supersedes": null,
               "status": "published", "next_expected": "2027-01"},
  "fx": {"usd_rate": 53.9566, "rate_date": "2026-12-28",
          "source": "…", "source_url": "…", "confidence": "medium"},
  "policy": {
    "version": "1.0", "updated": "2026-12-30",
    "overheads_pct": 12, "site_prep_pct": 4, "risk_pct": 3,
    "price_deviation_alert_pct": 25,
    "margin_pct_by_operation": {}, "open_categories": [], "premium_categories": [],
    "unverified": ["margin_pct_by_operation", "open_categories", "premium_categories"]
  },
  "items": [ … ],
  "coverage": { … }
}
```

## 3. البند (item)

```json
{
  "id": "rebar_12mm",
  "name_ar": "حديد تسليح 12 مم",
  "name_en": "Steel rebar 12 mm",
  "category": "steel",
  "unit": "tonne",
  "benchmark": {
    "value": 40850,
    "range_min": 36500,
    "range_max": 42000,
    "currency": "EGP",
    "unit": "tonne",
    "basis": "official",
    "computed": false,
    "sources_count": 3,
    "price_date": "2026-10-01",
    "read_date": "2026-12-30",
    "confidence": "high",
    "status": "verified",
    "note_ar": "…",
    "ui_flags": [],
    "market_snapshot": {
      "min": 36500, "max": 42000, "date": "2026-12-30",
      "relation": "below_official",
      "source_url": "https://…",
      "note_ar": "السوق نزل بعد تجميع النشرة"
    }
  },
  "sources": [
    {"name": "…", "url": "https://…", "scope": "official_bulletin",
     "value": 40850, "price_date": "2026-10-01", "read_date": "2026-12-30",
     "confidence": "high", "note_ar": "…"}
  ]
}
```

### `benchmark` — السعر الاسترشادي الذي يظهر جنب خانة المستخدم

| الحقل | المعنى |
|---|---|
| `value` | السعر الاسترشادي للبلد، أو `null` = غير موثّق |
| `range_min` / `range_max` | مدى أدنى/أعلى للبنود متغيّرة السعر (عمالة يومية، تجزئة، محاجر). الاثنان معًا أو `null` معًا |
| `currency` | عملة البلد (من `country.currency`) |
| `unit` | وحدة القياس، نفس وحدة البند |
| `basis` | `official` (نشرة/قائمة رسمية) · `market` (سعر سوق منشور) · `computed` (رقم محسوب) · `none` (غير موثّق) |
| `computed` | `true` إن كان الرقم محسوبًا (منتصف مدى، تحويل وحدة). البرنامج يعرضه بعلامة «محسوب» ولا يقدّمه كسعر رسمي |
| `sources_count` | عدد المصادر التي بُني عليها الرقم. إلزامي عند `computed` |
| `price_date` | تاريخ السعر نفسه (نهاية الشهر للتنشرات الشهرية). `null` إذا لم يذكره المصدر |
| `read_date` | تاريخ قراءة المصدر — إلزامي دائمًا |
| `confidence` | `high` (نشرة رسمية أو سعر معلن بتاريخ) · `medium` (سوق بمصدر بتاريخ) · `low` (تجزئة/بلا تاريخ/مدى تقريبي) |
| `status` | `verified` أو `unverified` |
| `note_ar` | شرط السعر ونطاقه، أو سبب عدم التوثيق |
| `ui_flags` | وسوم للواجهة: `low_confidence` (اعرض شارة ثقة ضعيفة) · `verify_with_contractor` (اطلب تأكيد مقاول) · `computed` (اعرض «محسوب») |
| `market_snapshot` | لقطة سوق حديثة مستقلة عن الرقم الرسمي: `min`/`max`/`date`/`relation`/`source_url`/`note_ar` |

### `sources[]` — كل رقم يُنشر بمصدره

كل سطر مصدر: `name` · `url` (http) · `scope` · `value` · `price_date` · `read_date` · `confidence` · `note_ar`.

`scope` يفصل أنواع السعر (مهم: السعر نفسه يختلف):

| scope | معناه |
|---|---|
| `official_bulletin` | نشرة رسمية (وزارة الإسكان في مصر) |
| `official_list` | قائمة أسعار مصنع رسمية |
| `official_retail` | سعر رسمي بالتجزئة (وقود) |
| `official_average` | متوسط رسمي معلن |
| `official_statement` | بيان رسمي بلا رقم في النص |
| `index_monthly` | مؤشر شهري (Pink Sheet وغيره) |
| `market` / `market_range` | سعر أو مدى سوق منشور |
| `market_retail` / `market_factory` / `market_consumer` / `market_wholesale` | قناة البيع |
| `distributor_list` | قائمة موزع/خصم |
| `quarry_gate` | سعر المحجر دون نقل |
| `market_estimate` | تقدير مؤسسة/موقع لا سعر معلن (ثقة ضعيفة دائمًا) |
| `delivered` | سعر تسليم موقع |

## 4. الوحدات (`unit`)

`tonne` · `kg` · `dmt` · `cubic_metre` · `square_metre` · `linear_metre` · `bag_50kg` · `thousand_pieces` · `piece` · `roll_100m` · `litre` · `gallon_3_75l` · `gallon_us` · `barrel` · `day` · `month`

الأطنان مترية. لا تحويل وحدات صامت: أي تحويل يُسجَّل بندًا/مصدرًا بـ `computed: true` مع شرحه في `note_ar`.

## 5. القواعد الصارمة

1. **مفيش رقم بلا سند.** أي `value` غير `null` لازم يكون له سطر في `sources`.
2. **غير الموثّق يبقى `null`** مع `status: "unverified"` و`basis: "none"` وسبب مكتوب في `note_ar`. ممنوع التقدير من المعرفة العامة، وممنوع `0` كبديل.
3. **المتوسط المحسوب يُعلَن.** أي رقم مجمّع أو محوّل: `computed: true` + `sources_count` + بداية `note_ar` بكلمة «محسوب» ونص الحساب. لا متوسط من مصادر مختلفة دون ذكر عددها.
4. **الوحدات صريحة** في البند وفي كل مصدر. الأسعار بلا وحدة لا تُقبل.
5. **التواريخ:** `price_date` تاريخ السعر، `read_date` تاريخ القراءة. التاريخ بصيغة `YYYY-MM-DD`.
6. **فرّق بين سعر المصنع والتجزئة والتسليم** عبر `scope`، والشرط في `note_ar`.
7. **الضريبة:** تُذكر في `note_ar` لكل مصدر (شامل/غير شامل) وفي `scope` عند الحاجة.
8. **الإصدار الشهري:** لا تُعدَّل قيمة إصدار منشور؛ الشهر الجديد ملف جديد + تحديث `manifest.json`. النسخة القديمة تبقى صالحة.

## 6. التغطية (`coverage`)

محسوبة عند البناء: `items_total`, `items_verified`, `items_unverified`, `unverified_ids`, `oldest_price_date`, `newest_price_date`, `by_category`. برنامج التسعير يعرض للمستخدم تحذيرًا حين يعتمد على بند `unverified`.

### `market_snapshot` — اتجاه السوق مقابل الرقم الرسمي

الرقم الرسمي (نشرة/قائمة) ورقم السوق قد يتحركا في اتجاهين مختلفين. لذلك يُنشر الاتنين:

- `relation`: `below_official` (السوق كله تحت الرسمي) · `within_range` (الرسمي داخل مدى السوق) · `above_official` (السوق فوق الرسمي).
- البرنامج **يعرض الرقمين معًا**: «الرسمي 43,050 · السوق 36,500–42,000 (30 ديسمبر، أقل من الرسمي)».
- `range_min`/`range_max` في `benchmark` تظل مدى السعر المنشور عمومًا، و`market_snapshot` هو اللقطة الحديثة.
- التحقق الآلي يرفض أي `relation` لا يطابق الأرقام (سوق تحت الرسمي مكتوب `within_range` = خطأ).

## 7. كيف يستخدم البرنامج السعر الاسترشادي

- يعرض `benchmark.value` + الوحدة + العملة جنب خانة المستخدم، وتحته `range_min–range_max` إن وُجدا، و«غير موثّق» إذا `value = null`.
- عند `value = null`: لا يُحسب البند كصفر، ولا يدخل في الإجمالي كأنه مجهول مجانًا؛ يظهر ناقصًا برسالة للمستخدم.
- التنبيه عند اختلاف سعر المستخدم عن الاسترشادي: يقارن `range` أولًا (خارج المدى = تنبيه)، ثم نسبة الانحراف عن `value`. عتبة مقترحة 25%، وقرار العتبة للبرنامج.
- عند `computed: true` يعرض البرنامج وسم «محسوب» وعدد المصادر.
- **الشارات:** كل بند `confidence: "low"` يحمل `low_confidence` ويجب أن تظهر في الواجهة جنب خانة المستخدم (مش في التقرير بس). بنود العمالة تحمل كذلك `verify_with_contractor`.
- **الاتجاه:** إن وُجد `market_snapshot` تُعرض اللقطة مع الرقم الرسمي، مش رقم واحد.
- `fx.usd_rate` لتحويل المرجع العالمي إلى العملة المحلية عند العرض فقط، مع ذكر تاريخ سعر الصرف.

## 8. بلوك `policy` — سياسة التسعير

السياسة كانت في `policy.json` بره القاعدة، وبقت **بلوك رسمي** في كل ملف إصدار عشان الأدمن يحدّثها مع القاعدة في نفس الإصدار.

| الحقل | المعنى |
|---|---|
| `version` + `updated` | إصدار السياسة وتاريخ تحديثها (مستقل عن إصدار الأسعار) |
| `overheads_pct` | نسبة الإداريات على التكلفة المباشرة — 12 |
| `site_prep_pct` | تجهيز الموقع — 4 |
| `risk_pct` | المخاطرة — 3 |
| `price_deviation_alert_pct` | نسبة تنبيه انحراف سعر المستخدم عن الاسترشادي — 25 |
| `margin_pct_by_operation` | هامش لكل نوع عملية (مفتاح العملية ← نسبة) |
| `open_categories` / `premium_categories` | فئات تُسعَّر بسعر مفتوح / بمعامل مميز |
| `unverified` | الحقول اللي قيمها لسه مش موثّقة، عشان البرنامج ما يفترضهاش صفر |

### `op_type` — تصنيف النشاط

كل نشاط في أداة احتياج المشروع يحمل حقل `op_type` بأحد أربعة:

`construction` (إنشاءات) · `finishing` (تشطيبات) · `maintenance` (صيانة) · `supply_only` (توريد فقط)

- المفاتيح نفسها هي مفاتيح `policy.margin_pct_by_operation`، فأي `op_type` جديد لازم يتضاف في الاتنين.
- التصنيف الحالي للمحتوى: 106 إنشاءات · 21 تشطيبات · 1 صيانة · 2 توريد.
- التصنيف يُقرأ من بيانات النشاط نفسها، وليس من فئة الخامة.

قواعد:
- القيم المعروفة مثبتة (12/4/3/25). أي حقل قيمته مش موثّقة يفضل **فاضي** (`{}` أو `[]`) ومكتوب في `unverified` مع السبب في `note_ar` — ممنوع صفر أو رقم مخترع.
- البرنامج يقرأ `policy` من نفس ملف الإصدار، ويستخدم `version` + `updated` للمقارنة.
- تغيير السياسة لا يغيّر إصدار الأسعار؛ يُحدَّث البلوك في الإصدار الجديد ويُذكر في `updated`.

## 9. البنود المشتقة (`derived`)

بند زي «خرسانة جاهزة مسلحة» ملوش سعر سوق، فما ينفعش يظهر كسعر موثّق. يتعرّف كبند مشتق:

```json
"derived": {
  "formula_ar": "سعر م³ الخرسانة المسلحة = سعر م³ خرسانة C250 + (نسبة الحديد كجم/م³ ÷ 1000 × سعر طن حديد التسليح)",
  "components": ["ready_mix_c250", "rebar_12mm"],
  "steel_ratio_kg_per_m3": null,
  "ratio_status": "manual_input_required",
  "note_ar": "نسبة الحديد تُدخل يدويًا من جدول كميات المشروع"
}
```

قواعد:
- `benchmark.basis = "derived"` و`status` لا تكون `verified` أبدًا، و`value` تفضل `null` حتى تتحدد النسبة.
- `ui_flags` فيه `manual_input_required`، والبرنامج يعرض «محسوب من: خرسانة C250 + حديد — نسبة الحديد X كجم/م³» مع تاريخ نشرة كل مكوّن.
- **ممنوع** اختراع نسبة الحديد؛ مصدرها جدول كميات المشروع أو مواصفة المصمم.

## 10. الإدخال اليدوي للمستخدم (Manual override)

أي بند `null` لازم يكون **قابلًا للإدخال اليدوي** في البرنامج، والتعديل يبقى موثّقًا. الشكل المتعاقد عليه (يُخزَّن في طبقة المستخدم فوق القاعدة، لا في ملف الإصدار):

```json
{
  "item_id": "binding_wire",
  "value": 68.5,
  "unit": "kg",
  "currency": "EGP",
  "source_name": "عرض سعر مورد النور — 28 ديسمبر 2026",
  "source_url": null,
  "price_date": "2026-12-28",
  "entered_at": "2026-12-30T18:05:00+02:00",
  "entered_by": "user",
  "confidence": "manual"
}
```

قواعد:
- الإدخال اليدوي **لا يعدّل** ملف الإصدار ولا يُلغى عند تحديث شهري (الطبقة المحلية فوق القاعدة).
- الحد الأدنى المطلوب قبل الحفظ: `value` + `source_name` + `price_date`. من غيرهم لا يُحفظ.
- الواجهة تعرض وسم «مُدخل يدويًا — المصدر: … — التاريخ: …» و`confidence: manual`، مش `verified`.
- إن وصل لاحقًا سعر موثّق للبند، يظهر الاثنان ويختار المستخدم؛ لا استبدال صامت.
- أي إدخال بلا مصدر أو تاريخ = مرفوض، حتى لو المستخدم أدخله.

## 11. التحقق والبناء

```
python3 build.py      # يبني JSON من data_*.txt + manifest + COVERAGE.md
python3 validate.py   # يفحص كل الإصدارات؛ أي خطأ = خروج بكود 1
```

`validate.py` يمنع: رقمًا بلا مصدر، `null` بلا سبب، متوسطًا محسوبًا بلا إعلان، وحدة خارج القائمة، تاريخًا غير صالح، نطاقًا مقلوبًا، تكرار معرّف، تعارض عدّاد التغطية.
