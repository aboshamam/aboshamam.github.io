/* ==== js/data.js ==== */
window.SF_FILES_OVERRIDE = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.files) || 0;
(function(){
  var RAW = {
    fields: "[{\"key\": \"project_name\", \"label\": \"المشروع\", \"label_en\": \"Project\", \"group\": \"المشروع والجهة\", \"group_en\": \"Project and party\", \"labels\": [\"المشروع\", \"المشروع / الموقع\", \"اسم المشروع والموقع\", \"المشروع / الموقع\"], \"docs\": 263}, {\"key\": \"company_ar\", \"label\": \"شركة المقاولات\", \"label_en\": \"Contractor company\", \"group\": \"المشروع والجهة\", \"group_en\": \"Project and party\", \"labels\": [\"شركة المقاولات\", \"اسم الشركة\"], \"docs\": 261}, {\"key\": \"client\", \"label\": \"العميل / المقاول الرئيسي\", \"label_en\": \"Client / main contractor\", \"group\": \"المشروع والجهة\", \"group_en\": \"Project and party\", \"labels\": [\"العميل / المقاول الرئيسي\", \"العميل أو المقاول الرئيسي\", \"العميل\"], \"docs\": 261}, {\"key\": \"site\", \"label\": \"الموقع أو المنطقة\", \"label_en\": \"Location or area\", \"group\": \"المشروع والجهة\", \"group_en\": \"Project and party\", \"labels\": [\"الموقع أو المنطقة\", \"الموقع والمنشأ\"], \"docs\": 262}, {\"key\": \"facility_name\", \"label\": \"اسم المنشأة\", \"label_en\": \"Facility name\", \"group\": \"المشروع والجهة\", \"group_en\": \"Project and party\", \"labels\": [\"اسم المنشأة\", \"اسم المنشاة\", \"اسم المنشأة / الفرع\"], \"docs\": 10}, {\"key\": \"address\", \"label\": \"العنوان\", \"label_en\": \"Address\", \"group\": \"المشروع والجهة\", \"group_en\": \"Project and party\", \"labels\": [\"العنوان\"], \"docs\": 10}, {\"key\": \"permit_no\", \"label\": \"رقم التصريح\", \"label_en\": \"Permit no.\", \"group\": \"المشروع والجهة\", \"group_en\": \"Project and party\", \"labels\": [\"رقم التصريح\"], \"docs\": 13}, {\"key\": \"project_manager\", \"label\": \"مدير المشروع\", \"label_en\": \"Project manager\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"مدير المشروع\"], \"docs\": 222}, {\"key\": \"safety_officer\", \"label\": \"مسؤول السلامة\", \"label_en\": \"Safety officer\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"مسؤول السلامة\", \"مسؤول السلامة والصحة المهنية\"], \"docs\": 218}, {\"key\": \"client_rep\", \"label\": \"ممثل العميل إن كان معتمدًا\", \"label_en\": \"Client representative (if approved)\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"ممثل العميل إن كان معتمدًا\", \"ممثل العميل\"], \"docs\": 63}, {\"key\": \"safety_or_rep\", \"label\": \"مدير السلامة أو ممثل الإدارة العليا\", \"label_en\": \"Safety manager or senior management rep.\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"مدير السلامة أو ممثل الإدارة العليا\"], \"docs\": 29}, {\"key\": \"safety_manager\", \"label\": \"مدير السلامة\", \"label_en\": \"Safety manager\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"مدير السلامة\"], \"docs\": 70}, {\"key\": \"top_rep\", \"label\": \"ممثل الإدارة العليا\", \"label_en\": \"Senior management representative\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"ممثل الإدارة العليا\"], \"docs\": 49}, {\"key\": \"quality_manager\", \"label\": \"مدير الجودة\", \"label_en\": \"Quality manager\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"مدير الجودة\"], \"docs\": 17}, {\"key\": \"quality_engineer\", \"label\": \"مهندس الجودة\", \"label_en\": \"Quality engineer\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"مهندس الجودة\"], \"docs\": 19}, {\"key\": \"ceo\", \"label\": \"المدير التنفيذي\", \"label_en\": \"Executive director\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"المدير التنفيذي\"], \"docs\": 7}, {\"key\": \"form_author\", \"label\": \"من أعد النموذج\", \"label_en\": \"Form prepared by\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"من أعد النموذج\"], \"docs\": 6}, {\"key\": \"inspector\", \"label\": \"الفاحص\", \"label_en\": \"Inspector\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"الفاحص\"], \"docs\": 18}, {\"key\": \"record_keeper\", \"label\": \"مسؤول السجل\", \"label_en\": \"Records keeper\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"مسؤول السجل\"], \"docs\": 4}, {\"key\": \"facility_manager\", \"label\": \"مدير المنشأة\", \"label_en\": \"Facility manager\", \"group\": \"المسؤولون\", \"group_en\": \"Responsible people\", \"labels\": [\"مدير المنشأة\"], \"docs\": 5}, {\"key\": \"insurance_no\", \"label\": \"الرقم التأميني\", \"label_en\": \"Social insurance no.\", \"group\": \"بيانات المنشأة\", \"group_en\": \"Facility details\", \"labels\": [\"الرقم التأمينى\", \"الرقم التأميني\", \"الرقم التأميني للمنشأة\"], \"docs\": 8}, {\"key\": \"gov\", \"label\": \"المحافظة\", \"label_en\": \"Governorate\", \"group\": \"بيانات المنشأة\", \"group_en\": \"Facility details\", \"labels\": [\"المحافظة\", \"محافظة\"], \"docs\": 10}, {\"key\": \"activity\", \"label\": \"النشاط الاقتصادي\", \"label_en\": \"Economic activity\", \"group\": \"بيانات المنشأة\", \"group_en\": \"Facility details\", \"labels\": [\"النشاط الإقتصادى\", \"النشاط الاقتصادي\"], \"docs\": 7}, {\"key\": \"owner_name\", \"label\": \"اسم صاحب العمل / المدير المسئول\", \"label_en\": \"Employer / responsible manager\", \"group\": \"بيانات المنشأة\", \"group_en\": \"Facility details\", \"labels\": [\"اسم صاحب العمل / المدير المسئول\", \"اسم صاحب المنشأة / المدير المسئول\"], \"docs\": 7}, {\"key\": \"labour_office\", \"label\": \"مديرية العمل\", \"label_en\": \"Directorate of labour\", \"group\": \"بيانات المنشأة\", \"group_en\": \"Facility details\", \"labels\": [\"مديرية العمل بـ\", \"مديرية العمل\"], \"docs\": 5}, {\"key\": \"safety_office\", \"label\": \"مكتب السلامة والصحة المهنية\", \"label_en\": \"Occupational safety office\", \"group\": \"بيانات المنشأة\", \"group_en\": \"Facility details\", \"labels\": [\"مكتب السلامة والصحة المهنية بـ\", \"مكتب السلامة والصحة المهنية\"], \"docs\": 9}, {\"key\": \"sector_type\", \"label\": \"نوع القطاع\", \"label_en\": \"Sector type\", \"group\": \"بيانات المنشأة\", \"group_en\": \"Facility details\", \"labels\": [\"نوع القطاع\"], \"docs\": 7}, {\"key\": \"approval_date\", \"label\": \"تاريخ الاعتماد\", \"label_en\": \"Approval date\", \"group\": \"التواريخ\", \"group_en\": \"Dates\", \"labels\": [\"تاريخ الاعتماد\"], \"docs\": 6}]",
    extraDocs: "[]",
    docs: "[{\"c\": \"HSE-CTL-004\", \"t\": \"ترخيص الاستخدام ونطاق العمل\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-DOC-001\", \"t\": \"سجل مستندات ملف السلامة\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"quality_manager\", \"quality_engineer\"]}, {\"c\": \"HSE-DOC-002\", \"t\": \"دليل التخصيص في صفحة واحدة\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-IDX-003\", \"t\": \"فهرس الأرشيف\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-LOC-001\", \"t\": \"نموذج تعريب مستند سلامة — عينة بملاحظات الترجمة\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"address\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-PRC-010\", \"t\": \"إجراء ضبط المستندات والسجلات\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-PREQ-001\", \"t\": \"ملف التأهيل المسبق للعميل\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\", \"safety_manager\", \"ceo\"]}, {\"c\": \"HSE-PREQ-002\", \"t\": \"استبيان تأهيل السلامة والبيئة\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"ceo\", \"form_author\"]}, {\"c\": \"HSE-QMS-002\", \"t\": \"نطاق نظام إدارة الجودة\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"quality_manager\", \"ceo\"]}, {\"c\": \"HSE-REF-001\", \"t\": \"سجل الأكواد والمواصفات المرجعية\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\", \"quality_engineer\"]}, {\"c\": \"HSE-REF-002\", \"t\": \"مصفوفة تغطية منهج NEBOSH IGC\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-REG-017\", \"t\": \"سجل الشهادات والتراخيص وتواريخ انتهائها\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"gov\"]}, {\"c\": \"HSE-REG-019\", \"t\": \"سجل السياق والأطراف المهتمة ومتطلباتهم\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-020\", \"t\": \"سجل المخاطر والفرص على مستوى المنظمة\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-028\", \"t\": \"مصفوفة المعلومات الموثقة\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"top_rep\", \"quality_manager\", \"quality_engineer\"]}, {\"c\": \"HSE-XRF-001\", \"t\": \"مصفوفة المقارنة بين OHSAS 18001 وISO 45001\", \"f\": \"00-ضبط-الحزمة-Archive-Control\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_manager\", \"quality_manager\", \"ceo\"]}, {\"c\": \"HSE-ACC-001\", \"t\": \"إتاحة الوصول للأشخاص ذوي الإعاقة\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\", \"facility_manager\"]}, {\"c\": \"HSE-CLO-001\", \"t\": \"خطة إخلاء الموقع والتسليم النهائي\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"HSE-CLO-002\", \"t\": \"تقرير إغلاق الموقع النهائي\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"top_rep\", \"form_author\"]}, {\"c\": \"HSE-DWG-001\", \"t\": \"قالب مخطط الموقع ومخارج الطوارئ ونقاط التجمع\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-DWG-002\", \"t\": \"مخطط إخلاء لكل دور\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"approval_date\"]}, {\"c\": \"HSE-ERP-001\", \"t\": \"خطة الاستجابة للطوارئ والإخلاء ونقاط التجمع\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-INS-001\", \"t\": \"ملف مستندات التأمين والتراخيص المطلوبة في كراسة الشروط\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"gov\"]}, {\"c\": \"HSE-OBJ-001\", \"t\": \"أهداف وغايات السلامة والصحة المهنية وبرنامج تحقيقها\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"top_rep\", \"inspector\"]}, {\"c\": \"HSE-ORG-001\", \"t\": \"الهيكل التنظيمي للسلامة ومسؤوليات الوظائف\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"top_rep\", \"quality_engineer\"]}, {\"c\": \"HSE-ORG-002\", \"t\": \"خطابات التعيين والصلاحيات والبدائل\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"top_rep\", \"form_author\"]}, {\"c\": \"HSE-PLN-001\", \"t\": \"خطة السلامة والصحة المهنية والبيئة للمشروع\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_manager\", \"quality_manager\", \"quality_engineer\", \"approval_date\"]}, {\"c\": \"HSE-PLN-006\", \"t\": \"خطة الطقس القاسي والكوارث الطبيعية\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"top_rep\"]}, {\"c\": \"HSE-PLN-008\", \"t\": \"خطة التعبئة وتسليمات بدء المشروع\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"HSE-PLN-009\", \"t\": \"خطة الإنقاذ من الارتفاع والأماكن المغلقة\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-POL-001\", \"t\": \"سياسة السلامة والصحة المهنية والبيئة بالموقع\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"approval_date\"]}, {\"c\": \"HSE-QMS-001\", \"t\": \"سياسة الجودة\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"quality_manager\", \"ceo\"]}, {\"c\": \"HSE-QMS-003\", \"t\": \"خطة الجودة للمشروع\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"quality_engineer\"]}, {\"c\": \"HSE-REG-005\", \"t\": \"سجل التشريعات والاشتراطات القانونية وغيرها\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-REG-015\", \"t\": \"تقرير تقييم الامتثال التشريعي الدوري\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-016\", \"t\": \"مصفوفة متطلبات العميل التعاقدية\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_manager\"]}, {\"c\": \"HSE-SGN-001\", \"t\": \"جدول لافتات وعلامات السلامة\", \"f\": \"01-السياسات-Policies\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-LP-001\", \"t\": \"خطة الرفع — الأحمال ومسارات الذراع ومناطق المنع\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-PRC-001\", \"t\": \"إجراء الإبلاغ عن الحوادث والإصابات والتحقيق فيها\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-PRC-002\", \"t\": \"إجراء إدارة السلامة لدى المقاولين من الباطن\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-PRC-004\", \"t\": \"إجراء تحليل سلامة العمل (JSA)\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-PRC-005\", \"t\": \"إجراء إدارة التغيير\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-PRC-007\", \"t\": \"إجراء إدارة المركبات والسائقين\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-PRC-009\", \"t\": \"خطة الاتصال والمشاركة\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"top_rep\"]}, {\"c\": \"HSE-PRC-011\", \"t\": \"إجراء المشتريات وتقييم الموردين\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-PRC-012\", \"t\": \"إجراء تركيب وتعديل وفك السقالات\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-PRC-013\", \"t\": \"إجراء المراقبة والقياس والمعايرة\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-PRC-014\", \"t\": \"إجراء العمل على ارتفاع\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-PRC-015\", \"t\": \"إجراء اللياقة الطبية والفحص الدوري\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-PRC-016\", \"t\": \"نظام تصاريح العمل\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"HSE-PRC-017\", \"t\": \"اللحام والقطع في الصلب المجلفن\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-PRC-018\", \"t\": \"إجراء عمليات الرفع\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-SEC-001\", \"t\": \"خطة الأمن والتحكم في الدخول\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-SUB-001\", \"t\": \"نموذج إخطار المقاول الفرعي للسلامة قبل بدء العمل بأسبوع\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-SUB-002\", \"t\": \"ملف تأهيل المقاول الفرعي وتقييم سلامته\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TMP-001\", \"t\": \"خطة تنظيم المرور والحركة داخل الموقع\", \"f\": \"02-الإجراءات-Procedures\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-JSA-001\", \"t\": \"نموذج تحليل سلامة العمل (JSA)\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"safety_officer\"]}, {\"c\": \"HSE-QMS-014\", \"t\": \"تحليل استقرار العناصر أثناء التركيب\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-REG-018\", \"t\": \"سجل مخاطر الموقع المجمّع\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-BLK-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — أعمال المباني والبلوك\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-CS-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — دخول الأماكن المغلقة\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-DEM-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — أعمال الهدم\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-ELE-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — الأعمال الكهربائية\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-EXC-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — أعمال الحفر والردم\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-FAC-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — أعمال الواجهات والعمل على ارتفاع\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-FIN-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — أعمال التشطيبات\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"quality_engineer\"]}, {\"c\": \"RAMS-FIR-001\", \"t\": \"تقييم مخاطر الحريق وخطة الوقاية\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-FRM-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — نجارة المسلح والشدات والدعامات\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-LFT-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — رفع الأحمال الثقيلة بالمعدات\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-MEC-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — الأعمال الميكانيكية داخل مصنع شغّال\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-MEP-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — الأعمال الكهروميكانيكية\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-OFF-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — المكتب والسكن العاملين\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-PIL-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — الخوازيق والأساسات\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-PRC-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — تركيب العناصر سابقة الصب\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-RC-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — أعمال الخرسانة المسلحة\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-RD-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — أعمال الطرق والأسفلت\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-RF-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — أعمال العزل والأسطح\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-SCF-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — السقالات والمنصات\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-STL-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — تركيب الحديد الإنشائي بالرافعة\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"RAMS-WLD-001\", \"t\": \"تقييم المخاطر وبيان طريقة التنفيذ — أعمال اللحام والقطع\", \"f\": \"03-تقييم-المخاطر-Risk-Assessments\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"HSE-PTW-CS\", \"t\": \"تصريح دخول مكان مغلق\", \"f\": \"04-تصاريح-العمل-Work-Permits\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"safety_officer\"]}, {\"c\": \"HSE-PTW-CW\", \"t\": \"تصريح عمل بارد-عام\", \"f\": \"04-تصاريح-العمل-Work-Permits\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"safety_officer\"]}, {\"c\": \"HSE-PTW-EX\", \"t\": \"تصريح أعمال حفر وأعمال ترابية\", \"f\": \"04-تصاريح-العمل-Work-Permits\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"safety_officer\"]}, {\"c\": \"HSE-PTW-HW\", \"t\": \"تصريح عمل ساخن ومراقبة الحريق\", \"f\": \"04-تصاريح-العمل-Work-Permits\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"safety_officer\"]}, {\"c\": \"HSE-PTW-LF\", \"t\": \"تصريح رفع حرج\", \"f\": \"04-تصاريح-العمل-Work-Permits\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"project_manager\", \"safety_officer\", \"client_rep\"]}, {\"c\": \"HSE-PTW-LO\", \"t\": \"تصريح عزل وتأمين الطاقة (LOTO)\", \"f\": \"04-تصاريح-العمل-Work-Permits\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"safety_officer\"]}, {\"c\": \"HSE-PTW-WH\", \"t\": \"تصريح عمل على ارتفاع\", \"f\": \"04-تصاريح-العمل-Work-Permits\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"safety_officer\"]}, {\"c\": \"HSE-REG-038\", \"t\": \"السجل التجميعي لتصاريح العمل الساخنة\", \"f\": \"04-تصاريح-العمل-Work-Permits\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-CHK-ENV\", \"t\": \"قائمة الفحص البيئية للموقع\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-CHK-EPR\", \"t\": \"قائمة فحص الاستعداد للطوارئ\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-FE\", \"t\": \"سجل فحص طفايات الحريق ومعدات الإطفاء\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-HK\", \"t\": \"قائمة فحص النظافة والترتيب ومخاطر الانزلاق\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-CHK-PTW\", \"t\": \"سجل تدقيق تصاريح العمل\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-CHK-SCF\", \"t\": \"سجل فحص السقالات والمنصات\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-SIT\", \"t\": \"قائمة الفحص الأسبوعية العامة للموقع\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-PLN-003\", \"t\": \"برنامج التفتيش الدوري للسلامة\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-QMS-004\", \"t\": \"خطة الفحص والاختبار\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"client_rep\", \"quality_engineer\", \"approval_date\"]}, {\"c\": \"HSE-QMS-009\", \"t\": \"سجل إجراءات اللحام وتأهيل اللحامين\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"quality_manager\", \"quality_engineer\"]}, {\"c\": \"HSE-QMS-010\", \"t\": \"سجل فحص اللحام غير الإتلافي\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"quality_manager\", \"quality_engineer\", \"inspector\"]}, {\"c\": \"HSE-QMS-011\", \"t\": \"سجل شد البراغي الإنشائية وعزمها\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"quality_manager\", \"quality_engineer\"]}, {\"c\": \"HSE-QMS-012\", \"t\": \"سجل فحص الدهان وسماكة الطلاء\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"quality_manager\", \"quality_engineer\"]}, {\"c\": \"HSE-QMS-013\", \"t\": \"سجل المسح والاستقامة بعد التركيب\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"quality_engineer\"]}, {\"c\": \"HSE-REG-003\", \"t\": \"سجل تفتيش معدات الوقاية الشخصية في الموقع\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-REG-030\", \"t\": \"سجل شهادات مطابقة المواد الإنشائية\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"quality_manager\", \"quality_engineer\"]}, {\"c\": \"HSE-REG-033\", \"t\": \"سجل التفتيش الدوري اليومي لكل وردية\", \"f\": \"05-تفتيش-الموقع-Site-Inspection\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"record_keeper\"]}, {\"c\": \"HSE-INC-001\", \"t\": \"نموذج الإبلاغ عن حادث أو إصابة\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-INC-002\", \"t\": \"نموذج الإبلاغ عن حادث وشيك\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"safety_officer\"]}, {\"c\": \"HSE-INC-003\", \"t\": \"نموذج التحقيق في الحادث وتحليل السبب الجذري\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-INC-004\", \"t\": \"سجل الإجراءات التصحيحية والوقائية ومتابعة إغلاقها\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-INC-005\", \"t\": \"سجل الحوادث والإصابات وساعات العمل\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-INC-006\", \"t\": \"نموذج إبلاغ الجهات الرقابية عن حادث جسيم\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"ceo\", \"form_author\"]}, {\"c\": \"HSE-INC-007\", \"t\": \"نموذج إخطار حادث جسيم\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"facility_name\", \"address\", \"safety_officer\", \"facility_manager\", \"safety_office\"]}, {\"c\": \"HSE-INC-008\", \"t\": \"نموذج إخطار مرض مهني\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"facility_name\", \"address\", \"safety_officer\", \"facility_manager\", \"insurance_no\", \"safety_office\"]}, {\"c\": \"HSE-INC-009\", \"t\": \"الإحصائية النصف سنوية للحوادث والإصابات والأمراض المهنية\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"facility_name\", \"safety_officer\", \"facility_manager\", \"safety_office\"]}, {\"c\": \"HSE-INC-010\", \"t\": \"تقرير حريق وإخطار\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-MLF-001\", \"t\": \"إخطار حادث جسيم\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"facility_name\", \"address\", \"insurance_no\", \"gov\", \"activity\", \"owner_name\", \"sector_type\"]}, {\"c\": \"HSE-MLF-002\", \"t\": \"إخطار بوقوع المرض المهني من عدمه\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"facility_name\", \"address\", \"insurance_no\", \"gov\", \"activity\", \"owner_name\", \"sector_type\"]}, {\"c\": \"HSE-MLF-003\", \"t\": \"إحصائية الأمراض العادية\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"facility_name\", \"address\", \"insurance_no\", \"gov\", \"activity\", \"owner_name\", \"labour_office\", \"safety_office\", \"sector_type\"]}, {\"c\": \"HSE-MLF-004\", \"t\": \"إحصائية الأمراض العادية والمزمنة\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"facility_name\", \"address\", \"insurance_no\", \"gov\", \"activity\", \"owner_name\", \"labour_office\", \"safety_office\", \"sector_type\"]}, {\"c\": \"HSE-MLF-005\", \"t\": \"إحصائيات الأمراض المهنية\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"facility_name\", \"address\", \"insurance_no\", \"gov\", \"activity\", \"owner_name\", \"labour_office\", \"safety_office\", \"sector_type\"]}, {\"c\": \"HSE-MLF-006\", \"t\": \"إحصائية الحوادث الجسيمة\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"facility_name\", \"address\", \"insurance_no\", \"gov\", \"activity\", \"owner_name\", \"labour_office\", \"safety_office\", \"sector_type\"]}, {\"c\": \"HSE-MLF-007\", \"t\": \"إحصائيات إصابات العمل\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"facility_name\", \"address\", \"insurance_no\", \"gov\", \"activity\", \"owner_name\", \"labour_office\", \"safety_office\", \"sector_type\"]}, {\"c\": \"HSE-NCR-001\", \"t\": \"سجل حالات عدم المطابقة والإجراءات التصحيحية\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-OBS-001\", \"t\": \"نموذج ملاحظة سلوك آمن وغير آمن\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-QMS-006\", \"t\": \"سجل عدم المطابقة في الجودة\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"quality_manager\", \"quality_engineer\"]}, {\"c\": \"HSE-REF-003\", \"t\": \"مذكرة مصدر النماذج الرسمية لقرار 248 لسنة 2026\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\"]}, {\"c\": \"HSE-REG-022\", \"t\": \"سجل الأمراض المهنية والإصابات المتراكمة\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-REG-023\", \"t\": \"سجل الأداء التاريخي للحوادث ومعدلات الإصابات\", \"f\": \"06-الحوادث-والإصابات-Incidents-and-Injuries\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"ceo\"]}, {\"c\": \"HSE-CHK-OPC\", \"t\": \"سجل كفاءة المشغلين والتصاريح\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-PLN-002\", \"t\": \"خطة التدريب السنوية للسلامة والصحة المهنية\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-PLN-007\", \"t\": \"خطة التدريب التعريفي بالموقع ومحتواه\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"top_rep\"]}, {\"c\": \"HSE-PRC-008\", \"t\": \"إجراء التعامل مع شكاوى العاملين\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-QMS-015\", \"t\": \"نموذج تقييم مخاطر عملي — مثال تدريبي\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"form_author\"]}, {\"c\": \"HSE-QMS-016\", \"t\": \"خطة الإجراءات المبنية على تقييم المخاطر\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"form_author\"]}, {\"c\": \"HSE-REG-008\", \"t\": \"سجل الزوار والتدريب التعريفي\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-013\", \"t\": \"سجل تشاور ومشاركة العاملين في السلامة\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-014\", \"t\": \"سجل الحضور وساعات العمل اليومية\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-031\", \"t\": \"سجل قيود تشغيل الأحداث والنساء\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-REG-032\", \"t\": \"سجل قيد العاملين والتأمين\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-037\", \"t\": \"سجل تدريب فرق الإطفاء وحراس الحريق\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TRN-001\", \"t\": \"مصفوفة التدريب والشهادات المطلوبة لكل وظيفة\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TRN-002\", \"t\": \"سجل حضور التدريب وتقييم الكفاءة\", \"f\": \"07-التدريب-Training\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-TBT-001\", \"t\": \"توعية السلامة اليومية — رفع الأحمال والمعدات\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-002\", \"t\": \"توعية السلامة اليومية — العمل على ارتفاع واستخدام حزام الأمان\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-003\", \"t\": \"توعية السلامة اليومية — الأعمال الساخنة ومراقبة الحريق\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-004\", \"t\": \"توعية السلامة اليومية — المناولة اليدوية\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-005\", \"t\": \"توعية السلامة اليومية — ترتيب الموقع ومخاطر الانزلاق\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-006\", \"t\": \"توعية السلامة اليومية — السلامة الكهربائية والقفل والوسم\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-007\", \"t\": \"توعية السلامة اليومية — الأماكن المغلقة\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-008\", \"t\": \"توعية السلامة اليومية — السقالات- الاستخدام والفحص\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-009\", \"t\": \"توعية السلامة اليومية — الوقاية من الحريق خارج الأعمال الساخنة\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-010\", \"t\": \"توعية السلامة اليومية — المواد الكيميائية\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-011\", \"t\": \"توعية السلامة اليومية — الضوضاء\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-012\", \"t\": \"توعية السلامة اليومية — العمل في الحر\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-013\", \"t\": \"توعية السلامة اليومية — العمل الليلي\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-014\", \"t\": \"توعية السلامة اليومية — السلامة المرورية داخل الموقع\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-015\", \"t\": \"توعية السلامة اليومية — الأدوات اليدوية والمعدات الصغيرة\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-016\", \"t\": \"توعية السلامة اليومية — أسطوانات الغازات المضغوطة\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-017\", \"t\": \"توعية السلامة اليومية — أعمال الحفر\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-TBT-018\", \"t\": \"توعية السلامة اليومية — الإسعافات الأولية\", \"f\": \"08-التوعية-اليومية-Toolbox-Talks\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-CHK-CRN\", \"t\": \"سجل فحص الأوناش والرافعات\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-ELE\", \"t\": \"سجل فحص الأدوات والمعدات الكهربائية المؤقتة\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-FP\", \"t\": \"سجل فحص أنظمة الحماية من السقوط\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-GAS\", \"t\": \"سجل فحص أسطوانات الغازات المضغوطة\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-CHK-LDR\", \"t\": \"سجل فحص السلالم\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-LFT\", \"t\": \"سجل فحص مهمات الرفع والأحزمة والسلاسل\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-MEWP\", \"t\": \"سجل فحص منصات العمل المتحركة (MEWP)\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-PPE\", \"t\": \"سجل صرف واستبدال مهمات الوقاية الشخصية\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-CHK-TLS\", \"t\": \"سجل فحص الأدوات اليدوية والمعدات الصغيرة\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-CHK-VEH\", \"t\": \"سجل فحص المركبات والمعدات المتحركة\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-PPE-001\", \"t\": \"مصفوفة مهمات الوقاية الشخصية حسب النشاط\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-REG-007\", \"t\": \"سجل معايرة أجهزة القياس والفحص\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-029\", \"t\": \"سجل تتبع القياسات وأجهزتها\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"quality_manager\", \"quality_engineer\"]}, {\"c\": \"HSE-REG-035\", \"t\": \"سجل صيانة أجهزة الإنقاذ ووسائل الوقاية من الحريق\", \"f\": \"09-المعدات-Equipment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"record_keeper\"]}, {\"c\": \"HSE-ENV-001\", \"t\": \"خطة الضوابط البيئية وإدارة المخلفات\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-ENV-MW-001\", \"t\": \"إدارة النفايات الطبية\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\", \"facility_manager\"]}, {\"c\": \"HSE-PRC-003\", \"t\": \"إجراء الاستجابة للانسكاب\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-PRC-006\", \"t\": \"إجراء إدارة المخلفات الخطرة\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-004\", \"t\": \"سجل المواد الخطرة وأوراق بيانات السلامة (SDS)\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"record_keeper\"]}, {\"c\": \"HSE-REG-006\", \"t\": \"سجل الجوانب والآثار البيئية\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-009\", \"t\": \"سجل رصد الضوضاء والغبار والانبعاثات\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-011\", \"t\": \"سجل الشكاوى والاحتجاجات المجتمعية\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-024\", \"t\": \"سجل استهلاك المياه والطاقة والوقود\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"top_rep\"]}, {\"c\": \"HSE-REG-025\", \"t\": \"سجل التصاريح والموافقات البيئية\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-026\", \"t\": \"سجل التحاليل المعملية للصرف والانبعاثات\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-REG-027\", \"t\": \"ملف شهادات المعمل المعتمد\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-REG-036\", \"t\": \"سجل حصر المواد الكيميائية والمبيدات\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"record_keeper\"]}, {\"c\": \"HSE-WST-001\", \"t\": \"سجل المخلفات والتخلص منها\", \"f\": \"10-البيئة-Environment\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-OH-001\", \"t\": \"سجل الصحة المهنية والمراقبة الصحية\", \"f\": \"11-الصحة-المهنية-Occupational-Health\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-PLN-004\", \"t\": \"خطة إدارة الإجهاد الحراري\", \"f\": \"11-الصحة-المهنية-Occupational-Health\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-PLN-005\", \"t\": \"خطة الصحة المهنية ومراقبة التعرضات\", \"f\": \"11-الصحة-المهنية-Occupational-Health\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-REG-010\", \"t\": \"سجل الإسعافات الأولية ومخزونها\", \"f\": \"11-الصحة-المهنية-Occupational-Health\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-WEL-001\", \"t\": \"معايير المرافق والسكن العاملين\", \"f\": \"11-الصحة-المهنية-Occupational-Health\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-AUD-001\", \"t\": \"تقرير مراجعة أداء السلامة الشهري\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_manager\"]}, {\"c\": \"HSE-AUD-003\", \"t\": \"برنامج التدقيق الداخلي للسلامة\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-AUD-004\", \"t\": \"نموذج تقرير التدقيق الداخلي\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_manager\"]}, {\"c\": \"HSE-AUD-005\", \"t\": \"سجل الزيارات الرقابية والجهات الخارجية\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-MOM-001\", \"t\": \"محضر اجتماع لجنة السلامة وكشف الحضور\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"top_rep\"]}, {\"c\": \"HSE-MRV-001\", \"t\": \"محضر وسجل مراجعة الإدارة للسلامة\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"top_rep\"]}, {\"c\": \"HSE-QMS-005\", \"t\": \"سجل شكاوى العملاء\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"quality_manager\", \"quality_engineer\"]}, {\"c\": \"HSE-QMS-008\", \"t\": \"مدخلات الجودة في مراجعة الإدارة\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"top_rep\", \"quality_manager\"]}, {\"c\": \"HSE-REG-001\", \"t\": \"سجل اجتماعات السلامة اليومية قبل بدء العمل\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-REG-002\", \"t\": \"سجل اجتماعات السلامة الأسبوعية للفريق\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-REG-012\", \"t\": \"سجل تمارين الإخلاء والطوارئ\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_or_rep\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-REG-034\", \"t\": \"سجل أعمال لجنة السلامة والصحة المهنية\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\", \"safety_office\"]}, {\"c\": \"HSE-RPT-001\", \"t\": \"تقرير السلامة الأسبوعي للموقع\", \"f\": \"12-التقارير-Reports\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-AUD-002\", \"t\": \"سجل مؤشرات الأداء ومعادلات الإصابات\", \"f\": \"13-المؤشرات-KPIs\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-AUD-006\", \"t\": \"تحليل اتجاهات الحوادث والإصابات\", \"f\": \"13-المؤشرات-KPIs\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"top_rep\"]}, {\"c\": \"HSE-QMS-007\", \"t\": \"أهداف ومؤشرات الجودة\", \"f\": \"13-المؤشرات-KPIs\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"top_rep\", \"quality_manager\", \"quality_engineer\"]}, {\"c\": \"HSE-REG-021\", \"t\": \"سجل إحصاءات السلامة والأداء\", \"f\": \"13-المؤشرات-KPIs\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-CHK-GEN\", \"t\": \"قائمة فحص المولدات والمعدات الثابتة\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-NFPA-10\", \"t\": \"قائمة فحص الطفايات اليدوية\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-NFPA-20\", \"t\": \"قائمة فحص مضخات الحريق - HSE-CHK-NFPA-20-FP\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-NFPA-25\", \"t\": \"قائمة فحص أنظمة الرشاشات المائية - HSE-CHK-NFPA-25-SP\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-NFPA-70E\", \"t\": \"قائمة فحص اللوحات الكهربائية والتوزيع - HSE-CHK-NFPA-70E-PNL\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-CHK-NFPA-72\", \"t\": \"قائمة فحص نظام الإنذار والإشارة - HSE-CHK-NFPA-72-FA\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"inspector\"]}, {\"c\": \"HSE-FS-001\", \"t\": \"نظام إدارة سلامة الغذاء — النطاق والسياسة\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-002\", \"t\": \"خطة HACCP وتحليل المخاطر\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-003\", \"t\": \"النظافة الشخصية والعادات الصحية\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-004\", \"t\": \"استلام وتخزين المواد الغذائية\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-005\", \"t\": \"التحكم في درجات الحرارة\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-006\", \"t\": \"منع التلوث المتبادل ومسببات الحساسية\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-007\", \"t\": \"مكافحة الحشرات والقوارض\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-008\", \"t\": \"التنظيف والتعقيم\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-009\", \"t\": \"التتبع والاستدعاء\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-010\", \"t\": \"التدريب والكفاءة في سلامة الغذاء\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-WI-01\", \"t\": \"غسل الأيدي بالطريقة الصحيحة\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-WI-02\", \"t\": \"الملابس والقفازات\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-WI-03\", \"t\": \"فصل الخام عن المطهو\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-WI-04\", \"t\": \"بطاقة الدرجات الآمنة\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-WI-05\", \"t\": \"تنظيف المطبخ في نهاية الوردية\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FS-WI-06\", \"t\": \"التعامل مع مسببات الحساسية\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FSF-001\", \"t\": \"سجل درجات الحرارة اليومي\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FSF-002\", \"t\": \"سجل استلام المواد الغذائية\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FSF-003\", \"t\": \"سجل الطهي والتبريد السريع\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FSF-004\", \"t\": \"قائمة فحص النظافة اليومية\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FSF-005\", \"t\": \"سجل التنظيف والتعقيم\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FSF-006\", \"t\": \"سجل مكافحة الحشرات والقوارض\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FSF-007\", \"t\": \"سجل التتبع والدفعات\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FSF-008\", \"t\": \"نموذج استدعاء منتج\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FSF-009\", \"t\": \"سجل تدريب سلامة الغذاء\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-FSF-010\", \"t\": \"سجل عدم المطابقة والإجراء التصحيحي\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\"]}, {\"c\": \"HSE-MFG-001\", \"t\": \"سياسة وخطة السلامة في المصنع\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-MFG-002\", \"t\": \"تقييم مخاطر خطوط الإنتاج\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-MFG-003\", \"t\": \"العزل ووسم الطاقة في المصنع (LOTO)\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-MFG-004\", \"t\": \"حراسة الآلات والأجزاء الدوارة\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-MFG-005\", \"t\": \"سلامة أعمال الصيانة\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-MFG-006\", \"t\": \"إدارة المواد الكيميائية في المصنع\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-MFG-007\", \"t\": \"الضوضاء والاهتزاز\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-MFG-008\", \"t\": \"المساحات المغلقة الصناعية\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-MFG-009\", \"t\": \"الرافعات الشوكية والمناولة\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-MFG-010\", \"t\": \"مؤشرات وتدقيق المصنع\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"safety_officer\"]}, {\"c\": \"HSE-MOD-001\", \"t\": \"فهرس الوحدات المضافة\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-PLN-010\", \"t\": \"خطة التصبين ودعم الحفر\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-XRF-002\", \"t\": \"خريطة ISO 14001-2026 بندًا ببند\", \"f\": \"14-وحدات-مضافة-Added-Modules\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"EG-HSE-FRM-001\", \"t\": \"الإطار التنظيمي المصري والتصاريح والمصفوفة\", \"f\": \"15-ملحق-الدولة-Country-Annex\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"gov\"]}, {\"c\": \"HSE-INC-001-AR\", \"t\": \"نموذج الإبلاغ عن حادث أو إصابة — نسخة عربية\", \"f\": \"15-ملحق-الدولة-Country-Annex\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}, {\"c\": \"HSE-JSA-001-AR\", \"t\": \"نموذج تحليل سلامة العمل (JSA) — نسخة عربية\", \"f\": \"15-ملحق-الدولة-Country-Annex\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"safety_officer\"]}, {\"c\": \"HSE-PLN-001-AR\", \"t\": \"خطة السلامة والصحة المهنية والبيئة للمشروع — نسخة عربية\", \"f\": \"15-ملحق-الدولة-Country-Annex\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"client_rep\", \"safety_manager\", \"quality_manager\", \"quality_engineer\", \"approval_date\"]}, {\"c\": \"HSE-POL-001-AR\", \"t\": \"سياسة السلامة والصحة المهنية والبيئة بالموقع — نسخة عربية\", \"f\": \"15-ملحق-الدولة-Country-Annex\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\", \"approval_date\"]}, {\"c\": \"HSE-PTW-HW-AR\", \"t\": \"تصريح عمل ساخن ومراقبة الحريق — نسخة عربية\", \"f\": \"15-ملحق-الدولة-Country-Annex\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"permit_no\", \"safety_officer\"]}, {\"c\": \"HSE-REG-039\", \"t\": \"ترخيص السلامة من الدفاع المدني — المتطلبات والمستندات والسجل\", \"f\": \"15-ملحق-الدولة-Country-Annex\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\"]}, {\"c\": \"HSE-REG-040\", \"t\": \"جدول الغرامات والجزاءات\", \"f\": \"15-ملحق-الدولة-Country-Annex\", \"k\": [\"project_name\", \"company_ar\", \"client\", \"site\", \"project_manager\", \"safety_officer\", \"safety_manager\"]}]",
    geo: "{\"مصر\": {\"القاهرة\": [\"القاهرة\", \"مدينة نصر\", \"المعادي\", \"مصر الجديدة\", \"حلوان\", \"التبين\", \"الشروق\", \"بدر\", \"15 مايو\", \"القطامية\"], \"الجيزة\": [\"الجيزة\", \"الشيخ زايد\", \"6 أكتوبر\", \"الهرم\", \"الدقي\", \"إمبابة\", \"العياط\", \"أوسيم\", \"البدرشين\"], \"الإسكندرية\": [\"الإسكندرية\", \"العجمي\", \"المنتزه\", \"سيدي جابر\", \"برج العرب\", \"العامرية\", \"الدخيلة\", \"أبو قير\"], \"الدقهلية\": [\"المنصورة\", \"ميت غمر\", \"دكرنس\", \"أجا\", \"طلخا\", \"شربين\", \"بلقاس\", \"منية النصر\"], \"البحر الأحمر\": [\"الغردقة\", \"سفاجا\", \"القصير\", \"مرسى علم\", \"رأس غارب\", \"شلاتين\", \"حلايب\"], \"البحيرة\": [\"دمنهور\", \"كفر الدوار\", \"رشيد\", \"إيتاي البارود\", \"أبو حمص\", \"المحمودية\", \"إدكو\", \"كوم حمادة\"], \"الفيوم\": [\"الفيوم\", \"سنورس\", \"طامية\", \"إطسا\", \"أبشواي\", \"يوسف الصديق\"], \"الغربية\": [\"طنطا\", \"المحلة الكبرى\", \"كفر الزيات\", \"زفتى\", \"السنطة\", \"سمنود\", \"بسيون\"], \"الإسماعيلية\": [\"الإسماعيلية\", \"فايد\", \"القنطرة شرق\", \"القنطرة غرب\", \"أبو صوير\", \"التل الكبير\"], \"المنوفية\": [\"شبين الكوم\", \"منوف\", \"السادات\", \"أشمون\", \"الباجور\", \"قويسنا\", \"تلا\", \"بركة السبع\"], \"المنيا\": [\"المنيا\", \"ملوي\", \"سمالوط\", \"بني مزار\", \"مغاغة\", \"مطاي\", \"أبو قرقاص\", \"دير مواس\"], \"القليوبية\": [\"بنها\", \"شبرا الخيمة\", \"القناطر الخيرية\", \"الخانكة\", \"قليوب\", \"طوخ\", \"كفر شكر\"], \"الوادي الجديد\": [\"الخارجة\", \"الداخلة\", \"الفرافرة\", \"باريس\", \"بلاط\"], \"السويس\": [\"السويس\", \"الأربعين\", \"فيصل\", \"عتاقة\", \"الجناين\"], \"أسوان\": [\"أسوان\", \"كوم أمبو\", \"إدفو\", \"دراو\", \"نصر النوبة\", \"أبو سمبل\"], \"أسيوط\": [\"أسيوط\", \"ديروط\", \"القوصية\", \"منفلوط\", \"أبنوب\", \"أبو تيج\", \"ساحل سليم\", \"البداري\"], \"بني سويف\": [\"بني سويف\", \"الواسطى\", \"ناصر\", \"إهناسيا\", \"ببا\", \"سمسطا\", \"الفشن\"], \"بورسعيد\": [\"بورسعيد\", \"بورفؤاد\", \"الزهور\", \"المناخ\", \"الضواحي\"], \"دمياط\": [\"دمياط\", \"رأس البر\", \"فارسكور\", \"كفر سعد\", \"الزرقا\", \"ميت أبو غالب\"], \"الشرقية\": [\"الزقازيق\", \"العاشر من رمضان\", \"بلبيس\", \"أبو حماد\", \"فاقوس\", \"منيا القمح\", \"ههيا\", \"ديرب نجم\"], \"جنوب سيناء\": [\"شرم الشيخ\", \"الطور\", \"دهب\", \"نويبع\", \"سانت كاترين\", \"أبو رديس\", \"رأس سدر\"], \"كفر الشيخ\": [\"كفر الشيخ\", \"دسوق\", \"فوه\", \"مطوبس\", \"بيلا\", \"الحامول\", \"سيدي سالم\"], \"مطروح\": [\"مرسى مطروح\", \"العلمين\", \"سيوة\", \"السلوم\", \"الحمام\", \"الضبعة\", \"النجيلة\"], \"الأقصر\": [\"الأقصر\", \"إسنا\", \"أرمنت\", \"الطود\", \"البياضية\", \"الزينية\"], \"قنا\": [\"قنا\", \"نجع حمادي\", \"قفط\", \"دشنا\", \"قوص\", \"أبو تشت\", \"فرشوط\"], \"شمال سيناء\": [\"العريش\", \"بئر العبد\", \"الشيخ زويد\", \"رفح\", \"الحسنة\", \"نخل\"], \"سوهاج\": [\"سوهاج\", \"طهطا\", \"جرجا\", \"البلينا\", \"المراغة\", \"المنشاة\", \"أخميم\", \"دار السلام\", \"جهينة\"]}, \"السعودية\": {\"الرياض\": [\"الرياض\", \"الخرج\", \"الدرعية\", \"المزاحمية\", \"القويعية\", \"وادي الدواسر\", \"الأفلاج\", \"الزلفي\", \"شقراء\"], \"مكة المكرمة\": [\"مكة المكرمة\", \"جدة\", \"الطائف\", \"القنفذة\", \"الليث\", \"رابغ\", \"خليص\", \"الجموم\"], \"المدينة المنورة\": [\"المدينة المنورة\", \"ينبع\", \"العلا\", \"بدر\", \"خيبر\", \"الحناكية\", \"المهد\"], \"القصيم\": [\"بريدة\", \"عنيزة\", \"الرس\", \"البكيرية\", \"المذنب\", \"البدائع\", \"رياض الخبراء\"], \"الشرقية\": [\"الدمام\", \"الخبر\", \"الظهران\", \"الأحساء\", \"الجبيل\", \"القطيف\", \"حفر الباطن\", \"بقيق\", \"رأس تنورة\"], \"عسير\": [\"أبها\", \"خميس مشيط\", \"بيشة\", \"محايل عسير\", \"ظهران الجنوب\", \"رجال ألمع\", \"النماص\"], \"تبوك\": [\"تبوك\", \"ضباء\", \"الوجه\", \"أملج\", \"حقل\", \"تيماء\"], \"حائل\": [\"حائل\", \"بقعاء\", \"الغزالة\", \"الشنان\", \"الشملي\", \"موقق\"], \"الحدود الشمالية\": [\"عرعر\", \"رفحاء\", \"طريف\", \"العويقيلة\"], \"جازان\": [\"جيزان\", \"صبيا\", \"أبو عريش\", \"صامطة\", \"بيش\", \"فرسان\"], \"نجران\": [\"نجران\", \"شرورة\", \"حبونا\", \"بدر الجنوب\", \"ثار\"], \"الباحة\": [\"الباحة\", \"بلجرشي\", \"المندق\", \"المخواة\", \"العقيق\"], \"الجوف\": [\"سكاكا\", \"القريات\", \"دومة الجندل\", \"طبرجل\"]}, \"الإمارات\": {\"أبوظبي\": [\"أبوظبي\", \"العين\", \"مدينة زايد\", \"الرويس\", \"ليوا\", \"غياثي\"], \"دبي\": [\"دبي\", \"جبل علي\", \"حتا\", \"مردف\", \"البرشاء\"], \"الشارقة\": [\"الشارقة\", \"خورفكان\", \"كلباء\", \"الذيد\", \"مليحة\", \"الحمرية\"], \"عجمان\": [\"عجمان\", \"الرمس\", \"مصفوت\", \"المنامة\"], \"أم القيوين\": [\"أم القيوين\", \"فلج المعلا\", \"الرأس\"], \"رأس الخيمة\": [\"رأس الخيمة\", \"خور خوير\", \"الدقداقة\", \"الجزيرة الحمراء\"], \"الفجيرة\": [\"الفجيرة\", \"دبا الفجيرة\", \"مربح\", \"قدفع\", \"الطويين\"]}, \"الكويت\": {\"العاصمة\": [\"مدينة الكويت\", \"شرق\", \"المرقاب\", \"الدسمة\", \"القبلة\", \"بنيد القار\", \"الشامية\"], \"حولي\": [\"حولي\", \"السالمية\", \"الجابرية\", \"مشرف\", \"بيان\", \"الرميثية\", \"الزهراء\"], \"الفروانية\": [\"الفروانية\", \"خيطان\", \"جليب الشيوخ\", \"العارضية\", \"الرابية\", \"صباح الناصر\"], \"مبارك الكبير\": [\"مبارك الكبير\", \"صباح السالم\", \"الفنيطيس\", \"القصور\", \"المسايل\", \"أبو حليفة\"], \"الأحمدي\": [\"الأحمدي\", \"الفحيحيل\", \"المنقف\", \"الرقة\", \"صباح الأحمد\", \"الوفرة\", \"الزور\"], \"الجهراء\": [\"الجهراء\", \"الصليبية\", \"تيماء\", \"النعيم\", \"العيون\", \"القصر\"]}, \"عمان\": {\"مسقط\": [\"مسقط\", \"مطرح\", \"السيب\", \"بوشر\", \"العامرات\", \"قريات\"], \"ظفار\": [\"صلالة\", \"مرباط\", \"طاقة\", \"ثمريت\", \"سدح\", \"رخيوت\"], \"مسندم\": [\"خصب\", \"بخاء\", \"دبا البيعة\", \"مدحاء\", \"كمزار\"], \"البريمي\": [\"البريمي\", \"محضة\", \"السنينة\"], \"الداخلية\": [\"نزوى\", \"بهلاء\", \"إزكي\", \"سمائل\", \"أدم\", \"الحمراء\", \"منح\"], \"شمال الباطنة\": [\"صحار\", \"شناص\", \"لوى\", \"صحم\", \"الخابورة\", \"السويق\"], \"جنوب الباطنة\": [\"الرستاق\", \"بركاء\", \"المصنعة\", \"نخل\", \"وادي المعاول\", \"العوابي\"], \"شمال الشرقية\": [\"إبراء\", \"المضيبي\", \"بدية\", \"القابل\", \"دماء والطائيين\", \"وادي بني خالد\"], \"جنوب الشرقية\": [\"صور\", \"الكامل والوافي\", \"جعلان بني بو علي\", \"جعلان بني بو حسن\", \"مصيرة\"], \"الظاهرة\": [\"عبري\", \"ينقل\", \"ضنك\"], \"الوسطى\": [\"هيما\", \"الدقم\", \"محوت\", \"الجازر\"]}, \"قطر\": {\"الدوحة\": [\"الدوحة\", \"السد\", \"الوعب\", \"الغرافة\", \"بن محمود\"], \"الريان\": [\"الريان\", \"معيذر\", \"أبو سدرة\", \"روضة راشد\", \"دخان\"], \"الوكرة\": [\"الوكرة\", \"الوكير\", \"مسيعيد\", \"الثمامة\"], \"أم صلال\": [\"أم صلال محمد\", \"أم صلال علي\", \"الخريطيات\"], \"الخور والذخيرة\": [\"الخور\", \"الذخيرة\", \"رأس لفان\"], \"الشمال\": [\"الرويس\", \"مدينة الشمال\", \"أبو ظلوف\", \"فويرط\"], \"الظعاين\": [\"الظعاين\", \"أم قرن\", \"الخيسة\", \"لعبيب\"], \"الشحانية\": [\"الشحانية\", \"الكرعانة\", \"الجميلية\"]}}",
    labelmap: "{\n\"المشروع\": \"project_name\",\n\"المشروع / الموقع\": \"project_name\",\n\"اسم المشروع والموقع\": \"project_name\",\n\"شركة المقاولات\": \"company_ar\",\n\"اسم الشركة\": \"company_ar\",\n\"العميل / المقاول الرئيسي\": \"client\",\n\"العميل أو المقاول الرئيسي\": \"client\",\n\"العميل\": \"client\",\n\"الموقع أو المنطقة\": \"site\",\n\"الموقع والمنشأ\": \"site\",\n\"اسم المنشأة\": \"facility_name\",\n\"اسم المنشاة\": \"facility_name\",\n\"اسم المنشأة / الفرع\": \"facility_name\",\n\"العنوان\": \"address\",\n\"رقم التصريح\": \"permit_no\",\n\"مدير المشروع\": \"project_manager\",\n\"مسؤول السلامة\": \"safety_officer\",\n\"مسؤول السلامة والصحة المهنية\": \"safety_officer\",\n\"ممثل العميل إن كان معتمدًا\": \"client_rep\",\n\"ممثل العميل\": \"client_rep\",\n\"مدير السلامة أو ممثل الإدارة العليا\": \"safety_or_rep\",\n\"مدير السلامة\": \"safety_manager\",\n\"ممثل الإدارة العليا\": \"top_rep\",\n\"مدير الجودة\": \"quality_manager\",\n\"مهندس الجودة\": \"quality_engineer\",\n\"المدير التنفيذي\": \"ceo\",\n\"من أعد النموذج\": \"form_author\",\n\"الفاحص\": \"inspector\",\n\"مسؤول السجل\": \"record_keeper\",\n\"مدير المنشأة\": \"facility_manager\",\n\"الرقم التأمينى\": \"insurance_no\",\n\"الرقم التأميني\": \"insurance_no\",\n\"الرقم التأميني للمنشأة\": \"insurance_no\",\n\"المحافظة\": \"gov\",\n\"محافظة\": \"gov\",\n\"النشاط الإقتصادى\": \"activity\",\n\"النشاط الاقتصادي\": \"activity\",\n\"اسم صاحب العمل / المدير المسئول\": \"owner_name\",\n\"اسم صاحب المنشأة / المدير المسئول\": \"owner_name\",\n\"مديرية العمل بـ\": \"labour_office\",\n\"مديرية العمل\": \"labour_office\",\n\"مكتب السلامة والصحة المهنية بـ\": \"safety_office\",\n\"مكتب السلامة والصحة المهنية\": \"safety_office\",\n\"نوع القطاع\": \"sector_type\",\n\"تاريخ الاعتماد\": \"approval_date\"\n}",
    calcData: "{\n \"source\": \"أداة-احتياج-المشروع Rev04\",\n \"professions\": {\n  \"TR01\": {\n   \"ar\": \"حداد مسلح\",\n   \"en\": \"Steel fixer (rebar)\",\n   \"group\": \"الحديد والنجارة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عمل على ارتفاع + تصريح عمل ساخن عند اللحام\",\n   \"hazard\": true\n  },\n  \"TR02\": {\n   \"ar\": \"نجار مسلح\",\n   \"en\": \"Formwork carpenter\",\n   \"group\": \"الحديد والنجارة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عمل على ارتفاع\",\n   \"hazard\": true\n  },\n  \"TR03\": {\n   \"ar\": \"بناء\",\n   \"en\": \"Mason (brick & block)\",\n   \"group\": \"البناء والمباني\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عمل على سقالات\",\n   \"hazard\": true\n  },\n  \"TR04\": {\n   \"ar\": \"محارة\",\n   \"en\": \"Plasterer\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عمل على سقالات\",\n   \"hazard\": true\n  },\n  \"TR05\": {\n   \"ar\": \"مبلط سيراميك وبورسلين\",\n   \"en\": \"Ceramic & porcelain tiler\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"—\",\n   \"hazard\": false\n  },\n  \"TR06\": {\n   \"ar\": \"نقاش (دهان)\",\n   \"en\": \"Painter\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب مواد كيميائية + SDS\",\n   \"hazard\": true\n  },\n  \"TR07\": {\n   \"ar\": \"فني جبس بورد\",\n   \"en\": \"Drywall & gypsum fitter\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"—\",\n   \"hazard\": false\n  },\n  \"TR08\": {\n   \"ar\": \"فني ألمنيوم\",\n   \"en\": \"Aluminium fitter\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عمل على ارتفاع\",\n   \"hazard\": true\n  },\n  \"TR09\": {\n   \"ar\": \"نجار تشطيبات\",\n   \"en\": \"Joiner (doors & cabinets)\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"—\",\n   \"hazard\": false\n  },\n  \"TR10\": {\n   \"ar\": \"سباك صحي\",\n   \"en\": \"Plumber\",\n   \"group\": \"الصحي والميكانيكا\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"—\",\n   \"hazard\": false\n  },\n  \"TR11\": {\n   \"ar\": \"كهربائي\",\n   \"en\": \"Electrician\",\n   \"group\": \"الكهرباء\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة سلامة كهربائية + تدريب LOTO\",\n   \"hazard\": true\n  },\n  \"TR12\": {\n   \"ar\": \"فني ميكانيكا\",\n   \"en\": \"Mechanical technician\",\n   \"group\": \"الصحي والميكانيكا\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عزل ووسم (LOTO)\",\n   \"hazard\": true\n  },\n  \"TR13\": {\n   \"ar\": \"فني تكييف\",\n   \"en\": \"HVAC technician\",\n   \"group\": \"التكييف\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة تبريد وتكييف\",\n   \"hazard\": true\n  },\n  \"TR14\": {\n   \"ar\": \"فني إطفاء\",\n   \"en\": \"Fire-fighting systems technician\",\n   \"group\": \"مكافحة الحريق\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة أنظمة إطفاء\",\n   \"hazard\": true\n  },\n  \"TR15\": {\n   \"ar\": \"لحام\",\n   \"en\": \"Welder\",\n   \"group\": \"اللحام والأعمال المعدنية\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة لحام سارية + تصريح عمل ساخن\",\n   \"hazard\": true\n  },\n  \"TR16\": {\n   \"ar\": \"حداد كريتال\",\n   \"en\": \"Steel fabricator (mild steel)\",\n   \"group\": \"اللحام والأعمال المعدنية\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة لحام + تصريح عمل ساخن\",\n   \"hazard\": true\n  },\n  \"TR17\": {\n   \"ar\": \"فني عزل\",\n   \"en\": \"Waterproofing applicator\",\n   \"group\": \"العزل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تصريح عمل ساخن عند العزل باللهب\",\n   \"hazard\": true\n  },\n  \"TR18\": {\n   \"ar\": \"فني إيبوكسي وأرضيات\",\n   \"en\": \"Epoxy & resin flooring applicator\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب مواد كيميائية + SDS\",\n   \"hazard\": true\n  },\n  \"TR19\": {\n   \"ar\": \"فني سقالات\",\n   \"en\": \"Scaffolder\",\n   \"group\": \"السقالات والوصول\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة تركيب سقالات + تدريب عمل على ارتفاع\",\n   \"hazard\": true\n  },\n  \"TR20\": {\n   \"ar\": \"فني واجهات وزجاج\",\n   \"en\": \"Facade & glazing technician\",\n   \"group\": \"الواجهات والزجاج\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة وصول بالحبال (IRATA أو معادل)\",\n   \"hazard\": true\n  },\n  \"TR21\": {\n   \"ar\": \"فني ساندوتش بانل\",\n   \"en\": \"Sandwich panel fitter\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عمل على ارتفاع\",\n   \"hazard\": true\n  },\n  \"TR22\": {\n   \"ar\": \"مشغل رافعة (ونش)\",\n   \"en\": \"Crane operator\",\n   \"group\": \"الرفع والتشغيل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة قيادة معدات + شهادة تشغيل رافعة\",\n   \"hazard\": true\n  },\n  \"TR23\": {\n   \"ar\": \"مشغل حفار/لودر\",\n   \"en\": \"Excavator & loader operator\",\n   \"group\": \"الأعمال الترابية والحفر\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة معدات ثقيلة + شهادة تشغيل\",\n   \"hazard\": true\n  },\n  \"TR24\": {\n   \"ar\": \"مشغل مضخة خرسانة\",\n   \"en\": \"Concrete pump operator\",\n   \"group\": \"الخرسانة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة تشغيل مضخة + تدريب ضغط\",\n   \"hazard\": true\n  },\n  \"TR25\": {\n   \"ar\": \"مشغل معدات طرق\",\n   \"en\": \"Road plant operator (paver/roller)\",\n   \"group\": \"الطرق\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة معدات + شهادة تشغيل\",\n   \"hazard\": true\n  },\n  \"TR26\": {\n   \"ar\": \"سائق\",\n   \"en\": \"Driver\",\n   \"group\": \"النقل والمركبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة قيادة سارية\",\n   \"hazard\": true\n  },\n  \"TR27\": {\n   \"ar\": \"مساح\",\n   \"en\": \"Surveyor\",\n   \"group\": \"المساحة والمكتب الفني\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عمل على الطرق المفتوحة\",\n   \"hazard\": true\n  },\n  \"TR28\": {\n   \"ar\": \"مشرف موقع\",\n   \"en\": \"Site foreman\",\n   \"group\": \"الإشراف الفني\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة سلامة أساسية\",\n   \"hazard\": true\n  },\n  \"TR29\": {\n   \"ar\": \"عامل عام\",\n   \"en\": \"General labourer\",\n   \"group\": \"أعمال عامة ومساندة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب سلامة أساسي (تأهيل موقع)\",\n   \"hazard\": true\n  },\n  \"TR30\": {\n   \"ar\": \"مشغل معدة خوازيق\",\n   \"en\": \"Piling rig operator\",\n   \"group\": \"الخوازيق والأساسات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة معدات + شهادة تشغيل\",\n   \"hazard\": true\n  },\n  \"TR31\": {\n   \"ar\": \"عامل حفر\",\n   \"en\": \"Excavation labourer\",\n   \"group\": \"الأعمال الترابية والحفر\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تصريح حفر + تدريب تدعيم جوانب\",\n   \"hazard\": true\n  },\n  \"TR32\": {\n   \"ar\": \"عامل تدعيم حفر\",\n   \"en\": \"Shoring worker\",\n   \"group\": \"الأعمال الترابية والحفر\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تصريح حفر + تدريب تدعيم\",\n   \"hazard\": true\n  },\n  \"TR33\": {\n   \"ar\": \"مراقب خدمات\",\n   \"en\": \"Services spotter\",\n   \"group\": \"الأعمال الترابية والحفر\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب كشف الخدمات المدفونة\",\n   \"hazard\": true\n  },\n  \"TR34\": {\n   \"ar\": \"مشغل دمبر\",\n   \"en\": \"Dumper operator\",\n   \"group\": \"الأعمال الترابية والحفر\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة معدات ثقيلة\",\n   \"hazard\": true\n  },\n  \"TR35\": {\n   \"ar\": \"مشغل جريدر\",\n   \"en\": \"Grader operator\",\n   \"group\": \"الأعمال الترابية والحفر\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة معدات ثقيلة\",\n   \"hazard\": true\n  },\n  \"TR36\": {\n   \"ar\": \"مشغل بوبكات\",\n   \"en\": \"Skid steer operator\",\n   \"group\": \"الأعمال الترابية والحفر\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة معدات ثقيلة\",\n   \"hazard\": true\n  },\n  \"TR37\": {\n   \"ar\": \"عامل نزح مياه\",\n   \"en\": \"Dewatering worker\",\n   \"group\": \"الأعمال الترابية والحفر\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب تشغيل مضخات\",\n   \"hazard\": false\n  },\n  \"TR38\": {\n   \"ar\": \"عامل خوازيق\",\n   \"en\": \"Piling labourer\",\n   \"group\": \"الخوازيق والأساسات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب موقع + تصريح\",\n   \"hazard\": true\n  },\n  \"TR39\": {\n   \"ar\": \"فني حقن تربة وجاوت\",\n   \"en\": \"Grouting technician\",\n   \"group\": \"الخوازيق والأساسات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة حقن + تدريب ضغط\",\n   \"hazard\": true\n  },\n  \"TR40\": {\n   \"ar\": \"فني وصلات حديد ميكانيكية\",\n   \"en\": \"Rebar coupler technician\",\n   \"group\": \"الحديد والنجارة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب على نظام الوصلات\",\n   \"hazard\": false\n  },\n  \"TR41\": {\n   \"ar\": \"عامل مساعد حديد\",\n   \"en\": \"Rebar helper\",\n   \"group\": \"الحديد والنجارة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب سلامة أساسي\",\n   \"hazard\": true\n  },\n  \"TR42\": {\n   \"ar\": \"عامل مساعد نجارة\",\n   \"en\": \"Carpenter helper\",\n   \"group\": \"الحديد والنجارة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عمل على ارتفاع\",\n   \"hazard\": true\n  },\n  \"TR43\": {\n   \"ar\": \"فني شدة معدنية\",\n   \"en\": \"Steel formwork technician\",\n   \"group\": \"الحديد والنجارة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة نظام شدة + تدريب ارتفاع\",\n   \"hazard\": true\n  },\n  \"TR44\": {\n   \"ar\": \"عامل صب خرسانة\",\n   \"en\": \"Concrete pouring labourer\",\n   \"group\": \"الخرسانة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب سلامة أساسي\",\n   \"hazard\": true\n  },\n  \"TR45\": {\n   \"ar\": \"مشغل هزاز خرسانة\",\n   \"en\": \"Concrete vibrator operator\",\n   \"group\": \"الخرسانة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب تشغيل هزاز\",\n   \"hazard\": true\n  },\n  \"TR46\": {\n   \"ar\": \"فني معالجة خرسانة\",\n   \"en\": \"Curing technician\",\n   \"group\": \"الخرسانة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"—\",\n   \"hazard\": false\n  },\n  \"TR47\": {\n   \"ar\": \"مشغل خلاطة موقع\",\n   \"en\": \"Site mixer operator\",\n   \"group\": \"الخرسانة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب تشغيل خلاطة\",\n   \"hazard\": true\n  },\n  \"TR48\": {\n   \"ar\": \"عامل بناء\",\n   \"en\": \"Building labourer\",\n   \"group\": \"البناء والمباني\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب سلامة أساسي\",\n   \"hazard\": true\n  },\n  \"TR49\": {\n   \"ar\": \"فني بلوك خفيف (AAC)\",\n   \"en\": \"AAC block installer\",\n   \"group\": \"البناء والمباني\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب على النظام\",\n   \"hazard\": true\n  },\n  \"TR50\": {\n   \"ar\": \"عامل مونة\",\n   \"en\": \"Mortar mixer\",\n   \"group\": \"البناء والمباني\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"—\",\n   \"hazard\": false\n  },\n  \"TR51\": {\n   \"ar\": \"مبلط رخام وجرانيت\",\n   \"en\": \"Marble & granite fitter\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب معدات قص\",\n   \"hazard\": true\n  },\n  \"TR52\": {\n   \"ar\": \"فني دهانات ديكورية\",\n   \"en\": \"Decorative painter\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب مواد كيميائية + SDS\",\n   \"hazard\": true\n  },\n  \"TR53\": {\n   \"ar\": \"فني جبس ديكور\",\n   \"en\": \"Gypsum decorator\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"—\",\n   \"hazard\": false\n  },\n  \"TR54\": {\n   \"ar\": \"فني باركيه وفينيل\",\n   \"en\": \"Flooring installer\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"—\",\n   \"hazard\": false\n  },\n  \"TR55\": {\n   \"ar\": \"فني أسقف معدنية\",\n   \"en\": \"Metal ceiling installer\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عمل على ارتفاع\",\n   \"hazard\": true\n  },\n  \"TR56\": {\n   \"ar\": \"فني كلادينج وواجهات معدنية\",\n   \"en\": \"Cladding installer\",\n   \"group\": \"الواجهات والزجاج\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب ارتفاع + منصة وصول\",\n   \"hazard\": true\n  },\n  \"TR57\": {\n   \"ar\": \"فني حجر واجهات\",\n   \"en\": \"Stone cladding mason\",\n   \"group\": \"الواجهات والزجاج\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب ارتفاع + تثبيت\",\n   \"hazard\": true\n  },\n  \"TR58\": {\n   \"ar\": \"فني ورق حائط\",\n   \"en\": \"Wallpaper installer\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"—\",\n   \"hazard\": false\n  },\n  \"TR59\": {\n   \"ar\": \"فني مطابخ\",\n   \"en\": \"Kitchen fitter\",\n   \"group\": \"التشطيبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"—\",\n   \"hazard\": false\n  },\n  \"TR60\": {\n   \"ar\": \"فني زجاج\",\n   \"en\": \"Glazier\",\n   \"group\": \"الواجهات والزجاج\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب مناولة زجاج\",\n   \"hazard\": true\n  },\n  \"TR61\": {\n   \"ar\": \"فني عزل رولات\",\n   \"en\": \"Membrane waterproofing applicator\",\n   \"group\": \"العزل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تصريح عمل ساخن عند اللهب\",\n   \"hazard\": true\n  },\n  \"TR62\": {\n   \"ar\": \"فني عزل سائل\",\n   \"en\": \"Liquid waterproofing applicator\",\n   \"group\": \"العزل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب مواد كيميائية + SDS\",\n   \"hazard\": true\n  },\n  \"TR63\": {\n   \"ar\": \"فني عزل حراري\",\n   \"en\": \"Thermal insulation applicator\",\n   \"group\": \"العزل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب مواد + حماية تنفس\",\n   \"hazard\": true\n  },\n  \"TR64\": {\n   \"ar\": \"فني عزل فوم\",\n   \"en\": \"PU foam applicator\",\n   \"group\": \"العزل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب رش + حماية تنفس\",\n   \"hazard\": true\n  },\n  \"TR65\": {\n   \"ar\": \"عامل تحضير أسطح\",\n   \"en\": \"Surface preparation worker\",\n   \"group\": \"العزل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب تجليخ وغبار\",\n   \"hazard\": true\n  },\n  \"TR66\": {\n   \"ar\": \"كهربائي كابلات\",\n   \"en\": \"Cable jointer\",\n   \"group\": \"الكهرباء\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة توصيلات + تدريب LOTO\",\n   \"hazard\": true\n  },\n  \"TR67\": {\n   \"ar\": \"فني لوحات كهربائية\",\n   \"en\": \"Panel technician\",\n   \"group\": \"الكهرباء\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة لوحات + قوس كهربائي\",\n   \"hazard\": true\n  },\n  \"TR68\": {\n   \"ar\": \"فني تأريض\",\n   \"en\": \"Earthing technician\",\n   \"group\": \"الكهرباء\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب قياس تأريض\",\n   \"hazard\": true\n  },\n  \"TR69\": {\n   \"ar\": \"فني تيار خفيف\",\n   \"en\": \"ELV technician\",\n   \"group\": \"الكهرباء\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب أنظمة تيار خفيف\",\n   \"hazard\": false\n  },\n  \"TR70\": {\n   \"ar\": \"فني إنارة\",\n   \"en\": \"Lighting technician\",\n   \"group\": \"الكهرباء\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عمل على ارتفاع\",\n   \"hazard\": true\n  },\n  \"TR71\": {\n   \"ar\": \"كهربائي صيانة\",\n   \"en\": \"Maintenance electrician\",\n   \"group\": \"الكهرباء\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة سلامة كهربائية + LOTO\",\n   \"hazard\": true\n  },\n  \"TR72\": {\n   \"ar\": \"عامل مساعد كهرباء\",\n   \"en\": \"Electrical helper\",\n   \"group\": \"الكهرباء\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب سلامة أساسي\",\n   \"hazard\": true\n  },\n  \"TR73\": {\n   \"ar\": \"فني أنابيب (بايب فيتر)\",\n   \"en\": \"Pipefitter\",\n   \"group\": \"الصحي والميكانيكا\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة لحام/تجميع أنابيب\",\n   \"hazard\": true\n  },\n  \"TR74\": {\n   \"ar\": \"فني مضخات\",\n   \"en\": \"Pump technician\",\n   \"group\": \"الصحي والميكانيكا\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عزل ووسم\",\n   \"hazard\": true\n  },\n  \"TR75\": {\n   \"ar\": \"فني صرف صحي\",\n   \"en\": \"Drainage technician\",\n   \"group\": \"الصحي والميكانيكا\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب أماكن مغلقة\",\n   \"hazard\": true\n  },\n  \"TR76\": {\n   \"ar\": \"فني غاز\",\n   \"en\": \"Gas fitter\",\n   \"group\": \"الصحي والميكانيكا\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة غاز + تصريح عمل ساخن\",\n   \"hazard\": true\n  },\n  \"TR77\": {\n   \"ar\": \"عامل مساعد صحي\",\n   \"en\": \"Plumbing helper\",\n   \"group\": \"الصحي والميكانيكا\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب سلامة أساسي\",\n   \"hazard\": false\n  },\n  \"TR78\": {\n   \"ar\": \"فني دكتات\",\n   \"en\": \"Ductwork technician\",\n   \"group\": \"التكييف\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عمل على ارتفاع + قص\",\n   \"hazard\": true\n  },\n  \"TR79\": {\n   \"ar\": \"فني تبريد\",\n   \"en\": \"Refrigeration technician\",\n   \"group\": \"التكييف\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة تبريد + تدريب غازات\",\n   \"hazard\": true\n  },\n  \"TR80\": {\n   \"ar\": \"فني رشاشات إطفاء\",\n   \"en\": \"Sprinkler fitter\",\n   \"group\": \"مكافحة الحريق\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة أنظمة إطفاء\",\n   \"hazard\": true\n  },\n  \"TR81\": {\n   \"ar\": \"فني إنذار حريق\",\n   \"en\": \"Fire alarm technician\",\n   \"group\": \"مكافحة الحريق\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب أنظمة إنذار\",\n   \"hazard\": false\n  },\n  \"TR82\": {\n   \"ar\": \"لحام أرغون\",\n   \"en\": \"TIG welder\",\n   \"group\": \"اللحام والأعمال المعدنية\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة لحام أرغون سارية\",\n   \"hazard\": true\n  },\n  \"TR83\": {\n   \"ar\": \"فني قطع بالغاز\",\n   \"en\": \"Gas cutter\",\n   \"group\": \"اللحام والأعمال المعدنية\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تصريح عمل ساخن + شهادة قطع\",\n   \"hazard\": true\n  },\n  \"TR84\": {\n   \"ar\": \"حداد معماري\",\n   \"en\": \"Architectural metalworker\",\n   \"group\": \"اللحام والأعمال المعدنية\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة لحام + تصريح عمل ساخن\",\n   \"hazard\": true\n  },\n  \"TR85\": {\n   \"ar\": \"فني تركيب هياكل معدنية\",\n   \"en\": \"Steel erector\",\n   \"group\": \"اللحام والأعمال المعدنية\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة عمل على ارتفاع + تجهيز أحمال\",\n   \"hazard\": true\n  },\n  \"TR86\": {\n   \"ar\": \"فني تجليخ\",\n   \"en\": \"Grinder\",\n   \"group\": \"اللحام والأعمال المعدنية\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"حماية سمع وعين + تدريب\",\n   \"hazard\": true\n  },\n  \"TR87\": {\n   \"ar\": \"فني وصول بالحبال\",\n   \"en\": \"Rope access technician\",\n   \"group\": \"السقالات والوصول\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة IRATA أو معادلة سارية\",\n   \"hazard\": true\n  },\n  \"TR88\": {\n   \"ar\": \"مشغل منصة وصول\",\n   \"en\": \"MEWP operator\",\n   \"group\": \"السقالات والوصول\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة تشغيل منصة + تدريب ارتفاع\",\n   \"hazard\": true\n  },\n  \"TR89\": {\n   \"ar\": \"عامل شبكات حماية\",\n   \"en\": \"Safety net installer\",\n   \"group\": \"السقالات والوصول\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب ارتفاع\",\n   \"hazard\": true\n  },\n  \"TR90\": {\n   \"ar\": \"مراقب إشارات (إشاري)\",\n   \"en\": \"Banksman / signalman\",\n   \"group\": \"الرفع والتشغيل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة إشاري معتمدة\",\n   \"hazard\": true\n  },\n  \"TR91\": {\n   \"ar\": \"مسؤول تجهيز (ريجر)\",\n   \"en\": \"Rigger\",\n   \"group\": \"الرفع والتشغيل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة تجهيز أحمال\",\n   \"hazard\": true\n  },\n  \"TR92\": {\n   \"ar\": \"مشغل ونش برجي\",\n   \"en\": \"Tower crane operator\",\n   \"group\": \"الرفع والتشغيل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة + شهادة تشغيل ونش برجي\",\n   \"hazard\": true\n  },\n  \"TR93\": {\n   \"ar\": \"مشغل ونش مواد\",\n   \"en\": \"Material hoist operator\",\n   \"group\": \"الرفع والتشغيل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة تشغيل ونش مواد\",\n   \"hazard\": true\n  },\n  \"TR94\": {\n   \"ar\": \"مشغل رافعة شوكية\",\n   \"en\": \"Forklift operator\",\n   \"group\": \"الرفع والتشغيل\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة قيادة رافعة شوكية\",\n   \"hazard\": true\n  },\n  \"TR95\": {\n   \"ar\": \"سائق قلاب\",\n   \"en\": \"Tipper driver\",\n   \"group\": \"النقل والمركبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة قيادة ثقيلة\",\n   \"hazard\": true\n  },\n  \"TR96\": {\n   \"ar\": \"سائق خلاطة خرسانة\",\n   \"en\": \"Concrete mixer driver\",\n   \"group\": \"النقل والمركبات\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة قيادة ثقيلة\",\n   \"hazard\": true\n  },\n  \"TR97\": {\n   \"ar\": \"عامل رصف\",\n   \"en\": \"Paving worker\",\n   \"group\": \"الطرق\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب معدات يدوية\",\n   \"hazard\": true\n  },\n  \"TR98\": {\n   \"ar\": \"فني علامات طرق\",\n   \"en\": \"Road marking technician\",\n   \"group\": \"الطرق\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب مواد كيميائية + تنظيم مرور\",\n   \"hazard\": true\n  },\n  \"TR99\": {\n   \"ar\": \"منظم مرور\",\n   \"en\": \"Traffic controller\",\n   \"group\": \"الطرق\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة تنظيم مرور\",\n   \"hazard\": true\n  },\n  \"TR100\": {\n   \"ar\": \"مشغل ماكينة برد أسفلت\",\n   \"en\": \"Asphalt milling operator\",\n   \"group\": \"الطرق\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة معدات + شهادة تشغيل\",\n   \"hazard\": true\n  },\n  \"TR101\": {\n   \"ar\": \"عامل نفق\",\n   \"en\": \"Tunnel worker\",\n   \"group\": \"الأنفاق والأعمال تحت الأرض\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب نفق + تصريح دخول\",\n   \"hazard\": true\n  },\n  \"TR102\": {\n   \"ar\": \"مشغل ماكينة حفر أنفاق\",\n   \"en\": \"TBM operator\",\n   \"group\": \"الأنفاق والأعمال تحت الأرض\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة تشغيل TBM\",\n   \"hazard\": true\n  },\n  \"TR103\": {\n   \"ar\": \"فني تهوية أنفاق\",\n   \"en\": \"Tunnel ventilation technician\",\n   \"group\": \"الأنفاق والأعمال تحت الأرض\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب تهوية أماكن مغلقة\",\n   \"hazard\": true\n  },\n  \"TR104\": {\n   \"ar\": \"فني قياس غازات\",\n   \"en\": \"Gas tester\",\n   \"group\": \"الأنفاق والأعمال تحت الأرض\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة قياس غازات معايرة\",\n   \"hazard\": true\n  },\n  \"TR105\": {\n   \"ar\": \"فني إنقاذ أماكن مغلقة\",\n   \"en\": \"Confined space rescue technician\",\n   \"group\": \"الأماكن المغلقة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة إنقاذ أماكن مغلقة + إسعاف\",\n   \"hazard\": true\n  },\n  \"TR106\": {\n   \"ar\": \"غواص\",\n   \"en\": \"Commercial diver\",\n   \"group\": \"الأعمال البحرية والمائية\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة غوص تجاري سارية + فحص طبي\",\n   \"hazard\": true\n  },\n  \"TR107\": {\n   \"ar\": \"عامل بحري\",\n   \"en\": \"Marine worker\",\n   \"group\": \"الأعمال البحرية والمائية\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب سلامة مائية + طوق نجاة\",\n   \"hazard\": true\n  },\n  \"TR108\": {\n   \"ar\": \"مشغل لانش أو عوامة\",\n   \"en\": \"Boat operator\",\n   \"group\": \"الأعمال البحرية والمائية\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"رخصة قيادة بحرية\",\n   \"hazard\": true\n  },\n  \"TR109\": {\n   \"ar\": \"عامل هدم\",\n   \"en\": \"Demolition labourer\",\n   \"group\": \"الهدم\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب هدم + حماية تنفس\",\n   \"hazard\": true\n  },\n  \"TR110\": {\n   \"ar\": \"عامل نظافة موقع\",\n   \"en\": \"Site cleaner\",\n   \"group\": \"أعمال عامة ومساندة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب سلامة أساسي\",\n   \"hazard\": false\n  },\n  \"TR111\": {\n   \"ar\": \"عامل تشوين\",\n   \"en\": \"Material handler\",\n   \"group\": \"المخازن والورش\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب مناولة يدوية\",\n   \"hazard\": true\n  },\n  \"TR112\": {\n   \"ar\": \"فني صيانة معدات\",\n   \"en\": \"Plant maintenance technician\",\n   \"group\": \"المخازن والورش\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب عزل ووسم + ميكانيكا\",\n   \"hazard\": true\n  },\n  \"TR113\": {\n   \"ar\": \"فني ورشة حدادة\",\n   \"en\": \"Workshop fabricator\",\n   \"group\": \"المخازن والورش\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة لحام + تصريح عمل ساخن\",\n   \"hazard\": true\n  },\n  \"TR114\": {\n   \"ar\": \"فني معمل خرسانة\",\n   \"en\": \"Concrete lab technician\",\n   \"group\": \"معمل الموقع والجودة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب معمل معتمد\",\n   \"hazard\": false\n  },\n  \"TR115\": {\n   \"ar\": \"فني معمل تربة\",\n   \"en\": \"Soil lab technician\",\n   \"group\": \"معمل الموقع والجودة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب معمل معتمد\",\n   \"hazard\": false\n  },\n  \"TR116\": {\n   \"ar\": \"فني اختبارات لا إتلافية\",\n   \"en\": \"NDT technician\",\n   \"group\": \"معمل الموقع والجودة\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"شهادة NDT (ASNT أو معادل)\",\n   \"hazard\": true\n  },\n  \"TR117\": {\n   \"ar\": \"مساعد مساح\",\n   \"en\": \"Survey assistant\",\n   \"group\": \"المساحة والمكتب الفني\",\n   \"type\": \"صنايعي\",\n   \"unit\": \"يوم-صنايعي\",\n   \"cert\": \"تدريب سلامة موقع\",\n   \"hazard\": true\n  }\n },\n \"activities\": [\n  {\n   \"code\": \"A01\",\n   \"ar\": \"تقطيع وتشكيل حديد التسليح\",\n   \"unit\": \"طن\",\n   \"field\": \"2 · النجارة والحديد\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"مشرف الحديد، عمال الحديد\",\n   \"crew\": [\n    {\n     \"code\": \"TR01\",\n     \"ar\": \"حداد مسلح\",\n     \"en\": \"Steel fixer (rebar)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ12\",\n     \"ar\": \"ماكينة قص وتخريم\",\n     \"en\": \"Cutting & punching machine\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Rebar cutting & bending\"\n  },\n  {\n   \"code\": \"A02\",\n   \"ar\": \"تركيب حديد التسليح (تسليح العناصر)\",\n   \"unit\": \"طن\",\n   \"field\": \"2 · النجارة والحديد\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"مشرف الحديد، عمال الحديد\",\n   \"crew\": [\n    {\n     \"code\": \"TR01\",\n     \"ar\": \"حداد مسلح\",\n     \"en\": \"Steel fixer (rebar)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Rebar fixing (element reinforcement)\"\n  },\n  {\n   \"code\": \"A03\",\n   \"ar\": \"تجميع وتركيب هياكل معدنية (أعمدة وكمرات)\",\n   \"unit\": \"طن\",\n   \"field\": \"12 · الأعمال المعدنية واللحام\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-STL-001\",\n   \"crewText\": \"مشرف التركيب، مشغل الونش، عمال التركيب، اللحّام\",\n   \"crew\": [\n    {\n     \"code\": \"TR16\",\n     \"ar\": \"حداد كريتال\",\n     \"en\": \"Steel fabricator (mild steel)\"\n    },\n    {\n     \"code\": \"TR15\",\n     \"ar\": \"لحام\",\n     \"en\": \"Welder\"\n    },\n    {\n     \"code\": \"TR22\",\n     \"ar\": \"مشغل رافعة (ونش)\",\n     \"en\": \"Crane operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    },\n    {\n     \"code\": \"EQ11\",\n     \"ar\": \"ماكينة لحام\",\n     \"en\": \"Welding machine\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Steel frame assembly & erection (columns and beams)\"\n  },\n  {\n   \"code\": \"A04\",\n   \"ar\": \"تركيب صاجات وأرضيات معدنية (Grating)\",\n   \"unit\": \"م2\",\n   \"field\": \"12 · الأعمال المعدنية واللحام\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-STL-001\",\n   \"crewText\": \"مشرف التركيب، عمال التركيب\",\n   \"crew\": [\n    {\n     \"code\": \"TR16\",\n     \"ar\": \"حداد كريتال\",\n     \"en\": \"Steel fabricator (mild steel)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Metal grating & floor plate installation\"\n  },\n  {\n   \"code\": \"A05\",\n   \"ar\": \"فرش وصب خرسانة النظافة\",\n   \"unit\": \"م3\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"مهندس التنفيذ، فريق الصب\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    },\n    {\n     \"code\": \"TR24\",\n     \"ar\": \"مشغل مضخة خرسانة\",\n     \"en\": \"Concrete pump operator\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ08\",\n     \"ar\": \"هزاز خرسانة\",\n     \"en\": \"Concrete vibrator\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Blinding concrete placing\"\n  },\n  {\n   \"code\": \"A06\",\n   \"ar\": \"تنفيذ شدة خشبية للقواعد والأساسات\",\n   \"unit\": \"م2\",\n   \"field\": \"2 · النجارة والحديد\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FRM-001\",\n   \"crewText\": \"نجار الشدة، مشرف النجارة، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR02\",\n     \"ar\": \"نجار مسلح\",\n     \"en\": \"Formwork carpenter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Timber formwork for bases & foundations\"\n  },\n  {\n   \"code\": \"A07\",\n   \"ar\": \"تنفيذ شدة خشبية للأعمدة\",\n   \"unit\": \"م2\",\n   \"field\": \"2 · النجارة والحديد\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FRM-001\",\n   \"crewText\": \"نجار الشدة، مشرف النجارة، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR02\",\n     \"ar\": \"نجار مسلح\",\n     \"en\": \"Formwork carpenter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Timber formwork for columns\"\n  },\n  {\n   \"code\": \"A08\",\n   \"ar\": \"تنفيذ شدة خشبية للأسقف والكمرات\",\n   \"unit\": \"م2\",\n   \"field\": \"2 · النجارة والحديد\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FRM-001\",\n   \"crewText\": \"نجار الشدة، مشرف النجارة، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR02\",\n     \"ar\": \"نجار مسلح\",\n     \"en\": \"Formwork carpenter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Timber formwork for slabs & beams\"\n  },\n  {\n   \"code\": \"A09\",\n   \"ar\": \"صب خرسانة مسلحة للقواعد والأساسات\",\n   \"unit\": \"م3\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"مشغل مضخة الخرسانة، فريق الصب، مهندس التنفيذ\",\n   \"crew\": [\n    {\n     \"code\": \"TR24\",\n     \"ar\": \"مشغل مضخة خرسانة\",\n     \"en\": \"Concrete pump operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ09\",\n     \"ar\": \"مضخة خرسانة\",\n     \"en\": \"Concrete pump\"\n    },\n    {\n     \"code\": \"EQ08\",\n     \"ar\": \"هزاز خرسانة\",\n     \"en\": \"Concrete vibrator\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Reinforced concrete placing for bases & foundations\"\n  },\n  {\n   \"code\": \"A10\",\n   \"ar\": \"صب خرسانة مسلحة للأعمدة والحوائط\",\n   \"unit\": \"م3\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"مشغل مضخة الخرسانة، فريق الصب، مهندس التنفيذ\",\n   \"crew\": [\n    {\n     \"code\": \"TR24\",\n     \"ar\": \"مشغل مضخة خرسانة\",\n     \"en\": \"Concrete pump operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ09\",\n     \"ar\": \"مضخة خرسانة\",\n     \"en\": \"Concrete pump\"\n    },\n    {\n     \"code\": \"EQ08\",\n     \"ar\": \"هزاز خرسانة\",\n     \"en\": \"Concrete vibrator\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Reinforced concrete placing for columns & walls\"\n  },\n  {\n   \"code\": \"A11\",\n   \"ar\": \"صب خرسانة مسلحة للأسقف والكمرات\",\n   \"unit\": \"م3\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"مشغل مضخة الخرسانة، فريق الصب، مهندس التنفيذ\",\n   \"crew\": [\n    {\n     \"code\": \"TR24\",\n     \"ar\": \"مشغل مضخة خرسانة\",\n     \"en\": \"Concrete pump operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ09\",\n     \"ar\": \"مضخة خرسانة\",\n     \"en\": \"Concrete pump\"\n    },\n    {\n     \"code\": \"EQ08\",\n     \"ar\": \"هزاز خرسانة\",\n     \"en\": \"Concrete vibrator\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Reinforced concrete placing for slabs & beams\"\n  },\n  {\n   \"code\": \"A12\",\n   \"ar\": \"فك الشدة الخشبية وتنظيفها\",\n   \"unit\": \"م2\",\n   \"field\": \"2 · النجارة والحديد\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FRM-001\",\n   \"crewText\": \"نجار الشدة، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR02\",\n     \"ar\": \"نجار مسلح\",\n     \"en\": \"Formwork carpenter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Formwork striking & cleaning\"\n  },\n  {\n   \"code\": \"A13\",\n   \"ar\": \"معالجة الخرسانة (Curing)\",\n   \"unit\": \"م2\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"فريق الصب\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Concrete curing\"\n  },\n  {\n   \"code\": \"A14\",\n   \"ar\": \"بناء طوب طفلي\",\n   \"unit\": \"م2\",\n   \"field\": \"4 · المباني والمحارة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-BLK-001\",\n   \"crewText\": \"عمال البناء، مسؤول السقالات\",\n   \"crew\": [\n    {\n     \"code\": \"TR03\",\n     \"ar\": \"بناء\",\n     \"en\": \"Mason (brick & block)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Clay brick masonry\"\n  },\n  {\n   \"code\": \"A15\",\n   \"ar\": \"بناء بلوك أسمنتي\",\n   \"unit\": \"م2\",\n   \"field\": \"4 · المباني والمحارة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-BLK-001\",\n   \"crewText\": \"عمال البناء، مسؤول السقالات\",\n   \"crew\": [\n    {\n     \"code\": \"TR03\",\n     \"ar\": \"بناء\",\n     \"en\": \"Mason (brick & block)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Cement block masonry\"\n  },\n  {\n   \"code\": \"A16\",\n   \"ar\": \"محارة داخلية (طرطشة وبؤج ووش)\",\n   \"unit\": \"م2\",\n   \"field\": \"4 · المباني والمحارة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR04\",\n     \"ar\": \"محارة\",\n     \"en\": \"Plasterer\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"en\": \"Internal plastering (spatter dash, backing & finish coats)\"\n  },\n  {\n   \"code\": \"A17\",\n   \"ar\": \"محارة خارجية\",\n   \"unit\": \"م2\",\n   \"field\": \"4 · المباني والمحارة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR04\",\n     \"ar\": \"محارة\",\n     \"en\": \"Plasterer\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ01\",\n     \"ar\": \"سقالة معدنية (طقم)\",\n     \"en\": \"Steel scaffold (set)\"\n    }\n   ],\n   \"op_type\": \"finishing\",\n   \"en\": \"External plastering\"\n  },\n  {\n   \"code\": \"A18\",\n   \"ar\": \"تركيب بلاط سيراميك أرضيات\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR05\",\n     \"ar\": \"مبلط سيراميك وبورسلين\",\n     \"en\": \"Ceramic & porcelain tiler\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ20\",\n     \"ar\": \"ماكينة قص بلاط\",\n     \"en\": \"Tile cutting machine\"\n    }\n   ],\n   \"op_type\": \"finishing\",\n   \"en\": \"Ceramic floor tile installation\"\n  },\n  {\n   \"code\": \"A19\",\n   \"ar\": \"تركيب بورسلين أو رخام أرضيات\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR05\",\n     \"ar\": \"مبلط سيراميك وبورسلين\",\n     \"en\": \"Ceramic & porcelain tiler\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ20\",\n     \"ar\": \"ماكينة قص بلاط\",\n     \"en\": \"Tile cutting machine\"\n    }\n   ],\n   \"op_type\": \"finishing\",\n   \"en\": \"Porcelain or marble floor installation\"\n  },\n  {\n   \"code\": \"A20\",\n   \"ar\": \"تركيب سيراميك حوائط\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR05\",\n     \"ar\": \"مبلط سيراميك وبورسلين\",\n     \"en\": \"Ceramic & porcelain tiler\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ20\",\n     \"ar\": \"ماكينة قص بلاط\",\n     \"en\": \"Tile cutting machine\"\n    }\n   ],\n   \"op_type\": \"finishing\",\n   \"en\": \"Ceramic wall tile installation\"\n  },\n  {\n   \"code\": \"A21\",\n   \"ar\": \"معجون ودهان بلاستيك (وجهين)\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR06\",\n     \"ar\": \"نقاش (دهان)\",\n     \"en\": \"Painter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"en\": \"Putty & emulsion painting (two coats)\"\n  },\n  {\n   \"code\": \"A22\",\n   \"ar\": \"تركيب أسقف جبس بورد\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR07\",\n     \"ar\": \"فني جبس بورد\",\n     \"en\": \"Drywall & gypsum fitter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"en\": \"Gypsum board ceiling installation\"\n  },\n  {\n   \"code\": \"A23\",\n   \"ar\": \"تركيب أبواب ونوافذ\",\n   \"unit\": \"عدد\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR09\",\n     \"ar\": \"نجار تشطيبات\",\n     \"en\": \"Joiner (doors & cabinets)\"\n    },\n    {\n     \"code\": \"TR08\",\n     \"ar\": \"فني ألمنيوم\",\n     \"en\": \"Aluminium fitter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Door & window installation\"\n  },\n  {\n   \"code\": \"A24\",\n   \"ar\": \"تمديد مواسير التغذية والصرف الصحي\",\n   \"unit\": \"م.ط\",\n   \"field\": \"8 · الصحي والميكانيكا\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-MEP-001\",\n   \"crewText\": \"فني الميكانيكا، مسؤول السلامة\",\n   \"crew\": [\n    {\n     \"code\": \"TR10\",\n     \"ar\": \"سباك صحي\",\n     \"en\": \"Plumber\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Water supply & drainage pipework\"\n  },\n  {\n   \"code\": \"A25\",\n   \"ar\": \"تمديد مواسير وخراطيم الكهرباء\",\n   \"unit\": \"م.ط\",\n   \"field\": \"7 · الكهرباء\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-ELE-001\",\n   \"crewText\": \"فني الكهرباء، مسؤول العزل\",\n   \"crew\": [\n    {\n     \"code\": \"TR11\",\n     \"ar\": \"كهربائي\",\n     \"en\": \"Electrician\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Electrical conduit installation\"\n  },\n  {\n   \"code\": \"A26\",\n   \"ar\": \"سحب أسلاك وكابلات كهرباء\",\n   \"unit\": \"م.ط\",\n   \"field\": \"7 · الكهرباء\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-ELE-001\",\n   \"crewText\": \"فني الكهرباء، مسؤول العزل\",\n   \"crew\": [\n    {\n     \"code\": \"TR11\",\n     \"ar\": \"كهربائي\",\n     \"en\": \"Electrician\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Electrical wire & cable pulling\"\n  },\n  {\n   \"code\": \"A27\",\n   \"ar\": \"تركيب لوحات كهربائية\",\n   \"unit\": \"عدد\",\n   \"field\": \"7 · الكهرباء\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-ELE-001\",\n   \"crewText\": \"مهندس الكهرباء، فني الكهرباء، مسؤول العزل\",\n   \"crew\": [\n    {\n     \"code\": \"TR11\",\n     \"ar\": \"كهربائي\",\n     \"en\": \"Electrician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Electrical panel installation\"\n  },\n  {\n   \"code\": \"A28\",\n   \"ar\": \"تركيب وحدات تكييف\",\n   \"unit\": \"وحدة\",\n   \"field\": \"8 · الصحي والميكانيكا\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-MEP-001\",\n   \"crewText\": \"فني الميكانيكا، فني الكهرباء\",\n   \"crew\": [\n    {\n     \"code\": \"TR13\",\n     \"ar\": \"فني تكييف\",\n     \"en\": \"HVAC technician\"\n    },\n    {\n     \"code\": \"TR12\",\n     \"ar\": \"فني ميكانيكا\",\n     \"en\": \"Mechanical technician\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ18\",\n     \"ar\": \"سيزر لفت / منصة وصول\",\n     \"en\": \"Scissor lift / access platform\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Air-conditioning unit installation\"\n  },\n  {\n   \"code\": \"A29\",\n   \"ar\": \"تركيب شبكة مكافحة حريق (مواسير ورشاشات)\",\n   \"unit\": \"م.ط\",\n   \"field\": \"8 · الصحي والميكانيكا\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-MEP-001\",\n   \"crewText\": \"فني الميكانيكا، مسؤول السلامة\",\n   \"crew\": [\n    {\n     \"code\": \"TR14\",\n     \"ar\": \"فني إطفاء\",\n     \"en\": \"Fire-fighting systems technician\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Firefighting network installation (pipes & sprinklers)\"\n  },\n  {\n   \"code\": \"A30\",\n   \"ar\": \"تركيب سقالة معدنية\",\n   \"unit\": \"م2\",\n   \"field\": \"11 · السقالات والوصول\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-SCF-001\",\n   \"crewText\": \"مسؤول السقالات، فريق السقالات\",\n   \"crew\": [\n    {\n     \"code\": \"TR19\",\n     \"ar\": \"فني سقالات\",\n     \"en\": \"Scaffolder\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Scaffold erection\"\n  },\n  {\n   \"code\": \"A31\",\n   \"ar\": \"فك سقالة معدنية\",\n   \"unit\": \"م2\",\n   \"field\": \"11 · السقالات والوصول\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-SCF-001\",\n   \"crewText\": \"مسؤول السقالات، فريق السقالات\",\n   \"crew\": [\n    {\n     \"code\": \"TR19\",\n     \"ar\": \"فني سقالات\",\n     \"en\": \"Scaffolder\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Scaffold dismantling\"\n  },\n  {\n   \"code\": \"A32\",\n   \"ar\": \"تركيب حوائط ساندوتش بانل\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR21\",\n     \"ar\": \"فني ساندوتش بانل\",\n     \"en\": \"Sandwich panel fitter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ01\",\n     \"ar\": \"سقالة معدنية (طقم)\",\n     \"en\": \"Steel scaffold (set)\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"وسم مصحّح 2026-12-30: كان فاضي وهو تشطيبات بالتعريف\",\n   \"en\": \"Sandwich panel wall installation\"\n  },\n  {\n   \"code\": \"A33\",\n   \"ar\": \"تركيب أسقف ساندوتش بانل\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR21\",\n     \"ar\": \"فني ساندوتش بانل\",\n     \"en\": \"Sandwich panel fitter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ01\",\n     \"ar\": \"سقالة معدنية (طقم)\",\n     \"en\": \"Steel scaffold (set)\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"وسم مصحّح 2026-12-30: كان فاضي وهو تشطيبات بالتعريف\",\n   \"en\": \"Sandwich panel roof installation\"\n  },\n  {\n   \"code\": \"A34\",\n   \"ar\": \"عزل مائي بالرولات البيتومينية\",\n   \"unit\": \"م2\",\n   \"field\": \"6 · العزل\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RF-001\",\n   \"crewText\": \"مشرف العزل، عامل العزل، مراقب الحريق\",\n   \"crew\": [\n    {\n     \"code\": \"TR17\",\n     \"ar\": \"فني عزل\",\n     \"en\": \"Waterproofing applicator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"en\": \"Bituminous membrane waterproofing\"\n  },\n  {\n   \"code\": \"A35\",\n   \"ar\": \"عزل حراري (فوم أو بولي يوريثان)\",\n   \"unit\": \"م2\",\n   \"field\": \"6 · العزل\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RF-001\",\n   \"crewText\": \"مشرف العزل، عامل العزل\",\n   \"crew\": [\n    {\n     \"code\": \"TR17\",\n     \"ar\": \"فني عزل\",\n     \"en\": \"Waterproofing applicator\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"en\": \"Thermal insulation (foam or polyurethane)\"\n  },\n  {\n   \"code\": \"A36\",\n   \"ar\": \"حفر أساسات وخنادق\",\n   \"unit\": \"م3\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-EXC-001\",\n   \"crewText\": \"مشرف الحفر، مشغل المعدة، مراقب الخدمات\",\n   \"crew\": [\n    {\n     \"code\": \"TR23\",\n     \"ar\": \"مشغل حفار/لودر\",\n     \"en\": \"Excavator & loader operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    },\n    {\n     \"code\": \"TR27\",\n     \"ar\": \"مساح\",\n     \"en\": \"Surveyor\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ05\",\n     \"ar\": \"حفار\",\n     \"en\": \"Excavator\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Foundation & trench excavation\"\n  },\n  {\n   \"code\": \"A37\",\n   \"ar\": \"ردم وتسوية\",\n   \"unit\": \"م3\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-EXC-001\",\n   \"crewText\": \"مشرف الحفر، مشغل المعدة\",\n   \"crew\": [\n    {\n     \"code\": \"TR23\",\n     \"ar\": \"مشغل حفار/لودر\",\n     \"en\": \"Excavator & loader operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ04\",\n     \"ar\": \"لودر\",\n     \"en\": \"Wheel loader\"\n    },\n    {\n     \"code\": \"EQ06\",\n     \"ar\": \"دمبر\",\n     \"en\": \"Rammer / plate compactor\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Backfilling & levelling\"\n  },\n  {\n   \"code\": \"A38\",\n   \"ar\": \"تحميل ونقل مخلفات\",\n   \"unit\": \"م3\",\n   \"field\": \"10 · الهدم والنقل\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-DEM-001\",\n   \"crewText\": \"مشرف الهدم، مشغل المعدة\",\n   \"crew\": [\n    {\n     \"code\": \"TR23\",\n     \"ar\": \"مشغل حفار/لودر\",\n     \"en\": \"Excavator & loader operator\"\n    },\n    {\n     \"code\": \"TR26\",\n     \"ar\": \"سائق\",\n     \"en\": \"Driver\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ04\",\n     \"ar\": \"لودر\",\n     \"en\": \"Wheel loader\"\n    },\n    {\n     \"code\": \"EQ07\",\n     \"ar\": \"قلاب نقل\",\n     \"en\": \"Tipper truck\"\n    }\n   ],\n   \"op_type\": \"supply_only\",\n   \"en\": \"Debris loading & haulage\"\n  },\n  {\n   \"code\": \"A39\",\n   \"ar\": \"رفع وتركيب عناصر معدنية بالكرين\",\n   \"unit\": \"طن\",\n   \"field\": \"10 · الهدم والنقل\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-LFT-001\",\n   \"crewText\": \"مشرف الرفع، مشغل الرافعة، مسؤول التجهيز، الإشاري\",\n   \"crew\": [\n    {\n     \"code\": \"TR22\",\n     \"ar\": \"مشغل رافعة (ونش)\",\n     \"en\": \"Crane operator\"\n    },\n    {\n     \"code\": \"TR16\",\n     \"ar\": \"حداد كريتال\",\n     \"en\": \"Steel fabricator (mild steel)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Crane lifting & erection of steel elements\"\n  },\n  {\n   \"code\": \"A40\",\n   \"ar\": \"رفع مواد بالونش\",\n   \"unit\": \"طن\",\n   \"field\": \"10 · الهدم والنقل\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-LFT-001\",\n   \"crewText\": \"مشرف الرفع، مشغل الرافعة، الإشاري\",\n   \"crew\": [\n    {\n     \"code\": \"TR22\",\n     \"ar\": \"مشغل رافعة (ونش)\",\n     \"en\": \"Crane operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Material lifting by winch\"\n  },\n  {\n   \"code\": \"A41\",\n   \"ar\": \"حفر يدوي في نطاق الخدمات\",\n   \"unit\": \"م3\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-EXC-001\",\n   \"crewText\": \"مراقب الخدمات، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Manual excavation within services corridor\"\n  },\n  {\n   \"code\": \"A42\",\n   \"ar\": \"تدعيم جوانب الحفر (ألواح أو أنابيب)\",\n   \"unit\": \"م2\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-EXC-001\",\n   \"crewText\": \"مشرف الحفر، عامل، نجار الشدة\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    },\n    {\n     \"code\": \"TR02\",\n     \"ar\": \"نجار مسلح\",\n     \"en\": \"Formwork carpenter\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Excavation side support (shoring)\"\n  },\n  {\n   \"code\": \"A43\",\n   \"ar\": \"نزح المياه من الحفر\",\n   \"unit\": \"يوم\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-EXC-001\",\n   \"crewText\": \"مشرف الحفر، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ19\",\n     \"ar\": \"طلمبة نزح مياه\",\n     \"en\": \"Dewatering pump\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Excavation dewatering\"\n  },\n  {\n   \"code\": \"A44\",\n   \"ar\": \"إحلال ودمك تربة الأساس\",\n   \"unit\": \"م3\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-EXC-001\",\n   \"crewText\": \"مشرف الحفر، مشغل المعدة\",\n   \"crew\": [\n    {\n     \"code\": \"TR23\",\n     \"ar\": \"مشغل حفار/لودر\",\n     \"en\": \"Excavator & loader operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ04\",\n     \"ar\": \"لودر\",\n     \"en\": \"Wheel loader\"\n    },\n    {\n     \"code\": \"EQ17\",\n     \"ar\": \"مدحلة طرق\",\n     \"en\": \"Road roller\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Foundation soil replacement & compaction\"\n  },\n  {\n   \"code\": \"A45\",\n   \"ar\": \"تنفيذ خوازيق (حفر أو دق)\",\n   \"unit\": \"عدد\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-PIL-001\",\n   \"crewText\": \"مشرف الخوازيق، مشغل معدة الخوازيق، مسؤول التجهيز\",\n   \"crew\": [\n    {\n     \"code\": \"TR30\",\n     \"ar\": \"مشغل معدة خوازيق\",\n     \"en\": \"Piling rig operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ10\",\n     \"ar\": \"ماكينة خوازيق\",\n     \"en\": \"Piling rig\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Pile execution (boring or driving)\"\n  },\n  {\n   \"code\": \"A46\",\n   \"ar\": \"تقفيل وتنزيل أقفاص حديد الخوازيق\",\n   \"unit\": \"طن\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-PIL-001\",\n   \"crewText\": \"مسؤول التجهيز، عمال الحديد\",\n   \"crew\": [\n    {\n     \"code\": \"TR01\",\n     \"ar\": \"حداد مسلح\",\n     \"en\": \"Steel fixer (rebar)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    },\n    {\n     \"code\": \"TR22\",\n     \"ar\": \"مشغل رافعة (ونش)\",\n     \"en\": \"Crane operator\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Pile cage assembly & lowering\"\n  },\n  {\n   \"code\": \"A47\",\n   \"ar\": \"صب خوازيق\",\n   \"unit\": \"م3\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-PIL-001\",\n   \"crewText\": \"مشغل مضخة الخرسانة، فريق الصب\",\n   \"crew\": [\n    {\n     \"code\": \"TR24\",\n     \"ar\": \"مشغل مضخة خرسانة\",\n     \"en\": \"Concrete pump operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ09\",\n     \"ar\": \"مضخة خرسانة\",\n     \"en\": \"Concrete pump\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Pile concreting\"\n  },\n  {\n   \"code\": \"A48\",\n   \"ar\": \"قطع رؤوس الخوازيق\",\n   \"unit\": \"عدد\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-PIL-001\",\n   \"crewText\": \"عامل، مشرف الخوازيق\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ13\",\n     \"ar\": \"ماكينة تكسير (هيلتي/كسارة)\",\n     \"en\": \"Breaker (demolition hammer)\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Pile head breaking\"\n  },\n  {\n   \"code\": \"A49\",\n   \"ar\": \"تنفيذ شدة معدنية بنظام شدة\",\n   \"unit\": \"م2\",\n   \"field\": \"2 · النجارة والحديد\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FRM-001\",\n   \"crewText\": \"نجار الشدة، مشرف النجارة، مشغل الرافعة\",\n   \"crew\": [\n    {\n     \"code\": \"TR02\",\n     \"ar\": \"نجار مسلح\",\n     \"en\": \"Formwork carpenter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    },\n    {\n     \"code\": \"TR22\",\n     \"ar\": \"مشغل رافعة (ونش)\",\n     \"en\": \"Crane operator\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Steel system formwork\"\n  },\n  {\n   \"code\": \"A50\",\n   \"ar\": \"تركيب وصلات حديد ميكانيكية (Couplers)\",\n   \"unit\": \"عدد\",\n   \"field\": \"2 · النجارة والحديد\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"مشرف الحديد، عمال الحديد\",\n   \"crew\": [\n    {\n     \"code\": \"TR01\",\n     \"ar\": \"حداد مسلح\",\n     \"en\": \"Steel fixer (rebar)\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"Mechanical rebar coupler installation\"\n  },\n  {\n   \"code\": \"A51\",\n   \"ar\": \"تركيب فواصل ومواسير حقن (Waterstop)\",\n   \"unit\": \"م.ط\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"مشرف الحديد، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR01\",\n     \"ar\": \"حداد مسلح\",\n     \"en\": \"Steel fixer (rebar)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Waterstop & grout pipe installation\"\n  },\n  {\n   \"code\": \"A52\",\n   \"ar\": \"صب خرسانة بالخلاطة في الموقع\",\n   \"unit\": \"م3\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"فريق الصب، مهندس التنفيذ\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ08\",\n     \"ar\": \"هزاز خرسانة\",\n     \"en\": \"Concrete vibrator\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"On-site concrete mixing & placing\"\n  },\n  {\n   \"code\": \"A53\",\n   \"ar\": \"تنفيذ أرضيات خرسانية صناعية\",\n   \"unit\": \"م2\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"مهندس التنفيذ، فريق الصب\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    },\n    {\n     \"code\": \"TR28\",\n     \"ar\": \"مشرف موقع\",\n     \"en\": \"Site foreman\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ08\",\n     \"ar\": \"هزاز خرسانة\",\n     \"en\": \"Concrete vibrator\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"Industrial concrete floor execution\"\n  },\n  {\n   \"code\": \"A54\",\n   \"ar\": \"أخذ واختبار مكعبات الخرسانة\",\n   \"unit\": \"عدد\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"مهندس الجودة، فني المعمل\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Concrete cube sampling & testing\"\n  },\n  {\n   \"code\": \"A55\",\n   \"ar\": \"تركيب عناصر سابقة الصب (أعمدة وكمرات وحوائط)\",\n   \"unit\": \"عدد\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-PRC-001\",\n   \"crewText\": \"مشرف التركيب، مشغل الرافعة، مسؤول التجهيز، الإشاري\",\n   \"crew\": [\n    {\n     \"code\": \"TR22\",\n     \"ar\": \"مشغل رافعة (ونش)\",\n     \"en\": \"Crane operator\"\n    },\n    {\n     \"code\": \"TR16\",\n     \"ar\": \"حداد كريتال\",\n     \"en\": \"Steel fabricator (mild steel)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Precast element installation (columns, beams, walls)\"\n  },\n  {\n   \"code\": \"A56\",\n   \"ar\": \"تركيب بلاطات سابقة الصب (هوردي)\",\n   \"unit\": \"م2\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-PRC-001\",\n   \"crewText\": \"مشرف التركيب، مشغل الرافعة، الإشاري\",\n   \"crew\": [\n    {\n     \"code\": \"TR22\",\n     \"ar\": \"مشغل رافعة (ونش)\",\n     \"en\": \"Crane operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    }\n   ],\n   \"op_type\": \"finishing\",\n   \"en\": \"Precast hollow core slab installation\"\n  },\n  {\n   \"code\": \"A57\",\n   \"ar\": \"تركيب حوائط سابقة الصب\",\n   \"unit\": \"م2\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-PRC-001\",\n   \"crewText\": \"مشرف التركيب، مشغل الرافعة، الإشاري\",\n   \"crew\": [\n    {\n     \"code\": \"TR22\",\n     \"ar\": \"مشغل رافعة (ونش)\",\n     \"en\": \"Crane operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Precast wall installation\"\n  },\n  {\n   \"code\": \"A58\",\n   \"ar\": \"بناء قواطيع جبس بورد\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR07\",\n     \"ar\": \"فني جبس بورد\",\n     \"en\": \"Drywall & gypsum fitter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"doc_note\": \"وسم مصحّح 2026-12-30: كان فاضي وهو تشطيبات بالتعريف\",\n   \"en\": \"Gypsum board partition installation\"\n  },\n  {\n   \"code\": \"A59\",\n   \"ar\": \"تنفيذ كرانيش وأعمال ديكور جبس\",\n   \"unit\": \"م.ط\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR07\",\n     \"ar\": \"فني جبس بورد\",\n     \"en\": \"Drywall & gypsum fitter\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"doc_note\": \"وسم مصحّح 2026-12-30: كان فاضي وهو تشطيبات بالتعريف\",\n   \"en\": \"Gypsum cornice & decorative works\"\n  },\n  {\n   \"code\": \"A60\",\n   \"ar\": \"تركيب أسقف معدنية (Strip ceiling)\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR08\",\n     \"ar\": \"فني ألمنيوم\",\n     \"en\": \"Aluminium fitter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ01\",\n     \"ar\": \"سقالة معدنية (طقم)\",\n     \"en\": \"Steel scaffold (set)\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Metal strip ceiling installation\"\n  },\n  {\n   \"code\": \"A61\",\n   \"ar\": \"تركيب أرضيات مرتفعة (Raised floor)\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR05\",\n     \"ar\": \"مبلط سيراميك وبورسلين\",\n     \"en\": \"Ceramic & porcelain tiler\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"وسم مصحّح 2026-12-30: كان فاضي وهو تشطيبات بالتعريف\",\n   \"en\": \"Raised floor installation\"\n  },\n  {\n   \"code\": \"A62\",\n   \"ar\": \"تركيب أرضيات إيبوكسي\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR18\",\n     \"ar\": \"فني إيبوكسي وأرضيات\",\n     \"en\": \"Epoxy & resin flooring applicator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"وسم مصحّح 2026-12-30: كان فاضي وهو تشطيبات بالتعريف\",\n   \"en\": \"Epoxy floor installation\"\n  },\n  {\n   \"code\": \"A63\",\n   \"ar\": \"تركيب باركيه أو فينيل\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR05\",\n     \"ar\": \"مبلط سيراميك وبورسلين\",\n     \"en\": \"Ceramic & porcelain tiler\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"en\": \"Parquet or vinyl flooring installation\"\n  },\n  {\n   \"code\": \"A64\",\n   \"ar\": \"دهان زيتي أو إيبوكسي للمعادن والأسطح\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR06\",\n     \"ar\": \"نقاش (دهان)\",\n     \"en\": \"Painter\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"en\": \"Oil or epoxy painting for metals\"\n  },\n  {\n   \"code\": \"A65\",\n   \"ar\": \"تركيب ورق حائط\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR06\",\n     \"ar\": \"نقاش (دهان)\",\n     \"en\": \"Painter\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"وسم مصحّح 2026-12-30: كان فاضي وهو تشطيبات بالتعريف\",\n   \"en\": \"Wallpaper installation\"\n  },\n  {\n   \"code\": \"A66\",\n   \"ar\": \"تركيب رخام درج ووزرات\",\n   \"unit\": \"م.ط\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR05\",\n     \"ar\": \"مبلط سيراميك وبورسلين\",\n     \"en\": \"Ceramic & porcelain tiler\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ20\",\n     \"ar\": \"ماكينة قص بلاط\",\n     \"en\": \"Tile cutting machine\"\n    }\n   ],\n   \"op_type\": \"finishing\",\n   \"en\": \"Marble stair & skirting installation\"\n  },\n  {\n   \"code\": \"A67\",\n   \"ar\": \"تركيب واجهات حجر طبيعي\",\n   \"unit\": \"م2\",\n   \"field\": \"13 · الواجهات والزجاج\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FAC-001\",\n   \"crewText\": \"مشرف الواجهات، عامل التركيب\",\n   \"crew\": [\n    {\n     \"code\": \"TR20\",\n     \"ar\": \"فني واجهات وزجاج\",\n     \"en\": \"Facade & glazing technician\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ01\",\n     \"ar\": \"سقالة معدنية (طقم)\",\n     \"en\": \"Steel scaffold (set)\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Natural stone facade installation\"\n  },\n  {\n   \"code\": \"A68\",\n   \"ar\": \"تركيب كرتن وول وزجاج واجهات\",\n   \"unit\": \"م2\",\n   \"field\": \"13 · الواجهات والزجاج\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FAC-001\",\n   \"crewText\": \"مشرف الواجهات، فني الوصول بالحبال، مشغل منصة الوصول\",\n   \"crew\": [\n    {\n     \"code\": \"TR20\",\n     \"ar\": \"فني واجهات وزجاج\",\n     \"en\": \"Facade & glazing technician\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ18\",\n     \"ar\": \"سيزر لفت / منصة وصول\",\n     \"en\": \"Scissor lift / access platform\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Curtain wall & facade glazing installation\"\n  },\n  {\n   \"code\": \"A69\",\n   \"ar\": \"تركيب كلادينج وواجهات معدنية\",\n   \"unit\": \"م2\",\n   \"field\": \"13 · الواجهات والزجاج\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FAC-001\",\n   \"crewText\": \"مشرف الواجهات، فني الوصول بالحبال، عامل التركيب\",\n   \"crew\": [\n    {\n     \"code\": \"TR20\",\n     \"ar\": \"فني واجهات وزجاج\",\n     \"en\": \"Facade & glazing technician\"\n    },\n    {\n     \"code\": \"TR16\",\n     \"ar\": \"حداد كريتال\",\n     \"en\": \"Steel fabricator (mild steel)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ18\",\n     \"ar\": \"سيزر لفت / منصة وصول\",\n     \"en\": \"Scissor lift / access platform\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Cladding & metal facade installation\"\n  },\n  {\n   \"code\": \"A70\",\n   \"ar\": \"أعمال على ارتفاع بالحبال (Rope access)\",\n   \"unit\": \"م2\",\n   \"field\": \"13 · الواجهات والزجاج\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FAC-001\",\n   \"crewText\": \"فني الوصول بالحبال، مسؤول السلامة\",\n   \"crew\": [\n    {\n     \"code\": \"TR20\",\n     \"ar\": \"فني واجهات وزجاج\",\n     \"en\": \"Facade & glazing technician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Rope access works at height\"\n  },\n  {\n   \"code\": \"A71\",\n   \"ar\": \"تركيب شبابيك وأبواب ألمنيوم\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR08\",\n     \"ar\": \"فني ألمنيوم\",\n     \"en\": \"Aluminium fitter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"en\": \"Aluminium window & door installation\"\n  },\n  {\n   \"code\": \"A72\",\n   \"ar\": \"تركيب مطابخ وأبواب خشبية\",\n   \"unit\": \"عدد\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR09\",\n     \"ar\": \"نجار تشطيبات\",\n     \"en\": \"Joiner (doors & cabinets)\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Kitchen & timber door installation\"\n  },\n  {\n   \"code\": \"A73\",\n   \"ar\": \"تركيب أطقم صحية\",\n   \"unit\": \"طقم\",\n   \"field\": \"8 · الصحي والميكانيكا\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-MEP-001\",\n   \"crewText\": \"فني الميكانيكا\",\n   \"crew\": [\n    {\n     \"code\": \"TR10\",\n     \"ar\": \"سباك صحي\",\n     \"en\": \"Plumber\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Sanitary fixture installation\"\n  },\n  {\n   \"code\": \"A74\",\n   \"ar\": \"تركيب خزانات ومضخات مياه\",\n   \"unit\": \"عدد\",\n   \"field\": \"8 · الصحي والميكانيكا\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-MEP-001\",\n   \"crewText\": \"فني الميكانيكا، مهندس الكهرباء\",\n   \"crew\": [\n    {\n     \"code\": \"TR10\",\n     \"ar\": \"سباك صحي\",\n     \"en\": \"Plumber\"\n    },\n    {\n     \"code\": \"TR12\",\n     \"ar\": \"فني ميكانيكا\",\n     \"en\": \"Mechanical technician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Water tank & pump installation\"\n  },\n  {\n   \"code\": \"A75\",\n   \"ar\": \"تركيب مواسير غاز\",\n   \"unit\": \"م.ط\",\n   \"field\": \"8 · الصحي والميكانيكا\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"فني الميكانيكا، اللحّام\",\n   \"crew\": [\n    {\n     \"code\": \"TR10\",\n     \"ar\": \"سباك صحي\",\n     \"en\": \"Plumber\"\n    },\n    {\n     \"code\": \"TR15\",\n     \"ar\": \"لحام\",\n     \"en\": \"Welder\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ11\",\n     \"ar\": \"ماكينة لحام\",\n     \"en\": \"Welding machine\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Gas pipe installation\"\n  },\n  {\n   \"code\": \"A76\",\n   \"ar\": \"عزل مواسير ودكتات\",\n   \"unit\": \"م.ط\",\n   \"field\": \"8 · الصحي والميكانيكا\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-MEP-001\",\n   \"crewText\": \"عامل العزل، فني الميكانيكا\",\n   \"crew\": [\n    {\n     \"code\": \"TR17\",\n     \"ar\": \"فني عزل\",\n     \"en\": \"Waterproofing applicator\"\n    },\n    {\n     \"code\": \"TR12\",\n     \"ar\": \"فني ميكانيكا\",\n     \"en\": \"Mechanical technician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"Pipe & duct insulation\"\n  },\n  {\n   \"code\": \"A77\",\n   \"ar\": \"اختبار ضغط شبكات المواسير\",\n   \"unit\": \"م.ط\",\n   \"field\": \"8 · الصحي والميكانيكا\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-MEP-001\",\n   \"crewText\": \"فني الميكانيكا، مهندس الجودة\",\n   \"crew\": [\n    {\n     \"code\": \"TR12\",\n     \"ar\": \"فني ميكانيكا\",\n     \"en\": \"Mechanical technician\"\n    },\n    {\n     \"code\": \"TR10\",\n     \"ar\": \"سباك صحي\",\n     \"en\": \"Plumber\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ21\",\n     \"ar\": \"مضخة اختبار ضغط\",\n     \"en\": \"Pressure test pump\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Pipework pressure testing\"\n  },\n  {\n   \"code\": \"A78\",\n   \"ar\": \"تمديد دكتات تكييف\",\n   \"unit\": \"م2\",\n   \"field\": \"8 · الصحي والميكانيكا\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-MEP-001\",\n   \"crewText\": \"فني الميكانيكا، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR13\",\n     \"ar\": \"فني تكييف\",\n     \"en\": \"HVAC technician\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ18\",\n     \"ar\": \"سيزر لفت / منصة وصول\",\n     \"en\": \"Scissor lift / access platform\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"HVAC duct installation\"\n  },\n  {\n   \"code\": \"A79\",\n   \"ar\": \"تركيب لوحات تحكم ولوحات توزيع\",\n   \"unit\": \"عدد\",\n   \"field\": \"7 · الكهرباء\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-ELE-001\",\n   \"crewText\": \"مهندس الكهرباء، فني الكهرباء\",\n   \"crew\": [\n    {\n     \"code\": \"TR11\",\n     \"ar\": \"كهربائي\",\n     \"en\": \"Electrician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Control & distribution panel installation\"\n  },\n  {\n   \"code\": \"A80\",\n   \"ar\": \"تركيب قضبان توصيل (Busbar)\",\n   \"unit\": \"م.ط\",\n   \"field\": \"7 · الكهرباء\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-ELE-001\",\n   \"crewText\": \"فني الكهرباء، مسؤول العزل\",\n   \"crew\": [\n    {\n     \"code\": \"TR11\",\n     \"ar\": \"كهربائي\",\n     \"en\": \"Electrician\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ18\",\n     \"ar\": \"سيزر لفت / منصة وصول\",\n     \"en\": \"Scissor lift / access platform\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Busbar installation\"\n  },\n  {\n   \"code\": \"A81\",\n   \"ar\": \"تركيب شبكات تيار خفيف (كاميرات وإنترنت)\",\n   \"unit\": \"نقطة\",\n   \"field\": \"7 · الكهرباء\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"فني الكهرباء\",\n   \"crew\": [\n    {\n     \"code\": \"TR11\",\n     \"ar\": \"كهربائي\",\n     \"en\": \"Electrician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Low-current network installation (CCTV & data)\"\n  },\n  {\n   \"code\": \"A82\",\n   \"ar\": \"تنفيذ تأريض (Earthing)\",\n   \"unit\": \"نقطة\",\n   \"field\": \"7 · الكهرباء\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-ELE-001\",\n   \"crewText\": \"فني الكهرباء، مسؤول العزل\",\n   \"crew\": [\n    {\n     \"code\": \"TR11\",\n     \"ar\": \"كهربائي\",\n     \"en\": \"Electrician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Earthing works\"\n  },\n  {\n   \"code\": \"A83\",\n   \"ar\": \"تركيب إنارة ووحدات إضاءة\",\n   \"unit\": \"عدد\",\n   \"field\": \"7 · الكهرباء\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-ELE-001\",\n   \"crewText\": \"فني الكهرباء\",\n   \"crew\": [\n    {\n     \"code\": \"TR11\",\n     \"ar\": \"كهربائي\",\n     \"en\": \"Electrician\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ18\",\n     \"ar\": \"سيزر لفت / منصة وصول\",\n     \"en\": \"Scissor lift / access platform\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Lighting fixture installation\"\n  },\n  {\n   \"code\": \"A84\",\n   \"ar\": \"تركيب نقاط كهرباء (مفاتيح ومآخذ)\",\n   \"unit\": \"نقطة\",\n   \"field\": \"7 · الكهرباء\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-ELE-001\",\n   \"crewText\": \"فني الكهرباء\",\n   \"crew\": [\n    {\n     \"code\": \"TR11\",\n     \"ar\": \"كهربائي\",\n     \"en\": \"Electrician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Electrical point installation (switches & sockets)\"\n  },\n  {\n   \"code\": \"A85\",\n   \"ar\": \"تركيب مواسير صرف خارجي ومواسير خرسانية\",\n   \"unit\": \"م.ط\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-EXC-001\",\n   \"crewText\": \"فني الصحي، عامل، مشغل حفار\",\n   \"crew\": [\n    {\n     \"code\": \"TR10\",\n     \"ar\": \"سباك صحي\",\n     \"en\": \"Plumber\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    },\n    {\n     \"code\": \"TR23\",\n     \"ar\": \"مشغل حفار/لودر\",\n     \"en\": \"Excavator & loader operator\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ05\",\n     \"ar\": \"حفار\",\n     \"en\": \"Excavator\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"External drainage & concrete pipe installation\"\n  },\n  {\n   \"code\": \"A86\",\n   \"ar\": \"تركيب غرف تفتيش ومناهل\",\n   \"unit\": \"عدد\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-RC-001\",\n   \"crewText\": \"بناء، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR03\",\n     \"ar\": \"بناء\",\n     \"en\": \"Mason (brick & block)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"Manhole & inspection chamber installation\"\n  },\n  {\n   \"code\": \"A87\",\n   \"ar\": \"فرش طبقة أساس حصى/سن\",\n   \"unit\": \"م3\",\n   \"field\": \"9 · الطرق\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RD-001\",\n   \"crewText\": \"مشرف الطرق، مشغل المعدة\",\n   \"crew\": [\n    {\n     \"code\": \"TR23\",\n     \"ar\": \"مشغل حفار/لودر\",\n     \"en\": \"Excavator & loader operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ04\",\n     \"ar\": \"لودر\",\n     \"en\": \"Wheel loader\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Sub-base laying (gravel or crushed stone)\"\n  },\n  {\n   \"code\": \"A88\",\n   \"ar\": \"فرش أسفلت\",\n   \"unit\": \"م2\",\n   \"field\": \"9 · الطرق\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RD-001\",\n   \"crewText\": \"مشرف الطرق، مشغل المدحلة أو الفارش، منظم المرور\",\n   \"crew\": [\n    {\n     \"code\": \"TR25\",\n     \"ar\": \"مشغل معدات طرق\",\n     \"en\": \"Road plant operator (paver/roller)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ16\",\n     \"ar\": \"فارش أسفلت\",\n     \"en\": \"Asphalt paver\"\n    },\n    {\n     \"code\": \"EQ17\",\n     \"ar\": \"مدحلة طرق\",\n     \"en\": \"Road roller\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Asphalt laying\"\n  },\n  {\n   \"code\": \"A89\",\n   \"ar\": \"برد وتكسير أسفلت\",\n   \"unit\": \"م2\",\n   \"field\": \"9 · الطرق\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RD-001\",\n   \"crewText\": \"مشرف الطرق، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ13\",\n     \"ar\": \"ماكينة تكسير (هيلتي/كسارة)\",\n     \"en\": \"Breaker (demolition hammer)\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Asphalt milling & breaking\"\n  },\n  {\n   \"code\": \"A90\",\n   \"ar\": \"رصف بلاط انترلوك\",\n   \"unit\": \"م2\",\n   \"field\": \"9 · الطرق\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-RD-001\",\n   \"crewText\": \"مشرف الطرق، عمال البناء\",\n   \"crew\": [\n    {\n     \"code\": \"TR03\",\n     \"ar\": \"بناء\",\n     \"en\": \"Mason (brick & block)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"Interlock paving installation\"\n  },\n  {\n   \"code\": \"A91\",\n   \"ar\": \"تركيب بردورات (Kerbs)\",\n   \"unit\": \"م.ط\",\n   \"field\": \"9 · الطرق\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RD-001\",\n   \"crewText\": \"مشرف الطرق، عمال البناء\",\n   \"crew\": [\n    {\n     \"code\": \"TR03\",\n     \"ar\": \"بناء\",\n     \"en\": \"Mason (brick & block)\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Kerb installation\"\n  },\n  {\n   \"code\": \"A92\",\n   \"ar\": \"دهان خطوط الطرق\",\n   \"unit\": \"م.ط\",\n   \"field\": \"9 · الطرق\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RD-001\",\n   \"crewText\": \"مشرف الطرق، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR06\",\n     \"ar\": \"نقاش (دهان)\",\n     \"en\": \"Painter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"en\": \"Road marking painting\"\n  },\n  {\n   \"code\": \"A93\",\n   \"ar\": \"تنظيم مرور وتحويلات\",\n   \"unit\": \"يوم\",\n   \"field\": \"9 · الطرق\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-RD-001\",\n   \"crewText\": \"منظم المرور، مشرف الطرق\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Traffic management & diversions\"\n  },\n  {\n   \"code\": \"A94\",\n   \"ar\": \"هدم مباني وحوائط\",\n   \"unit\": \"م3\",\n   \"field\": \"10 · الهدم والنقل\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-DEM-001\",\n   \"crewText\": \"مشرف الهدم، مشغل المعدة، مراقب الموقع\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    },\n    {\n     \"code\": \"TR23\",\n     \"ar\": \"مشغل حفار/لودر\",\n     \"en\": \"Excavator & loader operator\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ05\",\n     \"ar\": \"حفار\",\n     \"en\": \"Excavator\"\n    },\n    {\n     \"code\": \"EQ13\",\n     \"ar\": \"ماكينة تكسير (هيلتي/كسارة)\",\n     \"en\": \"Breaker (demolition hammer)\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Building & wall demolition\"\n  },\n  {\n   \"code\": \"A95\",\n   \"ar\": \"تكسير خرسانة بالكسارة\",\n   \"unit\": \"م3\",\n   \"field\": \"10 · الهدم والنقل\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-DEM-001\",\n   \"crewText\": \"مشرف الهدم، مشغل المعدة\",\n   \"crew\": [\n    {\n     \"code\": \"TR23\",\n     \"ar\": \"مشغل حفار/لودر\",\n     \"en\": \"Excavator & loader operator\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ05\",\n     \"ar\": \"حفار\",\n     \"en\": \"Excavator\"\n    },\n    {\n     \"code\": \"EQ13\",\n     \"ar\": \"ماكينة تكسير (هيلتي/كسارة)\",\n     \"en\": \"Breaker (demolition hammer)\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Concrete breaking by breaker\"\n  },\n  {\n   \"code\": \"A96\",\n   \"ar\": \"تكسير بلاط وسيراميك\",\n   \"unit\": \"م2\",\n   \"field\": \"10 · الهدم والنقل\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-DEM-001\",\n   \"crewText\": \"مشرف الهدم، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ13\",\n     \"ar\": \"ماكينة تكسير (هيلتي/كسارة)\",\n     \"en\": \"Breaker (demolition hammer)\"\n    }\n   ],\n   \"op_type\": \"finishing\",\n   \"en\": \"Tile & ceramic breaking\"\n  },\n  {\n   \"code\": \"A97\",\n   \"ar\": \"فك أسقف وأعمال مؤقتة\",\n   \"unit\": \"م2\",\n   \"field\": \"10 · الهدم والنقل\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-DEM-001\",\n   \"crewText\": \"مشرف الهدم، نجار الشدة\",\n   \"crew\": [\n    {\n     \"code\": \"TR02\",\n     \"ar\": \"نجار مسلح\",\n     \"en\": \"Formwork carpenter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Ceiling & temporary works removal\"\n  },\n  {\n   \"code\": \"A98\",\n   \"ar\": \"لحام إنشائي\",\n   \"unit\": \"م.ط\",\n   \"field\": \"12 · الأعمال المعدنية واللحام\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-WLD-001\",\n   \"crewText\": \"اللحّام، مراقب الحريق، مسؤول السلامة\",\n   \"crew\": [\n    {\n     \"code\": \"TR15\",\n     \"ar\": \"لحام\",\n     \"en\": \"Welder\"\n    },\n    {\n     \"code\": \"TR16\",\n     \"ar\": \"حداد كريتال\",\n     \"en\": \"Steel fabricator (mild steel)\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ11\",\n     \"ar\": \"ماكينة لحام\",\n     \"en\": \"Welding machine\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Structural welding\"\n  },\n  {\n   \"code\": \"A99\",\n   \"ar\": \"قطع بالغاز أو البلازما\",\n   \"unit\": \"م.ط\",\n   \"field\": \"12 · الأعمال المعدنية واللحام\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-WLD-001\",\n   \"crewText\": \"اللحّام، مراقب الحريق\",\n   \"crew\": [\n    {\n     \"code\": \"TR15\",\n     \"ar\": \"لحام\",\n     \"en\": \"Welder\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ11\",\n     \"ar\": \"ماكينة لحام\",\n     \"en\": \"Welding machine\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Gas or plasma cutting\"\n  },\n  {\n   \"code\": \"A100\",\n   \"ar\": \"تجليخ وتنظيف لحام\",\n   \"unit\": \"م.ط\",\n   \"field\": \"12 · الأعمال المعدنية واللحام\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-WLD-001\",\n   \"crewText\": \"اللحّام\",\n   \"crew\": [\n    {\n     \"code\": \"TR15\",\n     \"ar\": \"لحام\",\n     \"en\": \"Welder\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ11\",\n     \"ar\": \"ماكينة لحام\",\n     \"en\": \"Welding machine\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Weld grinding & cleaning\"\n  },\n  {\n   \"code\": \"A101\",\n   \"ar\": \"تركيب درابزين معدني\",\n   \"unit\": \"م.ط\",\n   \"field\": \"12 · الأعمال المعدنية واللحام\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-STL-001\",\n   \"crewText\": \"حداد كريتال، لحام\",\n   \"crew\": [\n    {\n     \"code\": \"TR16\",\n     \"ar\": \"حداد كريتال\",\n     \"en\": \"Steel fabricator (mild steel)\"\n    },\n    {\n     \"code\": \"TR15\",\n     \"ar\": \"لحام\",\n     \"en\": \"Welder\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ11\",\n     \"ar\": \"ماكينة لحام\",\n     \"en\": \"Welding machine\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"Metal handrail installation\"\n  },\n  {\n   \"code\": \"A102\",\n   \"ar\": \"تركيب سلالم معدنية (Cat ladder)\",\n   \"unit\": \"عدد\",\n   \"field\": \"12 · الأعمال المعدنية واللحام\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-STL-001\",\n   \"crewText\": \"حداد كريتال، لحام\",\n   \"crew\": [\n    {\n     \"code\": \"TR16\",\n     \"ar\": \"حداد كريتال\",\n     \"en\": \"Steel fabricator (mild steel)\"\n    },\n    {\n     \"code\": \"TR15\",\n     \"ar\": \"لحام\",\n     \"en\": \"Welder\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ11\",\n     \"ar\": \"ماكينة لحام\",\n     \"en\": \"Welding machine\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"Metal cat ladder installation\"\n  },\n  {\n   \"code\": \"A103\",\n   \"ar\": \"تركيب منصة وصول / سيزر لفت\",\n   \"unit\": \"يوم\",\n   \"field\": \"11 · السقالات والوصول\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FAC-001\",\n   \"crewText\": \"مشغل منصة الوصول، مسؤول السلامة\",\n   \"crew\": [\n    {\n     \"code\": \"TR19\",\n     \"ar\": \"فني سقالات\",\n     \"en\": \"Scaffolder\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ18\",\n     \"ar\": \"سيزر لفت / منصة وصول\",\n     \"en\": \"Scissor lift / access platform\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Access platform / scissor lift deployment\"\n  },\n  {\n   \"code\": \"A104\",\n   \"ar\": \"دخول مكان مغلق (بتصريح ومراقبة)\",\n   \"unit\": \"عدد\",\n   \"field\": \"14 · الأماكن المغلقة والمصانع\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-CS-001\",\n   \"crewText\": \"مسؤول الدخول، الداخل، المراقب عند الفتحة، فريق الإنقاذ\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    },\n    {\n     \"code\": \"TR28\",\n     \"ar\": \"مشرف موقع\",\n     \"en\": \"Site foreman\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ22\",\n     \"ar\": \"مروحة تهوية / منفاخ\",\n     \"en\": \"Ventilation fan / blower\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Confined space entry (permit & monitoring)\"\n  },\n  {\n   \"code\": \"A105\",\n   \"ar\": \"أعمال ميكانيكية داخل مصنع شغّال\",\n   \"unit\": \"عدد\",\n   \"field\": \"14 · الأماكن المغلقة والمصانع\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-MEC-001\",\n   \"crewText\": \"منسق العمل مع العميل، مهندس الميكانيكا، فني الميكانيكا\",\n   \"crew\": [\n    {\n     \"code\": \"TR12\",\n     \"ar\": \"فني ميكانيكا\",\n     \"en\": \"Mechanical technician\"\n    },\n    {\n     \"code\": \"TR15\",\n     \"ar\": \"لحام\",\n     \"en\": \"Welder\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ11\",\n     \"ar\": \"ماكينة لحام\",\n     \"en\": \"Welding machine\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Mechanical works inside a live plant\"\n  },\n  {\n   \"code\": \"A106\",\n   \"ar\": \"أعمال كهربائية داخل مصنع شغّال\",\n   \"unit\": \"عدد\",\n   \"field\": \"14 · الأماكن المغلقة والمصانع\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-MEC-001\",\n   \"crewText\": \"منسق العمل مع العميل، مهندس الكهرباء، فني الكهرباء\",\n   \"crew\": [\n    {\n     \"code\": \"TR11\",\n     \"ar\": \"كهربائي\",\n     \"en\": \"Electrician\"\n    },\n    {\n     \"code\": \"TR12\",\n     \"ar\": \"فني ميكانيكا\",\n     \"en\": \"Mechanical technician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"Electrical works inside a live plant\"\n  },\n  {\n   \"code\": \"A107\",\n   \"ar\": \"حقن شروخ وتقوية خرسانة (Epoxy injection)\",\n   \"unit\": \"م.ط\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"فني ميكانيكا، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR12\",\n     \"ar\": \"فني ميكانيكا\",\n     \"en\": \"Mechanical technician\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Crack injection & concrete strengthening (epoxy)\"\n  },\n  {\n   \"code\": \"A108\",\n   \"ar\": \"توقيع محاور ومناسيب (Setting out)\",\n   \"unit\": \"نقطة\",\n   \"field\": \"15 · أعمال عامة\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"مساح، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR27\",\n     \"ar\": \"مساح\",\n     \"en\": \"Surveyor\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Setting out of axes & levels\"\n  },\n  {\n   \"code\": \"A109\",\n   \"ar\": \"تجهيز الموقع والتشوين\",\n   \"unit\": \"يوم\",\n   \"field\": \"15 · أعمال عامة\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"مشرف الموقع، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    },\n    {\n     \"code\": \"TR28\",\n     \"ar\": \"مشرف موقع\",\n     \"en\": \"Site foreman\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ04\",\n     \"ar\": \"لودر\",\n     \"en\": \"Wheel loader\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Site preparation & material storage\"\n  },\n  {\n   \"code\": \"A110\",\n   \"ar\": \"تركيب ساندوتش بانل أسقف مستودعات (نظام كامل)\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"مشرف التشطيبات، العاملون\",\n   \"crew\": [\n    {\n     \"code\": \"TR21\",\n     \"ar\": \"فني ساندوتش بانل\",\n     \"en\": \"Sandwich panel fitter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ01\",\n     \"ar\": \"سقالة معدنية (طقم)\",\n     \"en\": \"Steel scaffold (set)\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"وسم مصحّح 2026-12-30: كان فاضي وهو تشطيبات بالتعريف\",\n   \"en\": \"Warehouse roof sandwich panel installation (complete system)\"\n  },\n  {\n   \"code\": \"A111\",\n   \"ar\": \"تنفيذ خنادق الخدمات (Trenching)\",\n   \"unit\": \"م.ط\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-EXC-001\",\n   \"crewText\": \"مشرف الحفر، مشغل المعدة، مراقب الخدمات\",\n   \"crew\": [\n    {\n     \"code\": \"TR23\",\n     \"ar\": \"مشغل حفار/لودر\",\n     \"en\": \"Excavator & loader operator\"\n    },\n    {\n     \"code\": \"TR31\",\n     \"ar\": \"عامل حفر\",\n     \"en\": \"Excavation labourer\"\n    },\n    {\n     \"code\": \"TR33\",\n     \"ar\": \"مراقب خدمات\",\n     \"en\": \"Services spotter\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Service trenching\"\n  },\n  {\n   \"code\": \"A112\",\n   \"ar\": \"أعمال خرسانة الأنفاق (تبطين نفق)\",\n   \"unit\": \"م3\",\n   \"field\": \"14 · الأماكن المغلقة والمصانع\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-CS-001\",\n   \"crewText\": \"مسؤول الدخول، مهندس التنفيذ، فريق الصب\",\n   \"crew\": [\n    {\n     \"code\": \"TR101\",\n     \"ar\": \"عامل نفق\",\n     \"en\": \"Tunnel worker\"\n    },\n    {\n     \"code\": \"TR44\",\n     \"ar\": \"عامل صب خرسانة\",\n     \"en\": \"Concrete pouring labourer\"\n    },\n    {\n     \"code\": \"TR24\",\n     \"ar\": \"مشغل مضخة خرسانة\",\n     \"en\": \"Concrete pump operator\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ09\",\n     \"ar\": \"مضخة خرسانة\",\n     \"en\": \"Concrete pump\"\n    },\n    {\n     \"code\": \"EQ22\",\n     \"ar\": \"مروحة تهوية / منفاخ\",\n     \"en\": \"Ventilation fan / blower\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Tunnel concrete works (tunnel lining)\"\n  },\n  {\n   \"code\": \"A113\",\n   \"ar\": \"رش خرسانة (شوت كريت)\",\n   \"unit\": \"م2\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"فني رش، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR44\",\n     \"ar\": \"عامل صب خرسانة\",\n     \"en\": \"Concrete pouring labourer\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ14\",\n     \"ar\": \"كمبروسر هواء\",\n     \"en\": \"Air compressor\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Shotcrete spraying\"\n  },\n  {\n   \"code\": \"A114\",\n   \"ar\": \"تركيب شبكات ومظلات حماية\",\n   \"unit\": \"م2\",\n   \"field\": \"11 · السقالات والوصول\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-FAC-001\",\n   \"crewText\": \"مسؤول السقالات، عامل شبكات\",\n   \"crew\": [\n    {\n     \"code\": \"TR89\",\n     \"ar\": \"عامل شبكات حماية\",\n     \"en\": \"Safety net installer\"\n    },\n    {\n     \"code\": \"TR19\",\n     \"ar\": \"فني سقالات\",\n     \"en\": \"Scaffolder\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Safety net & protection canopy installation\"\n  },\n  {\n   \"code\": \"A115\",\n   \"ar\": \"تركيب ونش مواد (Hoist)\",\n   \"unit\": \"عدد\",\n   \"field\": \"10 · الهدم والنقل\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-LFT-001\",\n   \"crewText\": \"مشرف الرفع، مسؤول التجهيز\",\n   \"crew\": [\n    {\n     \"code\": \"TR93\",\n     \"ar\": \"مشغل ونش مواد\",\n     \"en\": \"Material hoist operator\"\n    },\n    {\n     \"code\": \"TR91\",\n     \"ar\": \"مسؤول تجهيز (ريجر)\",\n     \"en\": \"Rigger\"\n    },\n    {\n     \"code\": \"TR16\",\n     \"ar\": \"حداد كريتال\",\n     \"en\": \"Steel fabricator (mild steel)\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Material hoist installation\"\n  },\n  {\n   \"code\": \"A116\",\n   \"ar\": \"تركيب وتفكيك ونش برجي\",\n   \"unit\": \"يوم\",\n   \"field\": \"10 · الهدم والنقل\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-LFT-001\",\n   \"crewText\": \"مشرف الرفع، مشغل الونش البرجي، مسؤول التجهيز\",\n   \"crew\": [\n    {\n     \"code\": \"TR92\",\n     \"ar\": \"مشغل ونش برجي\",\n     \"en\": \"Tower crane operator\"\n    },\n    {\n     \"code\": \"TR91\",\n     \"ar\": \"مسؤول تجهيز (ريجر)\",\n     \"en\": \"Rigger\"\n    },\n    {\n     \"code\": \"TR22\",\n     \"ar\": \"مشغل رافعة (ونش)\",\n     \"en\": \"Crane operator\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ03\",\n     \"ar\": \"ونش برجي\",\n     \"en\": \"Tower crane\"\n    },\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Tower crane erection & dismantling\"\n  },\n  {\n   \"code\": \"A117\",\n   \"ar\": \"أعمال ورشة حدادة بالموقع\",\n   \"unit\": \"طن\",\n   \"field\": \"12 · الأعمال المعدنية واللحام\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-WLD-001\",\n   \"crewText\": \"فني ورشة، اللحّام\",\n   \"crew\": [\n    {\n     \"code\": \"TR113\",\n     \"ar\": \"فني ورشة حدادة\",\n     \"en\": \"Workshop fabricator\"\n    },\n    {\n     \"code\": \"TR15\",\n     \"ar\": \"لحام\",\n     \"en\": \"Welder\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ11\",\n     \"ar\": \"ماكينة لحام\",\n     \"en\": \"Welding machine\"\n    },\n    {\n     \"code\": \"EQ12\",\n     \"ar\": \"ماكينة قص وتخريم\",\n     \"en\": \"Cutting & punching machine\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"On-site fabrication workshop works\"\n  },\n  {\n   \"code\": \"A118\",\n   \"ar\": \"صيانة معدات الموقع\",\n   \"unit\": \"يوم\",\n   \"field\": \"15 · أعمال عامة\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"فني صيانة معدات\",\n   \"crew\": [\n    {\n     \"code\": \"TR112\",\n     \"ar\": \"فني صيانة معدات\",\n     \"en\": \"Plant maintenance technician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"maintenance\",\n   \"en\": \"Site equipment maintenance\"\n  },\n  {\n   \"code\": \"A119\",\n   \"ar\": \"أخذ عينات واختبارات تربة ودمك\",\n   \"unit\": \"عدد\",\n   \"field\": \"15 · أعمال عامة\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"فني معمل تربة، مهندس الجودة\",\n   \"crew\": [\n    {\n     \"code\": \"TR115\",\n     \"ar\": \"فني معمل تربة\",\n     \"en\": \"Soil lab technician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Soil & compaction sampling and testing\"\n  },\n  {\n   \"code\": \"A120\",\n   \"ar\": \"اختبارات لا إتلافية للحام\",\n   \"unit\": \"م.ط\",\n   \"field\": \"12 · الأعمال المعدنية واللحام\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-WLD-001\",\n   \"crewText\": \"فني NDT، مهندس الجودة\",\n   \"crew\": [\n    {\n     \"code\": \"TR116\",\n     \"ar\": \"فني اختبارات لا إتلافية\",\n     \"en\": \"NDT technician\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Non-destructive testing of welds\"\n  },\n  {\n   \"code\": \"A121\",\n   \"ar\": \"لحام مواسير بولي إيثيلين (HDPE) حراري\",\n   \"unit\": \"م.ط\",\n   \"field\": \"8 · الصحي والميكانيكا\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"فني أنابيب، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR73\",\n     \"ar\": \"فني أنابيب (بايب فيتر)\",\n     \"en\": \"Pipefitter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"HDPE pipe butt-fusion welding\"\n  },\n  {\n   \"code\": \"A122\",\n   \"ar\": \"تركيب أبواب وشبكات حديد\",\n   \"unit\": \"عدد\",\n   \"field\": \"12 · الأعمال المعدنية واللحام\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-STL-001\",\n   \"crewText\": \"حداد معماري، لحام\",\n   \"crew\": [\n    {\n     \"code\": \"TR84\",\n     \"ar\": \"حداد معماري\",\n     \"en\": \"Architectural metalworker\"\n    },\n    {\n     \"code\": \"TR15\",\n     \"ar\": \"لحام\",\n     \"en\": \"Welder\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ11\",\n     \"ar\": \"ماكينة لحام\",\n     \"en\": \"Welding machine\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"Metal door & grille installation\"\n  },\n  {\n   \"code\": \"A123\",\n   \"ar\": \"دهان علامات تحذير أرضية\",\n   \"unit\": \"م2\",\n   \"field\": \"15 · أعمال عامة\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"نقاش، عامل\",\n   \"crew\": [\n    {\n     \"code\": \"TR06\",\n     \"ar\": \"نقاش (دهان)\",\n     \"en\": \"Painter\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"finishing\",\n   \"doc_note\": \"تصنيف Instinct، قابل للمراجعة — 2026-12-30\",\n   \"en\": \"Floor warning marking painting\"\n  },\n  {\n   \"code\": \"A124\",\n   \"ar\": \"أعمال غوص وفحص تحت الماء\",\n   \"unit\": \"عدد\",\n   \"field\": \"14 · الأماكن المغلقة والمصانع\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"غواص، عامل بحري\",\n   \"crew\": [\n    {\n     \"code\": \"TR106\",\n     \"ar\": \"غواص\",\n     \"en\": \"Commercial diver\"\n    },\n    {\n     \"code\": \"TR107\",\n     \"ar\": \"عامل بحري\",\n     \"en\": \"Marine worker\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Diving & underwater inspection works\"\n  },\n  {\n   \"code\": \"A125\",\n   \"ar\": \"تركيب أرصفة وعوامات بحرية\",\n   \"unit\": \"عدد\",\n   \"field\": \"14 · الأماكن المغلقة والمصانع\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"عامل بحري، مشغل لانش، حداد\",\n   \"crew\": [\n    {\n     \"code\": \"TR107\",\n     \"ar\": \"عامل بحري\",\n     \"en\": \"Marine worker\"\n    },\n    {\n     \"code\": \"TR108\",\n     \"ar\": \"مشغل لانش أو عوامة\",\n     \"en\": \"Boat operator\"\n    },\n    {\n     \"code\": \"TR16\",\n     \"ar\": \"حداد كريتال\",\n     \"en\": \"Steel fabricator (mild steel)\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ02\",\n     \"ar\": \"كرين متحرك\",\n     \"en\": \"Mobile crane\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Marine berth & buoy installation\"\n  },\n  {\n   \"code\": \"A126\",\n   \"ar\": \"أعمال حقن تربة وتقوية أساسات\",\n   \"unit\": \"م3\",\n   \"field\": \"1 · الحفر والأساسات\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-PIL-001\",\n   \"crewText\": \"فني حقن، مهندس التنفيذ\",\n   \"crew\": [\n    {\n     \"code\": \"TR39\",\n     \"ar\": \"فني حقن تربة وجاوت\",\n     \"en\": \"Grouting technician\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"construction\",\n   \"en\": \"Soil grouting & foundation strengthening\"\n  },\n  {\n   \"code\": \"A127\",\n   \"ar\": \"تركيب أرضيات أسمنتية مطبوعة\",\n   \"unit\": \"م2\",\n   \"field\": \"5 · التشطيبات\",\n   \"source\": \"مضاف\",\n   \"doc\": \"RAMS-FIN-001\",\n   \"crewText\": \"عامل صب، فني تشطيبات\",\n   \"crew\": [\n    {\n     \"code\": \"TR44\",\n     \"ar\": \"عامل صب خرسانة\",\n     \"en\": \"Concrete pouring labourer\"\n    },\n    {\n     \"code\": \"TR29\",\n     \"ar\": \"عامل عام\",\n     \"en\": \"General labourer\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ08\",\n     \"ar\": \"هزاز خرسانة\",\n     \"en\": \"Concrete vibrator\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"doc_note\": \"وسم مصحّح 2026-12-30: كان فاضي وهو تشطيبات بالتعريف\",\n   \"en\": \"Stamped concrete floor installation\"\n  },\n  {\n   \"code\": \"A128\",\n   \"ar\": \"تنفيذ أسقف خرسانية سابقة الإجهاد\",\n   \"unit\": \"م2\",\n   \"field\": \"3 · الخرسانة\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"مهندس التنفيذ، فني شدات\",\n   \"crew\": [\n    {\n     \"code\": \"TR43\",\n     \"ar\": \"فني شدة معدنية\",\n     \"en\": \"Steel formwork technician\"\n    },\n    {\n     \"code\": \"TR44\",\n     \"ar\": \"عامل صب خرسانة\",\n     \"en\": \"Concrete pouring labourer\"\n    },\n    {\n     \"code\": \"TR24\",\n     \"ar\": \"مشغل مضخة خرسانة\",\n     \"en\": \"Concrete pump operator\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ09\",\n     \"ar\": \"مضخة خرسانة\",\n     \"en\": \"Concrete pump\"\n    },\n    {\n     \"code\": \"EQ08\",\n     \"ar\": \"هزاز خرسانة\",\n     \"en\": \"Concrete vibrator\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Post-tensioned concrete slab execution\"\n  },\n  {\n   \"code\": \"A129\",\n   \"ar\": \"أعمال تسليم الموقع (Handover)\",\n   \"unit\": \"يوم\",\n   \"field\": \"15 · أعمال عامة\",\n   \"source\": \"مضاف\",\n   \"doc\": \"\",\n   \"crewText\": \"مشرف الموقع، مهندس الجودة، عامل نظافة\",\n   \"crew\": [\n    {\n     \"code\": \"TR28\",\n     \"ar\": \"مشرف موقع\",\n     \"en\": \"Site foreman\"\n    },\n    {\n     \"code\": \"TR110\",\n     \"ar\": \"عامل نظافة موقع\",\n     \"en\": \"Site cleaner\"\n    }\n   ],\n   \"equipment\": [],\n   \"op_type\": \"supply_only\",\n   \"en\": \"Site handover works\"\n  },\n  {\n   \"code\": \"A130\",\n   \"ar\": \"تركيب كاميرات مراقبة الموقع\",\n   \"unit\": \"نقطة\",\n   \"field\": \"7 · الكهرباء\",\n   \"source\": \"أرشيف\",\n   \"doc\": \"RAMS-ELE-001\",\n   \"crewText\": \"فني تيار خفيف\",\n   \"crew\": [\n    {\n     \"code\": \"TR69\",\n     \"ar\": \"فني تيار خفيف\",\n     \"en\": \"ELV technician\"\n    }\n   ],\n   \"equipment\": [\n    {\n     \"code\": \"EQ18\",\n     \"ar\": \"سيزر لفت / منصة وصول\",\n     \"en\": \"Scissor lift / access platform\"\n    }\n   ],\n   \"op_type\": \"construction\",\n   \"en\": \"Site CCTV camera installation\"\n  }\n ],\n \"counts\": {\n  \"professions\": 117,\n  \"activities\": 130,\n  \"crewRows\": 244,\n  \"equipmentRows\": 82\n },\n \"op_types\": {\n  \"construction\": \"إنشاءات\",\n  \"finishing\": \"تشطيبات\",\n  \"maintenance\": \"صيانة\",\n  \"supply_only\": \"توريد فقط\"\n }\n}"
  };
  function put(id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; }
  put('fieldsJson', RAW.fields); put('extraDocs', RAW.extraDocs); put('docsJson', RAW.docs);
  put('geoJson', RAW.geo); put('labelmap', RAW.labelmap); put('calcData', RAW.calcData);
  var queue = [], ready = false, started = false;
  /* الأرشيف ~١٫٩ ميجا مضغوط — مبيتطلبش عند الإقلاع. أول من يحتاجه (معاينة/تصدير) بينادي __sfEnsureArchive() */
  window.__sfWhenArchiveReady = function(cb){ if (ready) return cb(); queue.push(cb); };
  function flush(){ ready = true; var q = queue.slice(); queue.length = 0; q.forEach(function(cb){ try { cb(); } catch(e){ console.error(e); } }); }
  window.__sfEnsureArchive = function(){
    if (started) return; started = true;
    fetch('data/archive.b64').then(function(r){
      if(!r.ok){ window.SF_ARCHIVE_ERROR = { code: 'http', detail: String(r.status) }; throw new Error('archive '+r.status); }
      return r.text();
    }).then(function(t){
      if(!t || !t.replace(/\s+/g,'').length){ window.SF_ARCHIVE_ERROR = { code: 'empty' }; }
      put('archiveB64', t.replace(/\s+/g, ''));
      flush();
    }).catch(function(e){
      if(!window.SF_ARCHIVE_ERROR) window.SF_ARCHIVE_ERROR = { code: 'missing' };
      console.error('archive load failed', e); flush();
    });
  };
})();

;
/* ==== js/indicators.js ==== */
/* المؤشرات اللونية: هامش · انحراف السعر عن السوق · انحراف التكلفة.
   كل الحدود مشتقة من سياسة قاعدة الأسعار (مفيش رقم مخترع في الكود):
   - الهامش: أخضر لو ≥ هامش نوع العملية · أصفر لو ≥ ٨٠٪ منه · أحمر أقل.
   - الانحراف: أخضر لو ≤ نصف حد التنبيه · أصفر ≤ حد التنبيه · أحمر أكثر.
   الحدود دي بتتغير مع تحديث قاعدة الأسعار تلقائيًا. */
(function (root) {
  'use strict';
  var NEAR = 0.8;   // «قريب من الحد»

  function policy() {
    try { return (root.SF_PRICES && root.SF_PRICES.policy && root.SF_PRICES.policy()) || null; } catch (e) { return null; }
  }
  function marginThresholds(opType) {
    var p = policy();
    if (!p || !p.margin_pct_by_operation) return null;
    var m = p.margin_pct_by_operation[opType];
    if (m == null) return null;
    return { green: m, amber: Math.round(m * NEAR * 10) / 10, base: m };
  }
  function deviationThresholds() {
    var p = policy();
    if (!p || p.deviation_alert_pct == null) return null;
    var a = +p.deviation_alert_pct;
    return { green: Math.round(a / 2 * 10) / 10, amber: a, base: a };
  }
  function level(value, th) {
    if (value == null || !th) return null;
    if (value >= th.green) return 'green';
    if (value >= th.amber) return 'amber';
    return 'red';
  }
  function levelDev(absPct, th) {
    if (absPct == null || !th) return null;
    if (absPct <= th.green) return 'green';
    if (absPct <= th.amber) return 'amber';
    return 'red';
  }
  function margin(marginPct, opType) {
    var th = marginThresholds(opType);
    var lv = level(marginPct, th);
    if (!lv) return { level: null, text: 'مفيش مرجع', why: 'مفيش هامش معتمد لنوع العملية ده في قاعدة الأسعار.' };
    var word = lv === 'green' ? 'آمن' : (lv === 'amber' ? 'قريب من الحد' : 'تحت الحد');
    return { level: lv, value: marginPct, text: word + ' · ' + marginPct + '%',
      why: 'هامش نوع العملية المعتمد ' + th.base + '% — الأخضر ≥ ' + th.green + '% والأصفر ≥ ' + th.amber + '%' };
  }
  function priceDeviation(calcPrice, marketAvg) {
    var th = deviationThresholds();
    if (!calcPrice || !marketAvg) return { level: null, text: 'مفيش مقارنة', why: 'مفيش سعر سوق مسجّل للبند.' };
    var dev = (calcPrice - marketAvg) / marketAvg * 100;
    var lv = levelDev(Math.abs(dev), th);
    var dir = dev > 0 ? '↑ أعلى من السوق' : (dev < 0 ? '↓ أقل من السوق' : '= السوق');
    var word = lv === 'green' ? 'في المدى' : (lv === 'amber' ? 'بعيد شوية' : (dev > 0 ? 'أغلى من السوق' : 'أرخص من السوق'));
    return { level: lv, dev: Math.round(dev * 10) / 10, dir: dir, text: word + ' · ' + dir + ' ' + Math.abs(Math.round(dev * 10) / 10) + '%',
      why: 'حد التنبيه في السياسة ' + th.amber + '% — الأخضر ≤ ' + th.green + '%' };
  }
  function costDeviation(actual, estimate) {
    var th = deviationThresholds();
    if (actual == null || !estimate) return { level: null, text: 'مفيش صرف مسجل', why: 'التكلفة الفعلية لسه مش مسجلة.' };
    var dev = (actual - estimate) / estimate * 100;
    var lv = levelDev(Math.abs(dev), th);
    var word = lv === 'green' ? 'مطابق' : (lv === 'amber' ? 'انحراف متوسط' : 'انحراف كبير');
    return { level: lv, dev: Math.round(dev * 10) / 10, text: word + ' · ' + (dev > 0 ? '+' : '') + (Math.round(dev * 10) / 10) + '%',
      why: 'الفرق بين المصروف والمقدر — الحدود من سياسة الأسعار (' + th.amber + '%)' };
  }
  function chip(r) {
    if (!r || !r.level) return '<span class="ind ind-none" title="' + (r ? r.why : '') + '">— ' + (r ? r.text : '') + '</span>';
    var icon = r.level === 'green' ? '●' : (r.level === 'amber' ? '▲' : '▼');
    return '<span class="ind ind-' + r.level + '" title="' + r.why + '"><b>' + icon + '</b> ' + r.text + '</span>';
  }
  root.SF_IND = { margin: margin, priceDeviation: priceDeviation, costDeviation: costDeviation, chip: chip,
    marginThresholds: marginThresholds, deviationThresholds: deviationThresholds };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/project.js ==== */
/* ملف الشركة الدائم + درجة الجاهزية + حزمة المشروع */
(function (root) {
  'use strict';
  var CK = 'sf-company-v1';
  // مفاتيح ملف الشركة = نفس مفاتيح خانات الفورم (ids: f_<key>)
  var COMPANY_KEYS = ['company', 'address', 'ceo', 'safety_manager', 'safety_officer', 'project_manager', 'quality_manager', 'client', 'site', 'insurance_no', 'permit_no'];

  function company() {
    try { return JSON.parse(root.localStorage.getItem(CK) || 'null') || {}; } catch (e) { return {}; }
  }
  function saveCompany(obj) {
    var cur = company(), n = 0;
    COMPANY_KEYS.forEach(function (k) {
      if (obj && obj[k] != null && String(obj[k]).trim() !== '') { cur[k] = String(obj[k]).trim(); n++; }
    });
    cur.saved_at = new Date().toISOString();
    try { root.localStorage.setItem(CK, JSON.stringify(cur)); } catch (e) {}
    return { saved: n, company: cur };
  }
  /* درجة الجاهزية: المطلوب من قايمة النشاط الحقيقية × اللي اتولد فعلًا */
  function readiness(reqCodes, resultRows) {
    if (!reqCodes || !reqCodes.length) return { known: false, pct: null, total: 0, done: 0, missing: [] };
    if (!resultRows || !resultRows.length) return { known: false, pct: null, total: reqCodes.length, done: 0, missing: reqCodes.slice() };
    var by = {};
    resultRows.slice(1).forEach(function (r) { by[r[1]] = r; });
    // نفس قاعدة «لوحة الاكتمال»: المستند اللي فيه خانات هو اللي بيتحسب في المقام
    var done = 0, missing = [], withFields = 0;
    reqCodes.forEach(function (c) {
      var r = by[c];
      if (!r) { missing.push(c); return; }
      var filled = r[6] | 0, left = r[7] | 0;
      if (filled + left === 0) return;            // مستند مالوش خانات — مش داخل في النسبة
      withFields++;
      if (left === 0 && filled > 0) done++;
      else missing.push(c);
    });
    if (!withFields) return { known: false, pct: null, total: reqCodes.length, done: 0, missing: reqCodes.slice() };
    return { known: true, pct: Math.round(done / withFields * 100), total: withFields, required: reqCodes.length, done: done, missing: missing };
  }
  root.SF_PROJ = { COMPANY_KEYS: COMPANY_KEYS, company: company, saveCompany: saveCompany, readiness: readiness };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/pm.js ==== */
/* وحدة إدارة المشاريع — الحساب فقط (مسار حرج، منحنى S، قيمة مكتسبة).
   قاعدة حاكمة: أي نشاط مالوش مدة أو علاقة = «مش متحدد»، وميتحسبش عليه. النتيجة بتتعلّم «جزئية». */
(function (root) {
  'use strict';
  var KEY = 'sf-pm-v1';
  var DAY = 1;

  function emptyProject(name) {
    return { schema: 'sf-pm-1', name: name || '', created_at: new Date().toISOString(),
      activities: {}, // code -> {dur:null, deps:[], start:null, cost:null, progress:{}}
      weeks: 0, actuals: {} };
  }
  function load() {
    try { return JSON.parse(root.localStorage.getItem(KEY) || 'null') || emptyProject(''); } catch (e) { return emptyProject(''); }
  }
  function save(p) { try { root.localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} return p; }

  function act(p, code) {
    p.activities = p.activities || {};
    if (!p.activities[code]) p.activities[code] = { dur: null, deps: [], cost: null, progress: {} };
    return p.activities[code];
  }
  function setDuration(p, code, days) {
    var a = act(p, code);
    a.dur = (days === null || days === undefined || days === '' || isNaN(+days) || +days <= 0) ? null : +days;
    a.dur_source = a.dur === null ? 'none' : (a.dur_edited ? 'manual' : 'suggested');
    return a;
  }
  function setManualDuration(p, code, days) { var a = setDuration(p, code, days); a.dur_edited = a.dur !== null; a.dur_source = a.dur === null ? 'none' : 'manual'; return a; }
  function setDeps(p, code, deps) { var a = act(p, code); a.deps = (deps || []).filter(function (d) { return d && d !== code; }); return a; }
  function setCost(p, code, cost) { var a = act(p, code); a.cost = (cost === null || cost === '' || isNaN(+cost)) ? null : +cost; return a; }
  function setProgress(p, code, week, pct) {
    var a = act(p, code);
    a.progress = a.progress || {};
    if (pct === null || pct === undefined || pct === '') delete a.progress[week];
    else a.progress[week] = Math.max(0, Math.min(100, +pct));
    return a;
  }

  /* المسار الحرج — علاقات نهاية/بداية (FS). بيرجع حالة صريحة عن الناقص والدوري */
  function cpm(p, codes) {
    codes = codes || Object.keys(p.activities || {});
    var dur = {}, deps = {}, undated = [], missingDep = [], unknownDep = [];
    codes.forEach(function (c) {
      var a = (p.activities || {})[c] || {};
      if (a.dur === null || a.dur === undefined || !(+a.dur > 0)) { undated.push(c); dur[c] = null; }
      else dur[c] = +a.dur;
      deps[c] = (a.deps || []).slice();
    });
    var known = {}; codes.forEach(function (c) { known[c] = 1; });
    codes.forEach(function (c) {
      deps[c] = deps[c].filter(function (d) {
        if (!known[d]) { unknownDep.push(c + '→' + d); return false; }
        return true;
      });
    });
    // كشف الدورات
    var color = {}, stack = [], cycles = [];
    function dfs(c) {
      color[c] = 1; stack.push(c);
      deps[c].forEach(function (d) {
        if (color[d] === 1) cycles.push(stack.slice(stack.indexOf(d)).concat([d]).join(' → '));
        else if (!color[d]) dfs(d);
      });
      stack.pop(); color[c] = 2;
    }
    codes.forEach(function (c) { if (!color[c]) dfs(c); });

    // الترتيب الطوبولوجي (لو فيه دورة نوقف ونقول)
    var order = [], seen = {};
    function topo(c) { if (seen[c]) return; seen[c] = 1; deps[c].forEach(topo); order.push(c); }
    codes.forEach(topo);

    var ES = {}, EF = {}, LF = {}, LS = {}, TF = {};
    order.forEach(function (c) {
      if (dur[c] === null) { ES[c] = null; EF[c] = null; return; }
      var maxEnd = 0, allDated = true;
      deps[c].forEach(function (d) {
        if (EF[d] === null || EF[d] === undefined) { allDated = false; return; }
        if (EF[d] > maxEnd) maxEnd = EF[d];
      });
      if (!allDated) { ES[c] = null; EF[c] = null; missingDep.push(c); return; }
      ES[c] = maxEnd; EF[c] = maxEnd + dur[c];
    });
    var horizon = 0;
    Object.keys(EF).forEach(function (c) { if (EF[c] !== null && EF[c] > horizon) horizon = EF[c]; });
    var rev = order.slice().reverse();
    rev.forEach(function (c) {
      if (dur[c] === null || EF[c] === null) { LF[c] = null; LS[c] = null; TF[c] = null; return; }
      var succ = codes.filter(function (x) { return (deps[x] || []).indexOf(c) >= 0; });
      if (!succ.length) { LF[c] = horizon; }
      else {
        var minStart = Infinity, allOk = true;
        succ.forEach(function (s) { if (LS[s] === null || LS[s] === undefined) { allOk = false; return; } if (LS[s] < minStart) minStart = LS[s]; });
        LF[c] = allOk ? minStart : null;
      }
      if (LF[c] === null) { LS[c] = null; TF[c] = null; return; }
      LS[c] = LF[c] - dur[c];
      TF[c] = LS[c] - ES[c];
    });
    var critical = codes.filter(function (c) { return TF[c] !== null && TF[c] === 0; });
    var dated = codes.filter(function (c) { return dur[c] !== null; }).length;
    return {
      status: cycles.length ? 'cycle' : (undated.length || missingDep.length ? 'partial' : 'complete'),
      total: codes.length, dated: dated, undated: undated,
      blocked_by_undated: missingDep, unknown_deps: unknownDep, cycles: cycles,
      horizon_days: horizon, weeks: Math.ceil(horizon / 7),
      ES: ES, EF: EF, LS: LS, LF: LF, float: TF, critical: critical,
      note_ar: cycles.length ? 'فيه دورة في العلاقات — المسار الحرج مش محسوب.'
        : (undated.length ? undated.length + ' نشاط بلا مدة — النتيجة جزئية.' : '')
    };
  }

  /* منحنى S: توزيع التكلفة على الأسابيع بالتناسب الخطي على مدة النشاط */
  function sCurve(p, codes) {
    var s = cpm(p, codes);
    var weeks = s.weeks || 0;
    var planned = [], plannedCost = [];
    for (var i = 0; i < weeks; i++) { planned.push(0); plannedCost.push(0); }
    var totalCost = 0, missingCost = [], included = 0;
    codes.forEach(function (c) { if (s.ES[c] !== null && s.ES[c] !== undefined) included++; });
    codes.forEach(function (c) {
      var a = (p.activities || {})[c] || {};
      if (s.ES[c] === null || s.ES[c] === undefined) return;
      var st = Math.floor(s.ES[c] / 7), en = Math.max(st, Math.ceil(s.EF[c] / 7) - 1);
      var span = en - st + 1;
      var cost = (a.cost === null || a.cost === undefined) ? null : +a.cost;
      if (cost === null) missingCost.push(c);
      for (var w = st; w <= en; w++) {
        if (w >= weeks) break;
        planned[w] += (included ? 100 / span / included : 0);
        if (cost !== null) plannedCost[w] += cost / span;
      }
      if (cost !== null) totalCost += cost;
    });
    // نسب تراكمية
    var cum = [], run = 0, cumCost = [], runCost = 0;
    planned.forEach(function (v) { run += v; cum.push(Math.round(run * 10) / 10); });
    plannedCost.forEach(function (v) { runCost += v; cumCost.push(Math.round(runCost)); });
    return { weeks: weeks, cpm: s, planned_pct_cum: cum, planned_cost_cum: cumCost, included: included,
      total_cost: totalCost, missing_cost: missingCost,
      note_ar: [s.note_ar, missingCost.length ? (missingCost.length + ' نشاط بلا تكلفة — منحنى التكلفة جزئي.') : ''].filter(Boolean).join(' ') };
  }

  /* القيمة المكتسبة: PV من المنحنى، EV من نسب الإنجاز الأسبوعية، AC من الصرف المسجل */
  /* weeksElapsed: عدد الأسابيع المنقضية (١ = نهاية أول أسبوع). أسابيع الإنجاز مرقّمة ١..N */
  function evm(p, codes, weeksElapsed, acSpent) {
    var sc = sCurve(p, codes);
    var wi = Math.max(1, Math.min(+weeksElapsed || 1, sc.weeks || 1));
    var plannedPct = sc.planned_pct_cum[wi - 1] || 0;
    var pv = sc.total_cost * plannedPct / 100;
    var ev = 0, missing = [];
    codes.forEach(function (c) {
      var a = (p.activities || {})[c] || {};
      if (a.cost === null || a.cost === undefined) { if (a.dur) missing.push(c); return; }
      var pr = a.progress || {};
      var keys = Object.keys(pr).map(Number).filter(function (k) { return k <= wi; }).sort(function (x, y) { return x - y; });
      var pct = keys.length ? pr[keys[keys.length - 1]] : 0;
      ev += (+a.cost) * pct / 100;
    });
    var ac = (acSpent === null || acSpent === undefined || isNaN(+acSpent)) ? null : +acSpent;
    var out = { weeks_elapsed: wi, pv: Math.round(pv), ev: Math.round(ev), ac: ac,
      partial: sc.cpm.status !== 'complete' || missing.length > 0,
      missing_cost: missing, note_ar: sc.note_ar };
    if (ac !== null && ac > 0) { out.cpi = Math.round((ev / ac) * 100) / 100; }
    if (pv > 0) { out.spi = Math.round((ev / pv) * 100) / 100; }
    return out;
  }

  var SUGGEST = null;
  function loadSuggest() {
    if (SUGGEST) return Promise.resolve(SUGGEST);
    return (root.SF_PAYLOAD && root.SF_PAYLOAD.json ? root.SF_PAYLOAD.json('data/pm-suggest.json', function () { return root.fetch('data/pm-suggest.json').then(function (r) { return r.json(); }); }) : root.fetch('data/pm-suggest.json').then(function (r) { return r.json(); }))
      .then(function (j) { SUGGEST = j; return j; }).catch(function () { return null; });
  }
  /* اقتراح مدة لنشاط — بيرجع {days, source:'suggested', why} أو null لو مفيش اقتراح */
  function suggestFor(actv) {
    if (!SUGGEST || !actv) return null;
    var doc = String(actv.doc || '').replace(/-\d+$/, '');
    if (doc && SUGGEST.by_doc_prefix && SUGGEST.by_doc_prefix[doc] != null)
      var why = (SUGGEST.why_ar && SUGGEST.why_ar[doc]) ? (doc + ' — ' + SUGGEST.why_ar[doc]) : doc;
      return { days: SUGGEST.by_doc_prefix[doc], source: 'suggested', why: why };
    return null;   // مفيش عائلة RAMS = مفيش اقتراح (بيفضل «مش متحدد»)
  }
  function applySuggestions(p, acts) {
    var n = 0;
    (acts || []).forEach(function (a) {
      var cur = (p.activities || {})[a.code];
      if (cur && (cur.dur !== null && cur.dur !== undefined)) return;   // متسابش اللي اتحدد
      var s = suggestFor(a);
      if (!s) return;
      var rec = act(p, a.code);
      rec.dur = s.days; rec.dur_source = 'suggested'; rec.dur_why = s.why; rec.dur_edited = false;
      n++;
    });
    return n;
  }


  /* ---------- المستخلص الشهري: من تكلفة النشاط × نسبة إنجازه ---------- */
  function latestProgress(a, uptoWeek) {
    var pr = (a && a.progress) || {};
    var keys = Object.keys(pr).map(Number).filter(function (k) { return !uptoWeek || k <= uptoWeek; }).sort(function (x, y) { return x - y; });
    return keys.length ? pr[keys[keys.length - 1]] : null;
  }
  /* opts: {retention_pct, advance_amount, advance_recovery_pct, deductions, vat_pct, upto_week}
     كل نسبة فاضية = «مش محسوب»، مفيش افتراضات */
  function certificate(p, codes, opts) {
    opts = opts || {};
    var rows = [], totalCost = 0, executed = 0, withCost = 0, withProgress = 0, missingCost = [], missingProgress = [];
    codes.forEach(function (c) {
      var a = (p.activities || {})[c] || {};
      var cost = (a.cost === null || a.cost === undefined) ? null : +a.cost;
      var pct = latestProgress(a, opts.upto_week);
      if (cost === null) { missingCost.push(c); }
      else { withCost++; totalCost += cost; }
      if (pct === null) missingProgress.push(c);
      else withProgress++;
      var value = (cost !== null && pct !== null) ? cost * pct / 100 : null;
      if (value !== null) executed += value;
      rows.push({ code: c, cost: cost, pct: pct, value: value });
    });
    var retPct = (opts.retention_pct === '' || opts.retention_pct === undefined || opts.retention_pct === null) ? null : +opts.retention_pct;
    var advAmt = (opts.advance_amount === '' || opts.advance_amount === undefined || opts.advance_amount === null) ? null : +opts.advance_amount;
    var advPct = (opts.advance_recovery_pct === '' || opts.advance_recovery_pct === undefined || opts.advance_recovery_pct === null) ? null : +opts.advance_recovery_pct;
    var ded = (opts.deductions === '' || opts.deductions === undefined || opts.deductions === null) ? null : +opts.deductions;
    var vatPct = (opts.vat_pct === '' || opts.vat_pct === undefined || opts.vat_pct === null) ? null : +opts.vat_pct;

    var retention = retPct === null ? null : executed * retPct / 100;
    var advanceRecovery = advPct === null ? null : executed * advPct / 100;
    if (advAmt !== null && advanceRecovery !== null && advanceRecovery > advAmt) advanceRecovery = advAmt;
    var net = executed;
    var parts = [];
    if (retention !== null) { net -= retention; parts.push('استقطاع ' + retPct + '%'); }
    if (advanceRecovery !== null) { net -= advanceRecovery; parts.push('استرداد مقدمة ' + advPct + '%'); }
    if (ded !== null) { net -= ded; parts.push('استقطاعات أخرى'); }
    var vat = vatPct === null ? null : net * vatPct / 100;
    var due = vat === null ? null : net + vat;
    return {
      rows: rows,
      executed: Math.round(executed),
      total_cost: Math.round(totalCost),
      with_cost: withCost, total: codes.length,
      with_progress: withProgress,
      missing_cost: missingCost, missing_progress: missingProgress,
      retention: retention === null ? null : Math.round(retention),
      advance_recovery: advanceRecovery === null ? null : Math.round(advanceRecovery),
      deductions: ded,
      net: (retention === null || advanceRecovery === null || ded === null) ? null : Math.round(net),
      vat: vat === null ? null : Math.round(vat),
      due: due === null ? null : Math.round(due),
      incomplete: (retention === null || advanceRecovery === null || ded === null || vatPct === null || missingCost.length > 0 || missingProgress.length > 0),
      note_ar: [
        missingCost.length ? missingCost.length + ' نشاط بلا تكلفة' : '',
        missingProgress.length ? missingProgress.length + ' نشاط بلا نسبة إنجاز' : '',
        (retPct === null || advPct === null || ded === null || vatPct === null) ? 'فيه شروط تعاقد لسه مش مدخلة' : ''
      ].filter(Boolean).join(' · ')
    };
  }

  /* التدفق النقدي: من المستخلصات (شهر + مستحق) ومدة السداد */
  function cashflow(p, certs, termDays) {
    certs = certs || [];
    var term = (termDays === '' || termDays === undefined || termDays === null) ? null : +termDays;
    var rows = [], cum = 0;
    certs.forEach(function (c) {
      var due = (c.due === null || c.due === undefined) ? null : +c.due;
      var paid = (c.paid === null || c.paid === undefined) ? null : +c.paid;
      var expected = (due === null || term === null) ? null : due;
      if (due !== null) cum += due;
      rows.push({ month: c.month || '', due: due, term_days: term, expected_month: (term === null || !c.month) ? null : shiftMonth(c.month, Math.ceil(term / 30)), paid: paid, cum: Math.round(cum) });
    });
    return { rows: rows, total_due: Math.round(cum), term_days: term,
      note_ar: term === null ? 'مدة السداد مش مدخلة — التدفق الزمني مش محسوب.' : '' };
  }
  function shiftMonth(ym, n) {
    var m = /^(\d{4})-(\d{2})$/.exec(String(ym));
    if (!m) return null;
    var y = +m[1], mo = +m[2] - 1 + n;
    y += Math.floor(mo / 12); mo = ((mo % 12) + 12) % 12;
    return y + '-' + (mo + 1 < 10 ? '0' + (mo + 1) : mo + 1);
  }

  root.SF_PM = { KEY: KEY, certificate: certificate, cashflow: cashflow, loadSuggest: loadSuggest, suggestFor: suggestFor, applySuggestions: applySuggestions, emptyProject: emptyProject, load: load, save: save, act: act,
    setDuration: setDuration, setManualDuration: setManualDuration, setDeps: setDeps, setCost: setCost,
    setProgress: setProgress, cpm: cpm, sCurve: sCurve, evm: evm };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/pmui.js ==== */
/* شاشة إدارة المشروع: مدد وعلاقات الأنشطة + نتيجة المسار الحرج والمنحنى والقيمة المكتسبة */
(function (root) {
  'use strict';
  var ACTS = null, P = null, RES = null;

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function readActs() {
    if (ACTS) return ACTS;
    var tag = document.getElementById('calcData');
    if (tag && tag.textContent && tag.textContent.trim().length > 2) {
      try { ACTS = JSON.parse(tag.textContent).activities || []; } catch (e) { ACTS = []; }
    } else { ACTS = []; }
    return ACTS;
  }
  function badge(res) {
    var b = document.getElementById('pmBadge');
    if (!b) return;
    b.innerHTML = '';
    var cls = res.status === 'complete' ? 'ok' : (res.status === 'cycle' ? 'bad' : 'warn');
    var txt = res.status === 'complete'
      ? 'محسوب بالكامل — ' + res.dated + ' نشاط بمدة'
      : (res.status === 'cycle'
        ? 'فيه دورة في العلاقات — المسار الحرج مش محسوب'
        : 'جزئي — ' + res.undated.length + ' نشاط بلا مدة من ' + res.total + ' (المسار الحرج ناقص)');
    var s = el('span', 'pm-badge ' + cls, txt);
    b.appendChild(s);
    if (res.status !== 'complete') {
      b.appendChild(el('span', 'pm-note', 'الأرقام اللي تحت محسوبة على الأنشطة المحددة بس، ومش تعبير عن المشروع كامل.'));
    }
  }
  var PM_PAGE = 25, pmShown = PM_PAGE;   /* الرسم على دفعات: أول ٤٠ صف والباقي بزر — نفس الأعمدة والترتيب */
  function renderTable() {
    var host = document.getElementById('pmTblBody');
    if (!host) return;
    var h = [];
    var _allActs = readActs();
    var _acts = _allActs.slice(0, pmShown);
    _acts.forEach(function (a) {
      var rec = (P.activities || {})[a.code] || {};
      var dur = (rec.dur === null || rec.dur === undefined) ? '' : rec.dur;
      var src = rec.dur_source === 'manual' ? 'يدوي' : (rec.dur_source === 'suggested' ? 'مقترح' : 'مش متحدد');
      var srcCls = rec.dur_source === 'manual' ? 'manual' : (rec.dur_source === 'suggested' ? 'sugg' : 'none');
      h.push('<tr data-code="' + a.code + '">' +
        '<td class="pm-code">' + a.code + '</td>' +
        '<td>' + a.ar + '<div class="pm-sub">' + a.field + ' · ' + a.unit + '</div></td>' +
        '<td><input type="number" min="1" step="1" class="pm-dur" data-dur="' + a.code + '" value="' + dur + '" placeholder="—"></td>' +
        '<td><span class="pm-src ' + srcCls + '">' + src + '</span></td>' +
        '<td><input type="text" class="pm-deps" data-deps="' + a.code + '" value="' + ((rec.deps || []).join(', ')) + '" placeholder="أكواد" dir="ltr"></td>' +
        '<td><button type="button" class="pm-sug" data-sug="' + a.code + '">اقترح</button></td>' +
        '</tr>');
    });
    host.innerHTML = h.join('');
    if (_allActs.length > pmShown) {
      var _tr = document.createElement('tr');
      _tr.className = 'pm-more-row';
      _tr.innerHTML = '<td colspan="6"><button type="button" class="pm-more">اعرض المزيد (' + (_allActs.length - pmShown) + ')</button></td>';
      host.appendChild(_tr);
      _tr.querySelector('.pm-more').onclick = function () { pmShown += PM_PAGE; renderTable(); };
    }
    host.querySelectorAll('[data-dur]').forEach(function (inp) {
      inp.onchange = function () {
        var c = inp.getAttribute('data-dur');
        if (inp.value === '') { root.SF_PM.setDuration(P, c, null); }
        else root.SF_PM.setManualDuration(P, c, inp.value);
        root.SF_PM.save(P); recalc(); renderTable();
      };
    });
    host.querySelectorAll('[data-deps]').forEach(function (inp) {
      inp.onchange = function () {
        var c = inp.getAttribute('data-deps');
        root.SF_PM.setDeps(P, c, inp.value.split(/[,،\s]+/).filter(Boolean));
        root.SF_PM.save(P); recalc();
      };
    });
    host.querySelectorAll('[data-sug]').forEach(function (b) {
      b.onclick = function () {
        var c = b.getAttribute('data-sug');
        var a = readActs().filter(function (x) { return x.code === c; })[0];
        var s = root.SF_PM.suggestFor(a);
        if (!s) { alert('مفيش اقتراح للنشاط ده — اكتب المدة بنفسك.'); return; }
        var rec = root.SF_PM.act(P, c);
        rec.dur = s.days; rec.dur_source = 'suggested'; rec.dur_why = s.why; rec.dur_edited = false;
        root.SF_PM.save(P); recalc(); renderTable();
      };
    });
  }
  function recalc() {
    var codes = readActs().map(function (a) { return a.code; });
    RES = root.SF_PM.cpm(P, codes);
    badge(RES);
    renderRes();
  }
  function renderRes() {
    var host = document.getElementById('pmRes');
    if (!host || !RES) return;
    var s = root.SF_PM.sCurve(P, readActs().map(function (a) { return a.code; }));
    var w = +(document.getElementById('pmWeeks') || {}).value || 1;
    var ac = (document.getElementById('pmAC') || {}).value;
    var e = root.SF_PM.evm(P, readActs().map(function (a) { return a.code; }), w, ac);
    var h = [];
    h.push('<h3>المسار الحرج</h3>');
    h.push('<div class="pm-kv"><span>مدى المشروع</span><b>' + (RES.horizon_days || 0) + ' يوم (' + (RES.weeks || 0) + ' أسبوع)</b></div>');
    h.push('<div class="pm-kv"><span>أنشطة محسوبة</span><b>' + RES.dated + ' من ' + RES.total + '</b></div>');
    h.push('<div class="pm-kv"><span>على المسار الحرج</span><b>' + RES.critical.length + '</b></div>');
    if (RES.undated.length) h.push('<div class="pm-warn">' + RES.undated.length + ' نشاط بلا مدة: ' + RES.undated.slice(0, 8).join(', ') + (RES.undated.length > 8 ? ' …' : '') + '</div>');
    if (RES.cycles.length) h.push('<div class="pm-bad">دورة: ' + RES.cycles[0] + '</div>');
    h.push('<h3>منحنى S (مخطط)</h3><table class="pm-mini"><thead><tr><th>أسبوع</th><th>تراكمي %</th><th>تكلفة تراكمية</th></tr></thead><tbody>');
    (s.planned_pct_cum || []).slice(0, 12).forEach(function (v, i) {
      h.push('<tr><td>' + (i + 1) + '</td><td>' + v + '%</td><td>' + ((s.planned_cost_cum || [])[i] || 0).toLocaleString('en-US') + '</td></tr>');
    });
    h.push('</tbody></table>');
    h.push('<h3>القيمة المكتسبة</h3>');
    h.push('<div class="pm-kv"><span>PV مخطط</span><b>' + e.pv.toLocaleString('en-US') + '</b></div>');
    h.push('<div class="pm-kv"><span>EV مكتسب</span><b>' + e.ev.toLocaleString('en-US') + '</b></div>');
    h.push('<div class="pm-kv"><span>AC مصروف</span><b>' + (e.ac === null ? '—' : e.ac.toLocaleString('en-US')) + '</b></div>');
    h.push('<div class="pm-kv"><span>SPI</span><b>' + (e.spi === undefined ? '—' : e.spi) + '</b></div>');
    h.push('<div class="pm-kv"><span>CPI</span><b>' + (e.cpi === undefined ? '—' : e.cpi) + '</b></div>');
    if (root.SF_IND) {
      var acv = (ac === '' || ac === null || ac === undefined) ? null : +ac;
      var cd = root.SF_IND.costDeviation(acv, (e.ev || null));
      h.push('<div class="pm-kv"><span>انحراف التكلفة (مصروف مقابل مكتسب)</span><b>' + root.SF_IND.chip(cd) + '</b></div>');
      h.push('<div style="font-size:10px;color:#7C8B9C;line-height:1.6;margin:-2px 0 6px">' + (cd.why || '') + '</div>');
    }
    if (e.partial) h.push('<div class="pm-warn">' + (e.note_ar || 'النتيجة جزئية.') + '</div>');
    if (!s.total_cost) h.push('<div class="pm-warn">مفيش تكاليف مسجلة على الأنشطة — منحنى التكلفة والقيمة المكتسبة = صفر. املأ التكلفة من الحاسبة.</div>');
    host.innerHTML = h.join('');
  }

  /* ---------- المستخلص والتدفق النقدي ---------- */
  function certInputs() {
    var g = function (id) { var e = document.getElementById(id); return e ? e.value : ''; };
    return { month: g('ctMonth'), retention_pct: g('ctRet'), advance_amount: g('ctAdv'),
      advance_recovery_pct: g('ctAdvPct'), deductions: g('ctDed'), vat_pct: g('ctVat'), term: g('ctTerm') };
  }
  function money(n) { return (n === null || n === undefined) ? '—' : Number(n).toLocaleString('en-US'); }
  function renderCert() {
    var host = document.getElementById('ctOut');
    if (!host) return;
    var codes = readActs().map(function (a) { return a.code; });
    var v = certInputs();
    var week = +(document.getElementById('pmWeeks') || {}).value || null;
    var c = root.SF_PM.certificate(P, codes, { retention_pct: v.retention_pct, advance_amount: v.advance_amount,
      advance_recovery_pct: v.advance_recovery_pct, deductions: v.deductions, vat_pct: v.vat_pct, upto_week: week });
    var store = certStore();
    if (v.month && c.due !== null) store[v.month] = { month: v.month, due: c.due, paid: (store[v.month] || {}).paid || null };
    saveCertStore(store);
    var cf = root.SF_PM.cashflow(P, Object.keys(store).sort().map(function (k) { return store[k]; }), v.term);
    var h = [];
    h.push('<div class="cert-kv"><span>قيمة الأعمال المنفذة</span><b>' + money(c.executed) + '</b></div>');
    h.push('<div class="cert-kv"><span>المحتجز</span><b>' + money(c.retention) + '</b></div>');
    h.push('<div class="cert-kv"><span>استرداد المقدمة</span><b>' + money(c.advance_recovery) + '</b></div>');
    h.push('<div class="cert-kv"><span>استقطاعات أخرى</span><b>' + money(c.deductions) + '</b></div>');
    h.push('<div class="cert-kv"><span>الصافي قبل الضريبة</span><b>' + money(c.net) + '</b></div>');
    h.push('<div class="cert-kv"><span>الضريبة</span><b>' + money(c.vat) + '</b></div>');
    h.push('<div class="cert-kv" style="font-size:13px"><span><b>المستحق</b></span><b>' + money(c.due) + '</b></div>');
    var both = c.rows.filter(function (r) { return r.cost !== null && r.pct !== null; }).length;
    var gap = c.total - both;
    var line1 = 'الحساب مبني على ' + both + (both === 1 ? ' نشاط مسجل' : ' نشاط مسجل') + ' (تكلفة وإنجاز)' +
      (gap > 0 ? ' · ' + gap + ' نشاط ناقص البيانات ومش داخل في الحساب.' : ' من أصل ' + c.total + '.');
    h.push('<div class="cert-warn">' + line1 + '</div>');
    var missTerms = [];
    if (!v.retention_pct) missTerms.push('نسبة المحتجز');
    if (!v.advance_amount) missTerms.push('الدفعة المقدمة');
    if (!v.advance_recovery_pct) missTerms.push('استرداد المقدمة');
    if (!v.deductions) missTerms.push('استقطاعات أخرى');
    if (!v.vat_pct) missTerms.push('ضريبة القيمة المضافة');
    if (!v.term) missTerms.push('مدة السداد');
    if (missTerms.length) h.push('<div class="cert-warn">شروط تعاقد لسه مش مدخلة: ' + missTerms.join('، ') + '.</div>');
    h.push('<h4 style="font-size:11.5px;margin:12px 0 4px;color:#0B3A5B">التدفق النقدي (من المستخلصات المسجلة)</h4>');
    if (!cf.rows.length) h.push('<div class="cert-warn">مفيش مستخلصات مسجلة — اكتب الشهر واحسب.</div>');
    else {
      h.push('<table><thead><tr><th>شهر المستخلص</th><th>المستحق</th><th>متوقع التحصيل</th><th>مدفوع</th><th>تراكمي</th></tr></thead><tbody>');
      cf.rows.forEach(function (r) {
        h.push('<tr><td>' + r.month + '</td><td>' + money(r.due) + '</td><td>' + (r.expected_month || '—') + '</td><td>' + money(r.paid) + '</td><td>' + money(r.cum) + '</td></tr>');
      });
      h.push('</tbody></table>');
      if (cf.note_ar) h.push('<div class="cert-warn">' + cf.note_ar + '</div>');
    }
    host.innerHTML = h.join('');
  }
  function certStore() {
    try { return JSON.parse(root.localStorage.getItem('sf-certs-v1') || '{}'); } catch (e) { return {}; }
  }
  function saveCertStore(o) { try { root.localStorage.setItem('sf-certs-v1', JSON.stringify(o)); } catch (e) {} }

  function init() {
    P = root.SF_PM.load();
    readActs();
    var ready = root.SF_PM.loadSuggest ? root.SF_PM.loadSuggest() : Promise.resolve(null);
    ready.then(function () { var m = document.getElementById('pmMsg'); if (m && !m.textContent) m.textContent = 'الاقتراحات جاهزة — اضغط «اقترح للكل».'; });
    var all = document.getElementById('pmSuggestAll');
    if (all) all.onclick = function () {
      var go = function () {
      var n = root.SF_PM.applySuggestions(P, readActs());
      root.SF_PM.save(P); renderTable(); recalc();
      var m = document.getElementById('pmMsg');
      if (m) m.textContent = n ? ('اتطبّق اقتراح على ' + n + ' نشاط. أي مدة كتبتها بنفسك ما اتغيّرتش.') : 'كل الأنشطة ليها مدة بالفعل.';
      };
      if (root.SF_PM.loadSuggest) root.SF_PM.loadSuggest().then(go); else go();
    };
    var btn = document.getElementById('pmCalc');
    if (btn) btn.onclick = function () { root.SF_PM.save(P); recalc(); };
    ['pmWeeks', 'pmAC'].forEach(function (id) {
      var i = document.getElementById(id);
      if (i) i.onchange = function () { renderRes(); };
    });
    renderTable(); recalc();
    if (root.SF_PRICES && root.SF_PRICES.policy && !root.SF_PRICES.policy()) {
      try { root.SF_PRICES.loadCountry('EG').then(function () { if (RES) renderRes(); }).catch(function () {}); } catch (e) {}
    }
    var cb = document.getElementById('ctCalc');
    if (cb) cb.onclick = function () { renderCert(); };
    if (document.getElementById('ctOut')) renderCert();
  }
  root.__SF_PM_UI = function () { init(); };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/pmui-en.js ==== */
/* شاشة إدارة المشروع: مدد وعلاقات الأنشطة + نتيجة المسار الحرج والمنحنى والقيمة المكتسبة */
(function (root) {
  'use strict';
  var ACTS = null, P = null, RES = null;

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function readActs() {
    if (ACTS) return ACTS;
    var tag = document.getElementById('calcData');
    if (tag && tag.textContent && tag.textContent.trim().length > 2) {
      try { ACTS = JSON.parse(tag.textContent).activities || []; } catch (e) { ACTS = []; }
    } else { ACTS = []; }
    return ACTS;
  }
  function badge(res) {
    var b = document.getElementById('pmBadge');
    if (!b) return;
    b.innerHTML = '';
    var cls = res.status === 'complete' ? 'ok' : (res.status === 'cycle' ? 'bad' : 'warn');
    var txt = res.status === 'complete'
      ? 'Fully calculated — ' + res.dated + ' activities with duration'
      : (res.status === 'cycle'
        ? 'There is a cycle in the dependencies — critical path not calculated'
        : 'Partial — ' + res.undated.length + ' activities without duration out of ' + res.total + ' (critical path incomplete)');
    var s = el('span', 'pm-badge ' + cls, txt);
    b.appendChild(s);
    if (res.status !== 'complete') {
      b.appendChild(el('span', 'pm-note', 'The numbers below are calculated from the selected activities only, and do not represent the whole project.'));
    }
  }
  var PM_PAGE = 25, pmShown = PM_PAGE;   /* الرسم على دفعات: أول ٤٠ صف والباقي بزر — نفس الأعمدة والترتيب */
  function renderTable() {
    var host = document.getElementById('pmTblBody');
    if (!host) return;
    var h = [];
    var _allActs = readActs();
    var _acts = _allActs.slice(0, pmShown);
    _acts.forEach(function (a) {
      var rec = (P.activities || {})[a.code] || {};
      var dur = (rec.dur === null || rec.dur === undefined) ? '' : rec.dur;
      var src = rec.dur_source === 'manual' ? 'Manual' : (rec.dur_source === 'suggested' ? 'Suggested' : 'Not set');
      var srcCls = rec.dur_source === 'manual' ? 'manual' : (rec.dur_source === 'suggested' ? 'sugg' : 'none');
      h.push('<tr data-code="' + a.code + '">' +
        '<td class="pm-code">' + a.code + '</td>' +
        '<td>' + a.ar + '<div class="pm-sub">' + a.field + ' · ' + a.unit + '</div></td>' +
        '<td><input type="number" min="1" step="1" class="pm-dur" data-dur="' + a.code + '" value="' + dur + '" placeholder="—"></td>' +
        '<td><span class="pm-src ' + srcCls + '">' + src + '</span></td>' +
        '<td><input type="text" class="pm-deps" data-deps="' + a.code + '" value="' + ((rec.deps || []).join(', ')) + '" placeholder="codes" dir="ltr"></td>' +
        '<td><button type="button" class="pm-sug" data-sug="' + a.code + '">Suggest</button></td>' +
        '</tr>');
    });
    host.innerHTML = h.join('');
    if (_allActs.length > pmShown) {
      var _tr = document.createElement('tr');
      _tr.className = 'pm-more-row';
      _tr.innerHTML = '<td colspan="6"><button type="button" class="pm-more">Show more (' + (_allActs.length - pmShown) + ')</button></td>';
      host.appendChild(_tr);
      _tr.querySelector('.pm-more').onclick = function () { pmShown += PM_PAGE; renderTable(); };
    }
    host.querySelectorAll('[data-dur]').forEach(function (inp) {
      inp.onchange = function () {
        var c = inp.getAttribute('data-dur');
        if (inp.value === '') { root.SF_PM.setDuration(P, c, null); }
        else root.SF_PM.setManualDuration(P, c, inp.value);
        root.SF_PM.save(P); recalc(); renderTable();
      };
    });
    host.querySelectorAll('[data-deps]').forEach(function (inp) {
      inp.onchange = function () {
        var c = inp.getAttribute('data-deps');
        root.SF_PM.setDeps(P, c, inp.value.split(/[,،\s]+/).filter(Boolean));
        root.SF_PM.save(P); recalc();
      };
    });
    host.querySelectorAll('[data-sug]').forEach(function (b) {
      b.onclick = function () {
        var c = b.getAttribute('data-sug');
        var a = readActs().filter(function (x) { return x.code === c; })[0];
        var s = root.SF_PM.suggestFor(a);
        if (!s) { alert('No suggestion for this activity — type the duration yourself.'); return; }
        var rec = root.SF_PM.act(P, c);
        rec.dur = s.days; rec.dur_source = 'suggested'; rec.dur_why = s.why; rec.dur_edited = false;
        root.SF_PM.save(P); recalc(); renderTable();
      };
    });
  }
  function recalc() {
    var codes = readActs().map(function (a) { return a.code; });
    RES = root.SF_PM.cpm(P, codes);
    badge(RES);
    renderRes();
  }
  function renderRes() {
    var host = document.getElementById('pmRes');
    if (!host || !RES) return;
    var s = root.SF_PM.sCurve(P, readActs().map(function (a) { return a.code; }));
    var w = +(document.getElementById('pmWeeks') || {}).value || 1;
    var ac = (document.getElementById('pmAC') || {}).value;
    var e = root.SF_PM.evm(P, readActs().map(function (a) { return a.code; }), w, ac);
    var h = [];
    h.push('<h3>Critical path</h3>');
    h.push('<div class="pm-kv"><span>Project span</span><b>' + (RES.horizon_days || 0) + ' days (' + (RES.weeks || 0) + ' weeks)</b></div>');
    h.push('<div class="pm-kv"><span>Activities computed</span><b>' + RES.dated + ' of ' + RES.total + '</b></div>');
    h.push('<div class="pm-kv"><span>On the critical path</span><b>' + RES.critical.length + '</b></div>');
    if (RES.undated.length) h.push('<div class="pm-warn">' + RES.undated.length + ' activities without duration: ' + RES.undated.slice(0, 8).join(', ') + (RES.undated.length > 8 ? ' …' : '') + '</div>');
    if (RES.cycles.length) h.push('<div class="pm-bad">Cycle: ' + RES.cycles[0] + '</div>');
    h.push('<h3>S-curve (planned)</h3><table class="pm-mini"><thead><tr><th>Week</th><th>Cumulative %</th><th>Cumulative cost</th></tr></thead><tbody>');
    (s.planned_pct_cum || []).slice(0, 12).forEach(function (v, i) {
      h.push('<tr><td>' + (i + 1) + '</td><td>' + v + '%</td><td>' + ((s.planned_cost_cum || [])[i] || 0).toLocaleString('en-US') + '</td></tr>');
    });
    h.push('</tbody></table>');
    h.push('<h3>Earned value</h3>');
    h.push('<div class="pm-kv"><span>PV planned</span><b>' + e.pv.toLocaleString('en-US') + '</b></div>');
    h.push('<div class="pm-kv"><span>EV earned</span><b>' + e.ev.toLocaleString('en-US') + '</b></div>');
    h.push('<div class="pm-kv"><span>AC actual</span><b>' + (e.ac === null ? '—' : e.ac.toLocaleString('en-US')) + '</b></div>');
    h.push('<div class="pm-kv"><span>SPI</span><b>' + (e.spi === undefined ? '—' : e.spi) + '</b></div>');
    h.push('<div class="pm-kv"><span>CPI</span><b>' + (e.cpi === undefined ? '—' : e.cpi) + '</b></div>');
    if (root.SF_IND) {
      var acv = (ac === '' || ac === null || ac === undefined) ? null : +ac;
      var cd = root.SF_IND.costDeviation(acv, (e.ev || null));
      /* الشريحة بالعربي جاية من SF_IND — في الإنجليزي بنبني نص إنجليزي بنفس اللون والأيقونة */
      var _chipEn = function (r) {
        if (!r || !r.level) return '<span class="ind ind-none">—</span>';
        var ic = r.level === 'green' ? '●' : (r.level === 'amber' ? '▲' : '▼');
        var tx = r.level === 'green' ? 'Safe' : (r.level === 'amber' ? 'Near the limit' : 'Below the limit');
        return '<span class="ind ind-' + r.level + '"><b>' + ic + '</b> ' + tx + '</span>';
      };
      h.push('<div class="pm-kv"><span>Cost variance (actual vs earned)</span><b>' + _chipEn(cd) + '</b></div>');
      h.push('<div style="font-size:10px;color:#7C8B9C;line-height:1.6;margin:-2px 0 6px">' + (cd.level ? '' : 'No actual cost recorded yet.') + '</div>');
    }
    if (e.partial) h.push('<div class="pm-warn">' + (e.note_ar || 'The result is partial.') + '</div>');
    if (!s.total_cost) h.push('<div class="pm-warn">No costs recorded on the activities — the cost curve and earned value are zero. Enter the cost in the calculator.</div>');
    host.innerHTML = h.join('');
  }

  /* ---------- المستخلص والتدفق النقدي ---------- */
  function certInputs() {
    var g = function (id) { var e = document.getElementById(id); return e ? e.value : ''; };
    return { month: g('ctMonth'), retention_pct: g('ctRet'), advance_amount: g('ctAdv'),
      advance_recovery_pct: g('ctAdvPct'), deductions: g('ctDed'), vat_pct: g('ctVat'), term: g('ctTerm') };
  }
  function money(n) { return (n === null || n === undefined) ? '—' : Number(n).toLocaleString('en-US'); }
  function renderCert() {
    var host = document.getElementById('ctOut');
    if (!host) return;
    var codes = readActs().map(function (a) { return a.code; });
    var v = certInputs();
    var week = +(document.getElementById('pmWeeks') || {}).value || null;
    var c = root.SF_PM.certificate(P, codes, { retention_pct: v.retention_pct, advance_amount: v.advance_amount,
      advance_recovery_pct: v.advance_recovery_pct, deductions: v.deductions, vat_pct: v.vat_pct, upto_week: week });
    var store = certStore();
    if (v.month && c.due !== null) store[v.month] = { month: v.month, due: c.due, paid: (store[v.month] || {}).paid || null };
    saveCertStore(store);
    var cf = root.SF_PM.cashflow(P, Object.keys(store).sort().map(function (k) { return store[k]; }), v.term);
    var h = [];
    h.push('<div class="cert-kv"><span>Value of work done</span><b>' + money(c.executed) + '</b></div>');
    h.push('<div class="cert-kv"><span>Retention</span><b>' + money(c.retention) + '</b></div>');
    h.push('<div class="cert-kv"><span>Advance recovery</span><b>' + money(c.advance_recovery) + '</b></div>');
    h.push('<div class="cert-kv"><span>Other deductions</span><b>' + money(c.deductions) + '</b></div>');
    h.push('<div class="cert-kv"><span>Net before tax</span><b>' + money(c.net) + '</b></div>');
    h.push('<div class="cert-kv"><span>Tax</span><b>' + money(c.vat) + '</b></div>');
    h.push('<div class="cert-kv" style="font-size:13px"><span><b>Due</b></span><b>' + money(c.due) + '</b></div>');
    var both = c.rows.filter(function (r) { return r.cost !== null && r.pct !== null; }).length;
    var gap = c.total - both;
    var line1 = 'The calculation is based on ' + both + (both === 1 ? ' recorded activities' : ' recorded activities') + ' (cost and progress)' +
      (gap > 0 ? ' · ' + gap + ' activities have missing data and are not included in the calculation.' : ' out of ' + c.total + '.');
    h.push('<div class="cert-warn">' + line1 + '</div>');
    var missTerms = [];
    if (!v.retention_pct) missTerms.push('Retention rate');
    if (!v.advance_amount) missTerms.push('Advance payment');
    if (!v.advance_recovery_pct) missTerms.push('Advance recovery');
    if (!v.deductions) missTerms.push('Other deductions');
    if (!v.vat_pct) missTerms.push('VAT');
    if (!v.term) missTerms.push('Payment term');
    if (missTerms.length) h.push('<div class="cert-warn">Contract terms not entered yet: ' + missTerms.join(', ') + '.</div>');
    h.push('<h4 style="font-size:11.5px;margin:12px 0 4px;color:#0B3A5B">Cash flow (from recorded certificates)</h4>');
    if (!cf.rows.length) h.push('<div class="cert-warn">No certificates recorded — enter the month and calculate.</div>');
    else {
      h.push('<table><thead><tr><th>Certificate month</th><th>Due</th><th>Expected collection</th><th>Paid</th><th>Cumulative</th></tr></thead><tbody>');
      cf.rows.forEach(function (r) {
        h.push('<tr><td>' + r.month + '</td><td>' + money(r.due) + '</td><td>' + (r.expected_month || '—') + '</td><td>' + money(r.paid) + '</td><td>' + money(r.cum) + '</td></tr>');
      });
      h.push('</tbody></table>');
      if (cf.note_ar) h.push('<div class="cert-warn">' + cf.note_ar + '</div>');
    }
    host.innerHTML = h.join('');
  }
  function certStore() {
    try { return JSON.parse(root.localStorage.getItem('sf-certs-v1') || '{}'); } catch (e) { return {}; }
  }
  function saveCertStore(o) { try { root.localStorage.setItem('sf-certs-v1', JSON.stringify(o)); } catch (e) {} }

  function init() {
    P = root.SF_PM.load();
    readActs();
    var ready = root.SF_PM.loadSuggest ? root.SF_PM.loadSuggest() : Promise.resolve(null);
    ready.then(function () { var m = document.getElementById('pmMsg'); if (m && !m.textContent) m.textContent = 'Suggestions are ready — press “Suggest for all”.'; });
    var all = document.getElementById('pmSuggestAll');
    if (all) all.onclick = function () {
      var go = function () {
      var n = root.SF_PM.applySuggestions(P, readActs());
      root.SF_PM.save(P); renderTable(); recalc();
      var m = document.getElementById('pmMsg');
      if (m) m.textContent = n ? ('Suggestion applied to ' + n + ' activities. Any duration you typed yourself was not changed.') : 'Every activity already has a duration.';
      };
      if (root.SF_PM.loadSuggest) root.SF_PM.loadSuggest().then(go); else go();
    };
    var btn = document.getElementById('pmCalc');
    if (btn) btn.onclick = function () { root.SF_PM.save(P); recalc(); };
    ['pmWeeks', 'pmAC'].forEach(function (id) {
      var i = document.getElementById(id);
      if (i) i.onchange = function () { renderRes(); };
    });
    renderTable(); recalc();
    if (root.SF_PRICES && root.SF_PRICES.policy && !root.SF_PRICES.policy()) {
      try { root.SF_PRICES.loadCountry('EG').then(function () { if (RES) renderRes(); }).catch(function () {}); } catch (e) {}
    }
    var cb = document.getElementById('ctCalc');
    if (cb) cb.onclick = function () { renderCert(); };
    if (document.getElementById('ctOut')) renderCert();
  }
  root.__SF_PM_UI_EN = function () { init(); };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/vendor-qrcode.js ==== */
(()=>{var Ue=Object.create;var Lt=Object.defineProperty;var qe=Object.getOwnPropertyDescriptor;var De=Object.getOwnPropertyNames;var Fe=Object.getPrototypeOf,ke=Object.prototype.hasOwnProperty;var g=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var ze=(n,t,e,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of De(t))!ke.call(n,o)&&o!==e&&Lt(n,o,{get:()=>t[o],enumerable:!(r=qe(t,o))||r.enumerable});return n};var Ve=(n,t,e)=>(e=n!=null?Ue(Fe(n)):{},ze(t||!n||!n.__esModule?Lt(e,"default",{value:n,enumerable:!0}):e,n));var xt=g((Dn,_t)=>{_t.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var T=g(P=>{var st,He=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];P.getSymbolSize=function(t){if(!t)throw new Error('"version" cannot be null or undefined');if(t<1||t>40)throw new Error('"version" should be in range from 1 to 40');return t*4+17};P.getSymbolTotalCodewords=function(t){return He[t]};P.getBCHDigit=function(n){let t=0;for(;n!==0;)t++,n>>>=1;return t};P.setToSJISFunction=function(t){if(typeof t!="function")throw new Error('"toSJISFunc" is not a valid function.');st=t};P.isKanjiModeEnabled=function(){return typeof st<"u"};P.toSJIS=function(t){return st(t)}});var j=g(m=>{m.L={bit:1};m.M={bit:0};m.Q={bit:3};m.H={bit:2};function Ke(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"l":case"low":return m.L;case"m":case"medium":return m.M;case"q":case"quartile":return m.Q;case"h":case"high":return m.H;default:throw new Error("Unknown EC Level: "+n)}}m.isValid=function(t){return t&&typeof t.bit<"u"&&t.bit>=0&&t.bit<4};m.from=function(t,e){if(m.isValid(t))return t;try{return Ke(t)}catch{return e}}});var Dt=g((zn,qt)=>{function Ut(){this.buffer=[],this.length=0}Ut.prototype={get:function(n){let t=Math.floor(n/8);return(this.buffer[t]>>>7-n%8&1)===1},put:function(n,t){for(let e=0;e<t;e++)this.putBit((n>>>t-e-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(n){let t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),n&&(this.buffer[t]|=128>>>this.length%8),this.length++}};qt.exports=Ut});var kt=g((Vn,Ft)=>{function k(n){if(!n||n<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=n,this.data=new Uint8Array(n*n),this.reservedBit=new Uint8Array(n*n)}k.prototype.set=function(n,t,e,r){let o=n*this.size+t;this.data[o]=e,r&&(this.reservedBit[o]=!0)};k.prototype.get=function(n,t){return this.data[n*this.size+t]};k.prototype.xor=function(n,t,e){this.data[n*this.size+t]^=e};k.prototype.isReserved=function(n,t){return this.reservedBit[n*this.size+t]};Ft.exports=k});var zt=g(G=>{var Je=T().getSymbolSize;G.getRowColCoords=function(t){if(t===1)return[];let e=Math.floor(t/7)+2,r=Je(t),o=r===145?26:Math.ceil((r-13)/(2*e-2))*2,i=[r-7];for(let s=1;s<e-1;s++)i[s]=i[s-1]-o;return i.push(6),i.reverse()};G.getPositions=function(t){let e=[],r=G.getRowColCoords(t),o=r.length;for(let i=0;i<o;i++)for(let s=0;s<o;s++)i===0&&s===0||i===0&&s===o-1||i===o-1&&s===0||e.push([r[i],r[s]]);return e}});var Kt=g(Ht=>{var Ye=T().getSymbolSize,Vt=7;Ht.getPositions=function(t){let e=Ye(t);return[[0,0],[e-Vt,0],[0,e-Vt]]}});var Jt=g(d=>{d.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var b={N1:3,N2:3,N3:40,N4:10};d.isValid=function(t){return t!=null&&t!==""&&!isNaN(t)&&t>=0&&t<=7};d.from=function(t){return d.isValid(t)?parseInt(t,10):void 0};d.getPenaltyN1=function(t){let e=t.size,r=0,o=0,i=0,s=null,u=null;for(let c=0;c<e;c++){o=i=0,s=u=null;for(let l=0;l<e;l++){let a=t.get(c,l);a===s?o++:(o>=5&&(r+=b.N1+(o-5)),s=a,o=1),a=t.get(l,c),a===u?i++:(i>=5&&(r+=b.N1+(i-5)),u=a,i=1)}o>=5&&(r+=b.N1+(o-5)),i>=5&&(r+=b.N1+(i-5))}return r};d.getPenaltyN2=function(t){let e=t.size,r=0;for(let o=0;o<e-1;o++)for(let i=0;i<e-1;i++){let s=t.get(o,i)+t.get(o,i+1)+t.get(o+1,i)+t.get(o+1,i+1);(s===4||s===0)&&r++}return r*b.N2};d.getPenaltyN3=function(t){let e=t.size,r=0,o=0,i=0;for(let s=0;s<e;s++){o=i=0;for(let u=0;u<e;u++)o=o<<1&2047|t.get(s,u),u>=10&&(o===1488||o===93)&&r++,i=i<<1&2047|t.get(u,s),u>=10&&(i===1488||i===93)&&r++}return r*b.N3};d.getPenaltyN4=function(t){let e=0,r=t.data.length;for(let i=0;i<r;i++)e+=t.data[i];return Math.abs(Math.ceil(e*100/r/5)-10)*b.N4};function Oe(n,t,e){switch(n){case d.Patterns.PATTERN000:return(t+e)%2===0;case d.Patterns.PATTERN001:return t%2===0;case d.Patterns.PATTERN010:return e%3===0;case d.Patterns.PATTERN011:return(t+e)%3===0;case d.Patterns.PATTERN100:return(Math.floor(t/2)+Math.floor(e/3))%2===0;case d.Patterns.PATTERN101:return t*e%2+t*e%3===0;case d.Patterns.PATTERN110:return(t*e%2+t*e%3)%2===0;case d.Patterns.PATTERN111:return(t*e%3+(t+e)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}}d.applyMask=function(t,e){let r=e.size;for(let o=0;o<r;o++)for(let i=0;i<r;i++)e.isReserved(i,o)||e.xor(i,o,Oe(t,i,o))};d.getBestMask=function(t,e){let r=Object.keys(d.Patterns).length,o=0,i=1/0;for(let s=0;s<r;s++){e(s),d.applyMask(s,t);let u=d.getPenaltyN1(t)+d.getPenaltyN2(t)+d.getPenaltyN3(t)+d.getPenaltyN4(t);d.applyMask(s,t),u<i&&(i=u,o=s)}return o}});var ct=g(ut=>{var N=j(),Q=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],$=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];ut.getBlocksCount=function(t,e){switch(e){case N.L:return Q[(t-1)*4+0];case N.M:return Q[(t-1)*4+1];case N.Q:return Q[(t-1)*4+2];case N.H:return Q[(t-1)*4+3];default:return}};ut.getTotalCodewordsCount=function(t,e){switch(e){case N.L:return $[(t-1)*4+0];case N.M:return $[(t-1)*4+1];case N.Q:return $[(t-1)*4+2];case N.H:return $[(t-1)*4+3];default:return}}});var Yt=g(Z=>{var z=new Uint8Array(512),W=new Uint8Array(256);(function(){let t=1;for(let e=0;e<255;e++)z[e]=t,W[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)z[e]=z[e-255]})();Z.log=function(t){if(t<1)throw new Error("log("+t+")");return W[t]};Z.exp=function(t){return z[t]};Z.mul=function(t,e){return t===0||e===0?0:z[W[t]+W[e]]}});var Ot=g(V=>{var lt=Yt();V.mul=function(t,e){let r=new Uint8Array(t.length+e.length-1);for(let o=0;o<t.length;o++)for(let i=0;i<e.length;i++)r[o+i]^=lt.mul(t[o],e[i]);return r};V.mod=function(t,e){let r=new Uint8Array(t);for(;r.length-e.length>=0;){let o=r[0];for(let s=0;s<e.length;s++)r[s]^=lt.mul(e[s],o);let i=0;for(;i<r.length&&r[i]===0;)i++;r=r.slice(i)}return r};V.generateECPolynomial=function(t){let e=new Uint8Array([1]);for(let r=0;r<t;r++)e=V.mul(e,new Uint8Array([1,lt.exp(r)]));return e}});var Qt=g((Gn,Gt)=>{var jt=Ot();function at(n){this.genPoly=void 0,this.degree=n,this.degree&&this.initialize(this.degree)}at.prototype.initialize=function(t){this.degree=t,this.genPoly=jt.generateECPolynomial(this.degree)};at.prototype.encode=function(t){if(!this.genPoly)throw new Error("Encoder not initialized");let e=new Uint8Array(t.length+this.degree);e.set(t);let r=jt.mod(e,this.genPoly),o=this.degree-r.length;if(o>0){let i=new Uint8Array(this.degree);return i.set(r,o),i}return r};Gt.exports=at});var ft=g($t=>{$t.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}});var gt=g(B=>{var Wt="[0-9]+",je="[A-Z $%*+\\-./:]+",H="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";H=H.replace(/u/g,"\\u");var Ge="(?:(?![A-Z0-9 $%*+\\-./:]|"+H+`)(?:.|[\r
]))+`;B.KANJI=new RegExp(H,"g");B.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");B.BYTE=new RegExp(Ge,"g");B.NUMERIC=new RegExp(Wt,"g");B.ALPHANUMERIC=new RegExp(je,"g");var Qe=new RegExp("^"+H+"$"),$e=new RegExp("^"+Wt+"$"),We=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");B.testKanji=function(t){return Qe.test(t)};B.testNumeric=function(t){return $e.test(t)};B.testAlphanumeric=function(t){return We.test(t)}});var M=g(p=>{var Ze=ft(),dt=gt();p.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};p.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};p.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};p.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};p.MIXED={bit:-1};p.getCharCountIndicator=function(t,e){if(!t.ccBits)throw new Error("Invalid mode: "+t);if(!Ze.isValid(e))throw new Error("Invalid version: "+e);return e>=1&&e<10?t.ccBits[0]:e<27?t.ccBits[1]:t.ccBits[2]};p.getBestModeForData=function(t){return dt.testNumeric(t)?p.NUMERIC:dt.testAlphanumeric(t)?p.ALPHANUMERIC:dt.testKanji(t)?p.KANJI:p.BYTE};p.toString=function(t){if(t&&t.id)return t.id;throw new Error("Invalid mode")};p.isValid=function(t){return t&&t.bit&&t.ccBits};function Xe(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"numeric":return p.NUMERIC;case"alphanumeric":return p.ALPHANUMERIC;case"kanji":return p.KANJI;case"byte":return p.BYTE;default:throw new Error("Unknown mode: "+n)}}p.from=function(t,e){if(p.isValid(t))return t;try{return Xe(t)}catch{return e}}});var ee=g(R=>{var X=T(),ve=ct(),Zt=j(),S=M(),ht=ft(),vt=7973,Xt=X.getBCHDigit(vt);function tn(n,t,e){for(let r=1;r<=40;r++)if(t<=R.getCapacity(r,e,n))return r}function te(n,t){return S.getCharCountIndicator(n,t)+4}function en(n,t){let e=0;return n.forEach(function(r){let o=te(r.mode,t);e+=o+r.getBitsLength()}),e}function nn(n,t){for(let e=1;e<=40;e++)if(en(n,e)<=R.getCapacity(e,t,S.MIXED))return e}R.from=function(t,e){return ht.isValid(t)?parseInt(t,10):e};R.getCapacity=function(t,e,r){if(!ht.isValid(t))throw new Error("Invalid QR Code version");typeof r>"u"&&(r=S.BYTE);let o=X.getSymbolTotalCodewords(t),i=ve.getTotalCodewordsCount(t,e),s=(o-i)*8;if(r===S.MIXED)return s;let u=s-te(r,t);switch(r){case S.NUMERIC:return Math.floor(u/10*3);case S.ALPHANUMERIC:return Math.floor(u/11*2);case S.KANJI:return Math.floor(u/13);case S.BYTE:default:return Math.floor(u/8)}};R.getBestVersionForData=function(t,e){let r,o=Zt.from(e,Zt.M);if(Array.isArray(t)){if(t.length>1)return nn(t,o);if(t.length===0)return 1;r=t[0]}else r=t;return tn(r.mode,r.getLength(),o)};R.getEncodedBits=function(t){if(!ht.isValid(t)||t<7)throw new Error("Invalid QR Code version");let e=t<<12;for(;X.getBCHDigit(e)-Xt>=0;)e^=vt<<X.getBCHDigit(e)-Xt;return t<<12|e}});var ie=g(oe=>{var pt=T(),re=1335,rn=21522,ne=pt.getBCHDigit(re);oe.getEncodedBits=function(t,e){let r=t.bit<<3|e,o=r<<10;for(;pt.getBCHDigit(o)-ne>=0;)o^=re<<pt.getBCHDigit(o)-ne;return(r<<10|o)^rn}});var ue=g((vn,se)=>{var on=M();function x(n){this.mode=on.NUMERIC,this.data=n.toString()}x.getBitsLength=function(t){return 10*Math.floor(t/3)+(t%3?t%3*3+1:0)};x.prototype.getLength=function(){return this.data.length};x.prototype.getBitsLength=function(){return x.getBitsLength(this.data.length)};x.prototype.write=function(t){let e,r,o;for(e=0;e+3<=this.data.length;e+=3)r=this.data.substr(e,3),o=parseInt(r,10),t.put(o,10);let i=this.data.length-e;i>0&&(r=this.data.substr(e),o=parseInt(r,10),t.put(o,i*3+1))};se.exports=x});var le=g((tr,ce)=>{var sn=M(),wt=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function U(n){this.mode=sn.ALPHANUMERIC,this.data=n}U.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)};U.prototype.getLength=function(){return this.data.length};U.prototype.getBitsLength=function(){return U.getBitsLength(this.data.length)};U.prototype.write=function(t){let e;for(e=0;e+2<=this.data.length;e+=2){let r=wt.indexOf(this.data[e])*45;r+=wt.indexOf(this.data[e+1]),t.put(r,11)}this.data.length%2&&t.put(wt.indexOf(this.data[e]),6)};ce.exports=U});var fe=g((er,ae)=>{var un=M();function q(n){this.mode=un.BYTE,typeof n=="string"?this.data=new TextEncoder().encode(n):this.data=new Uint8Array(n)}q.getBitsLength=function(t){return t*8};q.prototype.getLength=function(){return this.data.length};q.prototype.getBitsLength=function(){return q.getBitsLength(this.data.length)};q.prototype.write=function(n){for(let t=0,e=this.data.length;t<e;t++)n.put(this.data[t],8)};ae.exports=q});var de=g((nr,ge)=>{var cn=M(),ln=T();function D(n){this.mode=cn.KANJI,this.data=n}D.getBitsLength=function(t){return t*13};D.prototype.getLength=function(){return this.data.length};D.prototype.getBitsLength=function(){return D.getBitsLength(this.data.length)};D.prototype.write=function(n){let t;for(t=0;t<this.data.length;t++){let e=ln.toSJIS(this.data[t]);if(e>=33088&&e<=40956)e-=33088;else if(e>=57408&&e<=60351)e-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);e=(e>>>8&255)*192+(e&255),n.put(e,13)}};ge.exports=D});var he=g((rr,mt)=>{"use strict";var K={single_source_shortest_paths:function(n,t,e){var r={},o={};o[t]=0;var i=K.PriorityQueue.make();i.push(t,0);for(var s,u,c,l,a,w,h,y,A;!i.empty();){s=i.pop(),u=s.value,l=s.cost,a=n[u]||{};for(c in a)a.hasOwnProperty(c)&&(w=a[c],h=l+w,y=o[c],A=typeof o[c]>"u",(A||y>h)&&(o[c]=h,i.push(c,h),r[c]=u))}if(typeof e<"u"&&typeof o[e]>"u"){var I=["Could not find a path from ",t," to ",e,"."].join("");throw new Error(I)}return r},extract_shortest_path_from_predecessor_list:function(n,t){for(var e=[],r=t,o;r;)e.push(r),o=n[r],r=n[r];return e.reverse(),e},find_path:function(n,t,e){var r=K.single_source_shortest_paths(n,t,e);return K.extract_shortest_path_from_predecessor_list(r,e)},PriorityQueue:{make:function(n){var t=K.PriorityQueue,e={},r;n=n||{};for(r in t)t.hasOwnProperty(r)&&(e[r]=t[r]);return e.queue=[],e.sorter=n.sorter||t.default_sorter,e},default_sorter:function(n,t){return n.cost-t.cost},push:function(n,t){var e={value:n,cost:t};this.queue.push(e),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof mt<"u"&&(mt.exports=K)});var Ae=g(F=>{var f=M(),me=ue(),ye=le(),Ee=fe(),Ce=de(),J=gt(),v=T(),an=he();function pe(n){return unescape(encodeURIComponent(n)).length}function Y(n,t,e){let r=[],o;for(;(o=n.exec(e))!==null;)r.push({data:o[0],index:o.index,mode:t,length:o[0].length});return r}function Be(n){let t=Y(J.NUMERIC,f.NUMERIC,n),e=Y(J.ALPHANUMERIC,f.ALPHANUMERIC,n),r,o;return v.isKanjiModeEnabled()?(r=Y(J.BYTE,f.BYTE,n),o=Y(J.KANJI,f.KANJI,n)):(r=Y(J.BYTE_KANJI,f.BYTE,n),o=[]),t.concat(e,r,o).sort(function(s,u){return s.index-u.index}).map(function(s){return{data:s.data,mode:s.mode,length:s.length}})}function yt(n,t){switch(t){case f.NUMERIC:return me.getBitsLength(n);case f.ALPHANUMERIC:return ye.getBitsLength(n);case f.KANJI:return Ce.getBitsLength(n);case f.BYTE:return Ee.getBitsLength(n)}}function fn(n){return n.reduce(function(t,e){let r=t.length-1>=0?t[t.length-1]:null;return r&&r.mode===e.mode?(t[t.length-1].data+=e.data,t):(t.push(e),t)},[])}function gn(n){let t=[];for(let e=0;e<n.length;e++){let r=n[e];switch(r.mode){case f.NUMERIC:t.push([r,{data:r.data,mode:f.ALPHANUMERIC,length:r.length},{data:r.data,mode:f.BYTE,length:r.length}]);break;case f.ALPHANUMERIC:t.push([r,{data:r.data,mode:f.BYTE,length:r.length}]);break;case f.KANJI:t.push([r,{data:r.data,mode:f.BYTE,length:pe(r.data)}]);break;case f.BYTE:t.push([{data:r.data,mode:f.BYTE,length:pe(r.data)}])}}return t}function dn(n,t){let e={},r={start:{}},o=["start"];for(let i=0;i<n.length;i++){let s=n[i],u=[];for(let c=0;c<s.length;c++){let l=s[c],a=""+i+c;u.push(a),e[a]={node:l,lastCount:0},r[a]={};for(let w=0;w<o.length;w++){let h=o[w];e[h]&&e[h].node.mode===l.mode?(r[h][a]=yt(e[h].lastCount+l.length,l.mode)-yt(e[h].lastCount,l.mode),e[h].lastCount+=l.length):(e[h]&&(e[h].lastCount=l.length),r[h][a]=yt(l.length,l.mode)+4+f.getCharCountIndicator(l.mode,t))}}o=u}for(let i=0;i<o.length;i++)r[o[i]].end=0;return{map:r,table:e}}function we(n,t){let e,r=f.getBestModeForData(n);if(e=f.from(t,r),e!==f.BYTE&&e.bit<r.bit)throw new Error('"'+n+'" cannot be encoded with mode '+f.toString(e)+`.
 Suggested mode is: `+f.toString(r));switch(e===f.KANJI&&!v.isKanjiModeEnabled()&&(e=f.BYTE),e){case f.NUMERIC:return new me(n);case f.ALPHANUMERIC:return new ye(n);case f.KANJI:return new Ce(n);case f.BYTE:return new Ee(n)}}F.fromArray=function(t){return t.reduce(function(e,r){return typeof r=="string"?e.push(we(r,null)):r.data&&e.push(we(r.data,r.mode)),e},[])};F.fromString=function(t,e){let r=Be(t,v.isKanjiModeEnabled()),o=gn(r),i=dn(o,e),s=an.find_path(i.map,"start","end"),u=[];for(let c=1;c<s.length-1;c++)u.push(i.table[s[c]].node);return F.fromArray(fn(u))};F.rawSplit=function(t){return F.fromArray(Be(t,v.isKanjiModeEnabled()))}});var Te=g(Ie=>{var et=T(),Et=j(),hn=Dt(),pn=kt(),wn=zt(),mn=Kt(),At=Jt(),It=ct(),yn=Qt(),tt=ee(),En=ie(),Cn=M(),Ct=Ae();function Bn(n,t){let e=n.size,r=mn.getPositions(t);for(let o=0;o<r.length;o++){let i=r[o][0],s=r[o][1];for(let u=-1;u<=7;u++)if(!(i+u<=-1||e<=i+u))for(let c=-1;c<=7;c++)s+c<=-1||e<=s+c||(u>=0&&u<=6&&(c===0||c===6)||c>=0&&c<=6&&(u===0||u===6)||u>=2&&u<=4&&c>=2&&c<=4?n.set(i+u,s+c,!0,!0):n.set(i+u,s+c,!1,!0))}}function An(n){let t=n.size;for(let e=8;e<t-8;e++){let r=e%2===0;n.set(e,6,r,!0),n.set(6,e,r,!0)}}function In(n,t){let e=wn.getPositions(t);for(let r=0;r<e.length;r++){let o=e[r][0],i=e[r][1];for(let s=-2;s<=2;s++)for(let u=-2;u<=2;u++)s===-2||s===2||u===-2||u===2||s===0&&u===0?n.set(o+s,i+u,!0,!0):n.set(o+s,i+u,!1,!0)}}function Tn(n,t){let e=n.size,r=tt.getEncodedBits(t),o,i,s;for(let u=0;u<18;u++)o=Math.floor(u/3),i=u%3+e-8-3,s=(r>>u&1)===1,n.set(o,i,s,!0),n.set(i,o,s,!0)}function Bt(n,t,e){let r=n.size,o=En.getEncodedBits(t,e),i,s;for(i=0;i<15;i++)s=(o>>i&1)===1,i<6?n.set(i,8,s,!0):i<8?n.set(i+1,8,s,!0):n.set(r-15+i,8,s,!0),i<8?n.set(8,r-i-1,s,!0):i<9?n.set(8,15-i-1+1,s,!0):n.set(8,15-i-1,s,!0);n.set(r-8,8,1,!0)}function Nn(n,t){let e=n.size,r=-1,o=e-1,i=7,s=0;for(let u=e-1;u>0;u-=2)for(u===6&&u--;;){for(let c=0;c<2;c++)if(!n.isReserved(o,u-c)){let l=!1;s<t.length&&(l=(t[s]>>>i&1)===1),n.set(o,u-c,l),i--,i===-1&&(s++,i=7)}if(o+=r,o<0||e<=o){o-=r,r=-r;break}}}function Mn(n,t,e){let r=new hn;e.forEach(function(c){r.put(c.mode.bit,4),r.put(c.getLength(),Cn.getCharCountIndicator(c.mode,n)),c.write(r)});let o=et.getSymbolTotalCodewords(n),i=It.getTotalCodewordsCount(n,t),s=(o-i)*8;for(r.getLengthInBits()+4<=s&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);let u=(s-r.getLengthInBits())/8;for(let c=0;c<u;c++)r.put(c%2?17:236,8);return Sn(r,n,t)}function Sn(n,t,e){let r=et.getSymbolTotalCodewords(t),o=It.getTotalCodewordsCount(t,e),i=r-o,s=It.getBlocksCount(t,e),u=r%s,c=s-u,l=Math.floor(r/s),a=Math.floor(i/s),w=a+1,h=l-a,y=new yn(h),A=0,I=new Array(s),bt=new Array(s),rt=0,xe=new Uint8Array(n.buffer);for(let _=0;_<s;_++){let it=_<c?a:w;I[_]=xe.slice(A,A+it),bt[_]=y.encode(I[_]),A+=it,rt=Math.max(rt,it)}let ot=new Uint8Array(r),Rt=0,E,C;for(E=0;E<rt;E++)for(C=0;C<s;C++)E<I[C].length&&(ot[Rt++]=I[C][E]);for(E=0;E<h;E++)for(C=0;C<s;C++)ot[Rt++]=bt[C][E];return ot}function Pn(n,t,e,r){let o;if(Array.isArray(n))o=Ct.fromArray(n);else if(typeof n=="string"){let l=t;if(!l){let a=Ct.rawSplit(n);l=tt.getBestVersionForData(a,e)}o=Ct.fromString(n,l||40)}else throw new Error("Invalid data");let i=tt.getBestVersionForData(o,e);if(!i)throw new Error("The amount of data is too big to be stored in a QR Code");if(!t)t=i;else if(t<i)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+i+`.
`);let s=Mn(t,e,o),u=et.getSymbolSize(t),c=new pn(u);return Bn(c,t),An(c),In(c,t),Bt(c,e,0),t>=7&&Tn(c,t),Nn(c,s),isNaN(r)&&(r=At.getBestMask(c,Bt.bind(null,c,e))),At.applyMask(r,c),Bt(c,e,r),{modules:c,version:t,errorCorrectionLevel:e,maskPattern:r,segments:o}}Ie.create=function(t,e){if(typeof t>"u"||t==="")throw new Error("No input text");let r=Et.M,o,i;return typeof e<"u"&&(r=Et.from(e.errorCorrectionLevel,Et.M),o=tt.from(e.version),i=At.from(e.maskPattern),e.toSJISFunc&&et.setToSJISFunction(e.toSJISFunc)),Pn(t,o,r,i)}});var Tt=g(L=>{function Ne(n){if(typeof n=="number"&&(n=n.toString()),typeof n!="string")throw new Error("Color should be defined as hex string");let t=n.slice().replace("#","").split("");if(t.length<3||t.length===5||t.length>8)throw new Error("Invalid hex color: "+n);(t.length===3||t.length===4)&&(t=Array.prototype.concat.apply([],t.map(function(r){return[r,r]}))),t.length===6&&t.push("F","F");let e=parseInt(t.join(""),16);return{r:e>>24&255,g:e>>16&255,b:e>>8&255,a:e&255,hex:"#"+t.slice(0,6).join("")}}L.getOptions=function(t){t||(t={}),t.color||(t.color={});let e=typeof t.margin>"u"||t.margin===null||t.margin<0?4:t.margin,r=t.width&&t.width>=21?t.width:void 0,o=t.scale||4;return{width:r,scale:r?4:o,margin:e,color:{dark:Ne(t.color.dark||"#000000ff"),light:Ne(t.color.light||"#ffffffff")},type:t.type,rendererOpts:t.rendererOpts||{}}};L.getScale=function(t,e){return e.width&&e.width>=t+e.margin*2?e.width/(t+e.margin*2):e.scale};L.getImageWidth=function(t,e){let r=L.getScale(t,e);return Math.floor((t+e.margin*2)*r)};L.qrToImageData=function(t,e,r){let o=e.modules.size,i=e.modules.data,s=L.getScale(o,r),u=Math.floor((o+r.margin*2)*s),c=r.margin*s,l=[r.color.light,r.color.dark];for(let a=0;a<u;a++)for(let w=0;w<u;w++){let h=(a*u+w)*4,y=r.color.light;if(a>=c&&w>=c&&a<u-c&&w<u-c){let A=Math.floor((a-c)/s),I=Math.floor((w-c)/s);y=l[i[A*o+I]?1:0]}t[h++]=y.r,t[h++]=y.g,t[h++]=y.b,t[h]=y.a}}});var Me=g(nt=>{var Nt=Tt();function bn(n,t,e){n.clearRect(0,0,t.width,t.height),t.style||(t.style={}),t.height=e,t.width=e,t.style.height=e+"px",t.style.width=e+"px"}function Rn(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}nt.render=function(t,e,r){let o=r,i=e;typeof o>"u"&&(!e||!e.getContext)&&(o=e,e=void 0),e||(i=Rn()),o=Nt.getOptions(o);let s=Nt.getImageWidth(t.modules.size,o),u=i.getContext("2d"),c=u.createImageData(s,s);return Nt.qrToImageData(c.data,t,o),bn(u,i,s),u.putImageData(c,0,0),i};nt.renderToDataURL=function(t,e,r){let o=r;typeof o>"u"&&(!e||!e.getContext)&&(o=e,e=void 0),o||(o={});let i=nt.render(t,e,o),s=o.type||"image/png",u=o.rendererOpts||{};return i.toDataURL(s,u.quality)}});var be=g(Pe=>{var Ln=Tt();function Se(n,t){let e=n.a/255,r=t+'="'+n.hex+'"';return e<1?r+" "+t+'-opacity="'+e.toFixed(2).slice(1)+'"':r}function Mt(n,t,e){let r=n+t;return typeof e<"u"&&(r+=" "+e),r}function _n(n,t,e){let r="",o=0,i=!1,s=0;for(let u=0;u<n.length;u++){let c=Math.floor(u%t),l=Math.floor(u/t);!c&&!i&&(i=!0),n[u]?(s++,u>0&&c>0&&n[u-1]||(r+=i?Mt("M",c+e,.5+l+e):Mt("m",o,0),o=0,i=!1),c+1<t&&n[u+1]||(r+=Mt("h",s),s=0)):o++}return r}Pe.render=function(t,e,r){let o=Ln.getOptions(e),i=t.modules.size,s=t.modules.data,u=i+o.margin*2,c=o.color.light.a?"<path "+Se(o.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",l="<path "+Se(o.color.dark,"stroke")+' d="'+_n(s,i,o.margin)+'"/>',a='viewBox="0 0 '+u+" "+u+'"',h='<svg xmlns="http://www.w3.org/2000/svg" '+(o.width?'width="'+o.width+'" height="'+o.width+'" ':"")+a+' shape-rendering="crispEdges">'+c+l+`</svg>
`;return typeof r=="function"&&r(null,h),h}});var Le=g(O=>{var xn=xt(),St=Te(),Re=Me(),Un=be();function Pt(n,t,e,r,o){let i=[].slice.call(arguments,1),s=i.length,u=typeof i[s-1]=="function";if(!u&&!xn())throw new Error("Callback required as last argument");if(u){if(s<2)throw new Error("Too few arguments provided");s===2?(o=e,e=t,t=r=void 0):s===3&&(t.getContext&&typeof o>"u"?(o=r,r=void 0):(o=r,r=e,e=t,t=void 0))}else{if(s<1)throw new Error("Too few arguments provided");return s===1?(e=t,t=r=void 0):s===2&&!t.getContext&&(r=e,e=t,t=void 0),new Promise(function(c,l){try{let a=St.create(e,r);c(n(a,t,r))}catch(a){l(a)}})}try{let c=St.create(e,r);o(null,n(c,t,r))}catch(c){o(c)}}O.create=St.create;O.toCanvas=Pt.bind(null,Re.render);O.toDataURL=Pt.bind(null,Re.renderToDataURL);O.toString=Pt.bind(null,function(n,t,e){return Un.render(n,e)})});var _e=Ve(Le());window.SF_QR_LIB=_e.default;})();

;
/* ==== js/qr.js ==== */
/* QR — غلاف صغير فوق مكتبة qrcode (MIT) المضمّنة في vendor-qrcode.js.
   بيرسم SVG مباشرة من المصفوفة، بدون canvas وبدون إنترنت. */
(function (root) {
  'use strict';
  function matrix(text) {
    var lib = root.SF_QR_LIB;
    if (!lib || !lib.create) return null;
    var q = lib.create(text, { errorCorrectionLevel: 'M' });
    var n = q.modules.size, data = q.modules.data;
    var rows = [];
    for (var r = 0; r < n; r++) {
      var row = [];
      for (var c = 0; c < n; c++) row.push(data[r * n + c] ? 1 : 0);
      rows.push(row);
    }
    return { size: n, version: q.version, modules: rows };
  }
  function svg(text, px) {
    var q = matrix(text);
    if (!q) return null;
    var n = q.size, quiet = 4, total = n + quiet * 2, s = px || 168;
    var parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="' + s + '" height="' + s +
      '" viewBox="0 0 ' + total + ' ' + total + '" shape-rendering="crispEdges" role="img" aria-label="QR">',
      '<rect width="' + total + '" height="' + total + '" fill="#fff"/>'];
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      if (q.modules[r][c]) parts.push('<rect x="' + (c + quiet) + '" y="' + (r + quiet) + '" width="1" height="1" fill="#0B1B2C"/>');
    }
    parts.push('</svg>');
    return parts.join('');
  }
  root.SF_QR = { svg: svg, matrix: matrix };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/inspect.js ==== */
/* وضع التفتيش — يمشي المستند مستند قبل التفتيش، أوفلاين، خطوة واحدة في الشاشة.
   البيانات: docs.json (الفهرس) + docsHtml.json (HTML جاهز من البناء: {docs, notes}).
   التخزين: localStorage 'sf-inspect-v1' مفتاح كل مشروع باسمه. */
(function (root) {
  'use strict';
  var KEY = 'sf-inspect-v1';
  var st = { docs: [], list: [], i: 0, scopeKey: 'pid:init', lang: 'ar' };
  var HTMLDOCS = null, NOTEMAP = {};

  function load() { try { return migrate(JSON.parse(root.localStorage.getItem(KEY) || '{}')); } catch (e) { return {}; } }
  function save(o) { try { root.localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function data() { var o = load(); if (!o[st.scopeKey]) o[st.scopeKey] = {}; return o; }
  function rec(code) { var d = data(); return d[st.scopeKey][code] || null; }
  function setRec(code, patch) {
    var o = load();
    if (!o[st.scopeKey]) o[st.scopeKey] = {};
    var cur = o[st.scopeKey][code] || { status: null, reason: '', note: '', ref: '', at: null };
    Object.keys(patch).forEach(function (k) { cur[k] = patch[k]; });
    cur.at = new Date().toISOString();
    o[st.scopeKey][code] = cur;
    save(o);
  }
  function loadHtml(cb) {
    if (HTMLDOCS) { cb(HTMLDOCS); return; }
    try {
      (root.SF_PAYLOAD && root.SF_PAYLOAD.json ? root.SF_PAYLOAD.json('data/docsHtml.json', function () { return fetch('data/docsHtml.json').then(function (r) { return r.json(); }); }) : fetch('data/docsHtml.json').then(function (r) { return r.json(); })).then(function (j) {
        HTMLDOCS = (j && j.docs) || {};
        NOTEMAP = (j && j.notes) || {};
        cb(HTMLDOCS);
      }).catch(function () { HTMLDOCS = {}; cb(HTMLDOCS); });
    } catch (e) { HTMLDOCS = {}; cb(HTMLDOCS); }
  }
  function docs() {
    if (st.docs.length) return st.docs;
    try { st.docs = JSON.parse(document.getElementById('docsJson').textContent) || []; } catch (e) { st.docs = []; }
    return st.docs;
  }
  function labels() {
    try {
      var a = JSON.parse(document.getElementById('fieldsJson').textContent) || [];
      var o = {};
      var en = !!(root.SF_EN && root.SF_EN());
      a.forEach(function (f) { if (f && f.key) o[f.key] = (en ? (f.label_en || f.label) : f.label) || f.key; });
      return o;
    } catch (e) { return {}; }
  }
  function scopeCodes() {
    var all = docs().map(function (d) { return d.c; });
    try {
      var api = root.__sfScopeApi;
      var req = api && api.requiredCodes ? api.requiredCodes() : null;
      if (req && req.length) return req;
    } catch (e) {}
    return all;
  }
  /* اسم المشروع للعرض بس — مش مفتاح تخزين */
  function scopeName() {
    var n = '';
    try { n = (root.SF_PROJ && root.SF_PROJ.company && root.SF_PROJ.company().project_name) || ''; } catch (e) {}
    return n || ((root.SF_EN && root.SF_EN()) ? 'No project name' : 'بدون اسم مشروع');
  }
  /* مفتاح ثابت للمشروع: يتولد مرة واحدة ويفضل زي ما هو مهما اتغير الاسم أو اللغة */
  var PID_KEY = 'sf-proj-id';
  function projectId() {
    var id = '';
    try { id = root.localStorage.getItem(PID_KEY) || ''; } catch (e) {}
    if (!id) {
      id = 'p-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
      try { root.localStorage.setItem(PID_KEY, id); } catch (e) {}
    }
    return id;
  }
  function scopeKeyOf() { return 'pid:' + projectId(); }
  /* ترحيل: أي حالة قديمة متخزنة بالاسم تتحول للمفتاح الثابت أول مرة */
  function migrate(o) {
    var key = scopeKeyOf();
    if (o[key] && Object.keys(o[key]).length) return o;      // عنده بيانات بالمفتاح الجديد خلاص
    var legacy = Object.keys(o).filter(function (k) { return k.indexOf('pid:') !== 0; });
    if (!legacy.length) return o;
    // أول مفتاح قديم فيه بيانات فعلية
    for (var i = 0; i < legacy.length; i++) {
      var bucket = o[legacy[i]] || {};
      if (Object.keys(bucket).length) {
        o[key] = bucket;
        delete o[legacy[i]];
        save(o);
        break;
      }
    }
    return o;
  }
  function byCode(c) {
    var a = docs();
    for (var i = 0; i < a.length; i++) if (a[i].c === c) return a[i];
    return { c: c, t: '', f: '', k: [], x: '' };
  }

  /* القايمة: مستندات النطاق + مذكرة المجلد قبل أول مستند في كل مجلد */
  function buildList() {
    var codes = scopeCodes(), out = [], lastF = null, seen = {};
    codes.forEach(function (c) {
      var d = byCode(c);
      if (d.f !== lastF) {
        if (d.f && !seen[d.f]) { out.push({ k: 'note', f: d.f }); seen[d.f] = 1; }
        lastF = d.f;
      }
      out.push({ k: 'doc', c: c });
    });
    return out;
  }
  function docCount() { return st.list.filter(function (x) { return x.k === 'doc'; }).length; }
  function counts() {
    var d = data()[st.scopeKey] || {};
    var c = { have: 0, missing: 0, na: 0, none: 0 };
    st.list.forEach(function (it) {
      if (it.k !== 'doc') return;
      var r = d[it.c];
      var s = r && r.status;
      if (s === 'have') c.have++; else if (s === 'missing') c.missing++; else if (s === 'na') c.na++; else c.none++;
    });
    c.total = docCount();
    c.done = c.have + c.missing + c.na;
    c.denom = c.total - c.na;
    c.ready = c.denom > 0 ? Math.round(c.have / c.denom * 100) : 0;
    return c;
  }

  /* ---------- الرسم ---------- */
  function head() {
    var c = counts();
    /* كل مستند في المكتبة لازم يبان في العدّاد: اللي بره نطاق المشروع بيتقال صريح */
    var outN = docs().length - c.total;
    var pct = c.total ? Math.round(c.done / c.total * 100) : 0;   // المستندات بس — المذكرات مش داخلة
    return '<div class="insp-top">' +
      '<div class="insp-prog"><div class="insp-bar" style="width:' + pct + '%"></div></div>' +
      '<div class="insp-counts"><b>' + c.done + ' من ' + c.total + '</b> · موجود ' + c.have + ' · ناقص ' + c.missing + ' · مش مطلوب ' + c.na + (c.none ? ' · لسه ' + c.none : '') +
      (outN ? ' · خارج نطاق المشروع ' + outN : '') +
      ' · <button type="button" id="inspCompare" class="insp-link">مقارنة نسختين</button></div>' +
      '</div>';
  }

  function noteCard(it) {
    var h = [];
    h.push('<div class="insp-card insp-note-card">');
    h.push('<div class="insp-step">خطوة ' + (st.i + 1) + ' من ' + st.list.length + ' · مذكرة مجلد</div>');
    h.push('<div class="insp-code">مذكرة</div>');
    h.push('<div class="insp-title">' + it.f + '</div>');
    h.push('<div class="insp-meta">ملاحظة المجلد — مش مستند، ومش داخلة في العدّ ولا في الجاهزية.</div>');
    h.push('<button type="button" id="inspOpen" class="insp-open">اقرأ مذكرة المجلد</button>');
    h.push('<div class="insp-doc" id="inspDoc" hidden></div>');
    h.push('<div class="insp-nav"><button type="button" id="inspPrev"' + (st.i === 0 ? ' disabled' : '') + '>السابق</button>' +
      '<button type="button" id="inspNext">التالي</button></div>');
    h.push('</div>');
    return h.join('');
  }

  /* اسم المجلد جاي من الأرشيف عربي+إنجليزي («00-ضبط-الحزمة-Archive-Control»).
     في الواجهة العربية بنعرض الجزء العربي بس، والباقي بيفضل في التلميح. */
  function folderName(f) {
    var name = String(f || '').trim();
    if (!name) return 'بدون مجلد';
    var m = name.match(/^(.*[\u0600-\u06FF])(?:[-_\s]+[A-Za-z].*)$/);
    var cut = m ? m[1].trim() : '';
    return cut || name;
  }
  /* نصوص المستندات بقت في ملف منفصل بيتحمّل عند الحاجة بس (الفهرس لوحده في data.js) */
  var XCACHE = null, XLOAD = null;
  function docText(code, cb) {
    if (XCACHE) return cb(XCACHE[code] || '');
    if (!XLOAD) {
      XLOAD = fetch('data/docs-x.json').then(function (r) { return r.ok ? r.json() : {}; })
        .then(function (j) { XCACHE = j || {}; return XCACHE; })
        .catch(function () { XCACHE = {}; return XCACHE; });
    }
    XLOAD.then(function (m) { cb(m[code] || ''); });
  }
  function card() {
    var it = st.list[st.i];
    if (!it) return '<div class="insp-card"><div class="insp-title">مفيش مستندات في النطاق ده.</div></div>';
    if (it.k === 'note') return noteCard(it);
    var code = it.c;
    var d = byCode(code), r = rec(code) || {};
    var lm = labels();
    var fields = (d.k || []).map(function (k) { return lm[k] || k; });
    var h = [];
    h.push('<div class="insp-card">');
    h.push('<div class="insp-step">خطوة ' + (st.i + 1) + ' من ' + st.list.length + '</div>');
    h.push('<div class="insp-code">' + d.c + '</div>');
    h.push('<div class="insp-title">' + (d.t || '') + '</div>');
    /* بيانات المستند: سطر لكل حقل — مش ملزوقة بفواصل */
    h.push('<div class="insp-meta">' +
      '<div class="insp-row"><span class="insp-lbl">المجلد</span><span>' + folderName(d.f) + '</span></div>' +
      (fields.length
        ? '<div class="insp-row"><span class="insp-lbl">حقول مطلوبة</span><span>' + fields.join(' · ') + '</span></div>'
        : '<div class="insp-row"><span class="insp-lbl">حقول مطلوبة</span><span>مفيش</span></div>') +
      '</div>');
    h.push('<div class="insp-btns">' +
      '<button type="button" data-st="have" class="insp-b have' + (r.status === 'have' ? ' on' : '') + '">● موجود</button>' +
      '<button type="button" data-st="missing" class="insp-b missing' + (r.status === 'missing' ? ' on' : '') + '">▼ ناقص</button>' +
      '<button type="button" data-st="na" class="insp-b na' + (r.status === 'na' ? ' on' : '') + '">— مش مطلوب</button>' +
      '</div>');
    h.push('<div class="insp-reason" id="inspReasonBox"' + (r.status === 'na' ? '' : ' hidden') + '>' +
      '<label>سبب إن المستند مش مطلوب (لازم يتكتب)<input id="inspReason" value="' + String(r.reason || '').replace(/"/g, '&quot;') + '" placeholder="مثال: المشروع مفيش فيه أعمال لحام"></label>' +
      '<div class="insp-err" id="inspErr" hidden>اكتب السبب الأول — «مش مطلوب» من غير سبب مش مقبولة.</div></div>');
    h.push('<button type="button" id="inspOpen" class="insp-open">افتح المستند</button>');
    h.push('<div class="insp-doc" id="inspDoc" hidden></div>');
    h.push('<label class="insp-f">ملاحظة<input id="inspNote" value="' + String(r.note || '').replace(/"/g, '&quot;') + '" placeholder="اختياري"></label>');
    h.push('<label class="insp-f">مرجع / صورة<input id="inspRef" value="' + String(r.ref || '').replace(/"/g, '&quot;') + '" placeholder="رقم صورة أو مرجع"></label>');
    h.push('<div class="insp-nav">' +
      '<button type="button" id="inspPrev"' + (st.i === 0 ? ' disabled' : '') + '>السابق</button>' +
      '<button type="button" id="inspNext">' + (st.i >= st.list.length - 1 ? 'الملخص' : 'التالي') + '</button>' +
      '</div>');
    h.push('</div>');
    return h.join('');
  }

  function summary() {
    var c = counts();
    var d = data()[st.scopeKey] || {};
    var miss = st.list.filter(function (x) { return x.k === 'doc' && (!d[x.c] || d[x.c].status === 'missing' || !d[x.c].status); });
    var h = [];
    h.push('<div class="insp-sum">');
    h.push('<h3>ملخص التفتيش</h3>');
    h.push('<div class="insp-sum-grid">' +
      '<div><b>' + c.have + '</b><span>موجود</span></div>' +
      '<div><b>' + c.missing + '</b><span>ناقص</span></div>' +
      '<div><b>' + c.na + '</b><span>مش مطلوب</span></div>' +
      '<div><b>' + c.ready + '%</b><span>جاهزية التفتيش</span></div>' +
      '</div>');
    h.push('<div class="insp-note">جاهزية التفتيش = الموجود ÷ (الإجمالي − مش مطلوب) = ' + c.have + ' ÷ ' + c.denom + '. المستندات اللي لسه مااتقيمتش بتتحسب ناقصة في القايمة المطبوعة. مذكرات المجلدات مش داخلة في العدّ.</div>');
    h.push('<button type="button" id="inspExport" class="insp-open">تصدير قايمة النواقص (مرتبة بالمجلد)</button>');
    h.push('<div class="insp-note">النواقص (ناقص + لسه مااتقيمش): ' + miss.length + ' مستند.</div>');
    h.push('</div>');
    return h.join('');
  }

  function paint() {
    var host = document.getElementById('inspRoot');
    if (!host) return;
    host.innerHTML = head() + card() + (st.i >= st.list.length - 1 ? summary() : '');
    bind();
  }

  function goto(i) {
    st.i = Math.max(0, Math.min(st.list.length - 1, i));
    paint();
    try { root.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { root.scrollTo(0, 0); }
  }

  function openDoc(code, sectionId) {
    var box = document.getElementById('inspDoc');
    if (!box) return;
    var d = code ? byCode(code) : null;
    var title = code ? (code + ' — ' + (d.t || '')) : ('مذكرة مجلد — ' + (st.list[st.i] || {}).f);
    box.innerHTML = '<div class="insp-doc-h">' + title + '</div><div class="docview" id="inspDocBody">جارٍ التحضير…</div>';
    box.hidden = false;
    loadHtml(function (map) {
      var body = document.getElementById('inspDocBody');
      if (!body) return;
      var html;
      if (code && !map[code]) {
        body.innerHTML = '<pre>جارٍ تحميل النص…</pre>';
        return docText(code, function (t) {
          body.innerHTML = '<pre>' + String(t || 'مفيش نص محفوظ للمستند ده.').replace(/</g, '&lt;') + '</pre>';
          decorateQR(body, code);
        });
      }
      if (code) html = map[code];
      else html = NOTEMAP[(st.list[st.i] || {}).f] || '<p>مفيش مذكرة محفوظة للمجلد ده.</p>';
      body.innerHTML = html;
      decorateQR(body, code);
      if (sectionId) {
        var t = document.getElementById(sectionId);
        if (t) { t.scrollIntoView({ block: 'start' }); t.classList.add('insp-hit'); }
      }
    });
  }

  function deepLink(code, sec) {
    var base = root.location.origin + root.location.pathname;
    return base + '#doc=' + encodeURIComponent(code) + (sec ? '&s=' + sec : '');
  }

  function qrToken(code, sec) { return 'SF1|' + code + '|' + (sec || ''); }
  function parseToken(txt) {
    var m = /^SF1\|([A-Za-z0-9\-]+)\|([A-Za-z0-9]*)$/.exec(String(txt || '').trim());
    return m ? { code: m[1], sec: m[2] || null } : null;
  }
  function qrFor(code, sec, px) {
    if (!root.SF_QR) return null;
    return root.SF_QR.svg(qrToken(code, sec), px || 64);
  }
  function decorateQR(body, code) {
    if (!root.SF_QR || !code) return;
    var heads = body.querySelectorAll('h2[id], h3[id]');
    var bar = document.createElement('div');
    bar.className = 'qr-bar';
    bar.innerHTML = '<button type="button" class="qr-all">أكواد الطباعة لكل البنود</button>' +
      '<button type="button" class="qr-scan">امسح كود</button>' +
      '<span>الكود ٦٤ بكسل بيتقرا بالكاميرا ويفتح البند</span>';
    var sc = bar.querySelector('.qr-scan');
    if (sc) sc.onclick = function () { scan(); };
    if (heads.length) body.insertBefore(bar, body.firstChild);
    var allOn = false;
    bar.querySelector('.qr-all').onclick = function () {
      allOn = !allOn;
      Array.prototype.forEach.call(heads, function (h) {
        var has = h.nextElementSibling && h.nextElementSibling.classList && h.nextElementSibling.classList.contains('qr-inline');
        var inside = h.querySelector('.qr-inline');
        if (allOn && !inside) {
          var sp = document.createElement('span');
          sp.className = 'qr-inline';
          sp.innerHTML = qrFor(code, h.id, 64) || '';
          h.appendChild(sp);
        } else if (!allOn && inside) {
          inside.parentNode.removeChild(inside);
        }
      });
      bar.classList.toggle('on', allOn);
    };
    Array.prototype.forEach.call(heads, function (h) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qr-btn';
      btn.textContent = 'QR';
      btn.title = 'كود البند — يفتح المستند على البند ده';
      btn.onclick = function () {
        var inside = h.querySelector('.qr-inline');
        if (inside) { inside.parentNode.removeChild(inside); return; }
        var sp = document.createElement('span');
        sp.className = 'qr-inline';
        sp.innerHTML = qrFor(code, h.id, 64) || '';
        h.appendChild(sp);
      };
      h.appendChild(btn);
    });
  }

  function scan() {
    if (!root.BarcodeDetector) { alert('المتصفح ده مش بيدعم قراءة الأكواد بالكاميرا. افتح الرابط أو استخدم كود المستند.'); return; }
    var box = document.getElementById('inspScan');
    if (!box) {
      box = document.createElement('div');
      box.id = 'inspScan';
      box.className = 'qr-scanbox';
      box.innerHTML = '<div class="qr-scanh">وجّه الكاميرا ناحية الكود <button type="button" class="qr-scanx">إغلاق</button></div>' +
        '<video id="inspScanVideo" playsinline muted></video><div class="qr-scanm" id="inspScanMsg">جارٍ تشغيل الكاميرا…</div>';
      document.getElementById('inspDoc').appendChild(box);
      box.querySelector('.qr-scanx').onclick = function () {
        if (box._stream) box._stream.getTracks().forEach(function (t) { t.stop(); });
        box.remove();
      };
    }
    var video = document.getElementById('inspScanVideo'), msg = document.getElementById('inspScanMsg');
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (stream) {
      box._stream = stream;
      video.srcObject = stream; video.play();
      msg.textContent = 'الكاميرا شغالة — قرّب الكود.';
      var det = new root.BarcodeDetector({ formats: ['qr_code'] });
      var stop = false;
      function tick() {
        if (stop || !box.isConnected) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
        det.detect(video).then(function (codes) {
          if (codes && codes.length) {
            var t = parseToken(codes[0].rawValue);
            if (t) { stop = true; stream.getTracks().forEach(function (x) { x.stop(); }); box.remove(); openAt(t.code, t.sec); return; }
            msg.textContent = 'الكود مش بتاع البرنامج.';
          }
          setTimeout(tick, 350);
        }).catch(function () { setTimeout(tick, 600); });
      }
      tick();
    }).catch(function () { msg.textContent = 'مش قادر أفتح الكاميرا — لازم إذن الكاميرا.'; });
  }

  function openFromHash() {
    var h = String(root.location.hash || '');
    if (!h || h.indexOf('doc=') < 0) return false;
    var m = /doc=([^&]+)/.exec(h), s = /s=([A-Za-z0-9]+)/.exec(h);
    if (!m) return false;
    var code = decodeURIComponent(m[1]);
    if (root.__sfMount) root.__sfMount('inspect', root.__SF_LANG || 'ar');
    setTimeout(function () { openAt(code, s ? s[1] : null); }, 260);
    return true;
  }

  function bind() {
    var it = st.list[st.i] || {};
    var code = it.k === 'doc' ? it.c : null;
    document.querySelectorAll('.insp-b').forEach(function (b) {
      b.onclick = function () {
        var s = b.getAttribute('data-st');
        if (s === 'na') {
          var box = document.getElementById('inspReasonBox');
          var inp = document.getElementById('inspReason');
          var existing = (rec(code) || {}).reason || '';
          if (!existing) { box.hidden = false; inp.focus(); return; }
          setRec(code, { status: 'na', reason: inp.value.trim() || existing });
          if (st.i < st.list.length - 1) goto(st.i + 1); else paint();
          return;
        }
        setRec(code, { status: s, reason: (rec(code) || {}).reason || '' });
        if (st.i < st.list.length - 1) goto(st.i + 1); else paint();
      };
    });
    var reason = document.getElementById('inspReason');
    if (reason) {
      reason.onchange = reason.oninput = function () {
        var v = reason.value.trim();
        var btn = document.querySelector('.insp-b[data-st="na"]');
        if (v) { setRec(code, { status: 'na', reason: v }); var er = document.getElementById('inspErr'); if (er) er.hidden = true; if (btn) btn.classList.add('on'); }
        else { if (btn) btn.classList.remove('on'); }
      };
    }
    var note = document.getElementById('inspNote'), ref = document.getElementById('inspRef');
    if (note) note.onchange = function () { setRec(code, { note: note.value }); };
    if (ref) ref.onchange = function () { setRec(code, { ref: ref.value }); };
    var op = document.getElementById('inspOpen');
    if (op) op.onclick = function () {
      var box = document.getElementById('inspDoc');
      if (!box.hidden) { box.hidden = true; return; }
      openDoc(code, null);
    };
    var pv = document.getElementById('inspPrev'), nx = document.getElementById('inspNext');
    if (pv) pv.onclick = function () { goto(st.i - 1); };
    if (nx) nx.onclick = function () { goto(st.i + 1); };
    var cmp = document.getElementById('inspCompare');
    if (cmp) cmp.onclick = function () { if (root.__sfMount) root.__sfMount('compare', st.lang); };
    var ex = document.getElementById('inspExport');
    if (ex) ex.onclick = exportList;
  }

  function exportList() {
    var d = data()[st.scopeKey] || {};
    var rows = st.list.filter(function (x) { return x.k === 'doc'; }).map(function (x) {
      var doc = byCode(x.c), r = d[x.c] || {};
      var s = r.status === 'have' ? 'موجود' : (r.status === 'na' ? 'مش مطلوب' : 'ناقص');
      return { f: doc.f || '', c: doc.c, t: doc.t || '', s: s, reason: r.reason || '' };
    }).filter(function (x) { return x.s !== 'موجود'; });
    rows.sort(function (a, b) { return a.f.localeCompare(b.f, 'ar') || a.c.localeCompare(b.c); });
    var c = counts();
    var lines = ['قايمة النواقص — ' + scopeName() + ' — ' + new Date().toLocaleDateString('ar-EG'),
      'موجود ' + c.have + ' · ناقص ' + c.missing + ' · مش مطلوب ' + c.na + ' · جاهزية ' + c.ready + '%', ''];
    var lastF = null;
    rows.forEach(function (x) {
      if (x.f !== lastF) { lines.push(''); lines.push('== ' + (x.f || 'بدون مجلد') + ' =='); lastF = x.f; }
      lines.push(x.c + ' | ' + x.t + ' | ' + x.s + (x.reason ? ' — السبب: ' + x.reason : ''));
    });
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'قايمة-النواقص-' + scopeName().replace(/\s+/g, '-') + '.txt';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  function init(lang) {
    st.lang = lang || 'ar';
    st.scopeKey = scopeKeyOf();
    st.list = buildList();
    var d = data()[st.scopeKey] || {};
    st.i = 0;
    for (var i = 0; i < st.list.length; i++) {
      var it = st.list[i];
      if (it.k !== 'doc') continue;
      if (!d[it.c] || !d[it.c].status) { st.i = i; break; }
    }
    paint();
  }

  /* واجهة لفتح مستند من شاشة تانية (اسأل بالعربي) على بند معيّن */
  function openAt(code, sectionId) {
    var idx = -1;
    for (var i = 0; i < st.list.length; i++) if (st.list[i].k === 'doc' && st.list[i].c === code) { idx = i; break; }
    if (idx >= 0) { st.i = idx; paint(); }
    openDoc(code, sectionId);
  }

  /* بوابة التصدير: حزمة ناقصة ماتتصدّرش */
  function gate() {
    st.scopeKey = scopeKeyOf();          // مفتاح ثابت للمشروع — الاسم مش مفتاح
    var d = data()[st.scopeKey] || {};
    var list = buildList().filter(function (x) { return x.k === 'doc'; });
    var missing = [], unassessed = [];
    list.forEach(function (x) {
      var r = d[x.c];
      if (!r || !r.status) unassessed.push(x.c);
      else if (r.status === 'missing') missing.push(x.c);
    });
    return { ok: missing.length === 0 && unassessed.length === 0, missing: missing, unassessed: unassessed, total: list.length };
  }

  root.SF_INSPECT = {
    gate: gate,
    init: init, counts: counts, openAt: openAt, fromHash: openFromHash, deepLink: deepLink,
    reset: function () { var o = load(); delete o[st.scopeKey]; save(o); init(st.lang); }
  };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/inspect-en.js ==== */
/* وضع التفتيش — يمشي المستند مستند قبل التفتيش, أوفلاين, خطوة واحدة في الشاشة.
   البيانات: docs.json (الفهرس) + docsHtml.json (HTML جاهز of البناء: {docs, notes}).
   التخزين: localStorage 'sf-inspect-v1' مفتاح كل مشروع باسمه. */
(function (root) {
  'use strict';
  var KEY = 'sf-inspect-v1';
  var st = { docs: [], list: [], i: 0, scopeKey: 'pid:init', lang: 'ar' };
  var HTMLDOCS = null, NOTEMAP = {};

  function load() { try { return migrate(JSON.parse(root.localStorage.getItem(KEY) || '{}')); } catch (e) { return {}; } }
  function save(o) { try { root.localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function data() { var o = load(); if (!o[st.scopeKey]) o[st.scopeKey] = {}; return o; }
  function rec(code) { var d = data(); return d[st.scopeKey][code] || null; }
  function setRec(code, patch) {
    var o = load();
    if (!o[st.scopeKey]) o[st.scopeKey] = {};
    var cur = o[st.scopeKey][code] || { status: null, reason: '', note: '', ref: '', at: null };
    Object.keys(patch).forEach(function (k) { cur[k] = patch[k]; });
    cur.at = new Date().toISOString();
    o[st.scopeKey][code] = cur;
    save(o);
  }
  function loadHtml(cb) {
    if (HTMLDOCS) { cb(HTMLDOCS); return; }
    try {
      (root.SF_PAYLOAD && root.SF_PAYLOAD.json ? root.SF_PAYLOAD.json('data/docsHtml.json', function () { return fetch('data/docsHtml.json').then(function (r) { return r.json(); }); }) : fetch('data/docsHtml.json').then(function (r) { return r.json(); })).then(function (j) {
        HTMLDOCS = (j && j.docs) || {};
        NOTEMAP = (j && j.notes) || {};
        cb(HTMLDOCS);
      }).catch(function () { HTMLDOCS = {}; cb(HTMLDOCS); });
    } catch (e) { HTMLDOCS = {}; cb(HTMLDOCS); }
  }
  function docs() {
    if (st.docs.length) return st.docs;
    try { st.docs = JSON.parse(document.getElementById('docsJson').textContent) || []; } catch (e) { st.docs = []; }
    return st.docs;
  }
  function labels() {
    try {
      var a = JSON.parse(document.getElementById('fieldsJson').textContent) || [];
      var o = {};
      a.forEach(function (f) { if (f && f.key) o[f.key] = f.label_en || f.label || f.key; });
      return o;
    } catch (e) { return {}; }
  }
  function scopeCodes() {
    var all = docs().map(function (d) { return d.c; });
    try {
      var api = root.__sfScopeApi;
      var req = api && api.requiredCodes ? api.requiredCodes() : null;
      if (req && req.length) return req;
    } catch (e) {}
    return all;
  }
  /* اسم المشروع للعرض بس — مش مفتاح تخزين */
  function scopeName() {
    var n = '';
    try { n = (root.SF_PROJ && root.SF_PROJ.company && root.SF_PROJ.company().project_name) || ''; } catch (e) {}
    return n || 'No project name';
  }
  /* مفتاح ثابت للمشروع: يتولد مرة واحدة ويفضل زي ما هو مهما اتغير الاسم أو اللغة */
  var PID_KEY = 'sf-proj-id';
  function projectId() {
    var id = '';
    try { id = root.localStorage.getItem(PID_KEY) || ''; } catch (e) {}
    if (!id) {
      id = 'p-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
      try { root.localStorage.setItem(PID_KEY, id); } catch (e) {}
    }
    return id;
  }
  function scopeKeyOf() { return 'pid:' + projectId(); }
  /* ترحيل: أي حالة قديمة متخزنة بالاسم تتحول للمفتاح الثابت أول مرة */
  function migrate(o) {
    var key = scopeKeyOf();
    if (o[key] && Object.keys(o[key]).length) return o;      // عنده بيانات بالمفتاح الجديد خلاص
    var legacy = Object.keys(o).filter(function (k) { return k.indexOf('pid:') !== 0; });
    if (!legacy.length) return o;
    // أول مفتاح قديم فيه بيانات فعلية
    for (var i = 0; i < legacy.length; i++) {
      var bucket = o[legacy[i]] || {};
      if (Object.keys(bucket).length) {
        o[key] = bucket;
        delete o[legacy[i]];
        save(o);
        break;
      }
    }
    return o;
  }
  function byCode(c) {
    var a = docs();
    for (var i = 0; i < a.length; i++) if (a[i].c === c) return a[i];
    return { c: c, t: '', f: '', k: [], x: '' };
  }

  /* القايمة: مستندات النطاق + مذكرة Folder قبل أول مستند في كل مجلد */
  function buildList() {
    var codes = scopeCodes(), out = [], lastF = null, seen = {};
    codes.forEach(function (c) {
      var d = byCode(c);
      if (d.f !== lastF) {
        if (d.f && !seen[d.f]) { out.push({ k: 'note', f: d.f }); seen[d.f] = 1; }
        lastF = d.f;
      }
      out.push({ k: 'doc', c: c });
    });
    return out;
  }
  function docCount() { return st.list.filter(function (x) { return x.k === 'doc'; }).length; }
  function counts() {
    var d = data()[st.scopeKey] || {};
    var c = { have: 0, missing: 0, na: 0, none: 0 };
    st.list.forEach(function (it) {
      if (it.k !== 'doc') return;
      var r = d[it.c];
      var s = r && r.status;
      if (s === 'have') c.have++; else if (s === 'missing') c.missing++; else if (s === 'na') c.na++; else c.none++;
    });
    c.total = docCount();
    c.done = c.have + c.missing + c.na;
    c.denom = c.total - c.na;
    c.ready = c.denom > 0 ? Math.round(c.have / c.denom * 100) : 0;
    return c;
  }

  /* ---------- الرسم ---------- */
  function head() {
    var c = counts();
    /* كل مستند في المكتبة لازم يبان في العدّاد: اللي بره نطاق المشروع بيتقال صريح */
    var outN = docs().length - c.total;
    var pct = c.total ? Math.round(c.done / c.total * 100) : 0;   // المستندات بس — المذكرات مش داخلة
    return '<div class="insp-top">' +
      '<div class="insp-prog"><div class="insp-bar" style="width:' + pct + '%"></div></div>' +
      '<div class="insp-counts"><b>' + c.done + ' of ' + c.total + '</b> · present ' + c.have + ' · missing ' + c.missing + ' · not required ' + c.na + (c.none ? ' · still ' + c.none : '') +
      (outN ? ' · outside project scope ' + outN : '') +
      ' · <button type="button" id="inspCompare" class="insp-link">Compare two versions</button></div>' +
      '</div>';
  }

  function noteCard(it) {
    var h = [];
    h.push('<div class="insp-card insp-note-card">');
    h.push('<div class="insp-step">Step ' + (st.i + 1) + ' of ' + st.list.length + ' · folder note</div>');
    h.push('<div class="insp-code">Folder note</div>');
    h.push('<div class="insp-title">' + it.f + '</div>');
    h.push('<div class="insp-meta">Folder note — not a document, and it counts toward neither the total nor readiness.</div>');
    h.push('<button type="button" id="inspOpen" class="insp-open">Read the folder note</button>');
    h.push('<div class="insp-doc" id="inspDoc" hidden></div>');
    h.push('<div class="insp-nav"><button type="button" id="inspPrev"' + (st.i === 0 ? ' disabled' : '') + '>Previous</button>' +
      '<button type="button" id="inspNext">Next</button></div>');
    h.push('</div>');
    return h.join('');
  }

  /* نصوص المستندات بقت في ملف منفصل بيتحمّل عند الحاجة بس (الفهرس لوحده في data.js) */
  var XCACHE = null, XLOAD = null;
  function docText(code, cb) {
    if (XCACHE) return cb(XCACHE[code] || '');
    if (!XLOAD) {
      XLOAD = fetch('data/docs-x.json').then(function (r) { return r.ok ? r.json() : {}; })
        .then(function (j) { XCACHE = j || {}; return XCACHE; })
        .catch(function () { XCACHE = {}; return XCACHE; });
    }
    XLOAD.then(function (m) { cb(m[code] || ''); });
  }
  function card() {
    var it = st.list[st.i];
    if (!it) return '<div class="insp-card"><div class="insp-title">No documents in this scope.</div></div>';
    if (it.k === 'note') return noteCard(it);
    var code = it.c;
    var d = byCode(code), r = rec(code) || {};
    var lm = labels();
    var fields = (d.k || []).map(function (k) { return lm[k] || k; });
    var h = [];
    h.push('<div class="insp-card">');
    h.push('<div class="insp-step">Step ' + (st.i + 1) + ' of ' + st.list.length + '</div>');
    h.push('<div class="insp-code">' + d.c + '</div>');
    h.push('<div class="insp-title">' + (d.t || '') + '</div>');
    /* بيانات المستند: سطر لكل حقل — مش ملزوقة بفواصل */
    h.push('<div class="insp-meta">' +
      '<div class="insp-row"><span class="insp-lbl">Folder</span><span>' + (d.f || 'No folder') + '</span></div>' +
      (fields.length
        ? '<div class="insp-row"><span class="insp-lbl">Required fields</span><span>' + fields.join(' · ') + '</span></div>'
        : '<div class="insp-row"><span class="insp-lbl">Required fields</span><span>None</span></div>') +
      '</div>');
    h.push('<div class="insp-btns">' +
      '<button type="button" data-st="have" class="insp-b have' + (r.status === 'have' ? ' on' : '') + '">● Present</button>' +
      '<button type="button" data-st="missing" class="insp-b missing' + (r.status === 'missing' ? ' on' : '') + '">▼ Missing</button>' +
      '<button type="button" data-st="na" class="insp-b na' + (r.status === 'na' ? ' on' : '') + '">— Not required</button>' +
      '</div>');
    h.push('<div class="insp-reason" id="inspReasonBox"' + (r.status === 'na' ? '' : ' hidden') + '>' +
      '<label>Reason the document is not required (must be filled in)<input id="inspReason" value="' + String(r.reason || '').replace(/"/g, '&quot;') + '" placeholder="Example: the project has no welding work"></label>' +
      '<div class="insp-err" id="inspErr" hidden>Write the reason first — a document marked not required without a reason is not accepted.</div></div>');
    h.push('<button type="button" id="inspOpen" class="insp-open">Open the document</button>');
    h.push('<div class="insp-doc" id="inspDoc" hidden></div>');
    h.push('<label class="insp-f">Note<input id="inspNote" value="' + String(r.note || '').replace(/"/g, '&quot;') + '" placeholder="optional"></label>');
    h.push('<label class="insp-f">Reference / photo<input id="inspRef" value="' + String(r.ref || '').replace(/"/g, '&quot;') + '" placeholder="Photo or reference number"></label>');
    h.push('<div class="insp-nav">' +
      '<button type="button" id="inspPrev"' + (st.i === 0 ? ' disabled' : '') + '>Previous</button>' +
      '<button type="button" id="inspNext">' + (st.i >= st.list.length - 1 ? 'Summary' : 'Next') + '</button>' +
      '</div>');
    h.push('</div>');
    return h.join('');
  }

  function summary() {
    var c = counts();
    var d = data()[st.scopeKey] || {};
    var miss = st.list.filter(function (x) { return x.k === 'doc' && (!d[x.c] || d[x.c].status === 'missing' || !d[x.c].status); });
    var h = [];
    h.push('<div class="insp-sum">');
    h.push('<h3>Inspection summary</h3>');
    h.push('<div class="insp-sum-grid">' +
      '<div><b>' + c.have + '</b><span>Present</span></div>' +
      '<div><b>' + c.missing + '</b><span>Missing</span></div>' +
      '<div><b>' + c.na + '</b><span>Not required</span></div>' +
      '<div><b>' + c.ready + '%</b><span>Inspection readiness</span></div>' +
      '</div>');
    h.push('<div class="insp-note">Inspection readiness = present ÷ (total − not required) = ' + c.have + ' ÷ ' + c.denom + '. Documents not yet assessed count as missing in the printed list. Folder notes are not included in the count.</div>');
    h.push('<button type="button" id="inspExport" class="insp-open">Export the missing list (sorted by folder)</button>');
    h.push('<div class="insp-note">Missing (missing + not yet assessed): ' + miss.length + ' documents.</div>');
    h.push('</div>');
    return h.join('');
  }

  function paint() {
    var host = document.getElementById('inspRoot');
    if (!host) return;
    host.innerHTML = head() + card() + (st.i >= st.list.length - 1 ? summary() : '');
    bind();
  }

  function goto(i) {
    st.i = Math.max(0, Math.min(st.list.length - 1, i));
    paint();
    try { root.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { root.scrollTo(0, 0); }
  }

  function openDoc(code, sectionId) {
    var box = document.getElementById('inspDoc');
    if (!box) return;
    var d = code ? byCode(code) : null;
    var title = code ? (code + ' — ' + (d.t || '')) : ('Folder note — ' + (st.list[st.i] || {}).f);
    box.innerHTML = '<div class="insp-doc-h">' + title + '</div><div class="docview" id="inspDocBody">Preparing…</div>';
    box.hidden = false;
    loadHtml(function (map) {
      var body = document.getElementById('inspDocBody');
      if (!body) return;
      var html;
      if (code && !map[code]) {
        body.innerHTML = '<pre>Loading the text…</pre>';
        return docText(code, function (t) {
          body.innerHTML = '<pre>' + String(t || 'No saved text for this document.').replace(/</g, '&lt;') + '</pre>';
          decorateQR(body, code);
        });
      }
      if (code) html = map[code];
      else html = NOTEMAP[(st.list[st.i] || {}).f] || '<p>No note saved for this folder.</p>';
      body.innerHTML = html;
      decorateQR(body, code);
      if (sectionId) {
        var t = document.getElementById(sectionId);
        if (t) { t.scrollIntoView({ block: 'start' }); t.classList.add('insp-hit'); }
      }
    });
  }

  function deepLink(code, sec) {
    var base = root.location.origin + root.location.pathname;
    return base + '#doc=' + encodeURIComponent(code) + (sec ? '&s=' + sec : '');
  }

  function qrToken(code, sec) { return 'SF1|' + code + '|' + (sec || ''); }
  function parseToken(txt) {
    var m = /^SF1\|([A-Za-z0-9\-]+)\|([A-Za-z0-9]*)$/.exec(String(txt || '').trim());
    return m ? { code: m[1], sec: m[2] || null } : null;
  }
  function qrFor(code, sec, px) {
    if (!root.SF_QR) return null;
    return root.SF_QR.svg(qrToken(code, sec), px || 64);
  }
  function decorateQR(body, code) {
    if (!root.SF_QR || !code) return;
    var heads = body.querySelectorAll('h2[id], h3[id]');
    var bar = document.createElement('div');
    bar.className = 'qr-bar';
    bar.innerHTML = '<button type="button" class="qr-all">Print codes for all items</button>' +
      '<button type="button" class="qr-scan">Scan a code</button>' +
      '<span>The 64 px code scans with the camera and opens the section</span>';
    var sc = bar.querySelector('.qr-scan');
    if (sc) sc.onclick = function () { scan(); };
    if (heads.length) body.insertBefore(bar, body.firstChild);
    var allOn = false;
    bar.querySelector('.qr-all').onclick = function () {
      allOn = !allOn;
      Array.prototype.forEach.call(heads, function (h) {
        var has = h.nextElementSibling && h.nextElementSibling.classList && h.nextElementSibling.classList.contains('qr-inline');
        var inside = h.querySelector('.qr-inline');
        if (allOn && !inside) {
          var sp = document.createElement('span');
          sp.className = 'qr-inline';
          sp.innerHTML = qrFor(code, h.id, 64) || '';
          h.appendChild(sp);
        } else if (!allOn && inside) {
          inside.parentNode.removeChild(inside);
        }
      });
      bar.classList.toggle('on', allOn);
    };
    Array.prototype.forEach.call(heads, function (h) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qr-btn';
      btn.textContent = 'QR';
      btn.title = 'Section code — opens the document at this section';
      btn.onclick = function () {
        var inside = h.querySelector('.qr-inline');
        if (inside) { inside.parentNode.removeChild(inside); return; }
        var sp = document.createElement('span');
        sp.className = 'qr-inline';
        sp.innerHTML = qrFor(code, h.id, 64) || '';
        h.appendChild(sp);
      };
      h.appendChild(btn);
    });
  }

  function scan() {
    if (!root.BarcodeDetector) { alert('This browser does not support scanning codes with the camera. Open the link or use the document code.'); return; }
    var box = document.getElementById('inspScan');
    if (!box) {
      box = document.createElement('div');
      box.id = 'inspScan';
      box.className = 'qr-scanbox';
      box.innerHTML = '<div class="qr-scanh">Point the camera at the code <button type="button" class="qr-scanx">Close</button></div>' +
        '<video id="inspScanVideo" playsinline muted></video><div class="qr-scanm" id="inspScanMsg">Starting the camera…</div>';
      document.getElementById('inspDoc').appendChild(box);
      box.querySelector('.qr-scanx').onclick = function () {
        if (box._stream) box._stream.getTracks().forEach(function (t) { t.stop(); });
        box.remove();
      };
    }
    var video = document.getElementById('inspScanVideo'), msg = document.getElementById('inspScanMsg');
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (stream) {
      box._stream = stream;
      video.srcObject = stream; video.play();
      msg.textContent = 'Camera is on — move closer to the code.';
      var det = new root.BarcodeDetector({ formats: ['qr_code'] });
      var stop = false;
      function tick() {
        if (stop || !box.isConnected) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
        det.detect(video).then(function (codes) {
          if (codes && codes.length) {
            var t = parseToken(codes[0].rawValue);
            if (t) { stop = true; stream.getTracks().forEach(function (x) { x.stop(); }); box.remove(); openAt(t.code, t.sec); return; }
            msg.textContent = 'This code is not from the program.';
          }
          setTimeout(tick, 350);
        }).catch(function () { setTimeout(tick, 600); });
      }
      tick();
    }).catch(function () { msg.textContent = 'Unable to open the camera — camera permission is required.'; });
  }

  function openFromHash() {
    var h = String(root.location.hash || '');
    if (!h || h.indexOf('doc=') < 0) return false;
    var m = /doc=([^&]+)/.exec(h), s = /s=([A-Za-z0-9]+)/.exec(h);
    if (!m) return false;
    var code = decodeURIComponent(m[1]);
    if (root.__sfMount) root.__sfMount('inspect', root.__SF_LANG || 'ar');
    setTimeout(function () { openAt(code, s ? s[1] : null); }, 260);
    return true;
  }

  function bind() {
    var it = st.list[st.i] || {};
    var code = it.k === 'doc' ? it.c : null;
    document.querySelectorAll('.insp-b').forEach(function (b) {
      b.onclick = function () {
        var s = b.getAttribute('data-st');
        if (s === 'na') {
          var box = document.getElementById('inspReasonBox');
          var inp = document.getElementById('inspReason');
          var existing = (rec(code) || {}).reason || '';
          if (!existing) { box.hidden = false; inp.focus(); return; }
          setRec(code, { status: 'na', reason: inp.value.trim() || existing });
          if (st.i < st.list.length - 1) goto(st.i + 1); else paint();
          return;
        }
        setRec(code, { status: s, reason: (rec(code) || {}).reason || '' });
        if (st.i < st.list.length - 1) goto(st.i + 1); else paint();
      };
    });
    var reason = document.getElementById('inspReason');
    if (reason) {
      reason.onchange = reason.oninput = function () {
        var v = reason.value.trim();
        var btn = document.querySelector('.insp-b[data-st="na"]');
        if (v) { setRec(code, { status: 'na', reason: v }); var er = document.getElementById('inspErr'); if (er) er.hidden = true; if (btn) btn.classList.add('on'); }
        else { if (btn) btn.classList.remove('on'); }
      };
    }
    var note = document.getElementById('inspNote'), ref = document.getElementById('inspRef');
    if (note) note.onchange = function () { setRec(code, { note: note.value }); };
    if (ref) ref.onchange = function () { setRec(code, { ref: ref.value }); };
    var op = document.getElementById('inspOpen');
    if (op) op.onclick = function () {
      var box = document.getElementById('inspDoc');
      if (!box.hidden) { box.hidden = true; return; }
      openDoc(code, null);
    };
    var pv = document.getElementById('inspPrev'), nx = document.getElementById('inspNext');
    if (pv) pv.onclick = function () { goto(st.i - 1); };
    if (nx) nx.onclick = function () { goto(st.i + 1); };
    var cmp = document.getElementById('inspCompare');
    if (cmp) cmp.onclick = function () { if (root.__sfMount) root.__sfMount('compare', st.lang); };
    var ex = document.getElementById('inspExport');
    if (ex) ex.onclick = exportList;
  }

  function exportList() {
    var d = data()[st.scopeKey] || {};
    var rows = st.list.filter(function (x) { return x.k === 'doc'; }).map(function (x) {
      var doc = byCode(x.c), r = d[x.c] || {};
      var s = r.status === 'have' ? 'Present' : (r.status === 'na' ? 'Not required' : 'Missing');
      return { f: doc.f || '', c: doc.c, t: doc.t || '', s: s, reason: r.reason || '' };
    }).filter(function (x) { return x.s !== 'Present'; });
    rows.sort(function (a, b) { return a.f.localeCompare(b.f, 'ar') || a.c.localeCompare(b.c); });
    var c = counts();
    var lines = ['Shortage list — ' + scopeName() + ' — ' + new Date().toLocaleDateString('ar-EG'),
      'Present ' + c.have + ' · missing ' + c.missing + ' · not required ' + c.na + ' · readiness ' + c.ready + '%', ''];
    var lastF = null;
    rows.forEach(function (x) {
      if (x.f !== lastF) { lines.push(''); lines.push('== ' + (x.f || 'No folder') + ' =='); lastF = x.f; }
      lines.push(x.c + ' | ' + x.t + ' | ' + x.s + (x.reason ? ' — reason: ' + x.reason : ''));
    });
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'shortage-list-' + scopeName().replace(/\s+/g, '-') + '.txt';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  function init(lang) {
    st.lang = lang || 'ar';
    st.scopeKey = scopeKeyOf();
    st.list = buildList();
    var d = data()[st.scopeKey] || {};
    st.i = 0;
    for (var i = 0; i < st.list.length; i++) {
      var it = st.list[i];
      if (it.k !== 'doc') continue;
      if (!d[it.c] || !d[it.c].status) { st.i = i; break; }
    }
    paint();
  }

  /* واجهة لفتح مستند of شاشة تانية (اسأل بالعربي) على بند معيّن */
  function openAt(code, sectionId) {
    var idx = -1;
    for (var i = 0; i < st.list.length; i++) if (st.list[i].k === 'doc' && st.list[i].c === code) { idx = i; break; }
    if (idx >= 0) { st.i = idx; paint(); }
    openDoc(code, sectionId);
  }

  /* بوابة التصدير: حزمة Missingة ماتتصدّرش */
  function gate() {
    st.scopeKey = scopeKeyOf();          // مفتاح ثابت للمشروع — الاسم مش مفتاح
    var d = data()[st.scopeKey] || {};
    var list = buildList().filter(function (x) { return x.k === 'doc'; });
    var missing = [], unassessed = [];
    list.forEach(function (x) {
      var r = d[x.c];
      if (!r || !r.status) unassessed.push(x.c);
      else if (r.status === 'missing') missing.push(x.c);
    });
    return { ok: missing.length === 0 && unassessed.length === 0, missing: missing, unassessed: unassessed, total: list.length };
  }

  root.SF_INSPECT_EN = {
    gate: gate,
    init: init, counts: counts, openAt: openAt, fromHash: openFromHash, deepLink: deepLink,
    reset: function () { var o = load(); delete o[st.scopeKey]; save(o); init(st.lang); }
  };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/i18n.js ==== */
/* طبقة اللغة: النص الإنجليزي للموديولات اللي بتتبني بالجافاسكربت.
   الشاشات المترجمة بالكامل: ملف السلامة (قالب إنجليزي) · مكسب المشروع · اسأل.
   أي شاشة مش مترجمة بالكامل بتختفي من التبويبات وهي على الإنجليزية. */
(function () {
  var root = typeof window !== 'undefined' ? window : this;
  root.SF_LANG = function () {
    try { return (localStorage.getItem('sf-lang') || 'ar') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
  };
  root.SF_EN = function () { return root.SF_LANG() === 'en'; };
  /* نص من اختيار: بتاخد العربي والإنجليزي وبترجع حسب اللغة الحالية */
  root.SF_T2 = function (ar, en) { return root.SF_EN() ? en : ar; };
  var D = {
    'اكتب كلمة أو سؤال — مش أقل من كلمتين.': 'Type a word or a question — at least two words.',
    'فهرس البحث مش موجود على الجهاز ده.': 'The search index is not on this device.',
    'افتح المستند عند البند': 'Open the document at this section',
    'المقدمة': 'Introduction'
  };
  /* وحدات القياس: الوحدة جاية من المكتبة عربي — في الوضع الإنجليزي بتتعرض بالإنجليزي */
  var UNITS = { 'طن': 'ton', 'كجم': 'kg', 'م2': 'm²', 'م٢': 'm²', 'م3': 'm³', 'م٣': 'm³', 'متر': 'm',
    'متر طولي': 'lin. m', 'متر مسطح': 'm²', 'متر مكعب': 'm³', 'قطعة': 'piece', 'عدد': 'unit',
    'يوم': 'day', 'ساعة': 'hour', 'لتر': 'litre', 'لفة': 'roll', 'شكارة': 'bag', 'مقطوعية': 'lump sum' };
  /* وحدات قاعدة الأسعار مكتوبة بالإنجليزي (tonne · cubic_metre…) — في العربي بتتعرض عربي */
  var UNITS_AR = { tonne: 'طن', 'kg': 'كجم', cubic_metre: 'م³', linear_metre: 'متر طولي', litre: 'لتر',
    thousand_pieces: 'ألف قطعة', roll_100m: 'لفة ١٠٠ م', bag_50kg: 'شكارة ٥٠ كجم', gallon_3_75l: 'جالون ٣٫٧٥ لتر',
    gallon_us: 'جالون أمريكي', piece: 'قطعة', dmt: 'طن متري جاف', barrel: 'برميل', day: 'يوم' };
  root.SF_UNIT = function (u) {
    var k = String(u == null ? '' : u).trim();
    if (root.SF_EN()) return Object.prototype.hasOwnProperty.call(UNITS, k) ? UNITS[k] : k;
    return Object.prototype.hasOwnProperty.call(UNITS_AR, k) ? UNITS_AR[k] : k;
  };
  root.SF_T = function (ar) {
    if (!root.SF_EN()) return ar;
    return Object.prototype.hasOwnProperty.call(D, ar) ? D[ar] : ar;
  };
})();

;
/* ==== js/ask.js ==== */
/* اسأل بالعربي — بحث أوفلاين في بنود المستندات.
   المصدر: data/ask.json (بنود مقسومة وقت البناء من نفس المستندات: كود + عنوان + معرّف البند + نص).
   القاعدة: مفيش إجابة من غير مصدر — كل نتيجة معاها المستند والبند، ولو مفيش تطابق البرنامج يقول «مش موجود». */
(function (root) {
  'use strict';
  var SECS = null, IDX = null, DF = null, N = 0, loading = false, ready = [];

  var STOP = ('في من على عن الى إلى مع او أو ثم قد ما لا هل هو هي هذا هذه ذلك تلك التي الذي الذين كان كانت يكون تكون ' +
    'كل بعض غير بين عند لكن حتى إذا اذا أنه انه أنها انها فيه فيها منه منها به بها له لها وهو وهي كمان برضه ' +
    'ايه إيه يعني عايز عاوز ممكن لازم').split(/\s+/);

  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')      // تشكيل وتطويل
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[^\u0621-\u064Aa-zA-Z0-9]+/g, ' ')
      .toLowerCase()
      .trim()
      /* شيل السوابق: وال، بال، كال، فال، لل، ال — عشان «للموقع» و«الموقع» و«موقع» يتطابقوا */
      .split(' ')
      .map(function (w) {
        return w.replace(/^(وال|بال|كال|فال|لل|ال)/, '');
      })
      .join(' ')
      .trim();
  }
  function tokens(s) {
    var out = [], seen = {};
    norm(s).split(/\s+/).forEach(function (t) {
      if (!t || t.length < 2) return;
      if (STOP.indexOf(t) >= 0) return;
      if (seen[t]) return;
      seen[t] = 1;
      out.push(t);
      // جذع بسيط: نشيل «ال» و«و»/«ب»/«ل» البادئة لو الكلمة طويلة
      if (t.length > 3 && t.indexOf('ال') === 0) { var b = t.slice(2); if (!seen[b]) { seen[b] = 1; out.push(b); } }
    });
    return out;
  }

  function buildIndex() {
    IDX = {}; DF = {}; N = SECS.length;
    for (var i = 0; i < SECS.length; i++) {
      var s = SECS[i];
      var toks = tokens((s.h || '') + ' ' + (s.t || '') + ' ' + (s.xi || s.x || ''));   // الفهرسة على النص الكامل، والعرض على النص المنظّف
      var seen = {};
      for (var k = 0; k < toks.length; k++) {
        var t = toks[k];
        if (seen[t]) continue;
        seen[t] = 1;
        if (!IDX[t]) { IDX[t] = []; DF[t] = 0; }
        IDX[t].push(i);
        DF[t]++;
      }
    }
  }

  function load(cb) {
    if (SECS) { cb(); return; }
    if (loading) { ready.push(cb); return; }
    loading = true; ready.push(cb);
    (root.SF_PAYLOAD && root.SF_PAYLOAD.json ? root.SF_PAYLOAD.json('data/ask.json', function () { return fetch('data/ask.json').then(function (r) { return r.json(); }); }) : fetch('data/ask.json').then(function (r) { return r.json(); })).then(function (j) {
      SECS = (j && j.sections) || [];
      buildIndex();
      loading = false;
      var q = ready; ready = [];
      q.forEach(function (f) { try { f(); } catch (e) {} });
    }).catch(function () { SECS = []; loading = false; var q = ready; ready = []; q.forEach(function (f) { try { f(); } catch (e) {} }); });
  }

  /* مرادفات المجال — كل مجموعة بتتكلم عن نفس الحاجة بلغات المهندس في مصر.
     الاتجاه متماثل: أي كلمة في المجموعة بتفتح باقي المجموعة. */
  var GROUPS = [
    ['خرسانه', 'صب', 'شده', 'شدات', 'قوالب', 'صبه', 'خرسانه مسلحه', 'صب الخرسانه'],
    ['حفر', 'حفريات', 'خندق', 'خنادق', 'تدعيم الحفر', 'حفره'],
    ['سقاله', 'سقالات', 'سقاله معلقه', 'سلم', 'سلاليم'],
    ['رفع', 'احمال', 'اوناش', 'ونش', 'رافعه', 'رفع الاحمال'],
    ['لحام', 'قطع', 'شرر', 'لحام كهربائي', 'اعمال ساخنه'],
    ['كهرباء', 'كهربائي', 'لوحات', 'كابلات', 'تاريض', 'قواطع'],
    ['اماكن مغلقه', 'مغلق', 'خزان', 'بير', 'بئر', 'حفره مغلقه'],
    ['وقايه', 'حمايه', 'معدات الوقايه', 'مهمات الوقايه', 'خوذه', 'قفازات', 'احذيه', 'حمايه شخصيه'],
    ['حريق', 'طفايات', 'اخلاء', 'انقاذ', 'حرائق'],
    ['تصريح', 'اذن', 'تصاريح', 'ptw'],
    ['تفتيش', 'فحص', 'قايمه فحص'],
    ['غرامات', 'جزاءات', 'مخالفات'],
    ['عمال', 'عاملين', 'موظفين'],
    ['تدريب', 'توعيه', 'toolbox']
  ];
  var SYN = {};
  GROUPS.forEach(function (g) {
    var normed = g.map(function (w) { return norm(w); });
    normed.forEach(function (w, i) {
      SYN[w] = (SYN[w] || []).concat(normed.filter(function (x, j) { return j !== i && x !== w; }));
    });
  });

  function expand(qtoks) {
    var out = qtoks.slice(), seen = {};
    qtoks.forEach(function (t) { seen[t] = 1; });
    qtoks.forEach(function (t) {
      (SYN[t] || []).forEach(function (s) { if (!seen[s]) { seen[s] = 1; out.push(s); } });
    });
    return out;
  }

  function score(qtoks, qraw) {
    var phrase = norm(qraw || '');
    var orig = qtoks.slice();          // كلمات السؤال زي ما هي (من غير المرادفات)
    /* جمل من كلمتين متجاورتين من السؤال (بعد شيل أدوات الاستفهام) — بتتطابق حرفيًا في البند */
    var PHRASES = [];
    (function () {
      var seq = norm(qraw || '').split(' ').filter(function (w) {
        return w.length > 2 && ['ايه', 'ما', 'ماذا', 'كيف', 'امتي', 'فين', 'هل', 'هو', 'هي', 'اكون', 'اكون'].indexOf(w) < 0;
      });
      for (var i = 0; i + 1 < seq.length; i++) PHRASES.push(seq[i] + ' ' + seq[i + 1]);
      if (seq.length > 2) PHRASES.push(seq.join(' '));
    })();
    qtoks = expand(qtoks);
    var hits = {}, cov = {};
    qtoks.forEach(function (t) {
      var arr = IDX[t];
      if (!arr) return;
      var idf = Math.log(1 + N / (1 + DF[t]));
      for (var i = 0; i < arr.length; i++) {
        var idx = arr[i];
        var inHead = norm(SECS[idx].h).indexOf(t) >= 0;
        var inTitle = norm(SECS[idx].t).indexOf(t) >= 0;
        var w = idf * (inHead ? 3 : (inTitle ? 3.5 : 1));   // عنوان البند ×٣ · عنوان المستند ×٣٫٥ (اسم المستند دليل أقوى من ذكر عابر في نص)
        hits[idx] = (hits[idx] || 0) + w;
        cov[idx] = (cov[idx] || 0) + 1;
      }
    });
    var res = Object.keys(hits).map(function (k) {
      var idx = +k, s = SECS[idx];
      var coverage = (cov[idx] || 0) / qtoks.length;
      var bonus = 1.4 * Math.pow(coverage, 1.5);             // اللي يغطي كل كلمات السؤال يتقدم بفارق واضح
      var len = (s.x || '').length;
      var penalty = 1 / (1 + Math.log(1 + len / 800));       // عقوبة البند الطويل
      var phr = (phrase.length > 6 && norm(s.h).indexOf(phrase) >= 0) ? 2.5 : 1;   // الجملة زي ما هي في العنوان
      /* جمل متجاورة من كلمات السؤال: لو ظهرت حرفيًا في البند، ده دليل قوي */
      var grams = 0;
      if (phrase.length > 8) {
        var hay = norm(s.h + ' ' + (s.xi || s.x || ''));
      }
      if (PHRASES.length) {
        var hay2 = norm(s.h + ' ' + (s.xi || s.x || ''));
        for (var pi = 0; pi < PHRASES.length; pi++) { if (hay2.indexOf(PHRASES[pi]) >= 0) grams++; }
        if (grams) phr = phr * (1 + 0.22 * grams);
      }
      /* عنوان مركز: كل ما العنوان فيه كلمات زيادة على كلمات السؤال، كل ما وزنه يقل */
      var hWords = norm(s.h).split(' ').filter(function (x) { return x.length > 1 && STOP.indexOf(x) < 0; }).length;
      var extra = Math.max(0, hWords - Math.round(coverage * qtoks.length));
      var focus = 1 / (1 + 0.22 * extra);
      /* السؤال اسم مستند: كل كلماته في عنوان المستند والعنوان قصير → بنود المستند ده تتقدم */
      var tWords = norm(s.t).split(' ').filter(function (x) { return x.length > 1 && STOP.indexOf(x) < 0; }).length;
      var tAll = true;
      orig.forEach(function (t) {
        var vars = [t].concat(SYN[t] || []);
        var found = false;
        vars.forEach(function (v) { if (norm(s.t).indexOf(v) >= 0) found = true; });
        if (!found) tAll = false;
      });
      var isDoc = (tAll && tWords <= 6) ? 1.8 : 1;
      if (isDoc > 1 && norm(s.h) === norm(s.t)) isDoc = 2.4;   // بند عنوانه هو اسم المستند نفسه
      return { i: idx, sc: hits[k] * bonus * penalty * phr * focus * isDoc, cov: coverage };
    });
    /* الكلمة الأندر في السؤال: اللي مش موجودة في البند خالص وزنه يقل (مش يتشال) */
    var rare = null, rareIdf = -1;
    qtoks.forEach(function (t) {
      if (!IDX[t]) return;
      var v = Math.log(1 + N / (1 + DF[t]));
      if (v > rareIdf) { rareIdf = v; rare = t; }
    });
    if (rare && qtoks.length > 1) {
      res.forEach(function (r) {
        var hay = norm(SECS[r.i].h + ' ' + SECS[r.i].t + ' ' + (SECS[r.i].xi || SECS[r.i].x || ''));
        if (hay.indexOf(rare) < 0) r.sc *= 0.4;
      });
    }
    /* المستند ككل: لو مستند فيه كذا بند بيتكلم عن نفس الموضوع، بنوده تتقدم */
    var docBest = {}, docSum = {};
    res.forEach(function (r) {
      var c = SECS[r.i].c;
      if (!docBest[c] || r.sc > docBest[c]) docBest[c] = r.sc;
      docSum[c] = (docSum[c] || 0) + r.sc;
    });
    var maxDoc = 0;
    Object.keys(docBest).forEach(function (c) { if (docBest[c] > maxDoc) maxDoc = docBest[c]; });
    if (maxDoc > 0) {
      res.forEach(function (r) {
        var c = SECS[r.i].c;
        var prior = 0.7 * docBest[c] + 0.3 * Math.min(docSum[c], 3 * docBest[c]);
        r.sc = r.sc * (0.55 + 0.45 * (prior / (maxDoc * 1.6)));
      });
    }
    res.sort(function (a, b) { return b.sc - a.sc; });
    return res;
  }

  function matchedCount(idx, qtoks) {
    var txt = norm(SECS[idx].h + ' ' + SECS[idx].x);
    var n = 0;
    qtoks.forEach(function (t) { if (txt.indexOf(t) >= 0) n++; });
    return n;
  }

  function excerpt(text, qtoks) {
    var clean = String(text || '').replace(/\s*\|\s*/g, ' · ').replace(/\s+/g, ' ').trim();
    /* أرقام صفوف الجداول (١ · ٢ · ٣) مش محتوى — وبتلخبط اتجاه السطر في الإنجليزي */
    clean = clean.replace(/(^|·)\s*[0-9\u0660-\u0669]{1,3}\s*(?=·|$)/g, '$1');
    clean = clean.replace(/(\s*·\s*){2,}/g, ' · ').replace(/^\s*·\s*/, '').replace(/\s*·\s*$/, '').replace(/\s+/g, ' ').trim();
    var sents = clean.split(/(?<=[.!؟])\s+/);
    if (sents.length < 2) sents = [clean];
    var best = 0, bestN = -1;
    sents.forEach(function (s, i) {
      var ns = norm(s), n = 0;
      qtoks.forEach(function (t) { if (ns.indexOf(t) >= 0) n++; });
      if (n > bestN) { bestN = n; best = i; }
    });
    var out = sents[best] || clean;
    if (out.length > 320) out = out.slice(0, 320) + '…';
    return out;
  }

  function plural(n, one, two, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return many;
    return one + ' ' + n;
  }
  var T = function (x) { return (root.SF_T ? root.SF_T(x) : x); };
  var T2 = function (a, b) { return (root.SF_T2 ? root.SF_T2(a, b) : a); };
  var EN = function () { return (root.SF_EN ? root.SF_EN() : false); };
  function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function render(q) {
    var host = document.getElementById('askOut');
    if (!host) return;
    var qtoks = tokens(q);
    if (!qtoks.length) { host.innerHTML = '<div class="ask-none">' + T('اكتب كلمة أو سؤال — مش أقل من كلمتين.') + '</div>'; return; }
    if (!SECS || !SECS.length) { host.innerHTML = '<div class="ask-none">' + T('فهرس البحث مش موجود على الجهاز ده.') + '</div>'; return; }
    /* السؤال بكود مستند: رجّع المستند نفسه على طول، من غير ترتيب */
    var codeQ = String(q || '').toUpperCase().replace(/\s+/g, '');
    var good = null;
    if (/^[A-Z]{2,4}(-[A-Z0-9]{1,8}){1,3}$/.test(codeQ)) {
      var mine = [];
      for (var mi = 0; mi < SECS.length; mi++) { if (String(SECS[mi].c || '').toUpperCase() === codeQ) mine.push({ i: mi }); }
      if (mine.length) good = mine.slice(0, 8);
    }
    if (!good) {
      var hits = score(qtoks, q);
      var need = Math.min(qtoks.length, Math.max(2, Math.ceil(qtoks.length * 0.4)));
      good = hits.filter(function (h) { return matchedCount(h.i, qtoks) >= need; }).slice(0, 8);
    }
    if (!good.length) {
      host.innerHTML = '<div class="ask-none"><b>' + T2('مش موجود في الأرشيف.', 'Not in the archive.') + '</b> ' +
        T2('مفيش بند فيه الكلمات دي. جرّب كلمة تانية (مثال: «خرسانة»، «تصريح حفر»، «تفتيش»)، أو افتح الفهرس وابحث بالكود.',
           'No section has these words. Try another word (for example: «خرسانة», «تصريح حفر», «تفتيش»), or open the index and search by code.') + '</div>';
      return;
    }
    var docs = {};
    good.forEach(function (h) { docs[SECS[h.i].c] = 1; });
    var h = [];
    var nSec = good.length, nDoc = Object.keys(docs).length;
    h.push('<div class="ask-sum">' + (EN()
      ? ('Found <b>' + nSec + '</b> section' + (nSec === 1 ? '' : 's') + ' in <b>' + nDoc + '</b> document' + (nDoc === 1 ? '' : 's') +
         ' — every result is a real section from the archive, nothing is written by me.')
      : ('لقيت <b>' + nSec + '</b> ' + plural(nSec, 'بند', 'بندين', 'بنود') + ' في <b>' + nDoc + '</b> ' + plural(nDoc, 'مستند', 'مستندين', 'مستندات') +
         ' — كل نتيجة من بند حقيقي في الأرشيف، مفيش صياغة من عندي.')) + '</div>');
    h.push('<div class="ask-list">');
    good.forEach(function (g) {
      var s = SECS[g.i];
      h.push('<div class="ask-card">' +
        '<div class="ask-src" dir="rtl"><b dir="ltr">' + esc(s.c) + '</b> · ' + esc(s.t || '') + '</div>' +
        '<div class="ask-h" dir="rtl">' + esc(s.h || T('المقدمة')) + '</div>' +
        '<div class="ask-x" dir="rtl">' + esc(excerpt(s.x, qtoks)) + '</div>' +
        '<button type="button" class="ask-open" data-code="' + esc(s.c) + '" data-sec="' + esc(s.s || '') + '">' + T('افتح المستند عند البند') + '</button>' +
        '</div>');
    });
    h.push('</div>');
    host.innerHTML = h.join('');
    host.querySelectorAll('.ask-open').forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute('data-code'), sec = b.getAttribute('data-sec');
        if (root.__sfMount) root.__sfMount('inspect', root.__SF_LANG || 'ar');
        setTimeout(function () {
          if (root.SF_INSPECT && root.SF_INSPECT.openAt) root.SF_INSPECT.openAt(code, sec || null);
        }, 220);
      };
    });
  }

  function init(lang) {
    var q = document.getElementById('askQ'), go = document.getElementById('askGo');
    if (!q || !go) return;
    go.onclick = function () { load(function () { render(q.value); }); };
    q.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); go.click(); } };
    document.querySelectorAll('.ask-ex b').forEach(function (b) {
      b.onclick = function () { q.value = b.getAttribute('data-q') || b.innerText; go.click(); };
    });
    if (q.value.trim()) go.click();
  }

  root.SF_ASK = { init: init, ready: function () { return !loading && !!SECS && SECS.length > 0; }, render: function (q) { load(function () { render(q); }); }, _norm: norm, _tokens: tokens };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/diff.js ==== */
/* مقارنة نسختين — فرق سطر بسطر، أوفلاين.
   المصادر: ملف من جهاز العميل (.txt أو .docx) أو مستند من الأرشيف.
   مفيش أي استنتاج: بيعرض اللي اتغيّر بالحرف. */
(function (root) {
  'use strict';
  var A = { name: '', text: '' }, B = { name: '', text: '' }, HTMLDOCS = null;

  function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  /* ---------- قراءة ملفات ---------- */
  function readTxt(file, cb) {
    var r = new FileReader();
    r.onload = function () { cb(String(r.result || '')); };
    r.readAsText(file, 'utf-8');
  }
  function readDocx(file, cb) {
    file.arrayBuffer().then(function (buf) {
      var u8 = new Uint8Array(buf);
      // نلاقي word/document.xml جوه zip ونفكّه بـDecompressionStream
      var dv = new DataView(buf), eocd = -1;
      for (var i = u8.length - 22; i >= 0 && i > u8.length - 66000; i--) {
        if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
      }
      if (eocd < 0) { cb(null); return; }
      var cdOff = dv.getUint32(eocd + 16, true), count = dv.getUint16(eocd + 10, true);
      var p = cdOff, found = null;
      for (var n = 0; n < count; n++) {
        if (dv.getUint32(p, true) !== 0x02014b50) break;
        var nameLen = dv.getUint16(p + 28, true), extraLen = dv.getUint16(p + 30, true), commLen = dv.getUint16(p + 32, true);
        var lho = dv.getUint32(p + 42, true);
        var name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nameLen));
        if (name === 'word/document.xml') { found = lho; break; }
        p += 46 + nameLen + extraLen + commLen;
      }
      if (found === null) { cb(null); return; }
      var method = dv.getUint16(found + 8, true);
      var csize = dv.getUint32(found + 18, true);
      var nl = dv.getUint16(found + 26, true), el = dv.getUint16(found + 28, true);
      var start = found + 30 + nl + el;
      var data = u8.subarray(start, start + csize);
      function finish(xmlText) {
        var doc = new DOMParser().parseFromString(xmlText, 'application/xml');
        var ps = doc.getElementsByTagNameNS('*', 'p');
        var lines = [];
        for (var k = 0; k < ps.length; k++) {
          var ts = ps[k].getElementsByTagNameNS('*', 't'), s = '';
          for (var j = 0; j < ts.length; j++) s += ts[j].textContent;
          if (s.trim()) lines.push(s.trim());
        }
        cb(lines.join('\n'));
      }
      if (method === 0) { finish(new TextDecoder('utf-8').decode(data)); return; }
      try {
        var ds = new DecompressionStream('deflate-raw');
        new Response(new Blob([data]).stream().pipeThrough(ds)).text().then(finish).catch(function () { cb(null); });
      } catch (e) { cb(null); }
    }).catch(function () { cb(null); });
  }
  function readFile(file, cb) {
    var low = (file.name || '').toLowerCase();
    if (low.endsWith('.docx')) readDocx(file, cb);
    else readTxt(file, cb);
  }

  /* ---------- الفرق ---------- */
  function lines(t) {
    return String(t || '').replace(/\r\n?/g, '\n').split('\n').map(function (l) { return l.replace(/\s+$/, ''); });
  }
  function diff(aText, bText) {
    var a = lines(aText), b = lines(bText);
    var n = a.length, m = b.length;
    if (n * m > 9000000) return { tooBig: true, a: a, b: b };
    var dp = [], i, j;
    for (i = 0; i <= n; i++) { dp.push(new Int32Array(m + 1)); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
    var out = [], add = 0, del = 0, same = 0;
    i = 0; j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { out.push({ t: 'same', x: a[i], la: i + 1, lb: j + 1 }); i++; j++; same++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ t: 'del', x: a[i], la: i + 1 }); i++; del++; }
      else { out.push({ t: 'add', x: b[j], lb: j + 1 }); j++; add++; }
    }
    while (i < n) { out.push({ t: 'del', x: a[i], la: i + 1 }); i++; del++; }
    while (j < m) { out.push({ t: 'add', x: b[j], lb: j + 1 }); j++; add++; }
    return { rows: out, add: add, del: del, same: same, a: a, b: b };
  }

  /* ---------- الواجهة ---------- */
  function slotHtml(id, label, val) {
    /* سطر حالة واحد بس: «مفيش ملف» قبل الاختيار، و«تم اختيار: الاسم» بعده */
    var none = (window.SF_T2 ? SF_T2('لسه مفيش ملف', 'No file yet') : 'لسه مفيش ملف');
    var picked = (window.SF_T2 ? SF_T2('تم اختيار: ', 'Selected: ') : 'تم اختيار: ');
    var has = val && val !== 'لسه مفيش ملف' && val !== 'No file yet';
    return '<div class="cmp-slot"><div class="cmp-h">' + label + '</div>' +
      '<div class="cmp-name" id="cmpName' + id + '"' + (has ? '' : ' hidden') + '>' + (has ? esc(val) : '') + '</div>' +
      '<div class="cmp-pick"><input type="file" id="cmpFile' + id + '" accept=".txt,.docx" class="cmp-hidden">' +
      '<button type="button" class="cmp-choose" data-for="' + id + '">' + (window.SF_T2 ? SF_T2('اختار ملف','Choose file') : 'اختار ملف') + '</button>' +
      '<span class="cmp-picked" id="cmpPicked' + id + '">' + (has ? picked + esc(val) : none) + '</span></div>' +
      '</div>';
  }
  function render() {
    var host = document.getElementById('cmpRoot');
    if (!host) return;
    var h = [];
    h.push('<div class="cmp-wrap">');
    h.push('<h2>' + (window.SF_T2 ? SF_T2('مقارنة نسختين','Compare two versions') : 'مقارنة نسختين') + '</h2>');
    h.push('<p class="cmp-lead">' + (window.SF_T2 ? SF_T2('حطّ النسخة القديمة والنسخة الجديدة — البرنامج يوريك الفرق سطر بسطر: اللي اتشال بالأحمر واللي اتضاف بالأخضر. كل اللي بيتعرض جاي من الملفين نفسهم، مفيش أي استنتاج.','Put the old version and the new version — the program shows the difference line by line: removed lines in red, added lines in green. Everything shown comes from the two files themselves; nothing is inferred.') : 'حطّ النسخة القديمة والنسخة الجديدة — البرنامج يوريك الفرق سطر بسطر: اللي اتشال بالأحمر واللي اتضاف بالأخضر. كل اللي بيتعرض جاي من الملفين نفسهم، مفيش أي استنتاج.') + '</p>');
    h.push('<div class="cmp-slots">' + slotHtml('A', (window.SF_T2 ? SF_T2('النسخة القديمة','Old version') : 'النسخة القديمة'), A.name || (window.SF_T2 ? SF_T2('لسه مفيش ملف','No file yet') : 'لسه مفيش ملف')) + slotHtml('B', (window.SF_T2 ? SF_T2('النسخة الجديدة','New version') : 'النسخة الجديدة'), B.name || (window.SF_T2 ? SF_T2('لسه مفيش ملف','No file yet') : 'لسه مفيش ملف')) + '</div>');
    h.push('<div class="cmp-actions"><button type="button" id="cmpGo">' + (window.SF_T2 ? SF_T2('قارن','Compare') : 'قارن') + '</button><button type="button" id="cmpClear">' + (window.SF_T2 ? SF_T2('تفريغ','Clear') : 'تفريغ') + '</button></div>');
    h.push('<div id="cmpOut"></div>');
    h.push('</div>');
    host.innerHTML = h.join('');
    bind();
  }
  function bind() {
    document.querySelectorAll('.cmp-choose').forEach(function (b) {
      b.onclick = function () { var i = document.getElementById('cmpFile' + b.getAttribute('data-for')); if (i) i.click(); };
    });
    ['A', 'B'].forEach(function (id) {
      var inp = document.getElementById('cmpFile' + id);
      if (!inp) return;
      inp.onchange = function () {
        var f = inp.files && inp.files[0];
        if (!f) return;
        readFile(f, function (txt) {
          if (txt == null) { alert(window.SF_T2 ? SF_T2('مش قادر أقرا الملف ده. جرّب ملف .txt.',"Can't read this file. Try a .txt file.") : 'مش قادر أقرا الملف ده. جرّب ملف .txt.'); return; }
          var slot = (id === 'A') ? A : B;
          slot.name = f.name; slot.text = txt;
          var pk = document.getElementById('cmpPicked' + id);
          if (pk) pk.textContent = (window.SF_T2 ? SF_T2('تم اختيار: ','Selected: ') : 'تم اختيار: ') + f.name;
          var nm = document.getElementById('cmpName' + id); if (nm) { nm.hidden = true; nm.textContent = ''; }
        });
      };
    });
    var go = document.getElementById('cmpGo'), cl = document.getElementById('cmpClear');
    if (go) go.onclick = run;
    if (cl) cl.onclick = function () { A = { name: '', text: '' }; B = { name: '', text: '' }; render(); };
  }
  function run() {
    var out = document.getElementById('cmpOut');
    if (!out) return;
    if (!A.text && !B.text) { out.innerHTML = '<div class="cmp-none">' + (window.SF_T2 ? SF_T2('اختار ملفين الأول.','Choose both files first.') : 'اختار ملفين الأول.') + '</div>'; return; }
    var d = diff(A.text, B.text);
    if (d.tooBig) { out.innerHTML = '<div class="cmp-none">الملفين كبار أوي للمقارنة سطر بسطر (أكتر من ٣٠٠٠ سطر لكل ملف).</div>'; return; }
    var h = [];
    h.push('<div class="cmp-sum">' +
      '<span class="cmp-badge add">+' + d.add + (window.SF_T2 ? SF_T2(' سطر مضاف',' added') : ' سطر مضاف') + '</span>' +
      '<span class="cmp-badge del">−' + d.del + (window.SF_T2 ? SF_T2(' سطر مشال',' removed') : ' سطر مشال') + '</span>' +
      '<span class="cmp-badge same">' + d.same + (window.SF_T2 ? SF_T2(' سطر زي ما هو',' unchanged') : ' سطر زي ما هو') + '</span>' +
      '</div>');
    h.push('<div class="cmp-table">');
    d.rows.forEach(function (r) {
      var cls = r.t === 'add' ? 'add' : (r.t === 'del' ? 'del' : 'same');
      var sign = r.t === 'add' ? '+' : (r.t === 'del' ? '−' : ' ');
      h.push('<div class="cmp-row ' + cls + '"><span class="cmp-sign">' + sign + '</span>' +
        '<span class="cmp-no">' + (r.la || '') + '</span><span class="cmp-no">' + (r.lb || '') + '</span>' +
        '<span class="cmp-txt">' + (r.x ? esc(r.x) : '&nbsp;') + '</span></div>');
    });
    h.push('</div>');
    if (!d.add && !d.del) h.push('<div class="cmp-none">الملفين متطابقين سطر بسطر — مفيش فرق.</div>');
    out.innerHTML = h.join('');
  }

  function init() { render(); }
  root.SF_DIFF = { init: init, diff: diff, _set: function (a, b) { A = { name: 'A', text: a }; B = { name: 'B', text: b }; } };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/device.js ==== */
/* بصمة الجهاز: معرّف تثبيت ثابت ومقروء، بيتولد أول مرة ويتخزن على الجهاز.
   الهدف: كود الترخيص يتربط بالجهاز، فلو اتنسخ على جهاز تاني ما يشتغلش. */
(function (root) {
  'use strict';
  var KEY = 'sf-device-id';
  var ALPHA = 'ACDEFGHJKLMNPQRTUVWXY34679';   /* من غير حروف/أرقام بتتلخبط في الكتابة */

  function rand(n) {
    var out = '';
    var buf = new Uint8Array(n);
    (root.crypto || {}).getRandomValues ? root.crypto.getRandomValues(buf) : (function () { for (var i = 0; i < n; i++) buf[i] = Math.floor(Math.random() * 256); })();
    for (var i = 0; i < n; i++) out += ALPHA[buf[i] % ALPHA.length];
    return out;
  }
  function read() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function id() {
    var v = read();
    if (v) return v;
    v = 'SF-' + rand(4) + '-' + rand(4) + '-' + rand(4);
    write(v);
    return v;
  }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} return id(); }
  /* بصمة مختصرة للعرض في الترخيص (نفس المعرّف) */
  root.SF_DEVICE = { id: id, reset: reset, ALPHA: ALPHA };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/license-ui.js ==== */
/* واجهة الترخيص: زرار ثابت في كل الشاشات + نافذة إدخال الكود (تحقق أوفلاين بتوقيع Ed25519) */
(function (root) {
  'use strict';
  function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function state() {
    var L = root.SF_LICENSE;
    if (!L) return { tier: 'free', name: '', exp: '' };
    var p = L.load() || {};
    return { tier: L.tier(), name: p.name || '', exp: p.exp || '' };
  }
  function label() {
    var s = state();
    return s.tier === 'premium' ? ((window.SF_T2 ? SF_T2('مرخّص', 'Licensed') : 'مرخّص') + (s.name ? ' · ' + s.name : '')) : (window.SF_T2 ? SF_T2('ترخيص / تفعيل', 'License / Activate') : 'ترخيص / تفعيل');
  }
  function paintFab() {
    var b = document.getElementById('licFab');
    if (!b) return;
    b.textContent = label();
    b.classList.toggle('on', state().tier === 'premium');
  }
  function wordState() {
    try { return !!(root.SF_LICENSE && root.SF_LICENSE.wordOk && root.SF_LICENSE.wordOk()); } catch (e) { return false; }
  }
  function close() {
    var m = document.getElementById('licModal');
    if (m) m.remove();
  }
  function open() {
    close();
    var s = state();
    var h = [];
    h.push('<div id="licModal" class="lic-modal"><div class="lic-card">');
    h.push('<h3>ترخيص البرنامج</h3>');
    h.push('<div class="lic-state">' + (s.tier === 'premium'
      ? 'النسخة الحالية: <b>مرخّصة</b>' + (s.name ? ' — ' + esc(s.name) : '') + (s.exp ? ' · تنتهي ' + esc(s.exp) : '')
      : 'النسخة الحالية: <b>غير مرخّصة</b> — تدخل كود التفعيل اللي وصلك مع النسخة الكاملة.') + '</div>');
    h.push('<div class="lic-dev"><span class="k">كود الجهاز</span><code id="licDev">' + esc((root.SF_DEVICE && root.SF_DEVICE.id()) || '—') + '</code>' +
      '<button type="button" id="licDevCopy" class="lic-ghost sm">نسخ</button>' +
      '<div class="lic-devhint">ابعت الكود ده للمطوّر عند الشراء — الترخيص بيتربط بالجهاز ده.</div></div>');
    h.push('<div class="lic-word">التصدير إلى Word: <b>' + (wordState() ? 'مفتوح' : 'مقفول') + '</b>' +
      (wordState() ? '' : ' — متاح بموافقة الإدارة') + '</div>');
    h.push('<label class="lic-l">كود الترخيص<input id="licCode" dir="ltr" placeholder="الصق الكود هنا" autocomplete="off"></label>');
    h.push('<div id="licMsg" class="lic-msg"></div>');
    h.push('<div class="lic-btns"><button type="button" id="licOk" class="lic-primary">تحقق وفعّل</button>' +
      '<button type="button" id="licClose" class="lic-ghost">إغلاق</button></div>');
    h.push('<div class="lic-note">التحقق بيحصل على الجهاز بدون إنترنت — التوقيع الرقمي بيتأكد محليًا، ومفيش أي بيانات بتتبعت.</div>');
    h.push('</div></div>');
    var host = document.createElement('div');
    host.innerHTML = h.join('');
    document.body.appendChild(host.firstChild);
    var msg = document.getElementById('licMsg');
    var cp = document.getElementById('licDevCopy');
    if (cp) cp.onclick = function () {
      var t = (root.SF_DEVICE && root.SF_DEVICE.id()) || '';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t);
        else { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
        cp.textContent = 'اتنسخ';
        setTimeout(function () { cp.textContent = 'نسخ'; }, 1500);
      } catch (e) {}
    };
    document.getElementById('licClose').onclick = close;
    document.getElementById('licOk').onclick = function () {
      var _lc = document.getElementById('licCode');
      var code = ((_lc && _lc.value) || '').trim();
      if (!code) { msg.className = 'lic-msg bad'; msg.textContent = 'الصق الكود الأول.'; return; }
      msg.className = 'lic-msg';
      msg.textContent = 'جارٍ التحقق…';
      root.SF_LICENSE.verify(code).then(function (r) {
        if (!r.ok) { msg.className = 'lic-msg bad'; msg.textContent = r.reason; return; }
        var dchk = root.SF_LICENSE.deviceOk && root.SF_LICENSE.deviceOk();
        if (dchk && dchk.ok === false && dchk.reason === 'device-mismatch') {
          msg.className = 'lic-msg bad';
          msg.textContent = 'الكود ده متسجّل على جهاز تاني (' + (dchk.dev || '') + '). ابعت كود الجهاز الجديد للمطوّر.';
          return;
        }
        root.SF_LICENSE.save(code, r.payload);
        var pl = r.payload || {};
        msg.className = 'lic-msg good';
        msg.textContent = 'تم التفعيل: ' + (pl.name || (window.SF_T2 ? SF_T2('نسخة مرخّصة', 'Licensed copy') : 'نسخة مرخّصة')) + (pl.exp ? ' · تنتهي ' + pl.exp : '') +
          (pl.docs === 'all' ? ' · كل المستندات مفتوحة' : '');
        paintFab();
        setTimeout(function () { close(); if (root.location) root.location.reload(); }, 1400);
      });
    };
  }
  function init() {
    if (!document.getElementById('licFab')) {
      var b = document.createElement('button');
      b.type = 'button';
      b.id = 'licFab';
      b.onclick = open;
      /* جوّه الفوتر، مش عائم: أي عنصر عائم بيغطي حاجة في مكان ما */
      var host = document.querySelector('footer') || document.querySelector('.foot') || document.body;
      host.appendChild(b);
    }
    paintFab();
  }
  root.SF_LICENSE_UI = { init: init, open: open, paint: paintFab };
  if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(init, 300);
  else document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 300); });
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/backup.js ==== */
/* نسخة احتياطية لبيانات المشاريع — صيغة موثّقة بإصدار (sf-backup-1) */
(function (root) {
  'use strict';
  var SCHEMA = 'sf-backup-1';
  var PREFIX = 'sf-';
  var SKIP = { 'sf-pwa-bar-hidden': 1 };

  function collect() {
    var keys = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf(PREFIX) !== 0 || SKIP[k]) continue;
        keys[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    return keys;
  }
  function count(keys) {
    var n = 0;
    for (var k in keys) if (Object.prototype.hasOwnProperty.call(keys, k)) {
      var v = keys[k];
      try { var o = JSON.parse(v); n += (o && typeof o === 'object') ? Object.keys(o).length : 1; } catch (e) { n += 1; }
    }
    return n;
  }
  function make() {
    var keys = collect();
    var rel = (root.SF_PRICES && root.SF_PRICES.releaseInfo) ? root.SF_PRICES.releaseInfo() : null;
    return {
      schema_version: SCHEMA,
      app: 'safety-file',
      app_version: (root.SF_BUILD || 'dev'),
      created_at: new Date().toISOString(),
      prices_release: rel && rel.release ? rel.release : null,
      keys: keys
    };
  }
  function stamp() {
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }
  function exportFile(reason) {
    var data = make();
    var blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
    var name = 'safety-file-backup-' + stamp() + '.json';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    try { localStorage.setItem('sf-last-backup', JSON.stringify({ at: new Date().toISOString(), reason: reason || 'manual', keys: Object.keys(data.keys).length, file: name })); } catch (e) {}
    return { file: name, keys: Object.keys(data.keys).length, items: count(data.keys), bytes: blob.size };
  }
  function parse(text) {
    var d;
    try { d = JSON.parse(text); } catch (e) { return { ok: false, reason: 'الملف مش JSON صالح.' }; }
    if (!d || d.schema_version !== SCHEMA) return { ok: false, reason: 'الملف مش نسخة احتياطية من البرنامج (إصدار غير معروف).' };
    if (!d.keys || typeof d.keys !== 'object') return { ok: false, reason: 'الملف ناقص بيانات.' };
    return { ok: true, data: d };
  }
  function restore(data, mode) {
    var keys = data.keys || {}, n = 0;
    if (mode !== 'merge') {
      Object.keys(collect()).forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
    }
    Object.keys(keys).forEach(function (k) { try { localStorage.setItem(k, keys[k]); n++; } catch (e) {} });
    return n;
  }
  function lastBackup() { try { return JSON.parse(localStorage.getItem('sf-last-backup') || 'null'); } catch (e) { return null; } }
  function hasData() {
    var k = collect();
    for (var key in k) if (Object.prototype.hasOwnProperty.call(k, key)) {
      if (key === 'sf-lang' || key === 'sf-mod') continue;
      return true;
    }
    return false;
  }
  root.SF_BACKUP = { SCHEMA: SCHEMA, exportFile: exportFile, parse: parse, restore: restore, lastBackup: lastBackup, hasData: hasData, collect: collect };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/license.js ==== */
/* كود الترخيص — تحقق أوفلاين بتوقيع Ed25519 (المفتاح الخاص مش بيتوزّع مع البرنامج) */
(function (root) {
  'use strict';
  var PUBLIC_PEM = `-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEATQwENg5IHCEuui4SaQIWaXckLg66vsAd+iYQ6DMj28Q=
-----END PUBLIC KEY-----`;
  var KEY = 'sf-license-v1', cached = null, keyPromise = null;

  function b64urlToBytes(s) {
    s = String(s).replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function pemToKey() {
    if (keyPromise) return keyPromise;
    var b64 = PUBLIC_PEM.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
    var der = b64urlToBytes(b64.replace(/\+/g, '-').replace(/\//g, '_'));
    keyPromise = crypto.subtle.importKey('spki', der, { name: 'Ed25519' }, false, ['verify']);
    return keyPromise;
  }
  function parse(code) {
    var parts = String(code || '').trim().split('.');
    if (parts.length !== 2) return null;
    try {
      var payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
      return { payload: payload, sig: b64urlToBytes(parts[1]), raw: parts[0] };
    } catch (e) { return null; }
  }
  function verify(code) {
    var p = parse(code);
    if (!p) return Promise.resolve({ ok: false, reason: 'صيغة الكود غلط.' });
    return pemToKey().then(function (key) {
      return crypto.subtle.verify({ name: 'Ed25519' }, key, p.sig, new TextEncoder().encode(p.raw));
    }).then(function (ok) {
      if (!ok) return { ok: false, reason: 'الكود مش صالح — التوقيع مش مطابق.' };
      var pl = p.payload || {};
      if (pl.exp) {
        var exp = new Date(pl.exp + 'T23:59:59');
        if (isAfter(exp)) return { ok: false, reason: 'الكود منتهي في ' + pl.exp + '.', payload: pl };
      }
      return { ok: true, payload: pl };
    }).catch(function (e) { return { ok: false, reason: 'تعذّر التحقق: ' + (e && e.message || e) }; });
  }
  function isAfter(d) { return d.getTime() < Date.now(); }
  function save(code, payload) {
    try { localStorage.setItem(KEY, JSON.stringify({ code: code, payload: payload, at: new Date().toISOString() })); } catch (e) {}
    cached = payload;
  }
  function load() {
    if (cached) return cached;
    try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); cached = o && o.payload ? o.payload : null; } catch (e) { cached = null; }
    return cached;
  }
  /* الجهاز اللي الكود اتربط بيه — لو الكود فيه dev ولجهاز تاني، الكود مش صالح هنا */
  function deviceId() {
    try { return (root.SF_DEVICE && root.SF_DEVICE.id) ? root.SF_DEVICE.id() : ''; } catch (e) { return ''; }
  }
  function deviceOk() {
    var p = load();
    if (!p) return { ok: false, reason: 'no-license' };
    if (!p.dev) return { ok: true };                       /* كود قديم من غير ربط جهاز */
    if (p.dev === deviceId()) return { ok: true };
    return { ok: false, reason: 'device-mismatch', dev: p.dev };
  }
  /* علم Word: لازم يكون في الكود نفسه، ولنفس الإصدار المدفوع */
  function wordOk(edition) {
    var p = load();
    if (!p) return false;
    if (p.exp && isAfter(new Date(p.exp + 'T23:59:59'))) return false;
    var d = deviceOk();
    if (!d.ok) return false;
    var flags = p.flags || {};
    if (!(flags.word === true || (p.features || []).indexOf('word') >= 0)) return false;
    if (edition && p.editions && p.editions.length && p.editions.indexOf(edition) < 0) return false;
    return true;
  }
  function tier() {
    var p = load();
    if (!p) return 'free';
    if (p.exp && isAfter(new Date(p.exp + 'T23:59:59'))) return 'free';
    return p.tier || 'premium';
  }
  function has(feature) {
    if (tier() !== 'premium') return false;
    var p = load() || {};
    if (feature === 'prices' || feature === 'premium_categories') return true;
    return (p.features || []).indexOf(feature) >= 0;
  }
  root.SF_LICENSE = { verify: verify, save: save, load: load, tier: tier, has: has, deviceOk: deviceOk, wordOk: wordOk, deviceId: deviceId, clear: function () { try { localStorage.removeItem(KEY); } catch (e) {} cached = null; } };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/payload.js ==== */
/* الحزمة المشفّرة: قاعدة الأسعار + فهرس «اسأل» + HTML المستندات + اقتراحات المشروع.
   AES-256-GCM، والمفتاح PBKDF2-SHA256 من قيمة `k` اللي جوه كود الترخيص الموقّع (مش في أي ملف في البرنامج).
   مفيش كتابة على الديسك ومفيش كاش للنسخة المفكوكة — الفك في الذاكرة بس وبعد التحقق من التوقيع. */
(function (root) {
  'use strict';
  var CACHE = null, LOADING = null, LAST = null;

  function fail(code, msg) { var e = new Error(msg || code); e.code = code; throw e; }

  function licence() {
    try { return root.SF_LICENSE && root.SF_LICENSE.load ? root.SF_LICENSE.load() : null; } catch (e) { return null; }
  }

  function load() {
    if (CACHE) return Promise.resolve(CACHE);
    if (LOADING) return LOADING;
    var lic = licence();
    var k = lic && lic.k;
    if (!k) { LAST = 'no-license'; return Promise.reject(Object.assign(new Error('no-license'), { code: 'no-license' })); }
    LOADING = fetch('data/payload.bin', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) fail('fetch', 'payload ' + r.status);
      return r.arrayBuffer();
    }).then(function (buf) {
      var u = new Uint8Array(buf);
      if (u.length < 49) fail('short', 'payload too short');
      if (String.fromCharCode(u[0], u[1], u[2], u[3]) !== 'SFP1') fail('magic', 'bad header');
      var salt = u.slice(4, 20), iv = u.slice(20, 32), tag = u.slice(32, 48), ct = u.slice(48);
      var body = new Uint8Array(ct.length + tag.length);
      body.set(ct, 0); body.set(tag, ct.length);
      return crypto.subtle.importKey('raw', new TextEncoder().encode(String(k)), 'PBKDF2', false, ['deriveKey'])
        .then(function (base) {
          return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 310000, hash: 'SHA-256' },
            base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
        })
        .then(function (key) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv, tagLength: 128 }, key, body); });
    }).then(function (plain) {
      CACHE = JSON.parse(new TextDecoder().decode(plain));
      LAST = 'ok';
      return CACHE;
    }).catch(function (e) {
      LAST = e && e.code || 'fail';
      LOADING = null;
      throw e;
    });
    return LOADING;
  }

  function has(path) { return !!(CACHE && CACHE.files && CACHE.files[path] !== undefined); }
  function get(path) {
    if (has(path)) return CACHE.files[path];
    fail('missing', 'not in payload: ' + path);
  }
  /* ملف من الحزمة لو متاحة، وإلا شبكة — المسار النسبي زي prices/manifest.json */
  function json(path, fetchFn) {
    var key = String(path).replace(/^\.?\//, '');
    return load().then(function () {
      return has(key) ? get(key) : fetchFn();
    }).catch(function () { return fetchFn(); });
  }

  root.SF_PAYLOAD = {
    load: load, get: get, has: has, json: json,
    ready: function () { return !!CACHE; },
    state: function () { return LAST; }
  };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/prices.js ==== */
/* قارئ قاعدة الأسعار (Schema v1.2) — بيشتغل أوفلاين من ملفات محلية */
(function (root) {
  'use strict';
  var CACHE = {}, POLICY = null, MANIFEST = null;
  var DB = 'sf-prices';

  function fetchJson(url) {
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.json();
    });
  }
  /* لو فيه حزمة مشفّرة مفتوحة بالترخيص، الأسعار بتتقرأ منها — مش من الشبكة */
  function get(url) {
    if (root.SF_PAYLOAD && root.SF_PAYLOAD.json) {
      return root.SF_PAYLOAD.json(url, function () { return fetchJson(url); });
    }
    return fetchJson(url);
  }
  function base() { return document.documentElement.getAttribute('data-prices-base') || 'prices/'; }

  /* مخطط v1.3: بلوك policy جوه ملف الإصدار بمفاتيح مختلفة — نوحّدها */
  function normalizePolicy(p) {
    if (!p) return null;
    return {
      version: p.version, updated: p.updated,
      overhead_pct: p.overheads_pct, site_setup_pct: p.site_prep_pct, risk_pct: p.risk_pct,
      deviation_alert_pct: p.price_deviation_alert_pct,
      margin_pct_by_operation: p.margin_pct_by_operation || {},
      open_categories: p.open_categories || [],
      premium_categories: p.premium_categories || [],
      unverified: p.unverified || [], note_ar: p.note_ar || ''
    };
  }

  function loadManifest() {
    if (MANIFEST) return Promise.resolve(MANIFEST);
    return get(base() + 'manifest.json').then(function (m) { MANIFEST = m; return m; });
  }
  function loadPolicy() {
    if (POLICY) return Promise.resolve(POLICY);
    return get(base() + 'policy.json').then(function (p) { POLICY = p; return p; }).catch(function () { POLICY = null; return null; });
  }

  /* يحمّل طبقة بلد: الأحدث، ولو فشل أو البند ناقص يرجع للإصدار السابق */
  function loadCountry(cc) {
    cc = cc || 'EG';
    if (CACHE[cc] && POLICY) return Promise.resolve(CACHE[cc]);
    return loadManifest().then(function (m) {
      var rel = (m.releases || []).filter(function (r) { return r.layer === 'country' && r.country === cc; })
        .sort(function (a, b) { return String(b.version).localeCompare(String(a.version)); });
      if (!rel.length) throw new Error('مفيش إصدار للبلد ' + cc);
      var latest = rel[0];
      return get(base() + latest.path).then(function (doc) {
        // الإصدار السابق للـfallback: أول إصدار أقدم بيتم تحميله فعلًا (مش بالضرورة اللي بعده مباشرة)
        var older = (function () {
          var chain = rel.slice(1);
          function next(i) {
            if (i >= chain.length) return Promise.resolve(null);
            return get(base() + chain[i].path).catch(function () { return next(i + 1); });
          }
          return next(0);
        })();
        return older.then(function (prev) {
          var idx = {};
          (doc.items || []).forEach(function (it) { idx[it.id] = it; });
          var prevIdx = {};
          if (prev) (prev.items || []).forEach(function (it) { prevIdx[it.id] = it; });
          // السياسة: من الأحدث، وإلا من الإصدار السابق (v1.3)، وإلا ملف policy.json القديم
          if (doc.policy) POLICY = normalizePolicy(doc.policy);
          else if (prev && prev.policy) POLICY = normalizePolicy(prev.policy);
          if (!POLICY) loadPolicy();
          var out = {
            doc: doc, prev: prev, items: idx, prevItems: prevIdx,
            country: doc.country, release: doc.release, fx: doc.fx,
            coverage: doc.coverage, caveats: doc.caveats_ar || []
          };
          CACHE[cc] = out;
          return out;
        });
      });
    });
  }

  /* تعديلات المستخدم — للفئات المفتوحة بس، وبتفضل بعد التحديث الشهري */
  function overrides() {
    try { return JSON.parse(localStorage.getItem(DB + '-overrides') || '{}'); } catch (e) { return {}; }
  }
  function setOverride(id, value) {
    // فئات النشرات الرسمية مقفولة: مفيش تعديل مستخدم عليها
    var cc = 'EG', c = CACHE[cc];
    if (c && c.items[id] && isPremium(c.items[id].category)) {
      var licensed = !!(root.SF_LICENSE && root.SF_LICENSE.has('prices'));
      if (!licensed) return { blocked: true, category: c.items[id].category, needs_license: true };
    }
    var o = overrides();
    if (value === '' || value === null || value === undefined || isNaN(+value)) delete o[id];
    else o[id] = +value;
    try { localStorage.setItem(DB + '-overrides', JSON.stringify(o)); } catch (e) {}
    return o;
  }
  function clearOverrides() { try { localStorage.removeItem(DB + '-overrides'); } catch (e) {} }

  /* ---------- الإدخال اليدوي المتعاقد عليه (SCHEMA §10) ---------- */
  function manualAll() {
    try { return JSON.parse(localStorage.getItem(DB + '-manual') || '{}'); } catch (e) { return {}; }
  }
  function manualFor(id) { var m = manualAll()[id]; return m || null; }
  /* الحد الأدنى: value + source_name + price_date — من غيرهم مرفوض */
  function setManual(id, entry) {
    entry = entry || {};
    var v = parseFloat(entry.value);
    var src = (entry.source_name || '').trim();
    var dt = (entry.price_date || '').trim();
    if (isNaN(v) || !src || !/^\d{4}-\d{2}-\d{2}$/.test(dt)) {
      return { rejected: true, reason: 'الإدخال اليدوي لازم قيمة + اسم المصدر + تاريخ السعر (سنة-شهر-يوم).' };
    }
    var all = manualAll();
    all[id] = {
      item_id: id, value: v, source_name: src, source_url: entry.source_url || null,
      price_date: dt, entered_at: new Date().toISOString(), entered_by: 'user', confidence: 'manual'
    };
    try { localStorage.setItem(DB + '-manual', JSON.stringify(all)); } catch (e) {}
    return { saved: true, entry: all[id] };
  }
  function clearManual(id) {
    var all = manualAll();
    if (id) delete all[id]; else all = {};
    try { localStorage.setItem(DB + '-manual', JSON.stringify(all)); } catch (e) {}
  }

  /* ---------- أساس سعر الحساب: السوق (افتراضي) أو النشرة الرسمية ---------- */
  var BASIS_KEY = DB + '-basis';
  function basisAll() { try { return JSON.parse(localStorage.getItem(BASIS_KEY) || '{}'); } catch (e) { return {}; } }
  function projectBasis() { var b = basisAll(); return b.__project === 'official' ? 'official' : 'market'; }
  function setProjectBasis(mode) {
    var b = basisAll(); b.__project = (mode === 'official') ? 'official' : 'market';
    try { localStorage.setItem(BASIS_KEY, JSON.stringify(b)); } catch (e) {}
  }
  function setItemBasis(id, mode) {
    var b = basisAll();
    if (!mode) delete b[id]; else b[id] = (mode === 'official' ? 'official' : 'market');
    try { localStorage.setItem(BASIS_KEY, JSON.stringify(b)); } catch (e) {}
  }
  function basisFor(id) { var b = basisAll(); return b[id] || projectBasis(); }
  function marketAvg(m) { return (m && m.min != null && m.max != null) ? (m.min + m.max) / 2 : null; }

  /* ---------- نسبة الحديد للبند المشتق ---------- */
  function ratioAll() { try { return JSON.parse(localStorage.getItem(DB + '-ratios') || '{}'); } catch (e) { return {}; } }
  function setRatio(id, kg) {
    var all = ratioAll();
    if (kg === '' || kg === null || isNaN(+kg) || +kg <= 0) delete all[id]; else all[id] = +kg;
    try { localStorage.setItem(DB + '-ratios', JSON.stringify(all)); } catch (e) {}
    return all;
  }

  function isOpen(category) {
    return !!(POLICY && (POLICY.open_categories || []).indexOf(category) >= 0);
  }
  function isPremium(category) {
    return !!(POLICY && (POLICY.premium_categories || []).indexOf(category) >= 0);
  }

  /* السعر الفعّال: تعديل المستخدم (لو الفئة مفتوحة) وإلا الاسترشادي */
  function effective(cc, id) {
    var c = CACHE[cc || 'EG'];
    if (!c) return null;
    var it = c.items[id];
    var usedFallback = false;
    if (it && (it.benchmark.value === null || it.benchmark.value === undefined) && c.prevItems[id] && c.prevItems[id].benchmark.value !== null) {
      it = c.prevItems[id]; usedFallback = true;
    }
    if (!it) return null;
    var o = overrides();
    var user = (isOpen(it.category) && o[id] !== undefined) ? o[id] : null;
    var bm = it.benchmark;
    var man = manualFor(id);
    var derivedInfo = null;
    var derivedValue = null;
    if (it.derived) {
      var ratio = ratioAll()[id];
      var comps = (it.derived.components || []).map(function (cid) { return effective(cc, cid); });
      derivedInfo = {
        formula_ar: it.derived.formula_ar, components: comps,
        ratio: (ratio != null ? ratio : it.derived.steel_ratio_kg_per_m3),
        ratioStatus: it.derived.ratio_status, note_ar: it.derived.note_ar
      };
      if (ratio != null && comps.length === 2 && comps[0] && comps[1] && comps[0].value && comps[1].value) {
        derivedValue = comps[0].value + (ratio / 1000 * comps[1].value);
      }
    }
    var flags = (bm.ui_flags || []).slice();
    if (bm.computed) flags.push('computed');
    if (usedFallback) flags.push('from_previous_release');
    return {
      id: it.id, name_ar: it.name_ar, name_en: it.name_en, category: it.category,
      unit: it.unit, currency: bm.currency || (c.country && c.country.currency),
      benchmark: bm.value, range_min: bm.range_min, range_max: bm.range_max,
      basis: bm.basis, computed: !!bm.computed, confidence: bm.confidence,
      status: bm.status, note_ar: bm.note_ar, price_date: bm.price_date, read_date: bm.read_date,
      market: bm.market_snapshot || null, sources: it.sources || [],
      official_value: (bm.value != null ? bm.value : null),
      market_avg: marketAvg(bm.market_snapshot),
      basis_used: basisFor(id),
      gap_pct: (function () {
        var avg = marketAvg(bm.market_snapshot);
        if (avg == null || bm.value == null) return null;
        return (bm.value - avg) / avg * 100;
      })(),
      flags: flags, user_value: user,
      manual: man,
      derived: derivedInfo,
      derived_value: derivedValue,
      value: (function () {
        if (man) return man.value;
        if (derivedValue != null) return derivedValue;
        if (user !== null) return user;
        var useMarket = basisFor(id) === 'market';
        var avg = marketAvg(bm.market_snapshot);
        if (useMarket && avg != null) return Math.round(avg * 100) / 100;
        return bm.value;
      })(),
      documented: bm.value !== null && bm.value !== undefined,
      documented_value: (bm.value !== null && bm.value !== undefined) ? bm.value : null,
      confidence_effective: man ? 'manual' : bm.confidence,
      open: isOpen(it.category), premium: isPremium(it.category),
      release: (usedFallback && c.prev ? c.prev.release : c.release)
    };
  }

  function deviation(cc, id) {
    var e = effective(cc, id);
    if (!e || !e.documented || e.user_value === null || !e.benchmark) return null;
    var pct = (e.user_value - e.benchmark) / e.benchmark * 100;
    var lim = (POLICY && POLICY.deviation_alert_pct) || 25;
    return { pct: pct, alert: Math.abs(pct) >= lim, limit: lim };
  }

  /* ربط المهن في الحاسبة بفئات العمالة في القاعدة */
  var LABOUR_MAP = {
    TR01: 'labor_steel_fixer', TR02: 'labor_carpenter_reinforced',
    TR10: 'labor_plumber', TR11: 'labor_electrician',
    TR28: 'labor_supervisor', TR29: 'labor_laborer',
    TR31: 'labor_laborer', TR32: 'labor_laborer', TR37: 'labor_laborer', TR38: 'labor_laborer',
    TR41: 'labor_laborer', TR42: 'labor_laborer', TR44: 'labor_laborer', TR48: 'labor_laborer',
    TR50: 'labor_laborer', TR65: 'labor_laborer'
  };
  function labourId(code) { return LABOUR_MAP[code] || null; }

  root.SF_PRICES = {
    loadCountry: loadCountry, loadPolicy: loadPolicy, loadManifest: loadManifest,
    effective: effective, deviation: deviation, overrides: overrides, setOverride: setOverride,
    clearOverrides: clearOverrides, isOpen: isOpen, isPremium: isPremium,
    manualAll: manualAll, manualFor: manualFor, setManual: setManual, clearManual: clearManual,
    setRatio: setRatio, ratioAll: ratioAll,
    projectBasis: projectBasis, setProjectBasis: setProjectBasis, setItemBasis: setItemBasis, basisFor: basisFor,
    labourId: labourId, policy: function () { return POLICY; },
    cache: function () { return CACHE; },
    releaseInfo: function () {
      var c = CACHE['EG']; if (!c || !c.release) return null;
      var r = c.release, newest = null;
      var arr = Array.isArray(c.items) ? c.items : Object.keys(c.items || {}).map(function (k) { return c.items[k]; });
      arr.forEach(function (it) {
        var d = it.benchmark && it.benchmark.price_date;
        if (d && (!newest || d > newest)) newest = d;
      });
      return { release: r.version, generated_at: r.generated_at, newest_price_date: newest };
    }
  };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/pricing.js ==== */
/* محرك التسعير — بيحسب سعر بند من قاعدة الأسعار + النسب المقفولة.
   القواعد: كل مبلغ معاه مصدره وتاريخه · اللي مش موثّق يبقى null (مش صفر) ·
   مجموع المكوّنات = السعر النهائي بالحساب · مفيش رقم مكتوب بالإيد. */
(function (root) {
  'use strict';

  function num(v) { return (typeof v === 'number' && isFinite(v)) ? v : null; }

  /* بنود القاعدة: item فيه benchmark.value و range_min/range_max و as_of (تاريخ السعر) */
  function itemList(db) {
    var it = (db && db.items) || [];
    if (Array.isArray(it)) return it;
    return Object.keys(it).map(function (k) { var v = it[k] || {}; if (!v.id) v.id = k; return v; });
  }
  function itemById(db, id) {
    var items = itemList(db);
    for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i];
    return null;
  }

  function priceOf(item) {
    var b = (item && item.benchmark) || {};
    var v = num(b.value);
    return {
      value: v,                                  // null لو مش موثّق
      min: num(b.range_min), max: num(b.range_max),
      basis: b.basis || null,
      as_of: b.as_of || b.date || (item && item.price_date) || null,
      source: b.source || (item && item.source) || null
    };
  }

  /* الفقد: لازم يكون موثّق في قاعدة الأسعار أو يدخله المستخدم.
     مفيش منتصف نطاق تلقائي — رقم مش موثّق داخل الإجمالي أخطر من مفيش رقم. */
  function wasteFor(category, db) {
    var fromDb = db && db.waste_by_category && db.waste_by_category[category];
    if (fromDb && typeof fromDb.min === 'number') {
      return { min: fromDb.min, max: fromDb.max, source: 'قاعدة الأسعار — إصدار ' + ((db.release || {}).version || ''),
               as_of: (db.release || {}).price_period || null };
    }
    return { min: null, max: null, source: null, as_of: null, unverified: true };
  }

  /* opts: qty · waste_pct · waste_on ('materials' | 'all') · operation (مفتاح الهامش) · policy */
  function price(item, opts) {
    opts = opts || {};
    var p = priceOf(item);
    var qty = num(opts.qty);
    var out = { item: item ? item.id : null, name: item ? (item.name_ar || item.id) : null, unit: item ? item.unit : null,
                qty: qty, unit_price: p, lines: [], total: null, status: 'ok', notes: [] };

    /* الفئات المميزة بتفتح بكود الترخيص بس — قبل أي حساب */
    var polCats = (opts.policy || {});
    var prem = polCats.premium_categories || [];
    var tier = (root.SF_LICENSE && root.SF_LICENSE.tier) ? root.SF_LICENSE.tier() : 'free';
    if (item && prem.indexOf(item.category) >= 0 && tier !== 'premium') {
      out.status = 'locked';
      out.notes.push('الفئة دي بتفتح بكود الترخيص — السعر مش بيتحسب.');
      return out;
    }
    if (p.value == null) { out.status = 'unverified'; out.notes.push('السعر غير موثّق في القاعدة — مش صفر.'); return out; }
    if (qty == null || qty <= 0) { out.status = 'no_qty'; out.notes.push('الكمية مش مدخلة.'); return out; }

    var base = p.value * qty;
    var rel = (opts.db && opts.db.release) || {};
    var srcBase = 'قاعدة الأسعار — إصدار ' + (rel.version || '');
    var asOfBase = p.as_of || rel.price_period || null;
    if (asOfBase && rel.version && String(asOfBase) === String(rel.version)) asOfBase = null;   // مفيش تكرار لنفس القيمة
    out.lines.push({ k: 'base', ar: 'قيمة الخامة', v: base, src: srcBase, as_of: asOfBase });

    /* العمالة بند منفصل: ساعات × معدل (أو مبلغ صريح). مش داخلة في الفقد إلا لو المستخدم اختار كده. */
    var labor = 0;
    if (opts.labor) {
      var lh = num(opts.labor.hours), lr = num(opts.labor.rate);
      labor = (lh != null && lr != null) ? lh * lr : (num(opts.labor.value) || 0);
      if (labor) out.lines.push({ k: 'labor', ar: 'عمالة', v: labor, src: opts.labor.source || null, as_of: opts.labor.as_of || null });
    }

    var wInfo = wasteFor(item ? item.category : null, opts.db || null);
    var wastePct = num(opts.waste_pct);
    var wasteUser = false;
    if (wastePct == null && wInfo.min != null && wInfo.max != null) {
      wastePct = (wInfo.min + wInfo.max) / 2;      // منتصف نطاق **موثّق** في القاعدة
      out.notes.push('الفقد محسوب على منتصف نطاق القاعدة (' + wInfo.min + '–' + wInfo.max + '٪).');
    } else if (wastePct != null) {
      wasteUser = true;
    }
    if (wastePct == null) {
      out.status = 'need_waste';
      out.notes.push('نسبة الفقد للفئة دي مش موثّقة في قاعدة الأسعار — اكتبها بنفسك. مش هحسب برقم مخترع.');
      out.waste_info = wInfo;
      return out;
    }
    var wasteOnAll = opts.waste_on === 'all';
    var wasteBase = wasteOnAll ? (base + labor) : base;   // الافتراضي: الخامات بس
    var waste = wasteBase * wastePct / 100;
    out.lines.push({ k: 'waste',
      ar: 'الفقد ' + wastePct + '%' + (wasteOnAll ? ' (خامات + عمالة)' : ' (خامات فقط)'),
      v: waste,
      src: wasteUser ? 'نسبة أدخلها المستخدم' : wInfo.source,
      as_of: wasteUser ? null : wInfo.as_of });
    out.waste_info = wInfo;

    var pol = opts.policy || {};
    var sub = base + labor + waste;
    var oh = sub * (num(pol.overhead_pct) || 0) / 100;
    var site = sub * (num(pol.site_setup_pct) || 0) / 100;
    var risk = sub * (num(pol.risk_pct) || 0) / 100;
    var polSrc = 'السياسة المقفولة' + (pol.version ? ' ' + pol.version : '');
    var polAsOf = pol.updated || null;
    out.lines.push({ k: 'overhead', ar: 'إداريات ' + (pol.overhead_pct || 0) + '%', v: oh, src: polSrc, as_of: polAsOf });
    out.lines.push({ k: 'site', ar: 'تجهيز موقع ' + (pol.site_setup_pct || 0) + '%', v: site, src: polSrc, as_of: polAsOf });
    out.lines.push({ k: 'risk', ar: 'مخاطرة ' + (pol.risk_pct || 0) + '%', v: risk, src: polSrc, as_of: polAsOf });

    var cost = sub + oh + site + risk;
    out.cost = cost;

    var mPct = (pol.margin_pct_by_operation || {})[opts.operation || 'construction'];
    if (mPct == null) { out.notes.push('هامش العملية مش محدد — السعر بيطلع بتكلفته بس.'); }
    else {
      var margin = cost * mPct / 100;
      out.lines.push({ k: 'margin', ar: 'هامش ' + mPct + '%', v: margin, src: polSrc, as_of: polAsOf });
      cost += margin;
    }
    out.total = cost;

    /* فحص: مجموع السطور = الإجمالي */
    var sum = out.lines.reduce(function (a, l) { return a + l.v; }, 0);
    out.checksum = { sum: sum, total: out.total, ok: Math.abs(sum - out.total) < 0.01 };
    if (!out.checksum.ok) { out.status = 'mismatch'; out.notes.push('مجموع السطور مش مطابق للإجمالي.'); }
    return out;
  }

  root.SF_PRICING = { price: price, priceOf: priceOf, itemById: itemById, itemList: itemList, wasteFor: wasteFor };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/pricing-ui.js ==== */
/* واجهة تسعير البند — عربي/إنجليزي من البداية.
   مفيش رقم مكتوب بالإيد: كل حاجة من قاعدة الأسعار أو من مدخلات المستخدم. */
(function (root) {
  'use strict';
  var DB = null, POL = null;

  function EN() { return !!(root.SF_EN && root.SF_EN()); }
  function L(ar, en) { return EN() ? en : ar; }

  function $(id) { return document.getElementById(id); }
  function fmt(v) { return (v == null) ? '—' : Math.round(v).toLocaleString('en-US'); }
  /* أي رقم إصدار أو تاريخ لاتيني بيتعزل عشان ما يتقلبش في السياق العربي */
  function iso(t) {
    return String(t == null ? '' : t).replace(/(\d{4}-\d{2}(?:-\d{2})?(?:\.\d+)?)/g, '<bdi dir="ltr">$1</bdi>');
  }

  function load() {
    if (!root.SF_PRICES) return Promise.resolve(null);
    return Promise.all([root.SF_PRICES.loadCountry('EG'), root.SF_PRICES.loadManifest().catch(function () { return null; })])
      .then(function (r) {
        DB = r[0];
        POL = root.SF_PRICES.policy ? root.SF_PRICES.policy() : null;
        return DB;
      }).catch(function () { return null; });
  }

  /* نصوص الواجهة: بتتطبق على العناصر الثابتة وقت التهيئة */
  function paintChrome() {
    var card = $('prCard');
    if (!card) return;
    var h = card.querySelector('h3');
    if (h) h.textContent = L('تسعير بند من قاعدة الأسعار', 'Price an item from the price base');
    var lead = card.querySelector('p.lead');
    if (lead) lead.textContent = L('السعر بيتبني من قاعدة أسعار بتاريخها + النسب المقفولة. أي بند سعره غير موثّق بيظهر كده ومش بيتحسب صفر.',
      'The price is built from the dated price base plus the locked ratios. An item with no documented price says so and is never counted as zero.');
    var labels = card.querySelectorAll('.pr-grid label');
    var arLabels = ['البند', 'الكمية', 'ساعات العمالة', 'معدل الساعة (ج.م)', 'أساس الفقد', 'نسبة الفقد % (اختياري)'];
    var enLabels = ['Item', 'Quantity', 'Labour hours', 'Hourly rate (EGP)', 'Waste basis', 'Waste % (optional)'];
    labels.forEach(function (lb, i) {
      var txt = lb.childNodes[0];
      if (txt && txt.nodeType === 3) txt.nodeValue = L(arLabels[i] || '', enLabels[i] || '');
    });
    var qty = $('prQty'); if (qty) qty.placeholder = '0';
    var wEl = $('prWaste');
    if (wEl) wEl.placeholder = L('إلزامية لو الفئة مش موثّقة', 'required if no range');
    var wLab = $('prWaste') && $('prWaste').parentNode && $('prWaste').parentNode.childNodes[0];
    if (wLab && wLab.nodeType === 3) wLab.nodeValue = L('نسبة الفقد %', 'Waste %');
    var wo = $('prWasteOn');
    if (wo && wo.options.length >= 2) {
      wo.options[0].text = L('خامات فقط', 'Materials only');
      wo.options[1].text = L('خامات + عمالة', 'Materials + labour');
    }
    var go = $('prGo'); if (go) go.textContent = L('احسب', 'Calculate');
    /* سطر سعر البند المختار: محلي + عالمي + تاريخ + مصدر + قديم + الفرق */
    var sel = $('prItem');
    if (sel && !$('prPrice')) {
      var box = document.createElement('div');
      box.id = 'prPrice';
      box.className = 'pr-price';
      var host = sel.closest('label') || sel.parentNode;
      if (host && host.parentNode) host.parentNode.insertBefore(box, host.nextSibling);
    }
    if (sel && !sel.__sfPriceBound) {
      sel.__sfPriceBound = true;
      sel.addEventListener('change', function () { paintPrice(); paintOver(); });
    }
    paintPrice();
  }

  function paintPrice() {
    var box = $('prPrice');
    if (!box || !DB) return;
    var id = ($('prItem') || {}).value;
    var item = root.SF_PRICING && id ? root.SF_PRICING.itemById(DB, id) : null;
    box.innerHTML = item ? priceLine(item) : '';
  }

  function fillItems() {
    var sel = $('prItem');
    if (!sel || !DB) return;
    var list = root.SF_PRICING ? root.SF_PRICING.itemList(DB) : [];
    if (!list.length) { sel.innerHTML = '<option value="">' + L('مفيش بنود في القاعدة', 'No items in the base') + '</option>'; return; }
    sel.innerHTML = list.map(function (it) {
      var ok = it.benchmark && typeof it.benchmark.value === 'number';
      var locked = ((POL && POL.premium_categories) || []).indexOf(it.category) >= 0 && (!window.SF_LICENSE || window.SF_LICENSE.tier() !== 'premium');
      return '<option value="' + it.id + '">' + (EN() && it.name_en ? it.name_en : (it.name_ar || it.id)) + ' — ' + (window.SF_UNIT ? window.SF_UNIT(it.unit) : it.unit) +
        (locked ? L(' (بالترخيص)', ' (license only)') : (ok ? '' : L(' (غير موثّق)', ' (undocumented)'))) + '</option>';
    }).join('');
    paintPrice();
  }


  /* ---------- سطر سعر البند: محلي + عالمي + تاريخ + مصدر + قديم + الفرق ---------- */
  function money(v, cur) {
    if (v == null || !isFinite(v)) return null;
    return fmt(v) + ' ' + (cur || 'EGP');
  }
  function priceLine(item) {
    if (!item) return '';
    var b = item.benchmark || {};
    var rel = (DB && DB.release) || {};
    var cur = item.currency || rel.currency || 'EGP';
    var asOf = b.price_date || b.as_of || item.as_of || null;
    var stale = b.stale === true || item.stale === true || (b.status && b.status === 'stale');
    var val = (typeof b.value === 'number') ? b.value : (typeof item.value === 'number' ? item.value : null);
    var g = item.global || item.world || null;      // السعر العالمي لو موجود في الإصدار
    var src = b.source || b.source_name || item.source || null;
    if (!src) {
      var basisTxt = b.basis === 'official' ? L('نشرة رسمية', 'Official bulletin')
        : (b.basis === 'market' ? L('سوق', 'Market') : null);
      if (basisTxt) {
        src = basisTxt;
        if (typeof b.sources_count === 'number' && b.sources_count > 1) src += ' · ' + b.sources_count + L(' مصادر', ' sources');
      }
    }
    var ms = b.market_snapshot || null;
    var prev = (typeof b.prev_value === 'number') ? b.prev_value : (typeof item.prev_value === 'number' ? item.prev_value : null);
    var chg = (typeof b.change === 'number') ? b.change : (typeof item.change === 'number' ? item.change : null);
    if (chg == null && prev != null && val != null && prev !== 0) chg = (val - prev) / prev * 100;

    var h = '<div class="pr-price">';
    if (val == null) {
      h += '<div class="pr-prow"><span class="pr-tag need">' + L('محتاج سعر', 'Needs a price') + '</span>' +
           '<span class="pr-pval">' + L('البند ده مش متسعّر في القاعدة — مش هيحسب.', 'This item has no price in the base — it will not be calculated.') + '</span></div>';
    } else {
      h += '<div class="pr-prow"><span class="pr-lab">' + L('المحلي', 'Local') + '</span><b class="pr-pval">' + money(val, cur) + '</b>' +
           (asOf ? '<span class="pr-date">' + iso(asOf) + '</span>' : '') +
           (stale ? '<span class="pr-tag stale">' + L('قديم', 'Stale') + '</span>' : '') + '</div>';
      if (g && (typeof g.value === 'number')) {
        h += '<div class="pr-prow"><span class="pr-lab">' + L('العالمي', 'Global') + '</span><b class="pr-pval">' + money(g.value, g.currency || 'USD') + '</b>' +
             (g.as_of || g.price_date ? '<span class="pr-date">' + iso(g.as_of || g.price_date) + '</span>' : '') +
             (g.source ? '<span class="pr-src">' + g.source + '</span>' : '') + '</div>';
      }
      if (chg != null && isFinite(chg) && Math.abs(chg) >= 0.05) {
        var up = chg > 0;
        h += '<div class="pr-prow"><span class="pr-tag ' + (up ? 'up' : 'down') + '">' +
             (up ? L('أغلى من آخر سعر بـ', 'Up from the last price by ') : L('أرخص من آخر سعر بـ', 'Down from the last price by ')) +
             Math.abs(chg).toFixed(1) + '%</span></div>';
      }
    }
    if (ms && typeof ms.min === 'number' && typeof ms.max === 'number') {
        h += '<div class="pr-prow"><span class="pr-lab">' + L('السوق', 'Market') + '</span><b class="pr-pval">' +
             money(ms.min, cur) + ' – ' + money(ms.max, cur) + '</b>' +
             (ms.date ? '<span class="pr-date">' + iso(ms.date) + '</span>' : '') +
             (ms.relation === 'below_official' ? '<span class="pr-tag need">' + L('أقل من الرسمي', 'Below official') + '</span>' : '') + '</div>';
    }
    if (src) h += '<div class="pr-prow pr-srcrow"><span class="pr-lab">' + L('المصدر', 'Source') + '</span><span class="pr-src">' + src + '</span></div>';
    h += '</div>';
    return h;
  }

  /* ---------- النسب المقفولة: من سياسة قاعدة الأسعار، بتاريخها ومصدرها ---------- */
  function pct(v) { return (typeof v === 'number' && isFinite(v)) ? (v + '%') : '—'; }
  function openCats() { return (POL && POL.open_categories) || []; }
  function isOpen(cat) { return openCats().indexOf(cat) >= 0; }
  function paintPolicy() {
    if (!POL) return;
    var set = function (id, v) { var e = $(id); if (e) e.textContent = v; };
    set('polOh', pct(POL.overheads_pct));
    set('polSite', pct(POL.site_prep_pct));
    set('polRisk', pct(POL.risk_pct));
    set('polDev', pct(POL.price_deviation_alert_pct));
    var names = { labour: L('عمالة', 'labour'), aggregate: L('ركام', 'aggregate'), masonry: L('طوب/بلوك', 'masonry'),
                  steel: L('حديد', 'steel'), cement: L('أسمنت', 'cement'), concrete: L('خرسانة', 'concrete'),
                  paint: L('دهانات', 'paint'), pipes: L('مواسير', 'pipes'), electrical: L('كهرباء', 'electrical'), fuel: L('وقود', 'fuel') };
    set('polOpen', openCats().map(function (c) { return names[c] || c; }).join(' · ') || '—');
    var m = $('polMeta');
    if (m) {
      m.textContent = (POL.version ? 'policy v' + POL.version : '') + (POL.updated ? ' · ' + POL.updated : '') +
        (POL.approved_by ? ' · ' + POL.approved_by : '');
      m.title = POL.source || '';
    }
  }
  /* ---------- سعر المستخدم للفئات المفتوحة: يتخزن محليًا ويُستخدم في الحساب ---------- */
  function overKey(id) { return 'sf_price_over_' + ((DB && DB.country) || 'EG') + '_' + id; }
  function getOver(id) { try { var v = parseFloat(localStorage.getItem(overKey(id))); return isFinite(v) && v > 0 ? v : null; } catch (e) { return null; } }
  function setOver(id, v) { try { if (v == null) localStorage.removeItem(overKey(id)); else localStorage.setItem(overKey(id), String(v)); } catch (e) {} }
  function paintOver() {
    var box = $('prOver'), wrap = $('prOverWrap');
    if (!box || !DB) return;
    var id = ($('prItem') || {}).value;
    var item = root.SF_PRICING && id ? root.SF_PRICING.itemById(DB, id) : null;
    var open = !!(item && isOpen(item.category));
    box.disabled = !open;
    if (!open) { box.value = ''; if (wrap) wrap.title = L('الفئة دي مقفولة — سعرها من القاعدة بس.', 'This category is closed — its price comes from the base only.'); return; }
    if (wrap) wrap.title = L('سعرك بيستخدم في الحساب ويظهر في المصدر كـ«سعرك».', 'Your price is used in the calculation and shown as “yours”.');
    var v = getOver(id);
    box.value = v != null ? v : '';
    box.oninput = function () { var x = parseFloat(box.value); setOver(id, isFinite(x) && x > 0 ? x : null); };
  }

  function render(res) {
    var out = $('prOut');
    if (!out) return;
    if (!res) { out.innerHTML = '<div class="pr-none">' + L('قاعدة الأسعار مش متاحة على الجهاز ده.', 'The price base is not available on this device.') + '</div>'; return; }
    if (res.status === 'need_waste') {
      out.innerHTML = '<div class="pr-none"><b>' + L('خانة الفقد إلزامية للفئة دي.', 'The waste field is required for this category.') + '</b> ' +
        L('نسبتها مش موثّقة في قاعدة الأسعار — اكتب النسبة بنفسك. مش هحسب برقم مخترع.', 'Its range is not documented in the price base — enter the percentage yourself. I will not calculate with an invented number.') + '</div>';
      var w = $('prWaste'); if (w) { w.classList.add('req'); w.focus(); }
      return;
    }
    if (res.status === 'unverified') {
      out.innerHTML = '<div class="pr-none"><b>' + L('مش هينفع أحسب.', 'Cannot calculate.') + '</b> ' + (res.notes || []).join(' ') + '</div>';
      return;
    }
    var rows = res.lines.map(function (l) {
      return '<tr><td>' + l.ar + '</td><td class="n">' + fmt(l.v) + '</td><td class="s">' +
        (l.src ? '<bdi>' + iso(l.src) + '</bdi>' + (l.as_of ? ' · ' + iso(l.as_of) : '') : '—') + '</td></tr>';
    }).join('');
    out.innerHTML =
      '<table class="pr-tbl"><thead><tr><th>' + L('البند', 'Line') + '</th><th>' + L('القيمة (ج.م)', 'Amount (EGP)') + '</th><th>' + L('المصدر والتاريخ', 'Source and date') + '</th></tr></thead><tbody>' + rows +
      '<tr class="tot"><td>' + L('الإجمالي', 'Total') + '</td><td class="n">' + fmt(res.total) + '</td><td class="s">' +
      (res.checksum && res.checksum.ok ? L('مجموع السطور مطابق', 'Lines add up') : L('مش مطابق — راجع', 'Does not add up — check')) + '</td></tr></tbody></table>' +
      (res.notes && res.notes.length ? '<div class="pr-note">' + res.notes.join(' ') + '</div>' : '');
  }

  function calc() {
    if (!root.SF_PRICING || !DB) return;
    var id = ($('prItem') || {}).value;
    var item = root.SF_PRICING.itemById(DB, id);
    var hours = parseFloat(($('prHours') || {}).value);
    var rate = parseFloat(($('prRate') || {}).value);
    var waste = parseFloat(($('prWaste') || {}).value);
    var wEl = $('prWaste'); if (wEl) wEl.classList.remove('req');
    var _ov = (item && isOpen(item.category)) ? getOver(item.id) : null;
    if (_ov != null) {
      item = Object.assign({}, item, { benchmark: Object.assign({}, item.benchmark || {}, {
        value: _ov,
        source: L('سعرك — إدخال المستخدم', 'Your price — entered by you'),
        price_date: new Date().toISOString().slice(0, 10),
        note_ar: L('سعرك الخاص لهذا البند. القاعدة عند ' + fmt((item.benchmark || {}).value) + '.', 'Your own price for this item.')
      }) });
    }
    var res = root.SF_PRICING.price(item, {
      qty: parseFloat(($('prQty') || {}).value),
      waste_pct: isFinite(waste) ? waste : null,
      waste_on: ($('prWasteOn') || {}).value || 'materials',
      labor: (isFinite(hours) && isFinite(rate)) ? { hours: hours, rate: rate, source: L('مدخل من المستخدم', 'Entered by the user') } : null,
      operation: 'construction',
      policy: POL,
      db: DB
    });
    render(res);
  }

  function init() {
    if (!$('prCard')) return;
    paintChrome();
    paintPolicy();
    paintOver();
    var go = $('prGo');
    if (go) go.onclick = calc;
    if (!DB) load().then(function () { fillItems(); });
    else fillItems();
  }

  root.SF_PRICING_UI = { init: init, calc: calc, load: load, paint: paintChrome };
  document.addEventListener('DOMContentLoaded', function () { setTimeout(function () { if ($('prCard')) init(); }, 600); });
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/editions.js ==== */
/* إدارة الإصدارات المضافة من مجلد — محفوظة على الجهاز في IndexedDB */
(function (root) {
  'use strict';
  var DB = 'sf-editions', STORE = 'editions', VERSION = 1;

  function open() {
    return new Promise(function (res, rej) {
      var r = indexedDB.open(DB, VERSION);
      r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function run(mode, fn) {
    return open().then(function (db) {
      return new Promise(function (res, rej) {
        var t = db.transaction(STORE, mode), s = t.objectStore(STORE), out;
        var req = fn(s);
        if (req) req.onsuccess = function () { out = req.result; };
        t.oncomplete = function () { db.close(); res(out); };
        t.onerror = function () { db.close(); rej(t.error); };
      });
    });
  }

  function list() {
    return run('readonly', function (s) { return s.getAll(); }).then(function (rows) {
      return (rows || []).filter(function (r) { return r && r.name && r.files && r.files.length; });
    }).catch(function () { return []; });
  }
  function save(name, files) {
    return run('readwrite', function (s) { return s.put({ name: name, files: files, savedAt: Date.now() }, name); });
  }
  function remove(name) {
    return run('readwrite', function (s) { return s.delete(name); });
  }

  /* يدمج الإصدارات المحفوظة مع إصدارات الملف المدمج */
  function merge(state, setEditions, baseNames) {
    return list().then(function (rows) {
      state.added = state.added || {};
      var names = (baseNames || []).slice();
      rows.forEach(function (r) {
        state.added[r.name] = r.files;
        r.files.forEach(function (f) { names.push(r.name + '/' + f.path); });
      });
      if (rows.length) setEditions(names);
      return rows;
    }).catch(function () { return []; });
  }

  /* بيرجّع ملفات الإصدار المختار: من الملف المدمج أو من الإصدارات المضافة */
  function entriesFor(state, edition) {
    var added = state && state.added && state.added[edition];
    if (added && added.length) {
      return Promise.resolve(added.map(function (f) { return { path: edition + '/' + f.path, data: new Uint8Array(f.data) }; }));
    }
    var prefix = edition + '/';
    return root.SFEngine.unzip(state.bytes, function (n) { return n.indexOf(prefix) === 0; })
      .then(function (entries) { return entries.map(function (e) { return { path: e.name, data: e.data }; }); });
  }

  root.SF_EDITIONS = { list: list, save: save, remove: remove, merge: merge, entriesFor: entriesFor };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/docx-viewer.js ==== */
/* ===================== عارض المستند: docx → HTML منسّق =====================
   بيقرأ word/document.xml ويبني نفس الهيكل: فقرات بأنماطها، جداول كجداول
   (خلايا مدموجة، تظليل، حدود)، اتجاه RTL/LTR، وأحجام الخطوط الحقيقية.
   مفيش نص بيتجمّع تحت بعض: كل عنصر بيرجع لعنصره.
*/
(function (root) {
  'use strict';
  const dec = new TextDecoder('utf-8');

  function decodeXml(s) {
    return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'").replace(/&amp;/g, '&')
      .replace(/&#x([0-9a-fA-F]+);/g, (m, h) => String.fromCodePoint(parseInt(h, 16)))
      .replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(parseInt(d, 10)));
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function attr(tag, name) {
    const m = tag && tag.match(new RegExp(name + '="([^"]*)"'));
    return m ? m[1] : null;
  }
  function blocks(xml, tag) {
    const rx = new RegExp('<' + tag + '\\b[^>]*?(/?)>|</' + tag + '>', 'g');
    const out = []; const stack = []; let m;
    while ((m = rx.exec(xml))) {
      if (m[0].startsWith('</')) {
        const s = stack.pop();
        if (s !== undefined && !stack.length) out.push({ start: s, end: m.index + m[0].length });
      } else if (m[1] === '/') {
        if (!stack.length) out.push({ start: m.index, end: m.index + m[0].length, empty: true });
      } else stack.push(m.index);
    }
    return out;
  }
  /* الفقرات والجداول على المستوى الأعلى بالترتيب */
  function topBlocks(xml) {
    const marks = [];
    for (const b of blocks(xml, 'w:tbl')) marks.push({ start: b.start, end: b.end, kind: 'tbl' });
    for (const b of blocks(xml, 'w:p')) {
      if (marks.some(t => b.start > t.start && b.end <= t.end)) continue;
      marks.push({ start: b.start, end: b.end, kind: 'p', empty: b.empty });
    }
    marks.sort((a, b) => a.start - b.start);
    const out = []; let last = -1;
    for (const m of marks) { if (m.start < last) continue; out.push(m); last = m.end; }
    return out.map(m => ({ kind: m.kind, xml: xml.slice(m.start, m.end) }));
  }

  const SIZE = v => (v ? Math.round(parseFloat(v) / 2 * 10) / 10 : null);

  function runStyle(rPr) {
    const st = {};
    if (!rPr) return st;
    if (/<w:b\b(?![^>]*w:val="(0|false)")/.test(rPr)) st.bold = true;
    if (/<w:i\b(?![^>]*w:val="(0|false)")/.test(rPr)) st.italic = true;
    if (/<w:u\b[^>]*w:val="(single|double|thick|wave)"/.test(rPr)) st.underline = true;
    const sz = attr((rPr.match(/<w:sz w:val="(\d+)"[^>]*>/) || [''])[0], 'w:val');
    if (sz) st.pt = SIZE(sz);
    const col = (rPr.match(/<w:color w:val="([0-9A-Fa-f]{6})"/) || [])[1];
    if (col) st.color = '#' + col;
    const hl = (rPr.match(/<w:highlight w:val="([a-z]+)"/) || [])[1];
    if (hl && hl !== 'none') st.hl = hl;
    return st;
  }

  function inlineHtml(pxml) {
    let out = '';
    const rx = /<w:r\b[^>]*>([\s\S]*?)<\/w:r>/g;
    let m;
    while ((m = rx.exec(pxml))) {
      const inner = m[1];
      const rPr = (inner.match(/<w:rPr>[\s\S]*?<\/w:rPr>/) || [''])[0];
      const st = runStyle(rPr);
      let text = '';
      const trx = /<w:t\b[^>]*>([\s\S]*?)<\/w:t>|<w:br\b[^>]*\/>|<w:tab\b[^>]*\/>/g;
      let r;
      while ((r = trx.exec(inner))) {
        if (r[0].startsWith('<w:br')) text += '\n';
        else if (r[0].startsWith('<w:tab')) text += '\u00A0\u00A0';
        else text += decodeXml(r[1]);
      }
      if (!text) continue;
      const parts = text.split('\n');
      const css = [];
      if (st.pt) css.push('font-size:' + st.pt + 'pt');
      if (st.bold) css.push('font-weight:700');
      if (st.italic) css.push('font-style:italic');
      if (st.underline) css.push('text-decoration:underline');
      if (st.color) css.push('color:' + st.color);
      const span = (t) => t ? '<span' + (css.length ? ' style="' + css.join(';') + '"' : '') + '>' + esc(t) + '</span>' : '';
      out += parts.map((p, i) => (i ? '<br>' : '') + span(p)).join('');
    }
    return out;
  }

  function paraStyle(pxml) {
    const pPr = (pxml.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0];
    const css = [];
    // في بعض الملفات فيه أكتر من w:jc في نفس pPr (تعديل الإنتاج بيضيف واحد جديد) — الأخير هو المعمول به
    const jcAll = [...pPr.matchAll(/<w:jc w:val="([a-z]+)"/g)];
    const jc = jcAll.length ? jcAll[jcAll.length - 1][1] : null;
    if (jc === 'center') css.push('text-align:center');
    else if (jc === 'both') css.push('text-align:justify');
    else if (jc === 'left') css.push('text-align:left');
    else if (jc === 'right') css.push('text-align:right');
    const ind = pPr.match(/<w:ind\b[^>]*>/);
    if (ind) {
      const l = attr(ind[0], 'w:left') || attr(ind[0], 'w:start');
      const r = attr(ind[0], 'w:right') || attr(ind[0], 'w:end');
      if (l) css.push('margin-inline-start:' + Math.round(parseInt(l) / 20) + 'pt');
      if (r) css.push('margin-inline-end:' + Math.round(parseInt(r) / 20) + 'pt');
    }
    const bdr = pPr.match(/<w:pBdr>[\s\S]*?<\/w:pBdr>/);
    if (bdr && /<w:bottom\b/.test(bdr[0])) {
      const szv = (bdr[0].match(/<w:bottom[^>]*w:sz="(\d+)"/) || [])[1] || '6';
      const col = (bdr[0].match(/<w:bottom[^>]*w:color="([0-9A-Fa-f]{6})"/) || [])[1];
      css.push('border-bottom:' + Math.max(1, Math.round(parseInt(szv) / 8)) + 'px solid ' + (col ? '#' + col : '#d8d3c8'));
      css.push('padding-bottom:2px');
    }
    const shd = (pPr.match(/<w:shd[^>]*w:fill="([0-9A-Fa-f]{6})"/) || [])[1];
    if (shd && shd !== 'auto') css.push('background:#' + shd);
    const sp = pPr.match(/<w:spacing\b[^>]*>/);
    if (sp) {
      const before = attr(sp[0], 'w:before'), after = attr(sp[0], 'w:after');
      if (before) css.push('margin-top:' + Math.round(parseInt(before) / 20) + 'pt');
      if (after) css.push('margin-bottom:' + Math.round(parseInt(after) / 20) + 'pt');
    }
    return css.join(';');
  }

  function renderPara(pxml, inCell) {
    const body = inlineHtml(pxml);
    if (!body.trim() && !inCell) return '<p class="p empty">&nbsp;</p>';
    const css = paraStyle(pxml);
    return '<p class="p"' + (css ? ' style="' + css + '"' : '') + '>' + (body || '&nbsp;') + '</p>';
  }

  function cellBorders(tcPr) {
    if (!tcPr) return '';
    const b = tcPr.match(/<w:tcBorders>[\s\S]*?<\/w:tcBorders>/);
    if (!b) return '';
    const side = (n) => {
      const t = (b[0].match(new RegExp('<' + n + '\\b[^>]*>')) || [''])[0];
      if (!t || /w:val="(nil|none)"/.test(t)) return null;
      const szv = attr(t, 'w:sz') || '4';
      const col = attr(t, 'w:color');
      return Math.max(1, Math.round(parseInt(szv) / 8)) + 'px solid ' + (col && col !== 'auto' ? '#' + col : '#cfc9bc');
    };
    const css = [];
    ['top', 'bottom', 'left', 'right'].forEach(s => { const v = side(s); if (v) css.push('border-' + s + ':' + v); });
    return css.join(';');
  }

  function tableStyle(tblXml) {
    const pr = (tblXml.match(/<w:tblPr>[\s\S]*?<\/w:tblPr>/) || [''])[0];
    let b = (pr.match(/<w:tblBorders>[\s\S]*?<\/w:tblBorders>/) || [''])[0];
    // جداول Table Grid من غير w:tblBorders لازم يظهر لها حدود
    if (!b) {
      const st = (pr.match(/<w:tblStyle w:val="([^"]+)"/) || [])[1];
      if (st && /grid/i.test(st)) b = '<w:top w:val="single" w:sz="4" w:color="000000"/>';
    }
    const side = (n, scope) => {
      const src = scope || b;
      const t = (src.match(new RegExp('<w:' + n + '\\b[^>]*>')) || [''])[0];
      if (!t) return null;
      if (/w:val="(nil|none)"/.test(t)) return { nil: true };
      return { sz: parseInt(attr(t, 'w:sz') || '4', 10), color: attr(t, 'w:color') || 'auto' };
    };
    const top = side('top'), insideV = side('insideV'), insideH = side('insideH');
    const css = [];
    if (top && !top.nil) {
      const px = Math.max(1, Math.round((top.sz || 4) / 8));
      const col = (top.color && top.color !== 'auto') ? '#' + top.color : '#cfc9bc';
      css.push('--dtb:' + px + 'px solid ' + col);
      if (insideV && insideV.nil) css.push('--dtv:0');
      if (insideH && insideH.nil) css.push('--dth:0');
    } else css.push('--dtb:0');
    const mar = (pr.match(/<w:tblCellMar>[\s\S]*?<\/w:tblCellMar>/) || [''])[0];
    // وورد: افتراضي 0 فوق/تحت و108dxa (5.4pt) يمين/شمال
    const g = (n, dflt) => {
      if (!mar) return dflt;
      const t = (mar.match(new RegExp('<w:' + n + '\\b[^>]*>')) || [''])[0];
      const w = t ? attr(t, 'w:w') : null;
      return w ? Math.max(0, Math.round(parseInt(w, 10) / 15)) : dflt;
    };
    css.push('--dtpv:' + g('top', 0) + 'px');
    css.push('--dtph:' + g('left', 7) + 'px');
    const jc = (pr.match(/<w:jc w:val="([a-z]+)"/) || [])[1];
    if (jc === 'center') css.push('margin-inline:auto');
    return css.join(';');
  }

  function renderTable(tblXml) {
    const rows = blocks(tblXml, 'w:tr');
    const gridCols = (tblXml.match(/<w:gridCol[^>]*>/g) || []).map(t => parseInt(attr(t, 'w:w') || '0', 10));
    const totalW = gridCols.reduce((a, b) => a + b, 0) || 1;
    const tstyle = tableStyle(tblXml);

    let html = '<table class="dt"' + (tstyle ? ' style="' + tstyle + '"' : '') + '>';
    if (gridCols.length) {
      html += '<colgroup>' + gridCols.map(w => '<col style="width:' + (w / totalW * 100).toFixed(2) + '%">').join('') + '</colgroup>';
    }
    const grid = [];
    rows.forEach((rb, ri) => {
      const rowXml = tblXml.slice(rb.start, rb.end);
      const cells = blocks(rowXml, 'w:tc');
      const trPr = (rowXml.match(/<w:trPr>[\s\S]*?<\/w:trPr>/) || [''])[0];
      const trH = parseInt((trPr.match(/<w:trHeight w:val="(\d+)"/) || [])[1] || '0', 10);
      let col = 0;
      let tr = '<tr>';
      cells.forEach(cb => {
        const tcXml = rowXml.slice(cb.start, cb.end);
        const tcPr = (tcXml.match(/<w:tcPr>[\s\S]*?<\/w:tcPr>/) || [''])[0];
        const span = parseInt((tcPr.match(/<w:gridSpan w:val="(\d+)"/) || [])[1] || '1', 10);
        const vMerge = /<w:vMerge\b/.test(tcPr);
        const vRestart = /<w:vMerge w:val="restart"/.test(tcPr);
        while (grid[ri] && grid[ri][col]) col++;
        let rowspan = 1;
        if (vRestart) {
          for (let k = ri + 1; k < rows.length; k++) {
            const rk = tblXml.slice(rows[k].start, rows[k].end);
            const cks = blocks(rk, 'w:tc');
            let cc = 0;
            for (const c2 of cks) {
              const t2 = rk.slice(c2.start, c2.end);
              const p2 = (t2.match(/<w:tcPr>[\s\S]*?<\/w:tcPr>/) || [''])[0];
              const s2 = parseInt((p2.match(/<w:gridSpan w:val="(\d+)"/) || [])[1] || '1', 10);
              while (grid[k] && grid[k][cc]) cc++;
              if (cc === col && /<w:vMerge\b/.test(p2) && !/w:val="restart"/.test(p2)) {
                rowspan++;
                grid[k] = grid[k] || [];
                for (let q = 0; q < s2; q++) grid[k][cc + q] = 1;
              } else break;
              cc += s2;
            }
          }
        } else if (vMerge) { col += span; return; }
        grid[ri] = grid[ri] || [];
        for (let q = 0; q < span; q++) grid[ri][col + q] = 1;
        col += span;

        const shd = (tcPr.match(/<w:shd[^>]*w:fill="([0-9A-Fa-f]{6})"/) || [])[1];
        const css = [];
        if (shd && shd !== 'auto' && shd !== 'FFFFFF') css.push('background:#' + shd);
        const vb = (tcPr.match(/<w:vAlign w:val="([a-z]+)"/) || [])[1];
        if (vb) css.push('vertical-align:' + (vb === 'center' ? 'middle' : vb));
        const bord = cellBorders(tcPr);
        if (bord) css.push(bord);
        if (trH) css.push('height:' + Math.round(trH / 15) + 'px');
        const pIn = blocks(tcXml, 'w:p');
        let inner = pIn.map(p => renderPara(tcXml.slice(p.start, p.end), true)).join('');
        if (!inner.trim()) inner = '&nbsp;';
        tr += '<td' + (span > 1 ? ' colspan="' + span + '"' : '') + (rowspan > 1 ? ' rowspan="' + rowspan + '"' : '') +
              (css.length ? ' style="' + css.join(';') + '"' : '') + '>' + inner + '</td>';
      });
      html += tr + '</tr>';
    });
    return html + '</table>';
  }

  function docxToHtml(xml, limit) {
    const bodyM = xml.match(/<w:body>([\s\S]*)<\/w:body>/);
    const body = bodyM ? bodyM[1] : xml;
    const list = topBlocks(body);
    let html = '', blocksDone = 0;
    for (const b of list) {
      if (b.kind === 'p') {
        const plain = b.xml.replace(/<w:drawing>[\s\S]*?<\/w:drawing>/g, '');
        if (!inlineHtml(plain).trim() && /<w:sectPr/.test(b.xml)) continue;
        html += renderPara(plain, false);
      } else {
        html += renderTable(b.xml);
      }
      blocksDone++;
      if (limit && blocksDone >= limit) break;
    }
    return { html, blocks: list.length };
  }

  root.SF_DOCX = { docxToHtml, blocks: topBlocks, renderTable, renderPara, esc };
})(typeof window !== 'undefined' ? window : this);

;
/* ==== js/engine.js ==== */
/* ===================================================================
   محرّك ملف السلامة — نقل أمين لمحرّك PowerShell إلى JavaScript
   نفس المنطق: استبدال «تُستكمل من الموقع» وPRJCODE وخريطة labelmap.json
   نفس المخرجات: مستندات + فهرس xlsx + معاينة html + النتيجة + تقرير
   =================================================================== */
(function (root) {
  'use strict';

  /* ------------------------------ ZIP ------------------------------ */
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(u8) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  async function streamThrough(u8, kind, format) {
    const CS = kind === 'inflate' ? root.DecompressionStream : root.CompressionStream;
    const stream = new Blob([u8]).stream().pipeThrough(new CS(format));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  const inflateRaw = (u8) => streamThrough(u8, 'inflate', 'deflate-raw');
  const deflateRaw = (u8) => streamThrough(u8, 'deflate', 'deflate-raw');

  const u16 = (dv, o) => dv.getUint16(o, true);
  const u32 = (dv, o) => dv.getUint32(o, true);
  const dec = new TextDecoder('utf-8');
  const enc = new TextEncoder();

  /* يقرأ zip ويرجّع [{name, data}] بالترتيب */
  function zipNames(bytes) {
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 66000); i--) {
      if (u32(dv, i) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) return [];
    const count = u16(dv, eocd + 10);
    let p = u32(dv, eocd + 16);
    const names = [];
    for (let i = 0; i < count; i++) {
      const nameLen = u16(dv, p + 28), extraLen = u16(dv, p + 30), commentLen = u16(dv, p + 32);
      const name = dec.decode(bytes.subarray(p + 46, p + 46 + nameLen));
      p += 46 + nameLen + extraLen + commentLen;
      if (!name.endsWith('/')) names.push(name);
    }
    return names;
  }

  async function unzip(bytes, filter) {
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 66000); i--) {
      if (u32(dv, i) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('الملف مش ZIP سليم');
    const count = u16(dv, eocd + 10);
    let p = u32(dv, eocd + 16);
    const out = [];
    for (let i = 0; i < count; i++) {
      if (u32(dv, p) !== 0x02014b50) throw new Error('فهرس ZIP تالف');
      const method = u16(dv, p + 10);
      const compSize = u32(dv, p + 20);
      const nameLen = u16(dv, p + 28);
      const extraLen = u16(dv, p + 30);
      const commentLen = u16(dv, p + 32);
      const localOff = u32(dv, p + 42);
      const name = dec.decode(bytes.subarray(p + 46, p + 46 + nameLen));
      p += 46 + nameLen + extraLen + commentLen;
      if (name.endsWith('/')) continue;
      if (filter && !filter(name)) continue;
      const lnameLen = u16(dv, localOff + 26);
      const lextraLen = u16(dv, localOff + 28);
      const dataStart = localOff + 30 + lnameLen + lextraLen;
      const raw = bytes.subarray(dataStart, dataStart + compSize);
      const data = method === 0 ? raw.slice() : await inflateRaw(raw);
      out.push({ name, data });
    }
    return out;
  }

  /* يبني zip من [{name, data}] */
  async function zip(entries) {
    const chunks = [];
    const central = [];
    let offset = 0;
    for (const e of entries) {
      const nameBytes = enc.encode(e.name);
      /* الملفات المضغوطة أصلاً (docx/pdf/xlsx/صور) بتتخزن زي ما هي:
         ضغطها تاني بيكسب ٢–٥٪ وبيكلّف وقت أطول من الرحلة كلها. */
      const STORE_RX = /\.(docx|docm|dotx|xlsx|xlsm|pptx|pptm|pdf|png|jpe?g|gif|zip|rar|7z|woff2?|bin|b64)$/i;
      let method = 0, body = e.data;
      if (!STORE_RX.test(e.name)) {
        try { const d = await deflateRaw(e.data); if (d.length < e.data.length) { body = d; method = 8; } } catch (err) { body = e.data; method = 0; }
      }
      const crc = crc32(e.data);
      const lh = new Uint8Array(30 + nameBytes.length);
      const ldv = new DataView(lh.buffer);
      ldv.setUint32(0, 0x04034b50, true);
      ldv.setUint16(4, 20, true);
      ldv.setUint16(6, 0x0800, true);
      ldv.setUint16(8, method, true);
      ldv.setUint16(10, 0, true);
      ldv.setUint16(12, 0x2100, true);
      ldv.setUint32(14, crc, true);
      ldv.setUint32(18, body.length, true);
      ldv.setUint32(22, e.data.length, true);
      ldv.setUint16(26, nameBytes.length, true);
      ldv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);
      chunks.push(lh, body);
      const cd = new Uint8Array(46 + nameBytes.length);
      const cdv = new DataView(cd.buffer);
      cdv.setUint32(0, 0x02014b50, true);
      cdv.setUint16(4, 20, true);
      cdv.setUint16(6, 20, true);
      cdv.setUint16(8, 0x0800, true);
      cdv.setUint16(10, method, true);
      cdv.setUint16(14, 0x2100, true);
      cdv.setUint32(16, crc, true);
      cdv.setUint32(20, body.length, true);
      cdv.setUint32(24, e.data.length, true);
      cdv.setUint16(28, nameBytes.length, true);
      cdv.setUint32(42, offset, true);
      cd.set(nameBytes, 46);
      central.push(cd);
      offset += lh.length + body.length;
    }
    const cdSize = central.reduce((a, b) => a + b.length, 0);
    const end = new Uint8Array(22);
    const edv = new DataView(end.buffer);
    edv.setUint32(0, 0x06054b50, true);
    edv.setUint16(8, central.length, true);
    edv.setUint16(10, central.length, true);
    edv.setUint32(12, cdSize, true);
    edv.setUint32(16, offset, true);
    const all = chunks.concat(central, [end]);
    const total = all.reduce((a, b) => a + b.length, 0);
    const out = new Uint8Array(total);
    let at = 0;
    for (const c of all) { out.set(c, at); at += c.length; }
    return out;
  }

  /* ------------------------- نصوص و XML ------------------------- */
  const PHRASES = ['تُستكمل من الموقع', 'تستكمل من الموقع', 'تُستكمل في الموقع', 'تستكمل في الموقع'];
  const PHRASE_RX = /تُ?ستكمل\s+(?:من|في)\s+الموقع/;
  const CTRL_RX = /[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;

  function decodeXml(s) {
    return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'").replace(/&amp;/g, '&')
      .replace(/&#x([0-9a-fA-F]+);/g, (m, h) => String.fromCodePoint(parseInt(h, 16)))
      .replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(parseInt(d, 10)));
  }
  function encodeXml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function escapeXml(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function normalizeLabel(s) {
    if (s == null) return '';
    let v = String(s).replace(CTRL_RX, '');
    v = v.replace(/\u0623/g, 'ا').replace(/\u0625/g, 'ا').replace(/\u0622/g, 'ا');
    v = v.replace(/\u0649/g, 'ي').replace(/\u0626/g, 'ي').replace(/\u0624/g, 'و');
    v = v.replace(/\u0629/g, 'ه').replace(/\u0640/g, '');
    v = v.replace(/\s*\/\s*/g, ' / ');
    v = v.replace(/\s*[\u2014\u2013-]\s*/g, ' - ');
    v = v.replace(/\s+/g, ' ');
    v = v.replace(/\s*[:\uFF1A]\s*$/, '');
    return v.trim();
  }

  function buildRules(rules) { return rules.map(r => ({ find: r.find, replace: r.replace })); }

  /* استبدال داخل فقرة واحدة مع احترام تقسيم Word للنص على أكتر من run */
  function replaceInParagraph(para, rules) {
    const runs = [];
    const rx = /<w:t\b([^>]*?)(\/)?>/g;
    let m;
    while ((m = rx.exec(para))) {
      if (m[2]) continue; // <w:t/> فاضي
      const openEnd = m.index + m[0].length;
      const close = para.indexOf('</w:t>', openEnd);
      if (close < 0) break;
      runs.push({
        attrs: m[1], tagStart: m.index, innerStart: openEnd, innerEnd: close,
        text: decodeXml(para.slice(openEnd, close))
      });
      rx.lastIndex = close + 6;
    }
    if (!runs.length) return { xml: para, count: 0 };
    const full = runs.map(r => r.text).join('');
    if (!full.trim()) return { xml: para, count: 0 };

    const hits = [];
    for (const rule of rules) {
      let from = 0;
      for (;;) {
        const at = full.indexOf(rule.find, from);
        if (at < 0) break;
        hits.push({ start: at, end: at + rule.find.length, value: rule.replace });
        from = at + rule.find.length;
      }
    }
    if (!hits.length) return { xml: para, count: 0 };
    hits.sort((a, b) => a.start - b.start);

    const owner = new Int32Array(full.length);
    let idx = 0;
    for (let i = 0; i < runs.length; i++) for (let j = 0; j < runs[i].text.length; j++) owner[idx++] = i;

    const outText = new Array(runs.length).fill('');
    let i = 0, k = 0, count = 0;
    while (i < full.length) {
      if (k < hits.length && i === hits[k].start) {
        outText[owner[i]] += hits[k].value;
        i = hits[k].end; k++; count++;
      } else { outText[owner[i]] += full[i]; i++; }
    }
    if (!count) return { xml: para, count: 0 };

    let result = '', last = 0;
    for (let r = 0; r < runs.length; r++) {
      result += para.slice(last, runs[r].tagStart);
      let attrs = runs[r].attrs;
      if (!/xml:space/.test(attrs)) attrs += ' xml:space="preserve"';
      result += '<w:t' + attrs + '>' + encodeXml(outText[r]) + '</w:t>';
      last = runs[r].innerEnd + 6;
    }
    result += para.slice(last);
    return { xml: result, count };
  }

  function applyRules(xml, rules) {
    let total = 0, out = '', pos = 0;
    const rx = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
    let m;
    while ((m = rx.exec(xml))) {
      out += xml.slice(pos, m.index);
      const res = replaceInParagraph(m[0], rules);
      out += res.xml;
      total += res.count;
      pos = m.index + m[0].length;
    }
    out += xml.slice(pos);
    return { xml: out, count: total };
  }

  /* عناصر مفتوحة ومقفولة بنفس الاسم مع احترام التداخل */
  function findBlocks(xml, tag) {
    const rx = new RegExp('<' + tag + '\\b[^>]*>|</' + tag + '>', 'g');
    const stack = [];
    const blocks = [];
    let m;
    while ((m = rx.exec(xml))) {
      if (m[0].startsWith('</')) {
        if (stack.length) blocks.push({ start: stack.pop(), end: m.index + m[0].length });
      } else stack.push(m.index);
    }
    blocks.sort((a, b) => a.start - b.start);
    const res = [];
    let lastEnd = -1;
    for (const b of blocks) if (b.start >= lastEnd) { res.push(b); lastEnd = b.end; }
    return res;
  }

  function fragmentText(xml) {
    const parts = [];
    const prx = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
    let m;
    while ((m = prx.exec(xml))) {
      let t = '';
      const trx = /<w:t\b[^>]*>[\s\S]*?<\/w:t>/g;
      let r;
      while ((r = trx.exec(m[0]))) {
        t += decodeXml(r[0].replace(/^<w:t\b[^>]*>/, '').replace(/<\/w:t>$/, ''));
      }
      parts.push(t);
    }
    return parts.join(' ').trim();
  }

  function inside(block, ranges) {
    for (const r of ranges) if (block.start >= r.start && block.start < r.end) return true;
    return false;
  }

  function fillDocument(xml, map, values) {
    let filled = 0, left = 0;
    const used = new Set();
    const unknown = new Map();
    const addUnknown = (k) => unknown.set(k, (unknown.get(k) || 0) + 1);
    const rulesFor = (v) => PHRASES.map(p => ({ find: p, replace: String(v) }));

    const rows = findBlocks(xml, 'w:tr');

    // ١) الفقرات اللي برّه صفوف الجداول
    const paraBlocks = findBlocks(xml, 'w:p');
    let out = '', cursor = 0;
    for (const b of paraBlocks) {
      if (inside(b, rows)) continue;
      const frag = xml.slice(b.start, b.end);
      const text = fragmentText(frag);
      if (!PHRASE_RX.test(text)) continue;
      const mm = text.match(/^([\s\S]{2,40}?)\s*[:\uFF1A]/);
      const key = mm ? normalizeLabel(mm[1]) : '';
      const field = key && map.has(key) ? map.get(key) : null;
      const value = field && values[field] ? values[field] : null;
      if (!field || !value) {
        left++;
        addUnknown(key || '(نص حر)');
        continue;
      }
      const res = applyRules(frag, rulesFor(value));
      if (!res.count) { left++; addUnknown(key); continue; }
      used.add(field);
      out += xml.slice(cursor, b.start) + res.xml;
      cursor = b.end;
      filled += res.count;
    }
    out += xml.slice(cursor);
    const stage1 = out;

    // ٢) الصفوف نفسها (التسمية في الخانة اللي قبلها)
    const rows2 = findBlocks(stage1, 'w:tr');
    let out2 = '', cursor2 = 0;
    for (const rb of rows2) {
      const row = stage1.slice(rb.start, rb.end);
      const cells = findBlocks(row, 'w:tc');
      if (!cells.length) continue;
      const info = cells.map(c => {
        const cx = row.slice(c.start, c.end);
        return { start: c.start, end: c.end, xml: cx, text: fragmentText(cx) };
      });
      if (!info.some(c => PHRASE_RX.test(c.text))) continue;

      for (let i = 0; i < info.length; i++) {
        if (!PHRASE_RX.test(info[i].text)) continue;
        let label = '';
        for (let j = i - 1; j >= 0; j--) if (info[j].text) { label = info[j].text; break; }
        if (!label) {
          const mm = info[i].text.match(/^([\s\S]{2,40}?)\s*[:\uFF1A]/);
          if (mm) label = mm[1];
        }
        const key = normalizeLabel(label);
        const field = key && map.has(key) ? map.get(key) : null;
        const value = field && values[field] ? values[field] : null;
        if (field && value) {
          const res = applyRules(info[i].xml, rulesFor(value));
          if (res.count > 0) { info[i].xml = res.xml; filled += res.count; used.add(field); continue; }
        }
        left++;
        addUnknown(key || '(بدون تسمية)');
      }

      let rowOut = '', last = 0;
      for (const c of info) { rowOut += row.slice(last, c.start) + c.xml; last = c.end; }
      rowOut += row.slice(last);
      out2 += stage1.slice(cursor2, rb.start) + rowOut;
      cursor2 = rb.end;
    }
    out2 += stage1.slice(cursor2);
    return { xml: out2, filled, left, unknown, used };
  }

  function parasFromXml(xml) {
    const out = [];
    const prx = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
    let m;
    while ((m = prx.exec(xml))) {
      let t = '';
      const trx = /<w:t\b[^>]*>[\s\S]*?<\/w:t>/g;
      let r;
      while ((r = trx.exec(m[0]))) t += decodeXml(r[0].replace(/^<w:t\b[^>]*>/, '').replace(/<\/w:t>$/, ''));
      if (t.trim()) out.push(t);
    }
    return out;
  }

  /* -------------------------- تشغيل مستند -------------------------- */

  /* ---------- هوية الشركة في ترويسة كل مستند ---------- */
  /* الاسم · المشروع · كود المشروع — نص واحد في أول الترويسة، مقاس 8pt رمادي.
     مفيش أي قيمة بتتكتب بالإيد: كلها من مدخلات المشروع. */
  /* فوتر المستند الإنجليزي: تسميات التوقيع بالإنجليزي بدل العربي */
  /* أي توكن متغيّر لسه في النص بيتحوّل لقيمته — المصادر القديمة بتشتغل زي الجديدة */
  function fillTokens(xml, values) {
    const v = values || {};
    const map = {
      'PRJCODE': v.code, 'PROJECT_CODE': v.code, 'CODE': v.code,
      'PROJECTNAME': v.project_name, 'PROJECT_NAME': v.project_name,
      'COMPANY': v.company_ar, 'COMPANY_AR': v.company_ar,
      'SITE': v.site, 'CLIENT': v.client,
      'SAFETY_OFFICER': v.safety_officer, 'PROJECT_MANAGER': v.project_manager
    };
    let out = xml, hit = 0;
    Object.keys(map).forEach(function (k) {
      const val = map[k];
      if (!val) return;
      const rx = new RegExp('\\{\\{\\s*' + k + '\\s*\\}\\}|\\[\\[?' + k + '\\]?\\]', 'g');
      const before = out;
      out = out.replace(rx, escapeXml(String(val)));
      if (out !== before) hit++;
    });
    return { xml: out, hits: hit };
  }
  function englishFooter(xml, editionEn) {
    const pairs = [
      ['أُعدّ: ', 'Prepared by: '],
      ['رُوجع: ', 'Reviewed by: '],
      ['اعتمد: ', 'Approved by: '],
      ['الاسم: .........  التاريخ: .........', 'Name: .........  Date: .........'],
      ['صفحة ', 'Page ']
    ];
    let out = xml;
    pairs.forEach(function (p) { out = out.split(p[0]).join(p[1]); });
    /* اسم الإصدار جوه الفوتر ثابت في القالب بالعربي — يتحوّل للإنجليزي لو الإصدار معروف */
    if (editionEn) out = out.replace(/النسخة\s+\S+?ية/g, editionEn + ' edition');
    return out;
  }
  function identityText(values) {
    const v = values || {};
    return [v.company_ar, v.project_name, v.code]
      .map(x => String(x == null ? '' : x).trim()).filter(Boolean).join(' · ');
  }
  /* ------------------------- لوجو الترويسة ------------------------- */
  /* اللوجو بيتحط في ترويسة كل مستند Word. المصدر: لوجو الشركة لو المستخدم رفعه
     (localStorage sf-logo كـdataURL)، وإلا علامة البرنامج نفسها (icons/icon-192.png).
     بيتم تصغيره لـ96px قبل الحط عشان حجم الحزمة ما يتضخمش ٢٦٣ مرة. */
  let __logoCache;                     // {bytes:Uint8Array, w:int, h:int} أو null
  function userLogoDataUrl() {
    try {
      const v = root.localStorage && localStorage.getItem('sf-logo');
      if (v && /^data:image\/(png|jpeg);base64,/.test(v)) return v;
    } catch (e) {}
    return '';
  }
  async function headerLogo() {
    try { if (root.localStorage && localStorage.getItem('sf-no-logo') === '1') return null; } catch (e) {}
    /* مسار الـworker: الصورة بتوصل جاهزة من الخيط الرئيسي — مفيش canvas هنا */
    if (root.SF_LOGO_BYTES && root.SF_LOGO_BYTES.bytes) return root.SF_LOGO_BYTES;
    if (__logoCache !== undefined) return __logoCache;
    __logoCache = null;
    try {
      let src = userLogoDataUrl();
      let bmp;
      if (src) {
        bmp = await createImageBitmap(await (await fetch(src)).blob());
      } else {
        const r = await fetch('icons/icon-192.png', { cache: 'force-cache' });
        if (!r.ok) return __logoCache;
        bmp = await createImageBitmap(await r.blob());
      }
      const H = 96, W = Math.max(1, Math.round(H * bmp.width / bmp.height));
      const cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      cv.getContext('2d').drawImage(bmp, 0, 0, W, H);
      const blob = await new Promise(function (res) { cv.toBlob(res, 'image/png'); });
      if (!blob) return __logoCache;
      const bytes = new Uint8Array(await blob.arrayBuffer());
      __logoCache = { bytes: bytes, w: W, h: H };
    } catch (e) { __logoCache = null; }
    return __logoCache;
  }
  /* اللوجو عائم (anchor) مش inline — عشان ما يزوّدش ارتفاع سطر الترويسة
     وما يغيّرش ترقيم الصفحات. بيتحط على ناحية النهاية من الهامش (شمال في RTL)
     في المساحة الفاضية جانب سطر الهوية. EMU = بكسل × 9525 */
  function logoAnchorRun(relId, w, h) {
    const H = 20, W = Math.max(1, Math.round(H * w / h));
    const cx = W * 9525, cy = H * 9525;
    return '<w:r><w:drawing><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0"'
      + ' relativeHeight="251658240" behindDoc="0" locked="0" layoutInCell="1" allowOverlap="1">'
      + '<wp:simplePos x="0" y="0"/>'
      + '<wp:positionH relativeFrom="margin"><wp:align>left</wp:align></wp:positionH>'
      + '<wp:positionV relativeFrom="paragraph"><wp:posOffset>0</wp:posOffset></wp:positionV>'
      + '<wp:extent cx="' + cx + '" cy="' + cy + '"/>'
      + '<wp:effectExtent l="0" t="0" r="0" b="0"/>'
      + '<wp:wrapNone/>'
      + '<wp:docPr id="9001" name="SF Logo"/>'
      + '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">'
      + '<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">'
      + '<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">'
      + '<pic:nvPicPr><pic:cNvPr id="9001" name="SF Logo"/><pic:cNvPicPr/></pic:nvPicPr>'
      + '<pic:blipFill><a:blip r:embed="' + relId + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>'
      + '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm>'
      + '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic>'
      + '</a:graphicData></a:graphic></wp:anchor></w:drawing></w:r>';
  }
  /* بيرجّع الترويسة بعد ما يحط اللوجو أول سطر (بداية السطر = يمين في RTL) */
  function stampHeader(xml, logo) {
    if (!logo || !xml || xml.indexOf('name="SF Logo"') >= 0) return xml;
    const m = xml.match(/<w:p\b[^>]*>/);
    if (!m) return xml;
    const at = m.index + m[0].length;
    const rest = xml.slice(at);
    const ppr = rest.match(/^<w:pPr>[\s\S]*?<\/w:pPr>/);
    const ins = ppr ? ppr[0].length : 0;
    return xml.slice(0, at + ins) + logoAnchorRun('rIdSfLogo1', logo.w, logo.h) + xml.slice(at + ins);
  }

  function prependIdentity(xml, values) {
    const txt = identityText(values);
    if (!txt || !xml) return xml;
    const esc = escapeXml(txt);
    if (xml.indexOf(esc) >= 0) return xml;
    const rpr = '<w:rPr><w:rFonts w:cs="Arial"/><w:sz w:val="16"/><w:szCs w:val="16"/><w:color w:val="44546A"/></w:rPr>';
    const para = '<w:p><w:pPr><w:bidi/><w:spacing w:after="0"/><w:jc w:val="right"/>' + rpr + '</w:pPr>'
      + '<w:r>' + rpr + '<w:t xml:space="preserve">' + esc + '</w:t></w:r></w:p>';
    const m = xml.match(/<w:(?:hdr|ftr)\b[^>]*>/);
    if (!m) return xml;
    const at = m.index + m[0].length;
    return xml.slice(0, at) + para + xml.slice(at);
  }
  /* الترويسة: الهوية سطر مستقل فوق سطر المستند — رانز + فاصل سطر جوه أول فقرة،
     عشان الترتيب والمحاذاة يفضلوا زي سطر المستند نفسه مهما كان اتجاه الصفحة. */
  function inlineIdentity(xml, values) {
    const txt = identityText(values);
    if (!txt || !xml) return xml;
    const esc = escapeXml(txt);
    if (xml.indexOf(esc) >= 0) return xml;
    const rpr = '<w:rPr><w:rFonts w:cs="Arial"/><w:sz w:val="16"/><w:szCs w:val="16"/><w:color w:val="44546A"/></w:rPr>';
    const runs = '<w:r>' + rpr + '<w:t xml:space="preserve">' + esc + '</w:t></w:r><w:r><w:br/></w:r>';
    const m = xml.match(/<w:p\b[^>]*>/);
    if (!m) return prependIdentity(xml, values);
    const at = m.index + m[0].length;
    const rest = xml.slice(at);
    const ppr = rest.match(/^<w:pPr>[\s\S]*?<\/w:pPr>/);
    const ins = ppr ? ppr[0].length : 0;
    return xml.slice(0, at + ins) + runs + xml.slice(at + ins);
  }


  async function processDocx(srcBytes, map, values, code, ownCode, footerLang, editionEn) {
    const entries = await unzip(srcBytes);
    const outEntries = [];
    let filled = 0, left = 0, codes = 0, docHtml = '', glimpse = '', logoUsed = false;
    const unknown = new Map();
    const used = new Set();
    for (const e of entries) {
      const isDoc = e.name === 'word/document.xml';
      const isHF = /^word\/(header|footer)\d*\.xml$/.test(e.name);
      if (!isDoc && !isHF) { outEntries.push(e); continue; }
      let xml = dec.decode(e.data);
      if (isDoc) {
        const res = fillDocument(xml, map, values);
        xml = res.xml;
        if (root.SF_DOCX) {
          const r = root.SF_DOCX.docxToHtml(xml);
          docHtml = r.html;
          glimpse = root.SF_DOCX.docxToHtml(xml, 12).html;
        } else {
          docHtml = parasFromXml(xml).map(t => '<p>' + t + '</p>').join('');
          glimpse = docHtml;
        }
        filled += res.filled; left += res.left;
        for (const k of res.used) used.add(k);
        for (const [k, v] of res.unknown) unknown.set(k, (unknown.get(k) || 0) + v);
      }
      if (isHF && xml.indexOf('PRJCODE') >= 0) {
        const res2 = applyRules(xml, [{ find: 'PRJCODE', replace: code }]);
        xml = res2.xml;
        codes += res2.count;
      }
      /* كود المشروع التجريبي المحفور في القالب — لازم يتحول لكود المشروع الحقيقي */
      if (isHF && code && String(code) !== 'PRJ-DEMO-001' && xml.indexOf('PRJ-DEMO-001') >= 0) {
        const b4 = xml;
        xml = xml.split('PRJ-DEMO-001').join(escapeXml(String(code)));
        if (xml !== b4) codes += 1;
      }
      /* لوجو الترويسة — مرة واحدة لكل مستند */
      if (/^word\/header\d*\.xml$/.test(e.name)) {
        xml = stampHeader(xml, await headerLogo());
        if (xml.indexOf('name="SF Logo"') >= 0) logoUsed = true;
      }
      if (isHF && /^word\/header\d*\.xml$/.test(e.name)) {
        xml = inlineIdentity(xml, values);
      }
      if (isHF && /^word\/footer\d*\.xml$/.test(e.name)) {
        xml = prependIdentity(xml, values);
        if (footerLang === 'en') xml = englishFooter(xml, editionEn);
      }
      if (isHF) {
        const ft = fillTokens(xml, values);
        if (ft.hits) { xml = ft.xml; }
      }
      if (isHF && ownCode) {
        // كود المستند في الترويسة/التذييل لازم يطابق كود اسم الملف (EG-HSE-FRM-001 مش HSE-FRM-001)
        const tail = ownCode.replace(/^[A-Z]{2,4}-HSE-/, 'HSE-');
        if (tail !== ownCode) {
          const pre = ownCode.slice(0, ownCode.length - tail.length);
          const rx = new RegExp('(?<!' + pre + ')' + tail, 'g');
          const before = xml;
          xml = xml.replace(rx, ownCode);
          if (xml !== before) codes += 1;
        }
      }
      outEntries.push({ name: e.name, data: enc.encode(xml) });
    }
    /* اللوجو: ملف الصورة + علاقة الترويسة + نوع المحتوى — تلاتتهم لازمة مع بعض */
    if (logoUsed) {
      const logo = await headerLogo();
      const mediaName = 'word/media/sf-logo.png';
      if (!outEntries.some(x => x.name === mediaName)) {
        outEntries.push({ name: mediaName, data: logo.bytes });
      }
      const relsName = 'word/_rels/header1.xml.rels';
      const relEntry = outEntries.find(x => x.name === relsName);
      const relXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        + '<Relationship Id="rIdSfLogo1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/sf-logo.png"/>'
        + '</Relationships>';
      if (!relEntry) outEntries.push({ name: relsName, data: enc.encode(relXml) });
      else {
        const old = dec.decode(relEntry.data);
        if (old.indexOf('rIdSfLogo1') < 0) {
          const merged = old.replace('</Relationships>',
            '<Relationship Id="rIdSfLogo1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/sf-logo.png"/></Relationships>');
          relEntry.data = enc.encode(merged);
        }
      }
      const ctEntry = outEntries.find(x => x.name === '[Content_Types].xml');
      if (ctEntry) {
        const ct = dec.decode(ctEntry.data);
        if (!/Extension="png"/i.test(ct)) {
          ctEntry.data = enc.encode(ct.replace('<Types', '<Types').replace(/(<Types[^>]*>)/, '$1<Default Extension="png" ContentType="image/png"/>'));
        }
      }
    }
    const bytes = await zip(outEntries);
    return { bytes, filled, left, codes, unknown, docHtml, glimpse, used: [...used], logo: logoUsed };
  }

  /* ------------------------- xlsx + معاينة ------------------------- */
  function colName(n) {
    let s = '';
    n++;
    while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
    return s;
  }
  function sheetXml(rows, widths) {
    let sb = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0" rightToLeft="1"/></sheetViews>';
    if (widths) {
      sb += '<cols>';
      widths.forEach((w, i) => { sb += '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; });
      sb += '</cols>';
    }
    sb += '<sheetData>';
    rows.forEach((row, r) => {
      sb += '<row r="' + (r + 1) + '">';
      row.forEach((v, c) => {
        if (v === null || v === undefined || v === '') return;
        const ref = colName(c) + (r + 1);
        if (typeof v === 'number') sb += '<c r="' + ref + '"><v>' + v + '</v></c>';
        else sb += '<c r="' + ref + '" t="inlineStr"><is><t xml:space="preserve">' + escapeXml(v) + '</t></is></c>';
      });
      sb += '</row>';
    });
    sb += '</sheetData></worksheet>';
    return sb;
  }
  async function writeXlsx(sheets) {
    const enc8 = enc;
    let ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>';
    sheets.forEach((s, i) => { ct += '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; });
    ct += '</Types>';
    let tags = '', rels = '';
    sheets.forEach((s, i) => {
      tags += '<sheet name="' + escapeXml(s.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>';
      rels += '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>';
    });
    const entries = [
      { name: '[Content_Types].xml', data: enc8.encode(ct) },
      { name: '_rels/.rels', data: enc8.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>') },
      { name: 'xl/workbook.xml', data: enc8.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + tags + '</sheets></workbook>') },
      { name: 'xl/_rels/workbook.xml.rels', data: enc8.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rels + '</Relationships>') }
    ];
    sheets.forEach((s, i) => entries.push({ name: 'xl/worksheets/sheet' + (i + 1) + '.xml', data: enc8.encode(sheetXml(s.rows, s.widths)) }));
    return zip(entries);
  }

  async function docxParagraphs(bytes) {
    const entries = await unzip(bytes);
    const doc = entries.find(e => e.name === 'word/document.xml');
    if (!doc) return [];
    const xml = dec.decode(doc.data);
    const out = [];
    const prx = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
    let m;
    while ((m = prx.exec(xml))) {
      let t = '';
      const trx = /<w:t\b[^>]*>[\s\S]*?<\/w:t>/g;
      let r;
      while ((r = trx.exec(m[0]))) t += decodeXml(r[0].replace(/^<w:t\b[^>]*>/, '').replace(/<\/w:t>$/, ''));
      if (t.trim()) out.push(t);
    }
    return out;
  }

  const docMeta = (name) => {
    const base = name.replace(/\.(docx|xlsx|pdf)$/i, '');
    const codeM = base.match(/\b([A-Z]{2,6}(?:-[A-Z0-9]{2,8}){1,4})\b/);
    const docCode = codeM ? codeM[1] : '';
    const revM = base.match(/\bRev\s*0*(\d+)\b/i);
    const rev = revM ? 'Rev ' + String(revM[1]).padStart(2, '0') : '';
    let title = base;
    if (docCode) title = title.split(docCode).join(' ');
    if (revM) title = title.split(revM[0]).join(' ');
    for (let n = 0; n < 4; n++) title = title.replace(/\s*[\u2014\u2013-]\s*$/, '').replace(/^\s*[\u2014\u2013-]\s*/, '');
    title = title.replace(/\s{2,}/g, ' ').trim();
    if (!title) title = docCode;
    return { base, docCode, rev, title };
  };

  async function buildPreview(docs, idxRows, edition, company, stamp, fieldLabels, lang, fieldKeys) {
    const EN = lang === 'en';
    const L = EN ? {
      title: 'Preview ', h1: 'Preview — edition ', docsInIndex: ' documents in the index',
      docsFull: ' documents in full', note: 'This preview shows the overall layout — the finished file keeps its printed fonts.',
      sec1: '1. Full index', sec2: '2. Start of every document', sec3: '3. Full documents',
      sec2sub: 'Same formatting: tables as tables, headings as headings',
      sec3sub: 'From the first line to the last',
      lead: 'This is not an image and not extracted text: the same Word structure — cells in their tables, borders, shading and font sizes as in the file.',
      thNo: 'No.', thCode: 'Code', thTitle: 'Document', thRev: 'Revision', thFolder: 'Folder',
      papernote: 'Header and footer are not shown here. The file itself in the documents folder keeps its full formatting and fonts.',
      foot: 'On-screen preview only. No Word or Excel file is downloaded from here.',
      skipExcel: 'Excel file — opens from the archive folder.', skipPdf: 'Official legal text (PDF) — copied as is.'
    } : {
      title: 'معاينة ', h1: 'معاينة إصدار ', docsInIndex: ' مستندًا في الفهرس',
      docsFull: ' مستندات كاملة', note: 'المعاينة للشكل العام — الملف النهائي بخطوطه المطبوعة.',
      sec1: '١. الفهرس الكامل', sec2: '٢. أول جزء من كل مستند', sec3: '٣. مستندات كاملة',
      sec2sub: 'بالتنسيق نفسه: جداول كجداول وعناوين كعناوين', sec3sub: 'من أول سطر لآخر سطر',
      lead: 'دي مش صورة ولا نص مسحوب: نفس هيكل ملف Word — الخلايا في جداولها، الحدود والتظليل وأحجام الخطوط زي الملف.',
      thNo: 'م', thCode: 'الكود', thTitle: 'اسم المستند', thRev: 'المراجعة', thFolder: 'المجلد',
      papernote: 'الترويسة والتذييل مش معروضين هنا. الملف نفسه في مجلد المستندات فيه تنسيقه وخطوطه كاملة.',
      foot: 'معاينة للعرض على الشاشة. مفيش ملف Word أو Excel بيتنزّل من هنا.',
      skipExcel: 'ملف Excel — يُفتح من مجلد الأرشيف.', skipPdf: 'قانون رسمي PDF — منقول كما هو.'
    };
    const core = ['POL', 'PLN', 'RA', 'PTW', 'TRN', 'INC', 'ERP', 'PEN'];
    const picked = [];
    for (const k of core) {
      const hit = docs.find(d => d.code.toUpperCase().indexOf(k) >= 0 && picked.indexOf(d) < 0);
      if (hit) picked.push(hit);
    }
    for (const d of docs) { if (picked.length >= 10) break; if (picked.indexOf(d) < 0) picked.push(d); }

    const CSS = [
      'body{margin:0;background:#f4f1ea;color:#16202B;font-family:"Segoe UI",Tahoma,"Noto Naskh Arabic","Arial",sans-serif;line-height:1.7}',
      '.wrap{max-width:980px;margin:0 auto;padding:34px 22px 120px}',
      'h1{font-size:25px;margin:0 0 6px}.sub{color:#6b6b70;font-size:13.5px}',
      'h2{font-size:19px;margin:38px 0 8px;padding-top:16px;border-top:1px solid #e2ddd2}',
      'h2 small{font-size:12.5px;font-weight:400;color:#7c7c82;margin-inline-start:8px}',
      '.lead{font-size:13px;color:#5c6672;margin:0 0 12px}',
      'table.idx{width:100%;border-collapse:collapse;font-size:12.5px;background:#fff;table-layout:fixed}',
      'table.idx th,table.idx td{border:1px solid #e6e2da;padding:6px 8px;text-align:right;vertical-align:top}',
      'table.idx th{background:#f2efe9}',
      'table.idx th.c,table.idx td.c{text-align:center}',
      'table.idx td.num{font-variant-numeric:tabular-nums;color:#5c6672}',
      'table.idx td.fold{font-size:11.5px;line-height:1.45;word-break:break-word;color:#4a5a6b}',
      '.code{color:#3d4b58;font-size:11px;font-family:"Consolas","Courier New",monospace;letter-spacing:0}',
      '.docbar{display:flex;align-items:baseline;gap:10px;margin:26px 0 8px;flex-wrap:wrap}',
      '.docbar .t{font-size:15px;font-weight:700}',
      '.docbar .m{font-size:11.5px;color:#7c7c82}',
      '.paper{background:#fff;border:1px solid #e2ddd2;border-radius:8px;padding:34px 32px;margin:0 0 10px;box-shadow:0 2px 12px rgba(20,25,35,.06);direction:rtl}',
      '.paper .p{margin:0 0 7px;font-size:10.5pt;line-height:1.65;text-align:right}',
      '.paper .p.empty{height:4px;margin:0}',
      '.paper table.dt{width:100%;border-collapse:collapse;margin:8px 0 14px;table-layout:fixed}',
      '.paper table.dt td{padding:var(--dtpv,0px) var(--dtph,7px);vertical-align:top;font-size:9pt;line-height:1.5;word-wrap:break-word;overflow-wrap:anywhere;border-top:var(--dth,var(--dtb,0));border-bottom:var(--dth,var(--dtb,0));border-inline-start:var(--dtv,var(--dtb,0));border-inline-end:var(--dtv,var(--dtb,0))}',
      '.paper table.dt td p{margin:0 0 3px}',
      '.paper table.dt td p:last-child{margin:0}',
      '.papernote{font-size:11.5px;color:#8a8a90;margin:0 0 26px}',
      '.paper.pvskip{color:#6b6b70;font-size:13px;padding:26px 28px;background:#fbf9f4;border-style:dashed}',
      '.pvnote{display:inline-block;margin:10px 0 0;padding:7px 12px;border-radius:8px;background:#FBF3E2;border:1px solid #EBDCBB;color:#7A6431;font-size:12px}',
      '.wm{position:fixed;inset:0;pointer-events:none;z-index:9;display:flex;align-items:center;justify-content:center}',
      '.wm span{font-size:42px;color:rgba(15,107,92,.07);transform:rotate(-24deg);font-weight:800;white-space:nowrap}',
      '.pvbar{position:sticky;top:0;z-index:20;display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:#fbf8f1;border:1px solid #e2ddd2;border-radius:10px;padding:9px 11px;margin:12px 0 4px;font-size:12.5px}',
      '.pvbar select,.pvbar input{padding:6px 8px;border-radius:8px;border:1px solid #ddd6c8;background:#fff;font-family:inherit;font-size:12.5px}',
      '.pvbar .c{color:#5c6672}.pvbar .c b{color:#16202B}',
      '.doc.hide,.idxrow.hide{display:none}',
      '@media print{body{display:none}}',
      '@media (max-width:700px){',
      '.wrap{padding:18px 12px 90px}',
      'h1{font-size:20px}',
      'table.idx{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}',
      'table.idx thead,table.idx tbody,table.idx tr{display:table;width:100%;table-layout:fixed}',
      '.paper{padding:16px 12px;overflow-x:auto;-webkit-overflow-scrolling:touch}',
      '.paper table.dt{min-width:560px}',
      '.docbar{gap:6px}',
      '.pvbar{position:sticky;top:0}',
      '}'
    ].join('');

    let s = '<!doctype html><html lang="' + (EN ? 'en' : 'ar') + '" dir="' + (EN ? 'ltr' : 'rtl') + '"><head><meta charset="utf-8"><title>' + L.title + escapeXml(edition) + '</title><style>' + CSS + '</style></head><body>';
    s += '<div class="wm"><span>معاينة · ' + escapeXml(company) + ' · ' + stamp + '</span></div><div class="wrap">';
    s += '<h1>' + L.h1 + escapeXml(edition) + '</h1>';
    s += '<div class="sub">' + escapeXml(company) + ' — ' + stamp + ' · ' + idxRows.length + L.docsInIndex + '</div>';

    s += '<div class="pvnote">' + L.note + '</div>';
    s += '<h2>' + L.sec1 + ' \u2014 <small>' + idxRows.length + L.docsInIndex + '</small></h2>';
    s += '<table class="idx"><colgroup><col style="width:44px"><col style="width:118px"><col><col style="width:92px"><col style="width:230px"></colgroup>' +
         '<thead><tr><th class="c">' + L.thNo + '</th><th class="c">' + L.thCode + '</th><th>' + L.thTitle + '</th><th class="c">' + L.thRev + '</th><th>' + L.thFolder + '</th></tr></thead><tbody>';
    idxRows.forEach(r => {
      s += '<tr><td class="c num">' + r.seq + '</td><td class="c code" dir="auto">' + escapeXml(r.code) +
           '</td><td>' + escapeXml(r.title) + '</td><td class="c code" dir="auto">' + escapeXml(r.rev || '') +
           '</td><td class="fold" dir="auto">' + escapeXml(r.folder) + '</td></tr>';
    });
    s += '</tbody></table>';

    const present = [];
    docs.forEach(d => (d.fields || []).forEach(k => { if (present.indexOf(k) < 0) present.push(k); }));
    const labels = fieldLabels || {};
    s += '<h2>' + L.sec2 + ' \u2014 <small>' + L.sec2sub + '</small></h2>';

    s += '<p class="lead">' + L.lead + '</p>';
    const byCode = {};
    docs.forEach(d => { byCode[d.code] = d; });
    for (const r of idxRows) {
      const d = byCode[r.code];
      const demoLocked = !!(root.SF_DEMO && root.SF_DEMO.real_codes && root.SF_DEMO.real_codes.indexOf(r.code) < 0);
      const _fk = (fieldKeys && fieldKeys[r.code]) || (d && (d.k || d.fields)) || [];
      s += '<div class="doc' + (demoLocked ? ' demo-locked' : '') + '" data-k="' + escapeXml(_fk.join(' ')) + '">';
      s += '<div class="docbar"><span class="t">' + escapeXml(r.title) + '</span><span class="m code" dir="ltr">' + escapeXml(r.code) + '</span><span class="m">· ' + escapeXml(r.folder) + '</span>' +
           (demoLocked ? '<span class="m demo-tag">نسخة تجربة</span>' : '') + '</div>';
      if (demoLocked) s += '<div class="paper pvskip demo-lockmsg">نسخة تجربة — المستند ده مش متاح. النسخة التجريبية فيها ٥ مستندات مفتوحة.</div>';
      else if (d) s += '<div class="paper">' + d.glimpse + '</div>';
      else {
        const why = r.type === 'Excel' ? L.skipExcel : L.skipPdf;
        s += '<div class="paper pvskip">' + why + '</div>';
      }
      s += '</div>';
    }

    s += '<h2>' + L.sec3 + ' \u2014 <small>' + L.sec3sub + '</small></h2>';
    for (const d of picked) {
      s += '<div class="docbar"><span class="t">' + escapeXml(d.title) + '</span><span class="m code" dir="ltr">' + escapeXml(d.code) + '</span><span class="m">· ' + escapeXml(d.folder) + '</span></div>';
      s += '<div class="paper">' + d.html + '</div>';
      s += '<p class="papernote">' + L.papernote + '</p>';
    }
    s += '<p class="sub" style="margin-top:36px">' + L.foot + '</p></div>';
    s += '</body></html>';
    return s;
  }


  /* ---- إجماليات مستند الفهرس: تتكتب من الملفات المولّدة، مش نص ثابت ---- */
  function paraPlain(para) {
    return (para.match(/<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g) || [])
      .map(t => decodeXml(t.replace(/^<w:t\b[^>]*>/, '').replace(/<\/w:t>$/, ''))).join('');
  }
  function setParaText(para, text) {
    let first = true;
    return para.replace(/<w:t\b([^>]*?)(\/)?>([\s\S]*?)<\/w:t>/g, function (all, attrs, selfClose, inner) {
      if (selfClose) return all;
      let a = attrs;
      if (!/xml:space/.test(a)) a += ' xml:space="preserve"';
      if (first) { first = false; return '<w:t' + a + '>' + encodeXml(text) + '</w:t>'; }
      return '<w:t' + a + '></w:t>';
    });
  }
  function rewriteIndexTotals(xml, total, folders, isIndex, ownCode, deliveredNames) {
    const CODE_RE = /(?:[A-Z]{2,3}-)?HSE-[A-Z]{2,5}-[A-Z0-9-]+|(?:KSA|UAE|OMN|EG|KWT|QAT)-[A-Z]{3}-\d{3}|RAMS-[A-Z]{2,4}-\d{3}/;
    if (isIndex && deliveredNames && deliveredNames.length) {
      // صف بيشاور على مستند مش موجود في الحزمة (زي ملحق قانون PDF مش متنقل) — يتشال
      // عشان عدد الصفوف = عدد المستندات المسلَّمة بالظبط
      xml = xml.replace(/<w:tr\b[\s\S]*?<\/w:tr>/g, function (row) {
        const txt = row.replace(/<[^>]+>/g, '');
        const m = txt.match(CODE_RE);
        if (!m) return row;
        const found = deliveredNames.some(function (n) { return n.indexOf(m[0]) >= 0; });
        return found ? row : '';
      });
    }
    if (isIndex) {
      // صف «الإجمالي» في جدول المستندات: عدد المستندات = العدّاد، وخلية الصفحات تتشال
      xml = xml.replace(/<w:tr\b[\s\S]*?<\/w:tr>/g, function (row) {
        const cells = row.match(/<w:tc\b[\s\S]*?<\/w:tc>/g) || [];
        if (!cells.length) return row;
        const texts = cells.map(function (c) { return paraPlain(c).replace(/[\u200e\u200f]/g, '').trim(); });
        const at = texts.indexOf('الإجمالي');
        if (at < 0) return row;
        let seen = 0;
        let out = row;
        cells.forEach(function (cell) {
          const t = paraPlain(cell).replace(/[\u200e\u200f]/g, '').trim();
          if (!/^\d[\d,]*$/.test(t)) return;
          seen++;
          const repl = (seen === 1) ? ('\u0001' + total) : '';
          const newCell = cell.replace(/<w:p\b[\s\S]*?<\/w:p>/, function (para) { return setParaText(para, repl); });
          out = out.replace(cell, newCell);
        });
        return out;
      });
    }
    return xml.replace(/<w:p\b[\s\S]*?<\/w:p>/g, function (para) {
      const txt = paraPlain(para);
      if (!txt.trim()) return para;
      if (txt.charAt(0) === '\u0001') return para; // خلية الإجمالي المحسوبة — متلمسهاش
      const t = txt.replace(/[\u200e\u200f]/g, '');
      // «261 مستندًا في 16 مجلدًا — 185 جاهزًا و76 نموذجًا، ومجموع الصفحات 566 صفحة.»
      if (/مستند/.test(t) && /مجلد/.test(t) && /(جاهز|نموذج)/.test(t) && /\d/.test(t)) {
        return setParaText(para, total + ' مستندًا في ' + folders + ' مجلدًا.');
      }
      // «... 566 مستندًا، 583 صفحة.» — العدد يتحسب، والصفحات تتشال
      const cnt = t.match(/\d+\s*مستند[ًا]*\s*[،,]\s*\d+\s*صفحة/);
      if (cnt) {
        let nt = txt.replace(/\d+\s*مستند[ًا]*\s*[،,]\s*\d+\s*صفحة/, total + ' مستندًا');
        nt = nt.replace(/\s*وعدد صفحاتها\s*[.،]?/, '').replace(/\.\.+$/, '.').replace(/\s+$/, '');
        return setParaText(para, nt);
      }
      // خلية إجمالي في جدول الوحدات: «260 مستندًا» لوحدها = عدّاد الإصدار
      if (/^\s*\d[\d,]*\s*مستند[ًا]*\s*$/.test(t)) {
        return setParaText(para, total + ' مستندًا');
      }
      // «الإجمالي … N مستندًا» = عدّاد الإصدار بالظبط
      if (/الإجمالي/.test(t) && /مستند/.test(t)) {
        const n = t.match(/\d[\d,]*/);
        if (n) return setParaText(para, txt.replace(n[0], String(total)));
      }
      // صفوف «عدد الصفحات» في المستندات الفردية بتفضل زي ما هي — ممنوع نلمسها
      // كود المستند جوّه نصه لازم يطابق كود اسم الملف (KSA-HSE-CHG-001 مش HSE-CHG-001)
      if (ownCode) {
        const tail = ownCode.replace(/^[A-Z]{2,4}-HSE-/, 'HSE-');
        const pre = ownCode.slice(0, ownCode.length - tail.length);
        if (tail !== ownCode && t.indexOf(tail) >= 0) {
          // بس لو مش متسبوق بالبادئة أصلًا (ممنوع EG-EG-HSE-...)
          const rx = new RegExp('(?<!' + pre + ')' + tail, 'g');
          if (rx.test(txt)) return setParaText(para, txt.replace(rx, ownCode));
        }
      }
      // «203 ملفًا» = أرشيف سابق، يتكتب كتاريخ مش كرقم حالي
      if (/203\s*ملف/.test(t)) {
        return setParaText(para, txt.replace(/203\s*ملف[ًا]*/g, 'الأرشيف السابق Rev 03'));
      }
      // سطر أرشيف قديم مكتوب كأنه الحالي
      if (/^\s*[\d,]+\s*ملف[ًا]*\s*=/.test(t) || /\d+\s*Word\s*\+\s*\d+\s*Excel/.test(t)) return setParaText(para, '');
      return para;
    }).replace(/\u0001/g, '');
  }

  /* ------------------------- ختم PDF باسم العميل ------------------------- */
  /* الشريط بيترسم صورة على canvas (عشان العربي يتشكّل صح) وبيتحط على كل صفحة بـpdf-lib.
     مفيش تحويل ولا لمس لنصوص القالب — بس شريط فوق. */
  /* pdf-lib ٢٠٧ كيلو مضغوط — بيتحمّل عند أول توليد PDF، مش عند فتح البرنامج */
  function ensurePdfLib() {
    if (root.PDFLib) return Promise.resolve(root.PDFLib);
    if (root.__sfPdfLibLoading) return root.__sfPdfLibLoading;
    root.__sfPdfLibLoading = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'js/vendor-pdf-lib.js';
      s.onload = function () { res(root.PDFLib); };
      s.onerror = function () { rej(new Error('pdf-lib load failed')); };
      document.head.appendChild(s);
    });
    return root.__sfPdfLibLoading;
  }

  async function stampPdf(bytes, bandPng, pages) {
    await ensurePdfLib();
    const PL = root.PDFLib;
    if (!PL || !bandPng) return bytes;
    const doc = await PL.PDFDocument.load(bytes);
    const img = await doc.embedPng(bandPng);
    const list = doc.getPages();
    for (let i = 0; i < list.length; i++) {
      const pg = list[i];
      const w = pg.getWidth(), h = pg.getHeight();
      const bw = Math.min(w - 36, w), bh = bw * img.height / img.width;
      pg.drawImage(img, { x: 18, y: h - bh - 4, width: bw - 36, height: bh });
    }
    return await doc.save();
  }

  /* --------------------------- التشغيل الكامل --------------------------- */
  /* archive: [{path, data}] حيث path = "مصر/01-.../ملف.docx" */
  async function run(opts) {
    const { archive, edition, values, labelMap, onProgress } = opts;
    const stamp = new Date().toLocaleString('en-GB', { hour12: false }).replace(',', '');
    const isoStamp = new Date().toISOString().slice(0, 10) + ' ' + new Date().toTimeString().slice(0, 5);
    const safeCode = String(values.code).replace(/[\\/:*?"<>|]/g, '-');
    const prefix = edition + '/';
    const only = root.SF_ONLY_CODES || null;   // حزمة مشروع: المطلوبة بس (root = window في الصفحة و self في الـworker)
    const files = archive.filter(f => f.path.startsWith(prefix)).map(f => ({ ...f, rel: f.path.slice(prefix.length) }));
    /* هل مكتبة نسخ PDF موجودة في النسخة اللي شغالة؟ لو مش موجودة لازم العميل يعرف، مش ياخد Word في صمت */
    const pdfAvail = !!(opts.pdfs && opts.pdfs.size);
    if (only && only.length) {
      const keep = new Set(only);
      for (let i = files.length - 1; i >= 0; i--) {
        const nm = files[i].rel.slice(files[i].rel.lastIndexOf('/') + 1);
        const cd = docMeta(nm).docCode;
        if (!keep.has(cd)) files.splice(i, 1);
      }
    }
    files.sort((a, b) => a.rel.localeCompare(b.rel));

    const map = new Map();
    for (const k of Object.keys(labelMap)) map.set(normalizeLabel(k), labelMap[k]);

    const rows = [['م', 'الكود', 'اسم المستند', 'المراجعة', 'المجلد', 'النوع', 'خانات مملوءة', 'سايبها زي ما هي', 'ملاحظات']];
    const docs = [];
    const idxRows = [];
    const outEntries = [];
    let seq = 0, docxCount = 0, xlsxCount = 0, copied = 0, pdfOnly = 0, pdfCount = 0, pdfFail = 0, xlsxFromExcel = 0;
    const pdfMissing = [];
    let totalFilled = 0, totalLeft = 0, withCode = 0;
    const leftLabels = new Map();
    let done = 0;

    for (const f of files) {
      const folder = f.rel.includes('/') ? f.rel.slice(0, f.rel.lastIndexOf('/')) : '';
      const name = f.rel.slice(f.rel.lastIndexOf('/') + 1);
      const meta = docMeta(name);
      if (/\.docx$/i.test(name)) {
        docxCount++;
        if (!f.data || f.data.length === 0) {
          // نسخة تجربة: المستند موجود بالاسم والكود لكن محتواه مش في الملف
          seq++;
          rows.push([seq, meta.docCode, meta.title, meta.rev, folder, 'Word', 0, 0, 'نسخة تجربة — مقفول']);
          idxRows.push({ seq, code: meta.docCode, title: meta.title, rev: meta.rev, folder, type: 'Word' });
          done++;
          continue;
        }
        const res = await processDocx(f.data, map, values, values.code, meta.docCode, opts.footerLang, opts.editionEn);
        totalFilled += res.filled; totalLeft += res.left;
        if (res.codes > 0) withCode++;
        for (const [k, v] of res.unknown) leftLabels.set(k, (leftLabels.get(k) || 0) + v);
        /* نسخة PDF مختومة — لو المستند ليه PDF في المكتبة.
           في الوضع الافتراضي (من غير علم Word) الحزمة بتطلع PDF بس؛
           والمستند اللي مالهوش PDF بيتحط كـWord مع تنبيه في النتيجة. */
        let pdfAdded = false;
        if (opts.pdfs && opts.pdfs.size) {
          const pdfRel = f.rel.replace(/\.docx$/i, '.pdf');
          const src = opts.pdfs.get(pdfRel);
          if (src) {
            try {
              const stamped = await stampPdf(src, opts.band);
              outEntries.push({ name: safeCode + '/' + pdfRel, data: stamped });
              pdfCount++;
              pdfAdded = true;
            } catch (e) { pdfFail++; }
          } else { pdfMissing.push(pdfRel); }
        }
        if (!opts.pdfOnly || !pdfAdded) outEntries.push({ name: safeCode + '/' + f.rel, data: res.bytes });
        const notes = res.codes === 0 ? 'مفيش خانة كود في المستند' : '';
        seq++;
        rows.push([seq, meta.docCode, meta.title, meta.rev, folder, 'Word', res.filled, res.left, notes]);
        docs.push({ seq, code: meta.docCode, title: meta.title, folder, html: res.docHtml, glimpse: res.glimpse, fields: res.used });
        idxRows.push({ seq, code: meta.docCode, title: meta.title, rev: meta.rev, folder, type: 'Word' });
      } else if (/\.xlsx$/i.test(name)) {
        xlsxCount++;
        /* الإكسل كمان له PDF مختوم — العميل اللي دافع بياخد كل مستند مطبوع */
        let xlsxPdf = false;
        if (opts.pdfs && opts.pdfs.size) {
          /* الإكسل له PDF من الإكسل نفسه باسم واضح، ولو مش موجود نرجع لاسم المستند */
          const xlRel = f.rel.replace(/\.xlsx$/i, ' - Excel.pdf');
          const pdfRel = opts.pdfs.has(xlRel) ? xlRel : f.rel.replace(/\.xlsx$/i, '.pdf');
          const src = opts.pdfs.get(pdfRel);
          if (src) xlsxFromExcel++;
          if (src) {
            try {
              const stamped = await stampPdf(src, opts.band);
              outEntries.push({ name: safeCode + '/' + pdfRel, data: stamped });
              pdfCount++; xlsxPdf = true;
            } catch (e) { pdfFail++; }
          } else { pdfMissing.push(pdfRel); }
        }
        if (!opts.pdfOnly || !xlsxPdf) outEntries.push({ name: safeCode + '/' + f.rel, data: f.data });
        seq++;
        rows.push([seq, meta.docCode, meta.title, meta.rev, folder, 'Excel', 0, 0, 'Excel منقول زي ما هو']);
        idxRows.push({ seq, code: meta.docCode, title: meta.title, rev: meta.rev, folder, type: 'Excel' });
      } else if (/\.pdf$/i.test(name)) {
        copied++;
        outEntries.push({ name: safeCode + '/' + f.rel, data: f.data });
        // مستند PDF من غير ملف Word (ملاحق قوانين الدولة): بيتسجل في الفهرس عشان العدد يطابق الأرشيف
        const paired = files.some(x => x !== f && x.rel.replace(/\.(docx|xlsx)$/i, '') === f.rel.replace(/\.pdf$/i, ''));
        if (!paired) {
          pdfOnly++;
          seq++;
          rows.push([seq, meta.docCode, meta.title, meta.rev, folder, 'PDF', 0, 0, 'PDF منقول زي ما هو']);
          idxRows.push({ seq, code: meta.docCode, title: meta.title, rev: meta.rev, folder, type: 'PDF' });
        }
      } else {
        copied++;
        outEntries.push({ name: safeCode + '/' + f.rel, data: f.data });
      }
      done++;
      if (onProgress && (done % 4 === 0 || done === files.length)) {
        onProgress(done, files.length, meta.title);
        await new Promise(r => setTimeout(r, 0));
      }
    }

    // مستندات موجودة في الأرشيف الكامل بس (PDF من غير Word) — بتتضاف للفهرس في نسخة العرض
    const extra = (opts.extraDocs || []);
    for (const ex of extra) {
      if (idxRows.some(r => r.code === ex.code)) continue;
      seq++;
      rows.push([seq, ex.code, ex.title, ex.rev || '', ex.folder || '', ex.type || 'PDF', 0, 0, 'PDF منقول زي ما هو']);
      idxRows.push({ seq, code: ex.code, title: ex.title, rev: ex.rev || '', folder: ex.folder || '', type: ex.type || 'PDF' });
    }

    // إجماليات مستند الفهرس: محسوبة من الملفات المولّدة — مفيش رقم مكتوب بالإيد
    // العدّاد = Word + Excel + أي PDF بلا مصدر — والفهرس المولَّد واحد من الـExcel
    const deliveredNames = outEntries.map(function (e) { return e.name; });
    const idxTotal = docxCount + xlsxCount + pdfOnly;
    const folderCount = new Set(idxRows.map(r => r.folder).filter(Boolean)).size;
    for (const ent of outEntries) {
      if (!/\.docx$/i.test(ent.name)) continue;
      try {
        const parts = await unzip(ent.data);
        const di = parts.findIndex(p => p.name === 'word/document.xml');
        if (di < 0) continue;
        const xml = dec.decode(parts[di].data);
        const im2 = docMeta(ent.name.split('/').pop());
        const isIdx = (im2.docCode === 'HSE-IDX-003' || im2.docCode === 'HSE-IDX-004');
        const out = rewriteIndexTotals(xml, idxTotal, folderCount, isIdx, im2.docCode, deliveredNames);
        if (out !== xml) { parts[di].data = enc.encode(out); ent.data = await zip(parts); }
      } catch (e) { (root.__idxErr = root.__idxErr || []).push(String(e && e.message || e)); }
    }

    const summary = [
      ['الإصدار', edition], ['الشركة', values.company_ar], ['كود المشروع', values.code],
      ['المشروع', values.project_name], ['الموقع', values.site], ['العميل', values.client],
      ['مسؤول السلامة', values.safety_officer], ['مدير المشروع', values.project_manager],
      ['مستندات Word', docxCount], ['مستندات PDF (منقولة زي ما هي)', pdfOnly], ['ملفات Excel', xlsxCount], ['ملفات تانية', copied],
      ['خانات مملوءة', totalFilled], ['خانات سايبينها زي ما هي', totalLeft],
      ['مستندات فيها كود المشروع', withCode], ['وقت التوليد', isoStamp]
    ];
    // الفهرس المولَّد اتشال: الفهرس الوحيد اللي المستخدم بيقراه هو HSE-IDX-003 (Word)

    /* المعاينة **عند الطلب** — مش في مسار التصدير.
       بناء المعاينة ثقيل (بيقفل الواجهة)، واللي المستخدم مستنيه الملفات مش المعاينة. */
    let previewHtml = '', previewSkipped = !opts.withPreview;
    if (opts.withPreview) {
      try { previewHtml = await buildPreview(docs, idxRows, edition, values.company_ar, isoStamp.slice(0, 10), opts.fieldLabels || {}, opts.lang || 'ar', opts.fieldKeys || {}); }
      catch (e) { try { console.error('preview build failed:', e); } catch (e2) {} previewHtml = ''; previewSkipped = true; }
    }
    if (previewHtml) outEntries.push({ name: safeCode + '/معاينة.html', data: enc.encode(previewHtml) });

    const topLeft = [...leftLabels.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);
    const L = [];
    L.push('برنامج مكسب المشروع — نتيجة التشغيل', 'التاريخ: ' + isoStamp, '');
    L.push('الإصدار: ' + edition, 'الشركة: ' + values.company_ar, 'كود المشروع: ' + values.code,
      'المشروع: ' + values.project_name,
      'الموقع أو المنطقة: ' + (values.site || '— فاضية زي ما هي'),
      'العميل / المقاول الرئيسي: ' + (values.client || '— فاضية زي ما هي'),
      'مسؤول السلامة: ' + (values.safety_officer || '— فاضية'),
      'مدير المشروع: ' + (values.project_manager || '— فاضية'), '');
    if (pdfAvail && pdfCount) {
      L.push('نسخ PDF مختومة باسم المشروع: ' + pdfCount + (opts.pdfOnly ? ' (الحزمة PDF — الـWord متاح بالترخيص)' : ''));
      if (pdfMissing.length) {
        L.push('مستندات مالهاش PDF في المكتبة فطلعت Word بس: ' + pdfMissing.length);
        pdfMissing.slice(0, 30).forEach(function (n) { L.push('  - ' + n); });
      }
    } else if (!pdfAvail && opts.pdfOnly) {
      L.push('نسخ PDF المختومة: مش متاحة في النسخة دي — الحزمة طلعت Word بدل الـPDF.',
        'لو العميل دافع، متسلّمهاش كده: النسخة الكاملة فيها ملف المكتبة (data/pdfs.b64).');
    }
    if (xlsxFromExcel) L.push('نسخ PDF للإكسل (من الإكسل نفسه): ' + xlsxFromExcel);
    /* الأعداد من اللي طلع فعلاً في الحزمة، مش من اللي اتقرأ — عشان ما نقولش «١٢ Word» والزيب PDF بس */
    const _outDocx = outEntries.filter(e => /\.docx$/i.test(e.name)).length;
    const _outPdf = outEntries.filter(e => /\.pdf$/i.test(e.name)).length;
    const _outXlsx = outEntries.filter(e => /\.xlsx$/i.test(e.name)).length;
    L.push('مستندات PDF: ' + _outPdf, 'مستندات Word: ' + _outDocx, 'ملفات Excel: ' + _outXlsx + ' (منقولة زي ما هي)',
      'خانات مملوءة: ' + totalFilled, 'خانات سايبينها زي ما هي: ' + totalLeft,
      'مستندات فيها كود المشروع: ' + withCode + ' من ' + (docxCount + pdfOnly), '');
    L.push('أكتر التسميات اللي اتسابت (عشان تعرف لو فيه حاجة ناقصة):');
    topLeft.forEach(([k, v]) => L.push('   ' + v + '   ' + k));
    L.push('', 'الملفات:', '   المستندات: مجلد ' + safeCode, '   الفهرس: فهرس الأرشيف HSE-IDX-003 داخل مجلد 00',
      previewSkipped ? '   المعاينة: اتجاهلت في التشغيل ده (علّقت) — الملفات كلها موجودة.' : '   المعاينة: معاينة.html (بتفتح في المتصفح)', '');
    L.push('اللي بيتغير: اسم الشركة، المشروع، الموقع، العميل، مسؤول السلامة، مدير المشروع،',
      'وكود المشروع في ترويسة وتذييل كل مستند.',
      'اللي مبيتغيرش: رقم المستند، رقم المراجعة، التاريخ، عدد الصفحات.',
      'التوقيعات وأسماء الأدوار بتفضل فاضية عن قصد، لأنها بتتملا باليد على الموقع.');
    outEntries.push({ name: safeCode + '/النتيجة.txt', data: enc.encode('\ufeff' + L.join('\r\n')) });

    const report = {
      edition, company: values.company_ar, code: values.code, project: values.project_name,
      site: values.site, client: values.client, safetyOfficer: values.safety_officer,
      projectManager: values.project_manager, docx: docxCount, xlsx: xlsxCount,
      filled: totalFilled, left: totalLeft, withCode,
      leftLabels: Object.fromEntries(leftLabels)
    };
    outEntries.push({ name: safeCode + '/تقرير.json', data: enc.encode(JSON.stringify(report, null, 2)) });

    const zipBytes = await zip(outEntries);
    return {
      zipBytes, safeCode, previewHtml, previewSkipped, rows, docsCount: files.length,
      stats: { docx: docxCount, xlsx: xlsxCount, copied, filled: totalFilled, left: totalLeft, withCode, total: docxCount + pdfOnly, pdfOnly, pdf: pdfCount, pdfFail: pdfFail, pdfMissing: pdfMissing.length, pdfOnlyFlag: !!opts.pdfOnly, pdfAvailable: pdfAvail, xlsxPdf: xlsxFromExcel, pdfMissingList: pdfMissing.slice(0, 12) },
      topLeft
    };
  }

  /* اللوجو بيتجهّز على الخيط الرئيسي مرة واحدة (canvas) وبعدين يتبعت للـworker جاهز */
  function prepareLogo() {
    return headerLogo().then(function (l) { return l ? { bytes: l.bytes, w: l.w, h: l.h } : null; })
      .catch(function () { return null; });
  }
  root.SFEngine = { run, unzip, zipNames, zip, fillDocument, normalizeLabel, PHRASES, prependIdentity, inlineIdentity, identityText, prepareLogo };
})(typeof globalThis !== 'undefined' ? globalThis : this);

;
/* ==== js/expiry.js ==== */
/* متتبع صلاحية المستندات — كل تاريخ بيدخله المستخدم، وكل عدّاد محسوب من البيانات.
   مفيش تاريخ افتراضي ومفيش رقم مكتوب بالإيد. */
(function () {
  var KEY = 'sf-expiry';           // {"HSE-PRC-010":"2027-03-01"}
  var SOON = 60;                   // عتبة «قارب على الانتهاء» بالأيام
  var L = {
    ar: {
      title: 'صلاحية المستندات',
      sub: 'حدّد تاريخ انتهاء كل مستند. الحالة بتتحسب من تاريخ اليوم على جهازك — مفيش تاريخ افتراضي.',
      today: 'تاريخ اليوم',
      filter: 'الحالة',
      fAll: 'الكل', fExpired: 'منتهي', fSoon: 'قارب على الانتهاء', fValid: 'ساري', fNone: 'من غير تاريخ',
      search: 'بحث بالاسم أو الكود',
      csv: 'تصدير القائمة CSV',
      total: 'مستندات',
      dated: 'لها تاريخ',
      expired: 'منتهية',
      soon: 'تنتهي خلال ' + SOON + ' يوم',
      valid: 'سارية',
      none: 'من غير تاريخ',
      code: 'الكود', doc: 'المستند', date: 'تاريخ الانتهاء', state: 'الحالة',
      expiredChip: 'منتهي', soonChip: 'قريب', validChip: 'ساري', noneChip: '—',
      days: 'يوم',
      empty: 'مفيش مستندات مطابقة للفلتر.',
      csvHead: ['الكود', 'المستند', 'المجلد', 'تاريخ الانتهاء', 'الحالة', 'الأيام المتبقية'],
      clear: 'مسح التاريخ',
      note: 'الصلاحية محفوظة على الجهاز ده بس (مفيش حساب ولا مزامنة).',
      more: 'اعرض المزيد',
      showing: 'بيعرض'
    },
    en: {
      title: 'Document expiry',
      sub: 'Set an expiry date per document. Status is computed from today on your device — no default dates.',
      today: 'Today',
      filter: 'Status',
      fAll: 'All', fExpired: 'Expired', fSoon: 'Expiring soon', fValid: 'Valid', fNone: 'No date',
      search: 'Search by name or code',
      csv: 'Export CSV',
      total: 'documents',
      dated: 'dated',
      expired: 'expired',
      soon: 'expiring in ' + SOON + ' days',
      valid: 'valid',
      none: 'no date',
      code: 'Code', doc: 'Document', date: 'Expiry date', state: 'Status',
      expiredChip: 'Expired', soonChip: 'Soon', validChip: 'Valid', noneChip: '—',
      days: 'days',
      empty: 'No documents match this filter.',
      csvHead: ['Code', 'Document', 'Folder', 'Expiry date', 'Status', 'Days left'],
      clear: 'Clear date',
      note: 'Dates are stored on this device only (no account, no sync).',
      more: 'Show more',
      showing: 'showing'
    }
  };

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function write(o) {
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function daysLeft(iso) {
    if (!iso) return null;
    var p = String(iso).split('-');
    if (p.length !== 3) return null;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    if (isNaN(d.getTime())) return null;
    var t = new Date();
    t.setHours(0, 0, 0, 0);
    return Math.round((d.getTime() - t.getTime()) / 86400000);
  }
  function statusOf(iso) {
    var n = daysLeft(iso);
    if (n === null) return 'none';
    if (n < 0) return 'expired';
    if (n <= SOON) return 'soon';
    return 'valid';
  }
  var LASTCODES = null;   // آخر مجموعة أكواد شوفناها — بتفضل لو الواجهة فضّت القايمة
  /* أكواد الأرشيف المحمّل — محسوبة هنا كمان، مش مستنية تاب الواجهة يركّب */
  function localCodes() {
    try {
      var n = window.SF_ARCHIVE_NAMES || [];
      if (!n.length) return null;
      var set = {}, any = false;
      for (var i = 0; i < n.length; i++) {
        var m = String(n[i]).match(/[A-Z]{2,5}(?:-[A-Z0-9]{1,6})*?(?=\s*-\s*Rev)/i);
        if (m) { set[m[0]] = 1; any = true; }
      }
      return any ? set : null;
    } catch (e) { return null; }
  }
  /* نلتقط أكواد الأرشيف من بدري (وقت التحميل) قبل ما أي تاب يتركّب —
     لأن تركيب تاب تاني ممكن يفضّي قايمة الأرشيف من الواجهة */
  (function seed(n) {
    try { if ((window.SF_ARCHIVE_NAMES || []).length) { var c = localCodes(); if (c) LASTCODES = c; return; } } catch (e) {}
    if (n < 40) setTimeout(function () { seed(n + 1); }, 300);
  })(0);
  function docs() {
    try {
      var el = document.getElementById('docsJson');
      var arr = JSON.parse((el && el.textContent) || '[]');
      if (!Array.isArray(arr)) return [];
      /* وضع الديمو: الصلاحية بتعرض مستندات الأرشيف المحمّل بس.
         حجم المكتبة = طول الفهرس نفسه — مفيش رقم ثابت هنا. */
      /* لو التاب اتركب تاني والواجهة فضّت قايمة الأرشيف، نستخدم آخر قايمة معروفة
         بدل ما نرجع لمكتبة البرنامج كلها */
      var ac = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null) || localCodes();
      if (ac) { LASTCODES = ac; } else if ((window.SF_ARCHIVE_NAMES || []).length === 0 && LASTCODES) { ac = LASTCODES; }
      var n = ac ? Object.keys(ac).length : 0;
      var libSize = window.__sfLibSize || arr.length;
      if (n && n < libSize) {
        arr = arr.filter(function (d) { return ac[d.c]; });
      }
      return arr;
    } catch (e) { return []; }
  }
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }

  function init(lang) {
    lang = (lang === 'en') ? 'en' : 'ar';
    var d = L[lang];
    var host = document.getElementById('expList');
    if (!host) return;
    var statsBox = document.getElementById('expStats');
    var sel = document.getElementById('expFilter');
    var q = document.getElementById('expSearch');
    var csvBtn = document.getElementById('expCsv');
    var todayEl = document.getElementById('expToday');
    if (todayEl) todayEl.textContent = d.today + ': ' + todayISO();
    if (sel) {
      sel.innerHTML = '';
      [['all', d.fAll], ['expired', d.fExpired], ['soon', d.fSoon], ['valid', d.fValid], ['none', d.fNone]].forEach(function (o) {
        var op = el('option', null, o[1]);
        op.value = o[0];
        sel.appendChild(op);
      });
    }
    if (q) q.placeholder = d.search;
    if (csvBtn) csvBtn.textContent = d.csv;
    var note = document.getElementById('expNote');
    if (note) note.textContent = d.note;

    var all = docs();
    var PAGE = 30, shown = PAGE;
    /* الأرشيف وفهرسه بيوصلوا بعد تركيب التاب بشوية: نعيد الرسم لما العدد يتغيّر،
       بدل ما نعرض مكتبة البرنامج كلها (263) مكان مستندات النسخة التجريبية (12). */
    var paintedCount = -1;
    (function settle(n) {
      if (n > 40) return;
      setTimeout(function () {
        try { var now = docs(); if (now.length !== paintedCount) { all = now; paint(); } } catch (e) {}
        settle(n + 1);
      }, 400);
    })(0);
    function paint() {
      all = docs();                 // كل رسم بيقرأ الأرشيف الحالي
      paintedCount = all.length;
      var store = read();
      var f = (sel && sel.value) || 'all';
      var term = ((q && q.value) || '').trim().toLowerCase();
      var counts = { expired: 0, soon: 0, valid: 0, none: 0 };
      var rows = [];
      all.forEach(function (doc) {
        var iso = store[doc.c] || '';
        var st = statusOf(iso);
        counts[st]++;
        rows.push({ doc: doc, iso: iso, st: st, n: daysLeft(iso) });
      });
      // الإحصاءات — كلها محسوبة من نفس المصفوفة
      if (statsBox) {
        statsBox.innerHTML = '';
        var items = [
          [d.total, String(all.length), ''],
          [d.dated, String(all.length - counts.none), ''],
          [d.expired, String(counts.expired), 'bad'],
          [d.soon, String(counts.soon), 'warn'],
          [d.valid, String(counts.valid), 'ok'],
          [d.none, String(counts.none), 'muted']
        ];
        items.forEach(function (it) {
          var b = el('div', 'exp-stat' + (it[2] ? ' ' + it[2] : ''));
          b.appendChild(el('span', 'n', it[1]));
          b.appendChild(el('span', 'l', it[0]));
          statsBox.appendChild(b);
        });
      }
      // الفلتر والترتيب: الأقرب انتهاءً الأول
      var view = rows.filter(function (r) {
        if (f !== 'all' && r.st !== f) return false;
        if (!term) return true;
        return (r.doc.c + ' ' + (r.doc.t || '')).toLowerCase().indexOf(term) >= 0;
      });
      view.sort(function (a, b) {
        var ra = (a.n === null) ? 1e9 : a.n, rb = (b.n === null) ? 1e9 : b.n;
        if (ra !== rb) return ra - rb;
        return String(a.doc.c).localeCompare(String(b.doc.c));
      });
      host.innerHTML = '';
      if (!view.length) { host.appendChild(el('p', 'exp-empty', d.empty)); return; }
      var head = el('div', 'exp-row head');
      head.appendChild(el('span', 'c', d.code));
      head.appendChild(el('span', 't', d.doc));
      head.appendChild(el('span', 'd', d.date));
      head.appendChild(el('span', 's', d.state));
      host.appendChild(head);
      var visible = view.slice(0, shown);
      visible.forEach(function (r) {
        var row = el('div', 'exp-row');
        row.appendChild(el('span', 'c', r.doc.c));
        row.appendChild(el('span', 't', r.doc.t || ''));
        var inp = document.createElement('input');
        inp.type = 'date';
        inp.className = 'exp-date';
        inp.value = r.iso || '';
        inp.setAttribute('aria-label', d.date + ' — ' + r.doc.c);
        inp.onchange = function () {
          var st = read();
          if (inp.value) st[r.doc.c] = inp.value; else delete st[r.doc.c];
          write(st);
          paint();
        };
        var cell = el('span', 'd');
        cell.appendChild(inp);
        if (r.iso) {
          var clr = el('button', 'exp-clr', '×');
          clr.type = 'button';
          clr.title = d.clear;
          clr.setAttribute('aria-label', d.clear + ' — ' + r.doc.c);
          clr.onclick = function () {
            var st = read(); delete st[r.doc.c]; write(st); paint();
          };
          cell.appendChild(clr);
        }
        row.appendChild(cell);
        var chip = el('span', 'exp-chip ' + r.st,
          r.st === 'expired' ? d.expiredChip : r.st === 'soon' ? d.soonChip : r.st === 'valid' ? d.validChip : d.noneChip);
        if (r.n !== null && r.st !== 'none') {
          chip.appendChild(el('i', null, (r.n < 0 ? Math.abs(r.n) + ' ' + d.days : r.n + ' ' + d.days)));
        }
        row.appendChild(chip);
        host.appendChild(row);
      });
      if (view.length > shown) {
        var more = el('button', 'btn ghost exp-more', d.more + ' (' + (view.length - shown) + ')');
        more.type = 'button';
        more.onclick = function () { shown += PAGE; paint(); };
        host.appendChild(more);
      }
    }
    if (sel) sel.onchange = function () { shown = PAGE; paint(); };
    if (q) q.oninput = function () { shown = PAGE; paint(); };
    if (csvBtn) csvBtn.onclick = function () {
      var store = read();
      var lines = [d.csvHead.join(';')];
      all.slice().sort(function (a, b) { return String(a.c).localeCompare(String(b.c)); }).forEach(function (doc) {
        var iso = store[doc.c] || '';
        var st = statusOf(iso);
        var nm = st === 'expired' ? d.fExpired : st === 'soon' ? d.fSoon : st === 'valid' ? d.fValid : d.fNone;
        var n = daysLeft(iso);
        lines.push([doc.c, doc.t || '', doc.f || '', iso, nm, (n === null ? '' : n)].join(';'));
      });
      var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'document-expiry.csv';
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    };
    paint();
  }
  window.SF_EXPIRY = { init: init, _daysLeft: daysLeft, _status: statusOf };
})();

;
/* ==== js/ui.js ==== */
  /* تصنيفات مكتبة الأنشطة بالإنجليزي (١٥ تصنيفًا) — النص العربي مايتغيّرش في الوضع العربي */
var FIELD_EN = {
  '15 · أعمال عامة': '15 · General works',
  'أعمال عامة': 'General works',
  'عامة': 'General works',
  '1 · الحفر والأساسات': '1 · Excavation & foundations',
  '2 · النجارة والحديد': '2 · Carpentry & steel',
  '3 · الخرسانة': '3 · Concrete',
  '4 · المباني والمحارة': '4 · Masonry & plaster',
  '5 · التشطيبات': '5 · Finishes',
  '6 · العزل': '6 · Waterproofing & insulation',
  '7 · الكهرباء': '7 · Electrical',
  '8 · الصحي والميكانيكا': '8 · Plumbing & mechanical',
  '9 · الطرق': '9 · Roads',
  '10 · الهدم والنقل': '10 · Demolition & haulage',
  '11 · السقالات والوصول': '11 · Scaffolding & access',
  '12 · الأعمال المعدنية واللحام': '12 · Metalwork & welding',
  '13 · الواجهات والزجاج': '13 · Facades & glazing',
  '14 · الأماكن المغلقة والمصانع': '14 · Confined spaces & plants',
  '15 · الأعمال البحرية': '15 · Marine works'
};

/* اسم المجلد في الوضع الإنجليزي: الجزء اللاتيني من اسم المكتبة (المجلدات مسمّاة عربي-لاتيني) */
function __sfFolderEn(f) {
  /* بنسيب رقم المجلد زي ما هو: العربي بيوريه (00-…) والإنجليزي كان بيشيله —
     فالرقم كان بيختلف بين اللغتين من غير أي سبب حقيقي */
  var m = String(f).match(/^(\d+)[-_\s]+[^A-Za-z]*(?:[-_\s]+)([A-Za-z].*)$/);
  if (m) return m[1] + ' · ' + m[2].replace(/[-_]+/g, ' ').trim();
  return String(f).replace(/[\u0600-\u06FF]+/g, '').replace(/^[-_\s]+|[-_\s]+$/g, '').trim() || f;
}

var __SF_UI = {
  ar: function () {
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var toastEl = $('toast'), toastTimer = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function toast(msg, warn) {
    toastEl.textContent = msg;
    try { toastEl.classList.toggle('warn', !!warn); } catch (e) {}
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 4400);
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  // أسماء الملفات النازلة: كروم بيرمي الاسم العربي ويحط "download" بدون امتداد
  function asciiName(s, fallback) {
    var t = String(s == null ? '' : s).replace(/[^\x20-\x7E]/g, '').replace(/[\\/:*?"<>|]/g, '-')
      .replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
    return t || (fallback || 'safety-file');
  }
  window.__sfAsciiName = asciiName;
  window.addEventListener('error', function (e) {
    toast('حصل خطأ غير متوقع: ' + (e.message || 'مش معروف') + ' — جرّب تحديث الصفحة.');
  });

  var DUMMY = {
    company: 'شركة الأفق للمقاولات العامة',
    code: 'PRJ-DEMO-001',
    project: 'إنشاء مبنى إداري — المرحلة الثانية',
    site: 'منطقة صناعية — المرحلة الثانية',
    client: 'العميل النموذجي',
    safety: 'م. أحمد سامي',
    pm: 'م. كريم عبد الله'
  };

  var TYPES = {
    project: {
      name: 'مشروع / مقاولات', title: 'بيانات المشروع', hero: 'باسم شركتك وكود مشروعك',
      req: ['company', 'code', 'project'], hidden: [],
      fields: {
        company: { l: 'اسم الشركة', h: 'يُكتب في ترويسة كل مستند.', p: 'شركة النيل للإنشاءات' },
        code: { l: 'كود المشروع', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'PRJ-2027-014' },
        project: { l: 'اسم المشروع', h: 'اسم المشروع زي ما بيتكتب في العقد والمراسلات.', p: 'إنشاء هيكل معدني — المرحلة الثانية' },
        site: { l: 'الموقع أو المنطقة', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'منطقة صناعية' },
        client: { l: 'العميل / المقاول الرئيسي', h: 'اختياري — نفس الكلام، تفضل «تُستكمل من الموقع».', p: 'العميل النموذجي' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد على الموقع.', p: 'م. أحمد سالم' },
        pm: { l: 'مدير المشروع', h: 'اختياري.', p: 'م. كريم فؤاد' }
      },
      preview: { code: 'كود المشروع', site: 'الموقع', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: DUMMY
    },
    factory: {
      name: 'مصنع', title: 'بيانات المصنع', hero: 'باسم مصنعك وكود المنشأة',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'اسم المصنع', h: 'يُكتب في ترويسة كل مستند.', p: 'مصنع الدلتا للصناعات الغذائية' },
        code: { l: 'كود المصنع', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'FAC-2027-006' },
        project: { l: 'خط الإنتاج أو المبنى', h: 'اختياري — لو الملف للمصنع كله سيبه فاضي.', p: 'خط التعبئة رقم 2' },
        site: { l: 'الموقع / العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'العاشر من رمضان — الشرقية' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'م. طارق سعيد' },
        pm: { l: 'مدير المصنع', h: 'اختياري.', p: 'م. وليد عبد الحميد' }
      },
      preview: { code: 'كود المصنع', site: 'الموقع', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'مصنع الدلتا للصناعات الغذائية', code: 'PRJ-DEMO-001', project: 'خط التعبئة رقم 2', site: 'العاشر من رمضان — الشرقية', safety: 'م. طارق سعيد', pm: 'م. وليد عبد الحميد' }
    },
    hospital: {
      name: 'مستشفى', title: 'بيانات المنشأة', hero: 'باسم منشأتك وكودها',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'اسم المنشأة', h: 'اسم المستشفى زي ما هو في الترخيص.', p: 'مستشفى الأمل التخصصي' },
        code: { l: 'كود المنشأة', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'HSP-2027-011' },
        project: { l: 'القسم أو الوحدة', h: 'اختياري — لو الملف للمستشفى كله سيبه فاضي.', p: 'قسم الطوارئ' },
        site: { l: 'العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'المعادي — القاهرة' },
        safety: { l: 'مسؤول السلامة والصحة المهنية', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'د. هالة منير' },
        pm: { l: 'مدير المنشأة', h: 'اختياري.', p: 'د. شريف عادل' }
      },
      preview: { code: 'كود المنشأة', site: 'العنوان', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'مستشفى الأمل التخصصي', code: 'PRJ-DEMO-001', project: 'قسم الطوارئ', site: 'المعادي — القاهرة', safety: 'د. هالة منير', pm: 'د. شريف عادل' }
    },
    school: {
      name: 'مدرسة', title: 'بيانات المدرسة', hero: 'باسم مدرستك وكودها',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'اسم المدرسة', h: 'يُكتب في ترويسة كل مستند.', p: 'مدرسة النور الدولية' },
        code: { l: 'كود المدرسة', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'SCH-2027-003' },
        project: { l: 'المبنى أو المرحلة', h: 'اختياري — لو الملف للمدرسة كلها سيبه فاضي.', p: 'مبنى المرحلة الإعدادية' },
        site: { l: 'العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'الشيخ زايد — الجيزة' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'أ. منى فتحي' },
        pm: { l: 'مدير المدرسة', h: 'اختياري.', p: 'أ. خالد رمضان' }
      },
      preview: { code: 'كود المدرسة', site: 'العنوان', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'مدرسة النور الدولية', code: 'PRJ-DEMO-001', project: 'مبنى المرحلة الإعدادية', site: 'الشيخ زايد — الجيزة', safety: 'أ. منى فتحي', pm: 'أ. خالد رمضان' }
    },
    hotel: {
      name: 'فندق', title: 'بيانات الفندق', hero: 'باسم فندقك وكود المنشأة',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'اسم الفندق', h: 'يُكتب في ترويسة كل مستند.', p: 'فندق كورال بيتش' },
        code: { l: 'كود الفندق', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'HTL-2027-009' },
        project: { l: 'المبنى أو الجناح', h: 'اختياري — لو الملف للفندق كله سيبه فاضي.', p: 'جناح البحر — الدور الثالث' },
        site: { l: 'العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'شرم الشيخ — جنوب سيناء' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'م. عمرو لطفي' },
        pm: { l: 'مدير الفندق', h: 'اختياري.', p: 'أ. سامح جمال' }
      },
      preview: { code: 'كود الفندق', site: 'العنوان', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'فندق كورال بيتش', code: 'PRJ-DEMO-001', project: 'جناح البحر — الدور الثالث', site: 'شرم الشيخ — جنوب سيناء', safety: 'م. عمرو لطفي', pm: 'أ. سامح جمال' }
    },
    office: {
      name: 'مبنى إداري', title: 'بيانات المبنى', hero: 'باسم مبنى إدارتك وكوده',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'اسم المبنى أو الشركة', h: 'يُكتب في ترويسة كل مستند.', p: 'برج النيل الإداري' },
        code: { l: 'كود المبنى', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'BLD-2027-002' },
        project: { l: 'المبنى أو الطابق', h: 'اختياري — لو الملف للمبنى كله سيبه فاضي.', p: 'الدور الثاني عشر' },
        site: { l: 'العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'وسط البلد — القاهرة' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'م. هشام أنور' },
        pm: { l: 'مدير المبنى', h: 'اختياري.', p: 'أ. داليا سامي' }
      },
      preview: { code: 'كود المبنى', site: 'العنوان', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'برج النيل الإداري', code: 'PRJ-DEMO-001', project: 'الدور الثاني عشر', site: 'وسط البلد — القاهرة', safety: 'م. هشام أنور', pm: 'أ. داليا سامي' }
    },
    other: {
      name: 'أخرى', title: 'بيانات المنشأة', hero: 'باسم منشأتك وكودها',
      req: ['company', 'code'], hidden: [],
      fields: {
        company: { l: 'اسم المنشأة', h: 'يُكتب في ترويسة كل مستند.', p: 'مخبز الرحمة الآلي' },
        code: { l: 'كود المنشأة', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'FAC-2027-014' },
        project: { l: 'المشروع أو النشاط', h: 'اختياري — النشاط اللي الملف بيتعمل له.', p: 'التوسعة الجديدة' },
        site: { l: 'الموقع / العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'الإسكندرية' },
        client: { l: 'العميل / الجهة', h: 'اختياري — تفضل «تُستكمل من الموقع» لو فاضية.', p: 'العميل النموذجي' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'م. ياسر فؤاد' },
        pm: { l: 'مدير المنشأة', h: 'اختياري.', p: 'أ. إيمان حسن' }
      },
      preview: { code: 'كود المنشأة', site: 'الموقع', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'مخبز الرحمة الآلي', code: 'PRJ-DEMO-001', project: 'التوسعة الجديدة', site: 'الإسكندرية', client: 'العميل النموذجي', safety: 'م. ياسر فؤاد', pm: 'أ. إيمان حسن' }
    }
  };
  var TYPE_ORDER = ['project', 'factory', 'hospital', 'school', 'hotel', 'office', 'other'];

  var state = { editions: [], edition: null, archive: null, bytes: null, result: null, busy: false, startedAt: 0, type: 'project' };
  var SHOW_ADD_EDITION = true;
  var EDITION_LABEL = 'مصر';
  function edLabel(n) { return EDITION_LABEL || n; }

  /* ---------- فك الأرشيف المدمج ---------- */
  function b64ToBytes(b64) {
    var bin = atob(b64), n = bin.length, out = new Uint8Array(n);
    for (var i = 0; i < n; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function setEditions(names) {
    var counts = {};
    names.forEach(function (n) {
      var e = n.split('/')[0];
      if (!e) return;
      counts[e] = counts[e] || { all: 0, docx: 0, xlsx: 0, folders: {} };
      counts[e].all++;
      if (/\.(docx|pdf)$/i.test(n)) counts[e].docx++;
      if (/\.xlsx$/i.test(n)) counts[e].xlsx++;
      var parts = n.split('/');
      if (parts.length > 2) counts[e].folders[parts[1]] = 1;
    });
    state.editions = Object.keys(counts).map(function (k) {
      return {
        name: k, docx: counts[k].docx, all: counts[k].all, xlsx: counts[k].xlsx,
        folders: Object.keys(counts[k].folders).length
      };
    }).sort(function (a, b) { return b.docx - a.docx; });
    if (!state.edition || !counts[state.edition]) state.edition = state.editions.length ? state.editions[0].name : null;
    renderEditions();
  }

  function currentEdition() {
    return state.editions.filter(function (e) { return e.name === state.edition; })[0] || null;
  }

  function renderEditions() {
    var box = $('editionChips');
    box.innerHTML = '';
    var cur = currentEdition();
    if (state.editions.length <= 1) {
      var sp = document.createElement('span');
      sp.className = 'static';
      sp.innerHTML = '<i></i>';
      sp.appendChild(document.createTextNode(cur ? edLabel(cur.name) : ((window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? ('إصدار مصر · ' + fmt(window.SF_ARCHIVE_STATS.docs) + ' مستند') : 'مفيش إصدار')));
      box.appendChild(sp);
    } else {
      state.editions.filter(function (ed) { return (ed.docx || 0) > 0; }).forEach(function (ed) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip' + (ed.name === state.edition ? ' active' : '');
        b.appendChild(document.createTextNode(edLabel(ed.name)));
        var s = document.createElement('span');
        s.textContent = ed.docx + ' مستند';
        b.appendChild(s);
        b.onclick = function () { state.edition = ed.name; renderEditions(); };
        box.appendChild(b);
      });
    }
    var er = $('editionRow');
    if (er) er.hidden = false;   // صف الإصدار ظاهر دايمًا عشان «إضافة إصدار من مجلد» تبقى متاحة
    $('addEdition').hidden = !SHOW_ADD_EDITION;
    var _stD = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? window.SF_ARCHIVE_STATS.docs : 0;
    var _acP = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _nP = _acP ? Object.keys(_acP).length : 0;
    var _partP = !!(_nP && window.__sfLibSize && _nP < window.__sfLibSize);
    $('pillEditions').textContent = cur ? ('إصدار ' + edLabel(cur.name) + ' · ' + fmt(_partP ? _nP : (_stD || cur.docx)) + ' مستند')
      : (_stD ? ('إصدار مصر · ' + fmt(_stD) + ' مستند') : 'مفيش إصدار');
    updateCounts();
  }

  // مستندات PDF بس (ملاحق قوانين) بتتسلّم مع الإصدار — بتتعد في كل عدّاد
  var EXTRA_N = (function () {
    try { return (JSON.parse(($('extraDocs') && $('extraDocs').textContent) || '[]') || []).length; } catch (e) { return 0; }
  })();
  function updateCounts() {
    var cur = currentEdition();
    /* كارت «اللي هيطلع من التشغيل» بيتولّد من الأرشيف المحمّل نفسه — نفس المصدر اللي التصدير بياخد منه */
    var a = archCounts();
    var nAll = a ? a.docx : 0;
    var _hs = window.SF_ARCHIVE_STATS || {};
    if ($('heroDocs')) $('heroDocs').textContent = fmt(_hs.docs || 263);
    if ($('heroFolders')) $('heroFolders').textContent = fmt(_hs.folders || 16);
    if (a) {
      var _pdf = a.pdf || 0, _dx = a.docx || 0, _xl = a.xlsx || 0;
      /* العدّادات بتعرض اللي موجود فعلًا — والصف بصفر بيتخفي بدل ما يكدب على الزائر */
      if ($('flDocx')) $('flDocx').textContent = fmt(_dx);
      if ($('rowDocx')) $('rowDocx').hidden = (_dx === 0);
      if ($('flXlsx')) $('flXlsx').textContent = fmt(_xl);
      if ($('rowXlsx')) $('rowXlsx').hidden = (_xl === 0);
      if ($('flPdf')) $('flPdf').textContent = fmt(_pdf);
      if ($('rowPdf')) $('rowPdf').hidden = (_pdf === 0);
      if ($('flGen')) $('flGen').textContent = '2';
      if ($('flTotal')) $('flTotal').textContent = fmt(_dx + _xl + _pdf + 2);
      if ($('flOther')) $('flOther').textContent = '0';
      if ($('railEmpty')) $('railEmpty').hidden = true;
      if ($('rowOther')) $('rowOther').hidden = true;
    } else {
      if ($('flDocx')) $('flDocx').textContent = '—';
      if ($('rowDocx')) $('rowDocx').hidden = false;
      if ($('flXlsx')) $('flXlsx').textContent = '—';
      if ($('rowXlsx')) $('rowXlsx').hidden = false;
      if ($('flPdf')) $('flPdf').textContent = '—';
      if ($('rowPdf')) $('rowPdf').hidden = false;
      if ($('flGen')) $('flGen').textContent = '—';
      if ($('flTotal')) $('flTotal').textContent = '—';
      if ($('railEmpty')) $('railEmpty').hidden = false;
      if ($('rowOther')) $('rowOther').hidden = true;
    }
    /* مفيش إصدار محمّل = مفيش مشروع؛ الكارت بيتخفي بدل ما يعرض أصفار */
    if ($('railFiles')) $('railFiles').hidden = !cur;
    var _stD2 = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? window.SF_ARCHIVE_STATS.docs : 0;
    /* سطر المنتج ثابت: ٢٦٣ مستندًا في ١٦ مجلدًا · ٦ إصدارات — مش بيتحسب من الأرشيف المحمّل */
    var _fTot = (window.SF_ARCHIVE_STATS && (window.SF_ARCHIVE_STATS.files_total || window.SF_ARCHIVE_STATS.files)) || 0;
    if ($('specFiles')) $('specFiles').textContent = _fTot ? fmt(_fTot) : (cur ? fmt(window.SF_FILES_OVERRIDE || cur.all) : '0');
    /* عدد المجلدات والإصدارات جزء من وصف المنتج الثابت */
    if ($('specPages')) { var _p = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.pages) ? window.SF_ARCHIVE_STATS.pages : 0; $('specPages').textContent = _p ? fmt(_p) : '—'; }
    /* سطر توضيحي: كل رقم مقيس من الحزمة وقت البناء — مفيش رقم مكتوب بالإيد */
    /* شريط العينة: الديمو بيتوصف هنا، مش في سطر المنتج */
    /* حجم الزيب بيتقاس من تصدير فعلي — مش تقدير من حجم الأرشيف */
    // سطر الملفات الأخرى: يقفل مجموع البانل على عدد ملفات الـZIP بالظبط
  }

  /* سطر العينة وزرار التصدير بيتظبطوا مع كل تحديث للعدادات */
  try { if (window.__sfPaintPkgLabels) window.__sfPaintPkgLabels(); } catch (e) {}

  /* ---------- الحقول ---------- */

  /* ---------- بطاقة البيانات: مبنية من فهرس الحقول المحسوب من الأرشيف ---------- */
  function jsonOf(id) { try { return JSON.parse($(id).textContent || '[]'); } catch (e) { return []; } }
  var CATALOG = jsonOf('fieldsJson');
  var DOCS = jsonOf('docsJson');
  // مستندات PDF بس (ملاحق قوانين محلية) بتيجي في extraDocs — بتتضم للفهرس
  // عشان كل عدّاد في الصفحة يقيس على نفس القايمة
  (function () {
    var ex = [];
    try { ex = JSON.parse(($('extraDocs') && $('extraDocs').textContent) || '[]'); } catch (e) { ex = []; }
    (ex || []).forEach(function (d) {
      var code = d.code || d.c || '';
      if (!code) return;
      for (var i = 0; i < DOCS.length; i++) if (DOCS[i].c === code) return;
      DOCS.push({ c: code, t: d.title || d.t || code, f: d.folder || d.f || '', k: [], x: '' });
    });
    DOCS.sort(function (a, b) { return (a.f || '').localeCompare(b.f || '') || (a.c || '').localeCompare(b.c || ''); });
  })();
  var GEO = (function () { try { return JSON.parse($('geoJson').textContent || '{}'); } catch (e) { return {}; } })();
  var EDITION = ($('meta') && $('meta').getAttribute('data-edition')) || '';
  var ED2COUNTRY = { EG: 'مصر', KSA: 'السعودية', UAE: 'الإمارات', QAT: 'قطر', KWT: 'الكويت', OMN: 'عمان' };
  var PRIMARY = ['company', 'code', 'project', 'site', 'client', 'safety', 'pm'];
  var VALUE_KEY = {
    company: 'company_ar', code: 'code', project: 'project_name', site: 'site',
    client: 'client', safety: 'safety_officer', pm: 'project_manager'
  };
  var CAT2CARD = { company_ar: 'company', project_name: 'project', safety_officer: 'safety', project_manager: 'pm' };
  var FIELD_DOCS = {};       // مفتاح البطاقة → عدد المستندات
  var FIELDS = [];           // [{key, input, wrap, ek}]
  var FIELD_META = {};       // مفتاح البطاقة → {label, group, docs}

  (function () {
    CATALOG.forEach(function (f) {
      var key = CAT2CARD[f.key] || f.key;
      FIELD_META[key] = { label: f.label, group: f.group, docs: f.docs, ek: f.key };
      FIELD_DOCS[key] = f.docs;
    });
    // كود المشروع مش تسمية في المستندات — بيتحسب من عدد المستندات اللي فيها PRJCODE (الكل)
    FIELD_META.code = { label: 'كود المشروع', group: 'المشروع والجهة', docs: DOCS.length, ek: 'code' };
    FIELD_DOCS.code = (function(){ var ac=window.__sfArchiveCodes?window.__sfArchiveCodes():null; var n=ac?Object.keys(ac).length:0; var part=!!(n&&window.__sfLibSize&&n<window.__sfLibSize); return part?n:DOCS.length; })();
  })();
  function isReq(k) { return (TYPES[state.type].req || []).indexOf(k) >= 0; }
  var PREVIEW = {
    company: 'pvCompany', project: 'pvProject', code: 'pvCode',
    site: 'pvSite', client: 'pvClient', safety: 'pvSafety'
  };

  /* ---------- بناء البطاقة ---------- */
  var ICONS = {
    company: '<path d="M3 21h18"/><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M15 9h4a2 2 0 0 1 2 2v10"/><path d="M9 7h2M9 11h2M9 15h2"/>',
    code: '<path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/>',
    project: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    site: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    client: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    safety: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    pm: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    person: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
  };
  function iconFor(key) {
    var d = ICONS[key] || ICONS.person;
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  }
  function fieldOrder() {
    var order = [];
    CATALOG.forEach(function (f) {
      var k = CAT2CARD[f.key] || f.key;
      if (order.indexOf(k) < 0) order.push(k);
    });
    var i = order.indexOf('company');
    order.splice(i < 0 ? 0 : i + 1, 0, 'code');
    PRIMARY.forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
    return order;
  }
  function buildCard() {
    var box = $('fieldsGrid');
    box.innerHTML = '';
    FIELDS = [];
    var lastGroup = '';
    fieldOrder().forEach(function (key) {
      var meta = FIELD_META[key] || { label: key, group: '', docs: 0, ek: key };
      if (meta.group && meta.group !== lastGroup && meta.docs > 0) {
        lastGroup = meta.group;
        var g = document.createElement('div');
        g.className = 'grp';
        g.textContent = meta.group;
        box.appendChild(g);
      }
      var lab = document.createElement('label');
      lab.className = 'field' + (key === 'project' ? ' full' : '');
      lab.id = 'w_' + key;
      var html = '<span class="lab">' + iconFor(key) + '<span class="lt">' + esc(meta.label || key) + '</span> <b class="req">★</b></span>' +
        '<span class="wrap"><input id="f_' + key + '" autocomplete="off" spellcheck="false">' +
        '<span class="mark-ok"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg></span></span>';
      if (key === 'site') {
        html += '<span class="cascade">' +
          '<select id="geoCountry" aria-label="الدولة"></select>' +
          '<select id="geoRegion" aria-label="المحافظة أو المنطقة"></select>' +
          '<select id="geoCity" aria-label="المدينة"></select>' +
          '</span>';
      }
      html += '<em class="msg"></em>';
      var _uc = __sfUseCount(meta.ek || key); if (_uc === null) _uc = meta.docs; if (_uc) html += '<span class="use">يُستخدم في <b>' + _uc + '</b> مستند</span>';
      lab.innerHTML = html;
      box.appendChild(lab);
      FIELDS.push({ key: key, input: 'f_' + key, wrap: 'w_' + key, ek: meta.ek || key });
      bindField(FIELDS[FIELDS.length - 1]);
    });
  }

  /* ---------- الموقع: دولة ← محافظة/منطقة ← مدينة ---------- */
  function fillSelect(sel, items, keep, ph) {
    var cur = keep || sel.value;
    sel.innerHTML = '';
    if (ph) {
      var o0 = document.createElement('option');
      o0.value = ''; o0.textContent = ph;
      sel.appendChild(o0);
    }
    items.forEach(function (t) {
      var o = document.createElement('option');
      o.value = t; o.textContent = t;
      sel.appendChild(o);
    });
    if (cur && items.indexOf(cur) >= 0) sel.value = cur;
  }
  function regionsOf(c) { return Object.keys(GEO[c] || {}); }
  function citiesOf(c, r) { return ((GEO[c] || {})[r] || []).slice(); }
  function composeSite() {
    var c = $('geoCountry') ? $('geoCountry').value : '';
    var r = $('geoRegion') ? $('geoRegion').value : '';
    var t = $('geoCity') ? $('geoCity').value : '';
    if (!t) return;
    var v = [t, r].filter(Boolean).join(' — ');
    if (c && c !== 'مصر') v += '، ' + c;
    var el = $('f_site');
    if (!el) return;
    el.value = v;
    paintField({ key: 'site', input: 'f_site', wrap: 'w_site' }, true);
    paintPreview();
    paintRing();
    applyFilter();
  }
  function initGeo() {
    if (!$('geoCountry')) return;
    var countries = Object.keys(GEO);
    if (!countries.length) return;
    var pref = ED2COUNTRY[EDITION] || countries[0];
    fillSelect($('geoCountry'), countries, pref);
    fillSelect($('geoRegion'), regionsOf($('geoCountry').value), '', '— المحافظة / المنطقة —');
    fillSelect($('geoCity'), citiesOf($('geoCountry').value, $('geoRegion').value), '', '— المدينة —');
    $('geoCountry').onchange = function () {
      fillSelect($('geoRegion'), regionsOf(this.value), '', '— المحافظة / المنطقة —');
      fillSelect($('geoCity'), citiesOf(this.value, $('geoRegion').value), '', '— المدينة —');
      composeSite();
    };
    $('geoRegion').onchange = function () {
      fillSelect($('geoCity'), citiesOf($('geoCountry').value, this.value), '', '— المدينة —');
      composeSite();
    };
    $('geoCity').onchange = composeSite;
  }

  /* ---------- إيه اللي ينطبق على مشروعك ---------- */
  var FAM_LABEL = {
    POL: 'سياسات', PRC: 'إجراءات', RA: 'تقييم مخاطر', PTW: 'تصاريح عمل', CHK: 'قوائم فحص',
    REG: 'سجلات', PLN: 'خطط', TRN: 'تدريب', ENV: 'بيئة', OH: 'صحة مهنية', KPI: 'مؤشرات',
    AUD: 'تدقيق', DOC: 'ضبط وثائق', IDX: 'فهارس', XRF: 'مراجع', PREQ: 'تأهيل', FS: 'أوراق سلامة',
    LOC: 'ملاحق محلية', MLF: 'نماذج إحصاء', JSA: 'تحليل سلامة عمل', ERP: 'طوارئ وإخلاء', HSE: 'عام',
    FIR: 'حريق', ELE: 'سلامة كهربائية', SEC: 'أمن ودخول', EXC: 'حفر وردم', TBT: 'توعية يومية',
    QMS: 'جودة وفحص', INC: 'حوادث وإخطار', FSF: 'أوراق سلامة ميدانية', MFG: 'تشغيل المصنع',
    DWG: 'مخططات', CLO: 'إغلاق وتسليم', REF: 'مواصفات مرجعية', ORG: 'تنظيم ومهام',
    SUB: 'مقاولون فرعيون', CTL: 'تراخيص ونطاق', INS: 'تأمين وتراخيص', SGN: 'لافتات',
    LP: 'خطة رفع', TMP: 'تنظيم مرور', BLK: 'مباني وبلوك', CS: 'أماكن مغلقة', DEM: 'هدم',
    FAC: 'واجهات وارتفاع', LFT: 'رفع أحمال', MEC: 'ميكانيكا', MEP: 'كهروميكانيكا',
    RC: 'خرسانة', RD: 'طرق وأسفلت', RF: 'عزل وأسطح', SCF: 'سقالات', STL: 'حديد وإنشاء',
    WLD: 'لحام', NCR: 'عدم مطابقة', OBS: 'ملاحظات سلوك', PPE: 'وقاية شخصية',
    WST: 'مخلفات', WEL: 'مرافق وسكن', MRV: 'مراجعة إدارة', RPT: 'تقارير',
    MOD: 'وحدات مضافة', FRM: 'نماذج', OFF: 'مكتبي', PIL: 'أساسات', OBJ: 'أهداف'
  };
  // الطبقات: أساسي لكل مشروع · تشغيلي للمتوسط والكبير · متقدم للكبير فقط
  var TIER = {
    core: ['POL', 'PRC', 'RA', 'REG', 'CHK'],
    mid: ['PTW', 'TRN', 'PLN', 'AUD', 'KPI', 'ERP', 'JSA'],
    big: ['ENV', 'OH', 'DOC', 'IDX', 'XRF', 'PREQ', 'LOC', 'MLF', 'FS']
  };
  // النشاط بيزوّد عائلات على الأساس
  var ACTIVITY = {
    construction: { name: 'إنشاءات ومقاولات', add: ['PTW', 'CHK', 'JSA', 'FS'] },
    critical: { name: 'المنشآت الحيوية العامة', add: ['ERP', 'FIR', 'ELE', 'OH', 'ENV', 'SEC'] },
    industry: { name: 'مصنع / صناعة', add: ['ENV', 'OH', 'MLF'] },
    health: { name: 'منشأة صحية', add: ['OH', 'MLF', 'FS'] },
    education: { name: 'مدرسة / تعليم', add: ['FS', 'ERP'] },
    hospitality: { name: 'فندق / ضيافة', add: ['FS', 'ENV'] },
    infra: { name: 'بنية تحتية', add: ['PTW', 'ENV', 'JSA'] },
    other: { name: 'أخرى', add: [] }
  };
  var SIZE = { small: { name: 'صغير', tiers: ['core'] }, medium: { name: 'متوسط', tiers: ['core', 'mid'] }, large: { name: 'كبير', tiers: ['core', 'mid', 'big'] } };
  var scopeState = { act: 'construction', size: 'large' };

  function famOf(code) {
    var m = String(code || '').toUpperCase().match(/^[A-Z]{2,6}-([A-Z0-9]{2,8})-/);
    return m ? m[1] : 'HSE';
  }
  // مستند تقييم المخاطر (RAMS-…) بيتحسب في «تقييم مخاطر» بس.
  // حروف موضوعه (زي PRC في RAMS-PRC-001) بتتقري غلط كأنها عائلة نوع المستند،
  // فكان المستند بيتعد مرتين: مرة إجراءات ومرة تقييم مخاطر.
  function famsOf(code) {
    var up = String(code || '').toUpperCase();
    if (up.indexOf('RAMS-') === 0) return ['RA'];
    return [famOf(up)];
  }
  function inScope(d, fams) {
    var ff = famsOf(d.c);
    for (var i = 0; i < ff.length; i++) if (fams.indexOf(ff[i]) >= 0) return true;
    return false;
  }
  /* أكواد المستندات الموجودة فعلًا في الأرشيف المحمّل — عشان المطلوب يتقاس من الأرشيف مش من قايمة ثابتة */
  /* أعداد المستندات من أسماء الأرشيف المحمّل — مش من جدول المكتبة */
  function archCounts() {
    var names = window.SF_ARCHIVE_NAMES || [];
    if (!names.length) return null;
    var docx = 0, xlsx = 0, pdf = 0;
    for (var i = 0; i < names.length; i++) {
      var e = String(names[i]).split('.').pop().toLowerCase();
      if (e === 'docx') docx++; else if (e === 'xlsx') xlsx++; else if (e === 'pdf') pdf++;
    }
    return { docx: docx, xlsx: xlsx, pdf: pdf };
  }
  /* عدد المستندات اللي بتستخدم حقل معيّن — من الأرشيف المحمّل في وضع الديمو، ومن المكتبة في نسخة العميل */
  function __sfUseCount(ek) {
    try {
      var ac = window.__sfArchiveCodes ? window.__sfArchiveCodes() : null;
      var n = ac ? Object.keys(ac).length : 0;
      var part = !!(n && window.__sfLibSize && n < window.__sfLibSize);
      if (!part) return null;
      return DOCS.filter(function (d) { return ac[d.c] && d.k && d.k.indexOf(ek) >= 0; }).length;
    } catch (e) { return null; }
  }
  function enableWhenReady() {
    try {
      var ready = !!(window.SF_ARCHIVE_NAMES && window.SF_ARCHIVE_NAMES.length);
      ['btnRun', 'btnPkg'].forEach(function (id) {
        var b = document.getElementById(id);
        if (b) b.disabled = !ready;
      });
      if (ready) { try { applyFilter(); } catch (e) {} }
    } catch (e) {}
  }
  function archiveCodes() {
    try {
      var n = (window.SF_ARCHIVE_NAMES || []);
      if (!n.length) return null;
      var set = {}, any = false;
      for (var i = 0; i < n.length; i++) {
        var m = String(n[i]).match(/[A-Z]{2,5}(?:-[A-Z0-9]{1,6})*?(?=\s*-\s*Rev)/i);
        if (m) { set[m[0]] = 1; any = true; }
      }
      return any ? set : null;
    } catch (e) { return null; }
  }
  try { window.__sfArchiveCodes = archiveCodes; window.__sfLibSize = DOCS.length; } catch (e) {}
  function requiredFams() {
    var fams = [];
    SIZE[scopeState.size].tiers.forEach(function (t) { TIER[t].forEach(function (f) { if (fams.indexOf(f) < 0) fams.push(f); }); });
    (ACTIVITY[scopeState.act].add || []).forEach(function (f) { if (fams.indexOf(f) < 0) fams.push(f); });
    return fams;
  }
  function renderScope() {
    if (!$('scope')) return;
    var fams = requiredFams();
    var _ac = archiveCodes();
    var req = DOCS.filter(function (d) { return inScope(d, fams) && (!_ac || _ac[d.c]); });
    var done = 0, known = false;
    if (state.result && state.result.rows) {
      known = true;
      var byCode = {};
      state.result.rows.slice(1).forEach(function (r) { byCode[r[1]] = r; });
      req.forEach(function (d) {
        var r = byCode[d.c];
        if (r && (r[7] | 0) === 0 && (r[6] | 0) > 0) done++;
      });
    }
    $('scopeStat').innerHTML = 'المطلوب لمشروعك: <b>' + fmt(req.length) + '</b> من ' + fmt(_ac ? Object.keys(_ac).length : DOCS.length) + ' مستند' +
      (known ? ' · جاهز <b>' + fmt(done) + '</b> (' + (req.length ? Math.round(done / req.length * 100) : 0) + '%)' : ' · بتتحسب بعد إدخال بيانات المشروع');
    // عائلة بعدد صفر متعرضش (زي قاعدة بيانات الكارت: أي حقل بصفر مش بيظهر)
    /* كل مستند بيتحسب في فئة واحدة بس (أول فئة ليه) — عشان مجموع الشرائح يساوي الرقم الكبير بالظبط */
    var cnt = {};
    req.forEach(function (d) {
      var f = famsOf(d.c)[0];
      if (f) cnt[f] = (cnt[f] || 0) + 1;
    });
    $('scopeFams').innerHTML = fams.map(function (f) {
      var n = cnt[f] || 0;
      return n ? '<span class="fm">' + (FAM_LABEL[f] || f) + ' <b>' + n + '</b></span>' : '';
    }).join('');
    var list = $('scopeList');
    if (list && !list.hidden) {
      list.innerHTML = req.slice(0, 400).map(function (d) {
        return '<div class="fr"><b class="code" dir="ltr">' + esc(d.c) + '</b><span>' + esc(d.t) + '</span><i>' + esc(d.f) + '</i></div>';
      }).join('') || '<div class="fr"><span>مفيش مستندات في النطاق ده.</span></div>';
    }
    if ($('scToggle')) $('scToggle').textContent = (list && list.hidden ? 'اعرض' : 'اخفي') + ' المستندات المطلوبة (' + fmt(req.length) + ')';
  }
  function saveScope() {
    try { localStorage.setItem('sf-scope-v1', JSON.stringify(scopeState)); } catch (e) {}
  }
  /* واجهة النطاق للتفتيش — لازم تتعرف في النسختين (عربي/إنجليزي) */
  window.__sfScopeApi = {
    requiredCodes: function () { var fams = requiredFams(); var ac = archiveCodes(); return DOCS.filter(function (d) { return inScope(d, fams) && (!ac || ac[d.c]); }).map(function (d) { return d.c; }); },
    rows: function () { return (state && state.result && state.result.rows) || null; },
    fmt: fmt, fieldEl: function (k) { return document.getElementById('f_' + k); }
  };
  function loadScope() {
    try {
      var s = JSON.parse(localStorage.getItem('sf-scope-v1') || 'null');
      if (s && ACTIVITY[s.act]) scopeState.act = s.act;
      if (s && SIZE[s.size]) scopeState.size = s.size;
    } catch (e) {}
  }
  function initScope() {
    if (!$('scope')) return;
    $('scActivity').innerHTML = Object.keys(ACTIVITY).map(function (k) { return '<option value="' + k + '">' + ACTIVITY[k].name + '</option>'; }).join('');
    $('scSize').innerHTML = Object.keys(SIZE).map(function (k) { return '<option value="' + k + '">' + SIZE[k].name + '</option>'; }).join('');
    $('scActivity').value = scopeState.act;
    $('scSize').value = scopeState.size;
    $('scActivity').onchange = function () { scopeState.act = this.value; renderScope(); saveScope(); };
    $('scSize').onchange = function () { scopeState.size = this.value; renderScope(); saveScope(); };
    $('scToggle').onclick = function () { $('scopeList').hidden = !$('scopeList').hidden; renderScope(); };
    renderScope();
  }

  /* ---------- فلتر المستندات ---------- */
  function visibleFields() {
    return FIELDS.filter(function (f) { return !$(f.wrap).hidden; });
  }
  function filledEkeys() {
    return visibleFields().filter(function (f) {
      return f.key !== 'code' && ($(f.input).value || '').trim();
    }).map(function (f) { return f.ek; });
  }
  function applyFilter() {
    if (!$('fltField')) return;
    if (!(window.SF_ARCHIVE_NAMES && window.SF_ARCHIVE_NAMES.length)) {
      var _le = (window.__SF_LANG === 'en');
      if ($('fltStat')) $('fltStat').textContent = window.SF_ARCHIVE_ERROR ? (_le ? 'No archive loaded.' : 'مفيش أرشيف محمّل.') : (_le ? 'Loading the archive…' : 'بيتم تحميل الأرشيف…');
      if ($('fltToggle')) $('fltToggle').textContent = _le ? 'Show documents' : 'اعرض المستندات';
      return;
    }
    /* في وضع الديمو كل عدّاد بيتحسب من مستندات الأرشيف المحمّل، مش من مكتبة البرنامج */
    var _ac = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _nA = _ac ? Object.keys(_ac).length : 0;
    var _partA = !!(_nA && window.__sfLibSize && _nA < window.__sfLibSize);
    var BASE = _partA ? DOCS.filter(function (d) { return _ac[d.c]; }) : DOCS;
    var fk = $('fltField').value;
    var fd = $('fltFolder') ? $('fltFolder').value : '';
    var q = ($('fltSearch').value || '').trim();
    var parts = [], why = [];
    if (fd) {
      parts.push(function (d) { return d.f === fd; });
      why.push('مجلد «' + fd.replace(/^\d+-/, '').replace(/-/g, ' ') + '»');
    }
    if (fk) {
      parts.push(function (d) { return d.k.indexOf(fk) >= 0; });
      var lab = '';
      Object.keys(FIELD_META).forEach(function (k) { if (FIELD_META[k].ek === fk) lab = FIELD_META[k].label; });
      why.push('حقل «' + lab + '»');
    } else {
      var act = filledEkeys();
      if (_partA) act = [];   /* ديمو: مفيش فلتر تلقائي */
      /* في وضع الديمو مفيش فلتر تلقائي: كل مستندات النسخة التجريبية */
      if (_partA) act = [];
      if (act.length) {
        parts.push(function (d) { return d.k.some(function (k) { return act.indexOf(k) >= 0; }); });
        why.push('هتتأثر بالبيانات اللي كتبتها');
      }
    }
    var ql = q.toLowerCase();
    if (q) {
      parts.push(function (d) {
        return (d.t + ' ' + d.c + ' ' + d.f).toLowerCase().indexOf(ql) >= 0 ||
               (d.x || '').toLowerCase().indexOf(ql) >= 0;
      });
      why.push('بحث في النص «' + q + '»');
    }
    var pool = parts.length ? BASE.filter(function (d) { return parts.every(function (f) { return f(d); }); }) : BASE;
    var stat = $('fltStat');
    if (stat) { var _acS=(window.__sfArchiveCodes?window.__sfArchiveCodes():null); var _nS=_acS?Object.keys(_acS).length:0; var _partS=!!(_nS && window.__sfLibSize && _nS < window.__sfLibSize); var _totS=_partS?_nS:DOCS.length; var _poolS=_partS?pool.filter(function(d){return _acS[d.c];}).length:pool.length; stat.innerHTML = '<b>' + fmt(_poolS) + '</b> من ' + fmt(_totS) + ' مستند — ' + (why.length ? why.join(' + ') : (_partS ? 'كل مستندات النسخة التجريبية' : 'كل مستندات الإصدار')); };
    var list = $('fltList');
    if (list && !list.hidden) {
      list.innerHTML = pool.slice(0, 400).map(function (d) {
        var snip = '';
        if (ql && (d.x || '').toLowerCase().indexOf(ql) >= 0) {
          var i = (d.x || '').toLowerCase().indexOf(ql);
          var a = Math.max(0, i - 45), b = Math.min(d.x.length, i + ql.length + 75);
          snip = '<u>' + esc(d.x.slice(a, b)) + '</u>';
        }
        return '<div class="fr"><b class="code" dir="ltr">' + esc(d.c) + '</b><span>' + esc(d.t) +
          (snip ? '<em class="snip">…' + snip + '…</em>' : '') + '</span><i>' + esc(d.f) + '</i></div>';
      }).join('') || '<div class="fr empty">مفيش مستند بالفلتر ده.</div>';
    }
    if ($('fltToggle')) $('fltToggle').textContent = (list && list.hidden ? 'اعرض' : 'اخفي') + ' المستندات (' + fmt(pool.length) + ')';
  }
  function initFilters() {
    if (!$('fltField')) return;
    var _ac0 = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _n0 = _ac0 ? Object.keys(_ac0).length : 0;
    var _part0 = !!(_n0 && window.__sfLibSize && _n0 < window.__sfLibSize);
    var BASE = _part0 ? DOCS.filter(function (d) { return _ac0[d.c]; }) : DOCS;
    var opts = '<option value="">كل الحقول</option>';
    CATALOG.forEach(function (f) {
      var _cnt = BASE.filter(function (d) { return d.k.indexOf(f.key) >= 0; }).length;
      opts += '<option value="' + esc(f.key) + '">' + esc(f.label) + ' — ' + _cnt + ' مستند</option>';
    });
    $('fltField').innerHTML = opts;
    if ($('fltFolder')) {
      var fds = [];
      BASE.forEach(function (d) { if (d.f && fds.indexOf(d.f) < 0) fds.push(d.f); });
      fds.sort();
      var _enF = !!(window.SF_EN && window.SF_EN());
      var _fname = function (f) {
        if (!_enF) return f;
        return __sfFolderEn(f);
      };
      $('fltFolder').innerHTML = '<option value="">' + (_enF ? 'All folders' : 'كل المجلدات') + '</option>' +
        fds.map(function (f) { return '<option value="' + esc(f) + '">' + esc(_fname(f)) + '</option>'; }).join('');
      $('fltFolder').onchange = applyFilter;
    }
    $('fltField').onchange = applyFilter;
    $('fltSearch').oninput = applyFilter;
    $('fltClear').onclick = function () {
      $('fltField').value = ''; $('fltSearch').value = '';
      if ($('fltFolder')) $('fltFolder').value = '';
      applyFilter();
    };
    $('fltToggle').onclick = function () {
      $('fltList').hidden = !$('fltList').hidden;
      applyFilter();
    };
    $('fltStat').onclick = $('fltToggle').onclick;
    applyFilter();
  }

  /* ---------- حفظ واسترجاع البطاقة ---------- */
  function cardData() {
    return {
      kind: 'safety-file-card', version: 1,
      edition: EDITION, type: state.type,
      country: $('geoCountry') ? $('geoCountry').value : '',
      region: $('geoRegion') ? $('geoRegion').value : '',
      city: $('geoCity') ? $('geoCity').value : '',
      values: readFields(),
      savedAt: new Date().toISOString()
    };
  }
  function loadCard(data) {
    if (!data || data.kind !== 'safety-file-card' || !data.values) { toast('الملف ده مش بطاقة بيانات للبرنامج.'); return; }
    if (data.type && TYPES[data.type]) applyType(data.type);
    if (data.country && $('geoCountry') && GEO[data.country]) {
      $('geoCountry').value = data.country;
      fillSelect($('geoRegion'), regionsOf(data.country), data.region, '— المحافظة / المنطقة —');
      fillSelect($('geoCity'), citiesOf(data.country, $('geoRegion').value), data.city, '— المدينة —');
    }
    Object.keys(data.values).forEach(function (k) {
      var el = $('f_' + k);
      if (el) el.value = data.values[k] || '';
    });
    paintAll(false);
    applyFilter();
    toast('اترسترت البطاقة' + (data.savedAt ? ' — محفوظة ' + data.savedAt.slice(0, 10) : '') + '.');
  }

  /* ---------- حفظ تلقائي لبيانات البطاقة (localStorage) ---------- */
  var DRAFT_KEY = 'sf-draft-v1', draftTimer = null;
  function saveDraft() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(function () {
      try {
        var d = cardData();
        localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
      } catch (e) {}
    }, 400);
  }
  function restoreDraft() {
    var raw = null;
    try { raw = localStorage.getItem(DRAFT_KEY); } catch (e) { raw = null; }
    if (!raw) return false;
    var d = null;
    try { d = JSON.parse(raw); } catch (e) { return false; }
    if (!d || d.kind !== 'safety-file-card' || !d.values) return false;
    var any = Object.keys(d.values).some(function (k) { return (d.values[k] || '').trim(); });
    if (!any) return false;
    if (d.type && TYPES[d.type]) applyType(d.type);
    if (d.country && $('geoCountry') && GEO[d.country]) {
      $('geoCountry').value = d.country;
      fillSelect($('geoRegion'), regionsOf(d.country), d.region, '— المحافظة / المنطقة —');
      fillSelect($('geoCity'), citiesOf(d.country, $('geoRegion').value), d.city, '— المدينة —');
    }
    Object.keys(d.values).forEach(function (k) {
      var el = $('f_' + k);
      if (el && !$(FIELDS.filter(function (f) { return f.key === k; }).map(function (f) { return f.wrap; })[0] || '').hidden) el.value = d.values[k] || '';
    });
    paintAll(false);
    applyFilter();
    return true;
  }
  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
  }
  function readFields() {
    var v = {};
    FIELDS.forEach(function (f) {
      v[f.key] = $(f.wrap).hidden ? '' : ($(f.input).value || '').trim();
    });
    return v;
  }
  function isBadCode(v) { return v && v.toUpperCase() === 'PRJ-2027-014'; }

  var MSG_DEFAULT = {};
  function paintField(f, touched) {
    var el = $(f.input), wrap = $(f.wrap);
    if (wrap.hidden) { wrap.classList.remove('ok', 'err'); return; }
    var v = (el.value || '').trim();
    var invalid = (isReq(f.key) && (!v || (f.key === 'code' && isBadCode(v))));
    var msg = wrap.querySelector('.msg');
    if (msg) {
      if (!MSG_DEFAULT[f.key]) MSG_DEFAULT[f.key] = msg.textContent;
      msg.textContent = (invalid && touched) ? 'الحقل ده مطلوب — اكتبه قبل التشغيل.' : MSG_DEFAULT[f.key];
    }
    wrap.classList.toggle('ok', !!v && !invalid);
    wrap.classList.toggle('err', !!invalid && !!touched);
  }
  // النجمة تظهر على الحقول الإجبارية بس — مش على كل حقل
  function paintStars() {
    FIELDS.forEach(function (f) {
      var w = $(f.wrap); if (!w) return;
      var b = w.querySelector('.req'); if (!b) return;
      b.style.display = (isReq(f.key) && !w.hidden) ? '' : 'none';
    });
  }
  function paintAll(touched) {
    FIELDS.forEach(function (f) { paintField(f, touched); });
    paintStars();
    paintPreview();
    paintRing();
  }

  var PREVIEW_EMPTY = {
    company: 'لسه فاضية', project: 'اسم المشروع هيظهر هنا',
    code: '—', site: '—', client: '—', safety: '—'
  };
  function paintPreview() {
    var v = readFields();
    FIELDS.forEach(function (f) {
      var el = $(PREVIEW[f.key]);
      if (!el) return;
      var val = v[f.key];
      el.textContent = val || PREVIEW_EMPTY[f.key];
      el.classList.toggle('empty', !val);
    });
    var ch = $('pvRowClient');
    if (ch) ch.hidden = (TYPES[state.type].hidden || []).indexOf('client') >= 0;
  }

  function paintRing() {
    var req = FIELDS.filter(function (f) { return isReq(f.key) && !$(f.wrap).hidden; });
    var done = req.filter(function (f) {
      var v = ($(f.input).value || '').trim();
      return v && !(f.key === 'code' && isBadCode(v));
    }).length;
    var C = 97.4;
    $('ringFill').style.strokeDashoffset = String(C - (C * done / Math.max(1, req.length)));
    $('reqDone').textContent = done;
    if ($('reqTotal')) $('reqTotal').textContent = req.length;
  }

  function validateAll() {
    var v = readFields(), bad = null;
    FIELDS.forEach(function (f) {
      if ($(f.wrap).hidden) return;
      paintField(f, true);
      var el = $(f.input);
      var empty = !v[f.key] || (f.key === 'code' && isBadCode(v[f.key]));
      if (isReq(f.key) && empty && !bad) bad = el;
    });
    if (bad) {
      bad.focus();
      try { bad.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { bad.scrollIntoView(); }
      return null;
    }
    return v;
  }

  /* ---------- نوع الجهة ---------- */
  function renderTypes() {
    var box = $('typeChips');
    if (!box) return;
    box.innerHTML = '';
    TYPE_ORDER.forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (k === state.type ? ' active' : '');
      b.appendChild(document.createTextNode(TYPES[k].name));
      b.onclick = function () { applyType(k); };
      box.appendChild(b);
    });
  }

  function applyType(k) {
    if (!TYPES[k]) return;
    state.type = k;
    var T = TYPES[k];
    FIELDS.forEach(function (f) {
      var cfg = T.fields[f.key];
      var wrap = $(f.wrap);
      if (cfg) {
        var lt = wrap.querySelector('.lt');
        if (lt) lt.textContent = cfg.l;
        var el = $(f.input);
        if (cfg.p) el.placeholder = cfg.p;
        var msg = wrap.querySelector('.msg');
        if (msg && cfg.h != null) { msg.textContent = cfg.h; MSG_DEFAULT[f.key] = cfg.h; }
      }
      var hide = (T.hidden || []).indexOf(f.key) >= 0;
      wrap.hidden = hide;
      if (hide) { $(f.input).value = ''; wrap.classList.remove('ok', 'err'); }
    });
    if ($('formTitleTxt')) $('formTitleTxt').textContent = T.title;
    if ($('heroAccent')) $('heroAccent').textContent = T.hero;
    var pv = T.preview || {};
    if ($('pvLblCode') && pv.code) $('pvLblCode').textContent = pv.code;
    if ($('pvLblSite') && pv.site) $('pvLblSite').textContent = pv.site;
    if ($('pvLblClient') && pv.client) $('pvLblClient').textContent = pv.client;
    if ($('pvLblSafety') && pv.safety) $('pvLblSafety').textContent = pv.safety;
    PREVIEW_EMPTY.project = (k === 'project') ? 'اسم المشروع هيظهر هنا' : 'اختياري — لو الملف للمنشأة كلها';
    renderTypes();
    paintAll(false);
    $('demoBanner').hidden = true;
  }

  function bindField(f) {
    var el = $(f.input);
    if (!el) return;
    el.addEventListener('input', function () { paintField(f, true); paintPreview(); paintRing(); applyFilter(); saveDraft(); });
    el.addEventListener('blur', function () { paintField(f, true); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); if (!state.busy) $('btnRun').click(); }
    });
  }

  /* ---------- بيانات وهمية ---------- */
  $('btnDummy').onclick = function () {
    var map = { company: 'f_company', code: 'f_code', project: 'f_project', site: 'f_site', client: 'f_client', safety: 'f_safety', pm: 'f_pm' };
    var d = TYPES[state.type].dummy;
    Object.keys(d).forEach(function (k) {
      if (!map[k]) return;
      var el = $(map[k]);
      var field = el.closest('.field');
      if (field && field.hidden) return;
      el.value = d[k];
    });
    paintAll(false);
    saveDraft();
    $('demoBanner').hidden = false;
    toast('اتملّت ببيانات تجريبية — اضغط «ابدأ التعبئة» وشوف النتيجة.');
  };
  $('demoClose').onclick = function () { $('demoBanner').hidden = true; };
  if ($('btnClearDraft')) $('btnClearDraft').onclick = function () {
    clearDraft();
    FIELDS.forEach(function (f) { var el = $(f.input); if (el) el.value = ''; });
    paintAll(false); applyFilter();
    toast('اتمسحت البيانات المحفوظة على الجهاز.');
  };

  /* ---------- إضافة إصدار من مجلد ---------- */
  $('addEdition').onclick = function () { $('editionInput').click(); };
  $('editionInput').addEventListener('change', function (ev) {
    var files = Array.prototype.slice.call(ev.target.files || []);
    if (!files.length) return;
    var added = 0, skipped = 0;
    files.forEach(function (f) {
      var rel = f.webkitRelativePath || '';
      var parts = rel.split('/');
      if (parts.length > 1 && /أرشيف|archive/i.test(parts[0])) rel = parts.slice(1).join('/');
      if (rel.split('/').length < 2) { skipped++; return; }
      state.pending = state.pending || [];
      state.pending.push({ path: rel, file: f });
      added++;
    });
    if (!added) { toast('اختار مجلد الإصدار نفسه (اللي جواه مجلدات المستندات) — مش الملفات لوحدها.'); return; }
    toast('اتضاف ' + added + ' ملف من المجلد' + (skipped ? ' (واتجاهل ' + skipped + ' برّه مجلد إصدار)' : '') + '. جارٍ القراءة…');
    readPending();
  });

  function readPending() {
    var list = state.pending || [];
    if (!list.length) return;
    state.pending = [];
    var out = [], i = 0;
    function step() {
      if (i >= list.length) {
        state.archive = state.archive.concat(out);
        setEditions(state.archive.map(function (f) { return f.path; }));
        var eds = {};
        out.forEach(function (f) { eds[f.path.split('/')[0]] = 1; });
        var edName = Object.keys(eds)[0];
        if (edName) {
          state.added = state.added || {};
          state.added[edName] = out;
          state.edition = edName;
          SF_EDITIONS.save(edName, out);
          SF_EDITIONS.merge(state, setEditions, state.archive.map(function (f) { return f.path; }));
        }
        toast('اتضاف إصدار: ' + Object.keys(eds).join('، '));
        return;
      }
      var item = list[i++];
      item.file.arrayBuffer().then(function (buf) {
        out.push({ path: item.path, data: new Uint8Array(buf) });
        if (i % 20 === 0) setTimeout(step, 0); else step();
      }).catch(function () { step(); });
    }
    step();
  }

  /* ---------- التنقل بين الشاشات ---------- */
  function show(view) {
    ['viewForm', 'viewRun', 'viewDone'].forEach(function (id) {
      var el = $(id);
      el.hidden = id !== ('view' + view.charAt(0).toUpperCase() + view.slice(1));
      el.classList.remove('view-in');
    });
    var cur = $('view' + view.charAt(0).toUpperCase() + view.slice(1));
    void cur.offsetWidth;
    cur.classList.add('view-in');
  }

  function setStage(n) {
    var box = $('stages');
    if (!box) return;
    Array.prototype.forEach.call(box.children, function (el) {
      var i = +el.getAttribute('data-s');
      el.classList.toggle('done', i < n);
      el.classList.toggle('active', i === n);
    });
  }

  function setProgress(pct, countText, docName) {
    pct = Math.max(0, Math.min(100, pct));
    $('barFill').style.width = pct + '%';
    $('pct').textContent = String(Math.round(pct));
    if (countText != null) $('runCount').textContent = countText;
    if (docName != null && docName) $('runDoc').textContent = docName;
  }

  function etaText(ms) {
    var s = Math.max(1, Math.round(ms / 1000));
    if (s < 3) return 'الباقي لحظات';
    if (s < 60) return 'الباقي ' + s + ' ثانية';
    var m = Math.round(s / 60);
    return 'الباقي ' + m + ' دقيقة';
  }

  var recent = [];
  function pushRecent(title) {
    if (!title) return;
    if (recent[0] === title) return;
    recent.unshift(title);
    recent = recent.slice(0, 3);
    var box = $('recentList');
    box.innerHTML = '';
    recent.slice(1).forEach(function (t) {
      var d = document.createElement('div');
      d.className = 'r';
      d.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';
      var s = document.createElement('span');
      s.textContent = t;
      d.appendChild(s);
      box.appendChild(d);
    });
  }

  /* سبب تعذّر تحميل الأرشيف — رسالة بتقول السبب الحقيقي بدل «مفيش إصدار» */
  /* شبكة أمان: أي وعد بيفشل من غير معالجة يظهر للمستخدم، مش في الكونسول بس */
  if (!window.__sfRejGuard) {
    window.__sfRejGuard = true;
    window.addEventListener('unhandledrejection', function (e) {
      try {
        var m = (e.reason && (e.reason.message || e.reason.code)) || e.reason || '';
        toast((window.__SF_LANG === 'en' ? 'Something failed: ' : 'حصل خطأ: ') + String(m).slice(0, 140));
      } catch (x) {}
    });
  }
  /* رسالة الزائر: حاجة يقدر يعملها — مفيش أسماء ملفات ولا أكواد ولا سيرفر.
     التفاصيل التقنية بتتكتب في الكونسول بس (archiveDev). */
  function archiveWhy(lang) {
    return (lang === 'en')
      ? 'Export is available in the licensed edition — the full edition is available after purchase.'
      : 'التصدير متاح في النسخة المرخَّصة — النسخة الكاملة بتتاح بعد الشراء.';
  }
  function archiveDev() {
    try {
      var e = (typeof window !== 'undefined' && window.SF_ARCHIVE_ERROR) || {};
      console.warn('[sf] archive not usable:', e.code || 'unknown', e.detail || '');
    } catch (x) {}
  }
  /* ---------- تنفيذ التصدير: worker لو متاح، وإلا الخيط الرئيسي ---------- */
  /* مكتبة PDF: بتتحمّل مرة واحدة عند أول تصدير (مش مع تحميل الصفحة) */
  var __pdfsCache = null;
  function loadPdfs() {
    if (__pdfsCache) return Promise.resolve(__pdfsCache);
    var grab = function () {
      return fetch('data/pdfs.b64').then(function (r) {
        if (!r.ok) throw new Error('pdfs ' + r.status);
        return r.text();
      });
    };
    /* محاولة تانية بعد ٨٠٠ مللي: أول تحميل بعد الأوفلاين ممكن يسبق ما الـSW يخلّص الكاش */
    return grab().catch(function () {
      return new Promise(function (res) { setTimeout(res, 800); }).then(grab);
    }).then(function (t) {
      var bin = atob(t.replace(/\s+/g, ''));
      var u8 = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      __pdfsCache = u8;
      window.SF_PDF_UNAVAILABLE = false;
      return u8;
    }).catch(function () { window.SF_PDF_UNAVAILABLE = true; return null; });
  }
  /* شريط الهوية: بيتحول صورة عشان العربي يتشكّل صح جوه PDF */
  function makeBand(values) {
    try {
      var line = [values.company_ar, values.project_name, values.code].filter(Boolean).join(' · ');
      var cv = document.createElement('canvas');
      cv.width = 1400; cv.height = 64;
      var g = cv.getContext('2d');
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, cv.width, cv.height);
      g.fillStyle = '#16333C';
      g.font = 'bold 30px Arial';
      g.textAlign = 'right';
      try { g.direction = 'rtl'; } catch (e) {}
      g.fillText(line, cv.width - 16, 42);
      g.strokeStyle = '#C8A24A'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, 60); g.lineTo(cv.width, 60); g.stroke();
      return cv.toDataURL('image/png');
    } catch (e) { return null; }
  }
  function runExport(archive, edition, values, labelMap, extraDocs, labelByEk, onProgress, fieldKeys) {
    /* اللوجو بيتجهّز مرة واحدة على الخيط الرئيسي وبعدين يتبعت للـworker جاهز */
    if (window.SF_ENGINE_LOGO === undefined && SFEngine.prepareLogo) {
      return SFEngine.prepareLogo().then(function (l) {
        window.SF_ENGINE_LOGO = l || null;
        return runExport(archive, edition, values, labelMap, extraDocs, labelByEk, onProgress, fieldKeys);
      });
    }
    var canWorker = (typeof Worker !== 'undefined') && (window.SF_USE_WORKER !== false);
    if (!canWorker) {
      return SFEngine.run({ archive: archive, edition: edition, values: values, labelMap: labelMap, footerLang: (window.__SF_LANG === 'en') ? 'en' : 'ar', editionEn: edLabel(edition),
        extraDocs: extraDocs, fieldLabels: labelByEk, withPreview: true, fieldKeys: fieldKeys || {}, onProgress: onProgress });
    }
    return new Promise(function (resolve, reject) {
      var w;
      try { w = new Worker('js/export-worker.js'); }
      catch (e) { return resolve(SFEngine.run({ archive: archive, edition: edition, values: values, labelMap: labelMap,
        extraDocs: extraDocs, fieldLabels: labelByEk, withPreview: true, fieldKeys: fieldKeys || {}, onProgress: onProgress })); }
      var settled = false;
      w.onmessage = function (ev) {
        var m = ev.data || {};
        if (m.type === 'progress') { try { onProgress(m.done, m.total, m.title); } catch (e) {} return; }
        if (m.type === 'done') {
          settled = true;
          try { window.__sfLastStats = m.stats; } catch (e) {}
          resolve({
            zipBytes: new Uint8Array(m.zipBytes), safeCode: m.safeCode, rows: m.rows,
            docsCount: m.docsCount, stats: m.stats, topLeft: m.topLeft,
            previewHtml: m.previewHtml || '', previewSkipped: !!m.previewSkipped
          });
          try { w.terminate(); } catch (e) {}
          return;
        }
        if (m.type === 'error') {
          settled = true;
          reject(new Error(m.message || 'worker error'));
          try { w.terminate(); } catch (e) {}
        }
      };
      w.onerror = function (e) {
        if (settled) return;
        settled = true;
        try { w.terminate(); } catch (x) {}
        // فشل تحميل الـworker نفسه: نكمل على الخيط الرئيسي بدل ما نقف
        try {
          SFEngine.run({ archive: archive, edition: edition, values: values, labelMap: labelMap,
            extraDocs: extraDocs, fieldLabels: labelByEk, onProgress: onProgress }).then(resolve, reject);
        } catch (err) { reject(err); }
      };
      var payload = {
        type: 'run', edition: edition, values: values, labelMap: labelMap,
        extraDocs: extraDocs, fieldLabels: labelByEk,
        only: (typeof window !== 'undefined' && window.SF_ONLY_CODES) || null,
        archive: archive.map(function (f) { return { path: f.path, data: f.data }; }),
        fieldKeys: fieldKeys || {},
        withPreview: true
      };
      var logo = (window.SF_ENGINE_LOGO || null);
      if (logo) payload.logo = logo;
      payload.band = makeBand(values);
      /* المستند الإنجليزي: تسميات التوقيع في الفوتر بالإنجليزي */
      payload.footerLang = (window.__SF_LANG === 'en') ? 'en' : 'ar';
      payload.editionEn = edLabel(edition);
      /* Word مقفول = الحزمة PDF بس */
      try {
        payload.pdfOnly = !(window.SF_LICENSE && SF_LICENSE.wordOk && SF_LICENSE.wordOk(edition));
      } catch (e) { payload.pdfOnly = true; }
      var go = function (pdfs) {
        if (pdfs) { payload.pdfsZip = pdfs; }
        var transfer = [];
        if (payload.pdfsZip) transfer.push(payload.pdfsZip.buffer);
        try { w.postMessage(payload, transfer); } catch (e) { w.postMessage(payload); }
      };
      if (window.SF_PDF_MODE === false) go(null);
      else loadPdfs().then(go);
    });
  }

  /* ---------- التشغيل ---------- */
  $('btnRun').onclick = function () {
    if (state.busy) return;
    var v = validateAll();
    if (!v) { toast('فيه خانة إجبارية فاضية — شوف الحقول المعلّمة بالأحمر.'); return; }
    if (!state.edition) { toast(archiveWhy('ar')); return; }
    /* بوابة Word: الترخيص لازم يكون فيه علم Word للإصدار ده. من غير ترخيص خالص = وضع التجربة زي ما هو. */
    if (window.SF_LICENSE && SF_LICENSE.load && SF_LICENSE.load() && SF_LICENSE.wordOk && !SF_LICENSE.wordOk(state.edition)) {
      toast('التصدير إلى Word متاح بموافقة الإدارة.');
      return;
    }
    if (typeof DecompressionStream === 'undefined') {
      toast('المتصفح ده قديم شوية. افتح الملف بـ Edge أو Chrome حديث.');
      return;
    }
    state.busy = true;
    $('btnRun').disabled = true;
    state.startedAt = Date.now();
    recent = [];
    $('recentList').innerHTML = '';
    show('run');
    $('runTitle').textContent = 'جارٍ تجهيز المكتبة…';
    $('runStage').textContent = 'فك الأرشيف وقراءة المستندات';
    $('etaText').textContent = 'جارٍ التقدير…';
    $('runDoc').textContent = 'جارٍ فتح الأرشيف…';
    setStage(0);
    var cur = currentEdition() || { docx: 0 };
    setProgress(0, '0 / ' + fmt(cur.docx));

    var labelMap = JSON.parse($('labelmap').textContent);
    var values = {};
    FIELDS.forEach(function (f) {
      values[VALUE_KEY[f.key] || f.key] = v[f.key] || '';
    });
    values.code = v.code;

    setTimeout(function () {
      SF_EDITIONS.entriesFor(state, state.edition).then(function (archive) {
        setStage(1);
        $('runTitle').textContent = 'جارٍ تعبئة المستندات…';
        $('runStage').textContent = 'كل مستند بيتفتح، بيتعبّى، وبيتقفل من جديد';
        var labelByEk = {};
        Object.keys(FIELD_META).forEach(function (k) { labelByEk[FIELD_META[k].ek] = FIELD_META[k].label; });
        var extraDocsList = (function () { try { return JSON.parse($('extraDocs').textContent || '[]'); } catch (e) { return []; } })();
        var onProg = function (done, total, title) {
          var elapsed = Date.now() - state.startedAt;
          setProgress(done / total * 100, fmt(done) + ' / ' + fmt(total), title || '');
          pushRecent(title || '');
          if (done > 0 && done < total) $('etaText').textContent = etaText(elapsed / done * (total - done));
          else if (done >= total) { $('etaText').textContent = 'بنجهّز الملف النهائي…'; setStage(2); }
        };
        /* مفاتيح الحقول لكل مستند — تتبني هنا وتتمرر كوسيط (مش متغيّر عام) */
        var _fk = {};
        try { (DOCS || []).forEach(function (d) { if (d && d.c) _fk[d.c] = d.k || []; }); } catch (e) {}
        return runExport(archive, state.edition, values, labelMap, extraDocsList, labelByEk, onProg, _fk);
      }).then(function (res) {
        finish(res, v);
        try { if (window.__sfPaintReady) window.__sfPaintReady(); } catch (e) {}
      }).catch(function (err) {
        state.busy = false;
        $('btnRun').disabled = false;
        show('form');
        toast('التشغيل وقف: ' + (err && err.message ? err.message : 'خطأ غير معروف') + ' — البيانات زي ما هي، جرّب تاني.');
        console.error(err);
      });
    }, 60);
  };

  function countUp(el, to) {
    var from = 0, t0 = performance.now(), dur = 760;
    function frame(t) {
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(from + (to - from) * e));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderDash(rows) {
    if (!$('dash')) return;
    var body = rows.slice(1);
    var full = 0, part = 0, empty = 0, noField = 0, items = [];
    body.forEach(function (r) {
      var filled = r[6] | 0, left = r[7] | 0;
      if (filled === 0 && left === 0) { noField++; return; }
      if (left === 0) full++;
      else if (filled > 0) part++;
      else empty++;
      if (left > 0) items.push({ code: r[1], title: r[2], left: left, filled: filled });
    });
    var withFields = full + part + empty;
    var pct = withFields ? Math.round(full / withFields * 100) : 0;
    $('dashFull').textContent = fmt(full);
    $('dashPart').textContent = fmt(part);
    $('dashEmpty').textContent = fmt(empty);
    $('dashNoField').textContent = fmt(noField);
    $('dashReady').textContent = withFields
      ? ('الجاهزية ' + pct + '% — ' + fmt(full) + ' من ' + fmt(withFields) + ' مستند فيه حقول هوية')
      : ('مفيش حقول هوية في ' + fmt(noField) + ' مستند — الملفات PDF، والملء بيتطبق على Word');
    $('dashFill').style.width = pct + '%';
    items.sort(function (a, b) { return b.left - a.left; });
    $('dashList').innerHTML = items.slice(0, 40).map(function (it) {
      return '<div class="dr"><b class="code" dir="ltr">' + esc(it.code) + '</b><span>' + esc(it.title) +
        '</span><i>' + fmt(it.filled) + ' متعبّأ</i><em>' + fmt(it.left) + ' فاضي</em></div>';
    }).join('') || '<div class="dr"><span>كل المستندات اللي فيها حقول اتعبّأت بالكامل.</span></div>';
  }

  function finish(res, v) {
    state.result = res;
    state.busy = false;
    $('btnRun').disabled = false;
    /* نروح لشاشة النتيجة فورًا: لو أي خطوة تانية وقعت، المستخدم لازم يلاقي زرار التنزيل */
    try { show('done'); } catch (e) {}
    var s = res.stats;
    countUp($('stDocs'), (s.total || s.docx));
    countUp($('stFilled'), s.filled);
    countUp($('stLeft'), s.left);
    $('doneSub').innerHTML = 'إصدار ' + esc(edLabel(state.edition)) + ' · ' + esc(v.company) + ' · <bdi dir="ltr">' + esc(v.code) + '</bdi>';
    $('doneSub2').textContent = s.withCode + ' من ' + (s.total || s.docx) + ' مستند فيهم كود المشروع في الفوتر · '
      + s.xlsx + ' ملفات Excel منقولة زي ما هي · الملف ' + (res.zipBytes.length / 1048576).toFixed(1) + ' ميجا';
    $('doneCode').textContent = res.safeCode;
    try { if ($('zipSize')) $('zipSize').textContent = '~' + (res.zipBytes.length / 1048576).toFixed(1) + (window.__SF_LANG === 'en' ? ' MB' : ' ميجا'); } catch (e) {}
var warn = $('codeWarn');
    if (warn && s.pdfAvailable === false && s.pdfOnlyFlag) {
      warn.hidden = false;
      $('codeWarnTxt').textContent = 'الحزمة دي طلعت Word مش PDF: ملف مكتبة نسخ PDF مش موجود في النسخة اللي شغالة. لو ده العرض التجريبي على الموقع فده متوقع؛ لو العميل دافع، متسلّمهاش.';
    } else if (warn) {
      var _tot = (s.total || s.docx);
      var ratio = _tot ? (s.withCode / _tot) : 0;
      if (s.docx && ratio === 0) {
        warn.hidden = false;
        $('codeWarnTxt').textContent = 'المستندات دي مفيهاش خانة PRJCODE — كود المشروع اتكتب في شريط الهوية أعلى ترويسة كل مستند بدل الخانة.';
      } else if (s.docx && ratio < 0.5) {
        warn.hidden = false;
        $('codeWarnTxt').textContent = s.withCode + ' من ' + (s.total || s.docx) + ' مستند بس فيهم كود المشروع — المفروض يكونوا كلهم. راجع الأرشيف قبل التسليم.';
      } else {
        warn.hidden = true;
      }
    }
        var tags = $('leftTags');
    tags.innerHTML = '';
    var shown = res.topLeft.filter(function (t) {
      return t[0].indexOf('(نص حر)') < 0 && t[0].indexOf('(بدون تسمية)') < 0;
    }).slice(0, 8);
    shown.forEach(function (t) {
      var d = document.createElement('span');
      d.className = 'tag';
      d.appendChild(document.createTextNode(t[0]));
      var b = document.createElement('b');
      b.textContent = t[1];
      d.appendChild(b);
      tags.appendChild(d);
    });
    try { $('leftTags').closest('.ll').hidden = !shown.length; } catch (e) {}
    try { renderDash(res.rows || []); } catch (e) { console.warn('dash', e); }
    try { renderScope(); } catch (e) { console.warn('scope', e); }
    show('done');
    setProgress(100, '', '');
    if (s && s.pdfAvailable === false && s.pdfOnlyFlag) {
      toast('الحزمة اتجهزت بس ناقصة نسخ PDF — راجع التحذير فوق قبل التنزيل.', true);
    } else if (s && (s.pdfFail > 0 || s.pdfMissing > 0)) {
      toast('خلصت التعبئة، بس ' + (s.pdfFail + s.pdfMissing) + ' مستند طلع من غير ختم PDF — راجع التفاصيل قبل التنزيل.', true);
    } else {
      toast('خلصت التعبئة — الملف جاهز للتنزيل.');
    }
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  }

  $('btnDownload').onclick = function () {
    var r = state.result;
    if (!r || !r.zipBytes || !r.zipBytes.length) {
      toast(window.SF_ARCHIVE_ERROR ? archiveWhy(window.__SF_LANG || 'ar') : (window.__SF_LANG === 'en'
        ? 'Nothing is ready to download yet — press "Start filling" first.'
        : 'مفيش ملف جاهز للتنزيل — اضغط «ابدأ التعبئة» الأول.'));
      return;
    }
    var blob = new Blob([r.zipBytes], { type: 'application/zip' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = asciiName(r.safeCode, 'safety-file') + '.zip';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 4000);
    toast('بنزّل ' + r.safeCode + '.zip — فك ضغطه وشوف مجلد المستندات.');
  };

  var PV_LABEL = {};
  function pvInit() {
    var doc = null;
    try { doc = $('previewFrame').contentDocument; } catch (e) { doc = null; }
    if (!doc) return;
    var docs = [].slice.call(doc.querySelectorAll('.doc'));
    var keys = [];
    docs.forEach(function (d) {
      (d.getAttribute('data-k') || '').split(' ').forEach(function (k) { if (k && keys.indexOf(k) < 0) keys.push(k); });
    });
    keys.sort(function (a, b) { return (PV_LABEL[a] || a).localeCompare(PV_LABEL[b] || b, 'ar'); });
    var sel = $('pvField');
    var keep = sel.value;
    sel.innerHTML = '<option value="">كل المستندات</option>' + keys.map(function (k) {
      return '<option value="' + k + '">' + (PV_LABEL[k] || k) + '</option>';
    }).join('');
    if (keep && keys.indexOf(keep) >= 0) sel.value = keep;
    pvRun();
  }
  function pvRun() {
    var doc = null;
    try { doc = $('previewFrame').contentDocument; } catch (e) { doc = null; }
    if (!doc) return;
    var k = $('pvField').value, q = ($('pvQ').value || '').trim().toLowerCase(), n = 0;
    var docs = [].slice.call(doc.querySelectorAll('.doc'));
    docs.forEach(function (d) {
      var ok = !k || (' ' + (d.getAttribute('data-k') || '') + ' ').indexOf(' ' + k + ' ') > -1;
      if (ok && q) ok = (d.textContent || '').toLowerCase().indexOf(q) > -1;
      d.classList.toggle('hide', !ok);
      if (ok) n++;
    });
    $('pvCount').textContent = n + ' / ' + docs.length;
  }
  $('pvField').onchange = pvRun;
  $('pvQ').oninput = pvRun;
  $('btnPreview').onclick = function () {
    if (!state.result) return;
    PV_LABEL = {};
    Object.keys(FIELD_META).forEach(function (k) { PV_LABEL[FIELD_META[k].ek] = FIELD_META[k].label; });
    $('overlay').hidden = false;
    $('previewFrame').onload = function () { setTimeout(pvInit, 120); };
    $('previewFrame').srcdoc = state.result.previewHtml;
  };
  $('overlayClose').onclick = function () { $('overlay').hidden = true; $('previewFrame').srcdoc = ''; };
  $('overlay').addEventListener('click', function (e) { if (e.target === $('overlay')) $('overlayClose').click(); });
  document.addEventListener('keydown', function (e) { var _o = $('overlay'), _c = $('overlayClose'); if (e.key === 'Escape' && _o && _c && !_o.hidden) _c.click(); });

  $('btnAgain').onclick = function () {
    show('form');
    state.result = null;
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  };

  /* ---------- أزرار البطاقة ---------- */
  if ($('btnSaveCard')) $('btnSaveCard').onclick = function () {
    var blob = new Blob([JSON.stringify(cardData(), null, 1)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var nm = (readFields().company || 'بطاقة').replace(/[\\/:*?"<>|]/g, '-');
    a.href = url; a.download = 'safety-file-card-' + asciiName(nm, 'card') + '.json';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 3000);
    toast('نزّلت البطاقة — استرجعها في أي وقت من نفس الزر.');
  };
  if ($('btnLoadCard')) $('btnLoadCard').onclick = function () { $('cardInput').click(); };
  if ($('cardInput')) $('cardInput').addEventListener('change', function (ev) {
    var f = (ev.target.files || [])[0];
    if (!f) return;
    var rd = new FileReader();
    rd.onload = function () { try { loadCard(JSON.parse(String(rd.result))); } catch (e) { toast('الملف مش JSON صالح.'); } };
    rd.readAsText(f);
    ev.target.value = '';
  });

  /* ---------- الإقلاع ---------- */
  function boot() {
    if (window.__sfBooted) return;   // متتنفذش مرتين
    window.__sfBooted = true;
    try {
      var t0 = Date.now();
      var _rawB64 = ($('archiveB64') && $('archiveB64').textContent || '').replace(/\s+/g, '');
      if (!_rawB64) {
        /* الأرشيف لسه ما وصلش: نعرض الهيكل وليستة الإصدارات من docs.json فورًا،
           ونطلب الأرشيف في الخلفية، وأول ما يوصل نعيد الإقلاع مرة واحدة. */
        try { window.__sfBooted = false; } catch (e0) {}
        try {
          if (typeof __SF_MOUNT_ONE === 'function') __SF_MOUNT_ONE(__SF_MOD || 'safety', window.__SF_LANG || 'ar');
          var _en = (typeof DOCS !== 'undefined' && DOCS ? DOCS : []).map(function (d) {
            return 'EG/' + (d.f || '') + '/' + (d.t || d.c) + '.pdf';
          });
          if (_en.length) setEditions(_en);
        } catch (e1) {}
        try { if (typeof window.__sfEnsureArchive === 'function') window.__sfEnsureArchive(); } catch (e2) {}
        return;
      }
      var bytes = b64ToBytes(_rawB64);
      state.bytes = bytes;
      var names = SFEngine.zipNames(bytes);
      try { window.SF_ARCHIVE_NAMES = names; } catch (e) {}
      state.archive = [];
      setEditions(names);
      SF_EDITIONS.merge(state, setEditions, names).then(function (rows) {
        if (rows.length && state.edition && state.added && state.added[state.edition]) { /* إصدار محفوظ مختار */ }
      });
      buildCard();
      initGeo();
      initFilters();
      initScope();
      loadScope();
      initScope();
      applyType('project');
      paintAll(false);
      try { if (window.__sfPaintPkgLabels) window.__sfPaintPkgLabels(); } catch (e) {}
      applyFilter();
      if (restoreDraft()) toast('استرجعنا آخر بيانات كتبتها على الجهاز.');
      enableWhenReady();
      enableWhenReady();
      /* التوست يظهر بس لما يكون فيه أرشيف محمّل فعلًا — الزائر في النسخة الأونلاين مش بيعمل حاجة */
      if (names.length && !state.editions.length) toast('مفيش إصدار جوه الأرشيف — الملف ممكن يكون ناقص.');
      console.log('archive ready in', Date.now() - t0, 'ms ·', names.length, 'files');
      try { performance.mark('sf-ready'); performance.measure('sf-ready', 'navigationStart', 'sf-ready'); } catch (e) {}
    } catch (err) {
      window.SF_ARCHIVE_ERROR = { code: 'corrupt', detail: (err && err.message) || String(err) };
      archiveDev();
      // الخطأ يبان على شاشة التحميل نفسها، مش في toast مستخبي وراها
      var boots0 = document.querySelectorAll('#boot');
      for (var k = 0; k < boots0.length; k++) {
        var t = boots0[k].querySelector('.bootmsg, p, div');
        if (t) t.textContent = 'تعذّر فتح الأرشيف المدمج: ' + ((err && err.message) || err) + ' — نزّل الملف تاني وجرّب.';
      }
      toast('مش قادر أفتح الأرشيف المدمج. نزّل الملف تاني وجرّب.');
      console.error(err);
    }
    // فيه أكتر من نسخة واجهة في الملف الواحد (عربي/إنجليزي) وكلها فيها #boot —
    // لازم كلها تتشال، وإلا واحدة تفضل على الشاشة
    var boots = document.querySelectorAll('#boot');
    for (var i = 0; i < boots.length; i++) {
      (function (b) {
        if (!b) return;
        b.classList.add('gone');
        setTimeout(function () { if (b && b.isConnected && b.parentNode) b.parentNode.removeChild(b); }, 600);
      })(boots[i]);
    }
  }
  /* عرض فوري: ليستة الإصدارات من فهرس docs.json (٦٥ كيلو) — مش من الأرشيف (١٫٩ ميجا) */
  try {
    if (!state.editions || !state.editions.length) {
      var _en = (typeof DOCS !== 'undefined' && DOCS ? DOCS : []).map(function (d) {
        return 'EG/' + (d.f || '') + '/' + (d.t || d.c) + '.pdf';
      });
      if (_en.length) setEditions(_en);
    }
  } catch (e) {}
  if (typeof window.__sfWhenArchiveReady === 'function') {
    boot();                                               /* أول رسم فورًا: الهيكل + ليستة الإصدارات من docs.json */
    window.__sfWhenArchiveReady(boot);                    /* ولما الأرشيف يوصل، إقلاع كامل مرة واحدة */
    setTimeout(function () { try { window.__sfEnsureArchive(); } catch (e) {} }, 300);
  }
  else if (document.readyState === 'loading') window.addEventListener('load', function () { setTimeout(boot, 40); });
  else setTimeout(boot, 40);
})();
  },
  en: function () {
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var toastEl = $('toast'), toastTimer = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function toast(msg, warn) {
    toastEl.textContent = msg;
    try { toastEl.classList.toggle('warn', !!warn); } catch (e) {}
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 4400);
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  // أسماء الملفات النازلة: كروم بيرمي الاسم العربي ويحط "download" بدون امتداد
  function asciiName(s, fallback) {
    var t = String(s == null ? '' : s).replace(/[^\x20-\x7E]/g, '').replace(/[\\/:*?"<>|]/g, '-')
      .replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
    return t || (fallback || 'safety-file');
  }
  window.__sfAsciiName = asciiName;
  window.addEventListener('error', function (e) {
    toast('Unexpected error: ' + (e.message || 'unknown') + ' — try reloading the page.');
  });

  var DUMMY = {
    company: 'Horizon General Contracting',
    code: 'PRJ-DEMO-001',
    project: 'Administrative building — Phase 2',
    site: 'Industrial zone — phase two',
    client: 'Sample client',
    safety: 'Ahmed Sami',
    hse: 'Sara Hassan',
    pm: 'Karim Abdallah'
  };

  var TYPES = {
    project: {
      name: 'Project / Contracting', title: 'Project details', hero: 'in your company name and project code',
      req: ['company', 'code', 'project'], hidden: [],
      fields: {
        company: { l: 'Company name', h: 'Written into the header of every document.', p: 'Nile Construction Co.' },
        code: { l: 'Project code', h: 'Replaces PRJCODE in the footer of every document.', p: 'PRJ-2027-014' },
        project: { l: 'Project name', h: 'As written in the contract and correspondence.', p: 'Steel structure — Phase 2' },
        site: { l: 'Location / area', h: 'Left empty, it stays "To be completed on site".', p: 'Industrial zone' },
        client: { l: 'Client / main contractor', h: 'Optional — stays "To be completed on site".', p: 'Sample client' },
        safety: { l: 'Safety officer', h: 'Leave empty if written by hand on site.', p: 'Ahmed Salem' },
        pm: { l: 'Project manager', h: 'Optional.', p: 'Karim Fouad' }
      },
      preview: { code: 'Project code', site: 'Location', client: 'Client', safety: 'Safety officer' },
      dummy: DUMMY
    },
    factory: {
      name: 'Factory', title: 'Facility details', hero: 'in your facility name and its code',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'Factory name', h: 'Written into the header of every document.', p: 'Delta Food Industries' },
        code: { l: 'Facility code', h: 'Replaces PRJCODE in the footer of every document.', p: 'FAC-2027-006' },
        project: { l: 'Production line or building', h: 'Optional — empty covers the whole factory.', p: 'Packaging line 2' },
        site: { l: 'Location / address', h: 'Left empty, it stays "To be completed on site".', p: '10th of Ramadan City' },
        safety: { l: 'Safety officer', h: 'Leave it empty if it will be written by hand.', p: 'Tarek Said' },
        pm: { l: 'Factory manager', h: 'Optional.', p: 'Walid Abdel Hamid' }
      },
      preview: { code: 'Facility code', site: 'Location', client: 'Client', safety: 'Safety officer' },
      dummy: { company: 'Delta Food Industries', code: 'PRJ-DEMO-001', project: 'Packaging line 2', site: '10th of Ramadan City', safety: 'Tarek Said', hse: 'Sara Hassan', pm: 'Walid Abdel Hamid' }
    },
    hospital: {
      name: 'Hospital', title: 'Facility details', hero: 'in your facility name and its code',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'Facility name', h: 'As written on the licence.', p: 'Al Amal Specialist Hospital' },
        code: { l: 'Facility code', h: 'Replaces PRJCODE in the footer of every document.', p: 'HSP-2027-011' },
        project: { l: 'Department or unit', h: 'Optional — empty covers the whole hospital.', p: 'Emergency department' },
        site: { l: 'Address', h: 'Left empty, it stays "To be completed on site".', p: 'Maadi, Cairo' },
        safety: { l: 'HSE officer — site', h: 'Leave it empty if it will be written by hand.', p: 'Hala Mounir' },
        pm: { l: 'Facility manager', h: 'Optional.', p: 'Sherif Adel' }
      },
      preview: { code: 'Facility code', site: 'Address', client: 'Client', safety: 'HSE officer' },
      dummy: { company: 'Al Amal Specialist Hospital', code: 'PRJ-DEMO-001', project: 'Emergency department', site: 'Maadi, Cairo', safety: 'Hala Mounir', hse: 'Sara Hassan', pm: 'Sherif Adel' }
    },
    school: {
      name: 'School', title: 'School details', hero: 'in your school name and its code',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'School name', h: 'Written into the header of every document.', p: 'Al Noor International School' },
        code: { l: 'School code', h: 'Replaces PRJCODE in the footer of every document.', p: 'SCH-2027-003' },
        project: { l: 'Building or stage', h: 'Optional — empty covers the whole school.', p: 'Middle school building' },
        site: { l: 'Address', h: 'Left empty, it stays "To be completed on site".', p: 'Sheikh Zayed, Giza' },
        safety: { l: 'Safety officer', h: 'Leave it empty if it will be written by hand.', p: 'Mona Fathy' },
        pm: { l: 'School principal', h: 'Optional.', p: 'Khaled Ramadan' }
      },
      preview: { code: 'School code', site: 'Address', client: 'Client', safety: 'Safety officer' },
      dummy: { company: 'Al Noor International School', code: 'PRJ-DEMO-001', project: 'Middle school building', site: 'Sheikh Zayed, Giza', safety: 'Mona Fathy', hse: 'Sara Hassan', pm: 'Khaled Ramadan' }
    },
    hotel: {
      name: 'Hotel', title: 'Hotel details', hero: 'in your hotel name and its code',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'Hotel name', h: 'Written into the header of every document.', p: 'Coral Beach Hotel' },
        code: { l: 'Hotel code', h: 'Replaces PRJCODE in the footer of every document.', p: 'HTL-2027-009' },
        project: { l: 'Building or wing', h: 'Optional — empty covers the whole hotel.', p: 'Sea wing — 3rd floor' },
        site: { l: 'Address', h: 'Left empty, it stays "To be completed on site".', p: 'Sharm El Sheikh' },
        safety: { l: 'Safety officer', h: 'Leave it empty if it will be written by hand.', p: 'Amr Lotfy' },
        pm: { l: 'Hotel manager', h: 'Optional.', p: 'Sameh Gamal' }
      },
      preview: { code: 'Hotel code', site: 'Address', client: 'Client', safety: 'Safety officer' },
      dummy: { company: 'Coral Beach Hotel', code: 'PRJ-DEMO-001', project: 'Sea wing — 3rd floor', site: 'Sharm El Sheikh', safety: 'Amr Lotfy', hse: 'Sara Hassan', pm: 'Sameh Gamal' }
    },
    office: {
      name: 'Office building', title: 'Building details', hero: 'in your building name and its code',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'Building or company name', h: 'Written into the header of every document.', p: 'Nile Tower Offices' },
        code: { l: 'Building code', h: 'Replaces PRJCODE in the footer of every document.', p: 'BLD-2027-002' },
        project: { l: 'Building or floor', h: 'Optional — empty covers the whole building.', p: '12th floor' },
        site: { l: 'Address', h: 'Left empty, it stays "To be completed on site".', p: 'Downtown Cairo' },
        safety: { l: 'Safety officer', h: 'Leave it empty if it will be written by hand.', p: 'Hisham Anwar' },
        pm: { l: 'Building manager', h: 'Optional.', p: 'Dalia Sami' }
      },
      preview: { code: 'Building code', site: 'Address', client: 'Client', safety: 'Safety officer' },
      dummy: { company: 'Nile Tower Offices', code: 'PRJ-DEMO-001', project: '12th floor', site: 'Downtown Cairo', safety: 'Hisham Anwar', hse: 'Sara Hassan', pm: 'Dalia Sami' }
    },
    other: {
      name: 'Other', title: 'Facility details', hero: 'in your facility name and its code',
      req: ['company', 'code'], hidden: [],
      fields: {
        company: { l: 'Facility name', h: 'Written into the header of every document.', p: 'Al Rahma Automated Bakery' },
        code: { l: 'Facility code', h: 'Replaces PRJCODE in the footer of every document.', p: 'FAC-2027-014' },
        project: { l: 'Project or activity', h: 'Optional — the activity this file covers.', p: 'New extension' },
        site: { l: 'Location / address', h: 'Left empty, it stays "To be completed on site".', p: 'Alexandria' },
        client: { l: 'Client / entity', h: 'Optional — stays "To be completed on site".', p: 'Sample client' },
        safety: { l: 'Safety officer', h: 'Leave it empty if it will be written by hand.', p: 'Yasser Fouad' },
        pm: { l: 'Facility manager', h: 'Optional.', p: 'Eman Hassan' }
      },
      preview: { code: 'Facility code', site: 'Location', client: 'Client', safety: 'Safety officer' },
      dummy: { company: 'Al Rahma Automated Bakery', code: 'PRJ-DEMO-001', project: 'New extension', site: 'Alexandria', client: 'Sample client', safety: 'Yasser Fouad', hse: 'Sara Hassan', pm: 'Eman Hassan' }
    }
  };
  var TYPE_ORDER = ['project', 'factory', 'hospital', 'school', 'hotel', 'office', 'other'];

  var state = { editions: [], edition: null, archive: null, bytes: null, result: null, busy: false, startedAt: 0, type: 'project' };
  var SHOW_ADD_EDITION = true;
  var EDITION_LABEL = 'Egypt';
  function edLabel(n) { return EDITION_LABEL || n; }

  /* ---------- فك الأرشيف المدمج ---------- */
  function b64ToBytes(b64) {
    var bin = atob(b64), n = bin.length, out = new Uint8Array(n);
    for (var i = 0; i < n; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function setEditions(names) {
    var counts = {};
    names.forEach(function (n) {
      var e = n.split('/')[0];
      if (!e) return;
      counts[e] = counts[e] || { all: 0, docx: 0, xlsx: 0, folders: {} };
      counts[e].all++;
      if (/\.(docx|pdf)$/i.test(n)) counts[e].docx++;
      if (/\.xlsx$/i.test(n)) counts[e].xlsx++;
      var parts = n.split('/');
      if (parts.length > 2) counts[e].folders[parts[1]] = 1;
    });
    state.editions = Object.keys(counts).map(function (k) {
      return {
        name: k, docx: counts[k].docx, all: counts[k].all, xlsx: counts[k].xlsx,
        folders: Object.keys(counts[k].folders).length
      };
    }).sort(function (a, b) { return b.docx - a.docx; });
    if (!state.edition || !counts[state.edition]) state.edition = state.editions.length ? state.editions[0].name : null;
    renderEditions();
  }

  function currentEdition() {
    return state.editions.filter(function (e) { return e.name === state.edition; })[0] || null;
  }

  function renderEditions() {
    var box = $('editionChips');
    box.innerHTML = '';
    var cur = currentEdition();
    if (state.editions.length <= 1) {
      var sp = document.createElement('span');
      sp.className = 'static';
      sp.innerHTML = '<i></i>';
      sp.appendChild(document.createTextNode(cur ? edLabel(cur.name) : ((window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? ('Edition Egypt · ' + fmt(window.SF_ARCHIVE_STATS.docs) + ' documents') : 'No edition')));
      box.appendChild(sp);
    } else {
      state.editions.forEach(function (ed) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip' + (ed.name === state.edition ? ' active' : '');
        b.appendChild(document.createTextNode(edLabel(ed.name)));
        var s = document.createElement('span');
        s.textContent = ed.docx + ' documents';
        b.appendChild(s);
        b.onclick = function () { state.edition = ed.name; renderEditions(); };
        box.appendChild(b);
      });
    }
    var er = $('editionRow');
    if (er) er.hidden = false;   // صف الإصدار ظاهر دايمًا عشان «إضافة إصدار من مجلد» تبقى متاحة
    $('addEdition').hidden = !SHOW_ADD_EDITION;
    var _stD = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? window.SF_ARCHIVE_STATS.docs : 0;
    var _acPe = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _nPe = _acPe ? Object.keys(_acPe).length : 0;
    var _partPe = !!(_nPe && window.__sfLibSize && _nPe < window.__sfLibSize);
    $('pillEditions').textContent = cur ? ('Edition ' + edLabel(cur.name) + ' · ' + fmt(_partPe ? _nPe : (_stD || cur.docx)) + ' documents')
      : (_stD ? ('Edition Egypt · ' + fmt(_stD) + ' documents') : 'No edition');
    updateCounts();
  }

  function updateCounts() {
    var cur = currentEdition();
    var a = archCounts();
    var nAll = a ? a.docx : 0;
    var _hs = window.SF_ARCHIVE_STATS || {};
    if ($('heroDocs')) $('heroDocs').textContent = fmt(_hs.docs || 263);
    if ($('heroFolders')) $('heroFolders').textContent = fmt(_hs.folders || 16);
    if (a) {
      var _pdf = a.pdf || 0, _dx = a.docx || 0, _xl = a.xlsx || 0;
      /* العدّادات بتعرض اللي موجود فعلًا — والصف بصفر بيتخفي بدل ما يكدب على الزائر */
      if ($('flDocx')) $('flDocx').textContent = fmt(_dx);
      if ($('rowDocx')) $('rowDocx').hidden = (_dx === 0);
      if ($('flXlsx')) $('flXlsx').textContent = fmt(_xl);
      if ($('rowXlsx')) $('rowXlsx').hidden = (_xl === 0);
      if ($('flPdf')) $('flPdf').textContent = fmt(_pdf);
      if ($('rowPdf')) $('rowPdf').hidden = (_pdf === 0);
      if ($('flGen')) $('flGen').textContent = '2';
      if ($('flTotal')) $('flTotal').textContent = fmt(_dx + _xl + _pdf + 2);
      if ($('flOther')) $('flOther').textContent = '0';
      if ($('railEmpty')) $('railEmpty').hidden = true;
      if ($('rowOther')) $('rowOther').hidden = true;
    } else {
      if ($('flDocx')) $('flDocx').textContent = '—';
      if ($('rowDocx')) $('rowDocx').hidden = false;
      if ($('flXlsx')) $('flXlsx').textContent = '—';
      if ($('rowXlsx')) $('rowXlsx').hidden = false;
      if ($('flPdf')) $('flPdf').textContent = '—';
      if ($('rowPdf')) $('rowPdf').hidden = false;
      if ($('flGen')) $('flGen').textContent = '—';
      if ($('flTotal')) $('flTotal').textContent = '—';
      if ($('railEmpty')) $('railEmpty').hidden = false;
      if ($('rowOther')) $('rowOther').hidden = true;
    }
    var _stD2 = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? window.SF_ARCHIVE_STATS.docs : 0;
    /* سطر المنتج ثابت: ٢٦٣ مستندًا في ١٦ مجلدًا · ٦ إصدارات — مش بيتحسب من الأرشيف المحمّل */
    var _fTot = (window.SF_ARCHIVE_STATS && (window.SF_ARCHIVE_STATS.files_total || window.SF_ARCHIVE_STATS.files)) || 0;
    if ($('specFiles')) $('specFiles').textContent = _fTot ? fmt(_fTot) : (cur ? fmt(window.SF_FILES_OVERRIDE || cur.all) : '0');
    /* عدد المجلدات والإصدارات جزء من وصف المنتج الثابت */
    if ($('specPages')) { var _p = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.pages) ? window.SF_ARCHIVE_STATS.pages : 0; $('specPages').textContent = _p ? fmt(_p) : '—'; }
    /* شريط العينة: الديمو بيتوصف هنا، مش في سطر المنتج */
    /* حجم الزيب بيتقاس من تصدير فعلي — مش تقدير من حجم الأرشيف */
  }

  /* ---------- الحقول ---------- */
  function jsonOf(id) { try { return JSON.parse($(id).textContent || '[]'); } catch (e) { return []; } }
  var CATALOG = jsonOf('fieldsJson');
  var DOCS = jsonOf('docsJson');
  var GEO = (function () { try { return JSON.parse($('geoJson').textContent || '{}'); } catch (e) { return {}; } })();
  var EDITION = ($('meta') && $('meta').getAttribute('data-edition')) || '';
  var ED2COUNTRY = { EG: 'مصر', KSA: 'السعودية', UAE: 'الإمارات', QAT: 'قطر', KWT: 'الكويت', OMN: 'عمان', English: 'مصر' };
  var PRIMARY = ['company', 'code', 'project', 'site', 'client', 'safety', 'pm'];
  var VALUE_KEY = {
    company: 'company_ar', code: 'code', project: 'project_name', site: 'site',
    client: 'client', safety: 'safety_officer', pm: 'project_manager'
  };
  var CAT2CARD = { company_ar: 'company', project_name: 'project', safety_officer: 'safety', project_manager: 'pm' };
  var FIELD_META = {}, FIELDS = [];
  (function () {
    CATALOG.forEach(function (f) {
      var key = CAT2CARD[f.key] || f.key;
      FIELD_META[key] = { label: f.label_en || f.label, group: f.group_en || f.group, docs: f.docs, ek: f.key };
    });
    FIELD_META.code = { label: 'Project code', group: 'Project and party', docs: DOCS.length, ek: 'code' };
  })();
  function isReq(k) { return (TYPES[state.type].req || []).indexOf(k) >= 0; }
  var PREVIEW = {
    company: 'pvCompany', project: 'pvProject', code: 'pvCode',
    site: 'pvSite', client: 'pvClient', safety: 'pvSafety'
  };

  /* ---------- data card (built from the archive field index) ---------- */
  function fieldOrder() {
    var order = [];
    CATALOG.forEach(function (f) {
      var k = CAT2CARD[f.key] || f.key;
      if (order.indexOf(k) < 0) order.push(k);
    });
    var i = order.indexOf('company');
    order.splice(i < 0 ? 0 : i + 1, 0, 'code');
    PRIMARY.forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
    return order;
  }
  function buildCard() {
    var box = $('fieldsGrid');
    box.innerHTML = '';
    FIELDS = [];
    var lastGroup = '';
    fieldOrder().forEach(function (key) {
      var meta = FIELD_META[key] || { label: key, group: '', docs: 0, ek: key };
      if (meta.group && meta.group !== lastGroup && meta.docs > 0) {
        lastGroup = meta.group;
        var g = document.createElement('div');
        g.className = 'grp';
        g.textContent = meta.group;
        box.appendChild(g);
      }
      var lab = document.createElement('label');
      lab.className = 'field' + (key === 'project' ? ' full' : '');
      lab.id = 'w_' + key;
      var html = '<span class="lab"><span class="lt">' + esc(meta.label || key) + '</span> <b class="req">★</b></span>' +
        '<span class="wrap"><input id="f_' + key + '" autocomplete="off" spellcheck="false">' +
        '<span class="mark-ok"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg></span></span>';
      // English edition: the location is typed as free text — no country/region lists
      html += '<em class="msg"></em>';
      var _uc2 = __sfUseCount(meta.ek || key); if (_uc2 === null) _uc2 = meta.docs; if (_uc2) html += '<span class="use">Used in <b>' + _uc2 + '</b> documents</span>';
      lab.innerHTML = html;
      box.appendChild(lab);
      FIELDS.push({ key: key, input: 'f_' + key, wrap: 'w_' + key, ek: meta.ek || key });
      bindField(FIELDS[FIELDS.length - 1]);
    });
  }
  function bindField(f) {
    var el = $(f.input);
    if (!el) return;
    el.addEventListener('input', function () { paintField(f, true); paintPreview(); paintRing(); applyFilter(); saveDraft(); });
    el.addEventListener('blur', function () { paintField(f, true); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); if (!state.busy) $('btnRun').click(); }
    });
  }

  /* ---------- location: country → region → city ---------- */
  function fillSelect(sel, items, keep, ph) {
    var cur = keep || sel.value;
    sel.innerHTML = '';
    if (ph) { var o0 = document.createElement('option'); o0.value = ''; o0.textContent = ph; sel.appendChild(o0); }
    items.forEach(function (t) { var o = document.createElement('option'); o.value = t; o.textContent = t; sel.appendChild(o); });
    if (cur && items.indexOf(cur) >= 0) sel.value = cur;
  }
  function regionsOf(c) { return Object.keys(GEO[c] || {}); }
  function citiesOf(c, r) { return ((GEO[c] || {})[r] || []).slice(); }
  function composeSite() {
    var c = $('geoCountry') ? $('geoCountry').value : '';
    var r = $('geoRegion') ? $('geoRegion').value : '';
    var t = $('geoCity') ? $('geoCity').value : '';
    if (!t) return;
    var v = [t, r].filter(Boolean).join(' — ');
    if (c && c !== 'مصر') v += ', ' + c;
    var el = $('f_site');
    if (!el) return;
    el.value = v;
    paintField({ key: 'site', input: 'f_site', wrap: 'w_site' }, true);
    paintPreview(); paintRing(); applyFilter();
  }
  function initGeo() {
    if (!$('geoCountry')) return;
    var countries = Object.keys(GEO);
    if (!countries.length) return;
    var pref = ED2COUNTRY[EDITION] || countries[0];
    fillSelect($('geoCountry'), countries, pref);
    fillSelect($('geoRegion'), regionsOf($('geoCountry').value), '', '— Governorate / region —');
    fillSelect($('geoCity'), citiesOf($('geoCountry').value, $('geoRegion').value), '', '— City —');
    $('geoCountry').onchange = function () {
      fillSelect($('geoRegion'), regionsOf(this.value), '', '— Governorate / region —');
      fillSelect($('geoCity'), citiesOf(this.value, $('geoRegion').value), '', '— City —');
      composeSite();
    };
    $('geoRegion').onchange = function () {
      fillSelect($('geoCity'), citiesOf($('geoCountry').value, this.value), '', '— City —');
      composeSite();
    };
    $('geoCity').onchange = composeSite;
  }

  /* ---------- what applies to your project ---------- */
  var FAM_LABEL = {
    POL: 'Policies', PRC: 'Procedures', RA: 'Risk assessments', PTW: 'Work permits', CHK: 'Inspection checklists',
    REG: 'Registers', PLN: 'Plans', TRN: 'Training', ENV: 'Environment', OH: 'Occupational health', KPI: 'KPIs',
    AUD: 'Audits', DOC: 'Document control', IDX: 'Indexes', XRF: 'Cross-references', PREQ: 'Pre-qualification',
    FS: 'Safety forms', LOC: 'Local annexes', MLF: 'Statistical forms', JSA: 'Job safety analysis',
    ERP: 'Emergency & evacuation', HSE: 'General', FIR: 'Fire', ELE: 'Electrical safety', SEC: 'Security & access',
    EXC: 'Excavation', TBT: 'Toolbox talks', QMS: 'Quality & inspection', INC: 'Incidents & notification',
    FSF: 'Field safety forms', MFG: 'Plant operations', DWG: 'Drawings', CLO: 'Closeout & handover',
    REF: 'Reference specs', ORG: 'Organisation', SUB: 'Subcontractors', CTL: 'Licences & scope', INS: 'Insurance',
    SGN: 'Signage', LP: 'Lifting plan', TMP: 'Traffic', BLK: 'Building & block', CS: 'Confined space',
    DEM: 'Demolition', FAC: 'Facades & height', LFT: 'Heavy lifts', MEC: 'Mechanical', MEP: 'MEP',
    RC: 'Concrete', RD: 'Roads', RF: 'Roofing', SCF: 'Scaffolds', STL: 'Steel', WLD: 'Welding',
    NCR: 'Non-conformance', OBS: 'Observations', PPE: 'PPE', WST: 'Waste', WEL: 'Welfare',
    MRV: 'Management review', RPT: 'Reports', MOD: 'Added modules', FRM: 'Forms', OFF: 'Office',
    PIL: 'Piles', OBJ: 'Objectives', CNA: 'Country annex', AR: 'Country annex'
  };
  // Tiers: core for every project, operational from medium, advanced for large only
  var TIER = {
    core: ['POL', 'PRC', 'RA', 'REG', 'CHK'],
    mid: ['PTW', 'TRN', 'PLN', 'AUD', 'KPI', 'ERP', 'JSA'],
    big: ['ENV', 'OH', 'DOC', 'IDX', 'XRF', 'PREQ', 'LOC', 'MLF', 'FS']
  };
  // An activity adds families on top of the size tiers
  var ACTIVITY = {
    construction: { name: 'Construction & contracting', add: ['PTW', 'CHK', 'JSA', 'FS'] },
    critical: { name: 'Critical public facilities', add: ['ERP', 'FIR', 'ELE', 'OH', 'ENV', 'SEC'] },
    industry: { name: 'Plant / manufacturing', add: ['ENV', 'OH', 'MLF'] },
    health: { name: 'Healthcare facility', add: ['OH', 'MLF', 'FS'] },
    education: { name: 'School / education', add: ['FS', 'ERP'] },
    hospitality: { name: 'Hotel / hospitality', add: ['FS', 'ENV'] },
    infra: { name: 'Infrastructure', add: ['PTW', 'ENV', 'JSA'] },
    other: { name: 'Other', add: [] }
  };
  var SIZE = { small: { name: 'Small', tiers: ['core'] }, medium: { name: 'Medium', tiers: ['core', 'mid'] }, large: { name: 'Large', tiers: ['core', 'mid', 'big'] } };
  var scopeState = { act: 'construction', size: 'large' };

  function famOf(code) {
    var m = String(code || '').toUpperCase().match(/^[A-Z]{2,6}-([A-Z0-9]{2,8})-/);
    return m ? m[1] : 'HSE';
  }
  // A RAMS document belongs to two families: its topic and risk assessments
  function famsOf(code) {
    /* لازم يطابق نسخة العربي بالحرف: RAMS = عائلة «تقييم مخاطر» بس.
       النسخة الإنجليزية كانت بترجّع [famOf, 'RA'] فالشرائح بتتحسب في عائلة تانية
       وشريحة «تقييم مخاطر» كانت بتختفي من الواجهة الإنجليزية. */
    var up = String(code || '').toUpperCase();
    if (up.indexOf('RAMS-') === 0) return ['RA'];
    return [famOf(up)];
  }
  function inScope(d, fams) {
    var ff = famsOf(d.c);
    for (var i = 0; i < ff.length; i++) if (fams.indexOf(ff[i]) >= 0) return true;
    return false;
  }
  /* أكواد المستندات الموجودة فعلًا في الأرشيف المحمّل — عشان المطلوب يتقاس من الأرشيف مش من قايمة ثابتة */
  /* أعداد المستندات من أسماء الأرشيف المحمّل — مش من جدول المكتبة */
  function archCounts() {
    var names = window.SF_ARCHIVE_NAMES || [];
    if (!names.length) return null;
    var docx = 0, xlsx = 0, pdf = 0;
    for (var i = 0; i < names.length; i++) {
      var e = String(names[i]).split('.').pop().toLowerCase();
      if (e === 'docx') docx++; else if (e === 'xlsx') xlsx++; else if (e === 'pdf') pdf++;
    }
    return { docx: docx, xlsx: xlsx, pdf: pdf };
  }
  function __sfUseCount(ek) {
    try {
      var ac = window.__sfArchiveCodes ? window.__sfArchiveCodes() : null;
      var n = ac ? Object.keys(ac).length : 0;
      var part = !!(n && window.__sfLibSize && n < window.__sfLibSize);
      if (!part) return null;
      return DOCS.filter(function (d) { return ac[d.c] && d.k && d.k.indexOf(ek) >= 0; }).length;
    } catch (e) { return null; }
  }
  function enableWhenReady() {
    try {
      var ready = !!(window.SF_ARCHIVE_NAMES && window.SF_ARCHIVE_NAMES.length);
      ['btnRun', 'btnPkg'].forEach(function (id) {
        var b = document.getElementById(id);
        if (b) b.disabled = !ready;
      });
      if (ready) { try { applyFilter(); } catch (e) {} }
    } catch (e) {}
  }
  function archiveCodes() {
    try {
      var n = (window.SF_ARCHIVE_NAMES || []);
      if (!n.length) return null;
      var set = {}, any = false;
      for (var i = 0; i < n.length; i++) {
        var m = String(n[i]).match(/[A-Z]{2,5}(?:-[A-Z0-9]{1,6})*?(?=\s*-\s*Rev)/i);
        if (m) { set[m[0]] = 1; any = true; }
      }
      return any ? set : null;
    } catch (e) { return null; }
  }
  try { window.__sfArchiveCodes = archiveCodes; window.__sfLibSize = DOCS.length; } catch (e) {}
  function requiredFams() {
    var fams = [];
    SIZE[scopeState.size].tiers.forEach(function (t) { TIER[t].forEach(function (f) { if (fams.indexOf(f) < 0) fams.push(f); }); });
    (ACTIVITY[scopeState.act].add || []).forEach(function (f) { if (fams.indexOf(f) < 0) fams.push(f); });
    return fams;
  }
  function renderScope() {
    if (!$('scope')) return;
    var fams = requiredFams();
    var _ac = archiveCodes();
    var req = DOCS.filter(function (d) { return inScope(d, fams) && (!_ac || _ac[d.c]); });
    var done = 0, known = false;
    if (state.result && state.result.rows) {
      known = true;
      var byCode = {};
      state.result.rows.slice(1).forEach(function (r) { byCode[r[1]] = r; });
      req.forEach(function (d) {
        var r = byCode[d.c];
        if (r && (r[7] | 0) === 0 && (r[6] | 0) > 0) done++;
      });
    }
    var _acE = archiveCodes();
    $('scopeStat').innerHTML = 'Required for your project: <b>' + fmt(req.length) + '</b> of ' + fmt(_acE ? Object.keys(_acE).length : DOCS.length) + ' documents' +
      (known ? ' · ready <b>' + fmt(done) + '</b> (' + (req.length ? Math.round(done / req.length * 100) : 0) + '%)' : ' · counted after you enter the project details');
    var _cntE = {};
    req.forEach(function (d) {
      var f = famsOf(d.c)[0];
      if (f) _cntE[f] = (_cntE[f] || 0) + 1;
    });
    $('scopeFams').innerHTML = fams.map(function (f) {
      var n = _cntE[f] || 0;
      return n ? '<span class="fm">' + (FAM_LABEL[f] || f) + ' <b>' + n + '</b></span>' : '';
    }).join('');
    var list = $('scopeList');
    if (list && !list.hidden) {
      list.innerHTML = req.slice(0, 400).map(function (d) {
        return '<div class="fr"><b class="code" dir="ltr">' + esc(d.c) + '</b><span>' + esc(d.t) + '</span><i>' + esc(d.f) + '</i></div>';
      }).join('') || '<div class="fr empty">No documents in this scope.</div>';
    }
    if ($('scToggle')) $('scToggle').textContent = (list && list.hidden ? 'Show' : 'Hide') + ' the required documents (' + fmt(req.length) + ')';
  }
  function saveScope() {
    try { localStorage.setItem('sf-scope-v1', JSON.stringify(scopeState)); } catch (e) {}
  }
  /* واجهة النطاق للتفتيش — لازم تتعرف في النسختين (عربي/إنجليزي) */
  window.__sfScopeApi = {
    requiredCodes: function () { var fams = requiredFams(); var ac = archiveCodes(); return DOCS.filter(function (d) { return inScope(d, fams) && (!ac || ac[d.c]); }).map(function (d) { return d.c; }); },
    rows: function () { return (state && state.result && state.result.rows) || null; },
    fmt: fmt, fieldEl: function (k) { return document.getElementById('f_' + k); }
  };
  function loadScope() {
    try {
      var s = JSON.parse(localStorage.getItem('sf-scope-v1') || 'null');
      if (s && ACTIVITY[s.act]) scopeState.act = s.act;
      if (s && SIZE[s.size]) scopeState.size = s.size;
    } catch (e) {}
  }
  function initScope() {
    if (!$('scope')) return;
    $('scActivity').innerHTML = Object.keys(ACTIVITY).map(function (k) { return '<option value="' + k + '">' + ACTIVITY[k].name + '</option>'; }).join('');
    $('scSize').innerHTML = Object.keys(SIZE).map(function (k) { return '<option value="' + k + '">' + SIZE[k].name + '</option>'; }).join('');
    $('scActivity').value = scopeState.act;
    $('scSize').value = scopeState.size;
    $('scActivity').onchange = function () { scopeState.act = this.value; renderScope(); saveScope(); };
    $('scSize').onchange = function () { scopeState.size = this.value; renderScope(); saveScope(); };
    $('scToggle').onclick = function () { $('scopeList').hidden = !$('scopeList').hidden; renderScope(); };
    renderScope();
  }

  /* ---------- document filter ---------- */
  function filledEkeys() {
    return FIELDS.filter(function (f) {
      return !$(f.wrap).hidden && f.key !== 'code' && ($(f.input).value || '').trim();
    }).map(function (f) { return f.ek; });
  }
  function applyFilter() {
    if (!$('fltField')) return;
    if (!(window.SF_ARCHIVE_NAMES && window.SF_ARCHIVE_NAMES.length)) {
      var _le = (window.__SF_LANG === 'en');
      if ($('fltStat')) $('fltStat').textContent = window.SF_ARCHIVE_ERROR ? (_le ? 'No archive loaded.' : 'مفيش أرشيف محمّل.') : (_le ? 'Loading the archive…' : 'بيتم تحميل الأرشيف…');
      if ($('fltToggle')) $('fltToggle').textContent = _le ? 'Show documents' : 'اعرض المستندات';
      return;
    }
    /* في وضع الديمو كل عدّاد بيتحسب من مستندات الأرشيف المحمّل، مش من مكتبة البرنامج */
    var _ac = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _nA = _ac ? Object.keys(_ac).length : 0;
    var _partA = !!(_nA && window.__sfLibSize && _nA < window.__sfLibSize);
    var BASE = _partA ? DOCS.filter(function (d) { return _ac[d.c]; }) : DOCS;
    var fk = $('fltField').value;
    var fd = $('fltFolder') ? $('fltFolder').value : '';
    var q = ($('fltSearch').value || '').trim();
    var parts = [], why = [];
    if (fd) { parts.push(function (d) { return d.f === fd; }); why.push('folder “' + fd.replace(/^\d+-/, '').replace(/-/g, ' ') + '”'); }
    if (fk) {
      parts.push(function (d) { return d.k.indexOf(fk) >= 0; });
      var lab = '';
      Object.keys(FIELD_META).forEach(function (k) { if (FIELD_META[k].ek === fk) lab = FIELD_META[k].label; });
      why.push('field “' + lab + '”');
    } else {
      var act = filledEkeys();
      if (_partA) act = [];   /* ديمو: مفيش فلتر تلقائي */
      if (act.length) {
        parts.push(function (d) { return d.k.some(function (k) { return act.indexOf(k) >= 0; }); });
        why.push('affected by the data you entered');
      }
    }
    if (q) {
      var ql = q.toLowerCase();
      parts.push(function (d) {
        return (d.t + ' ' + d.c + ' ' + d.f).toLowerCase().indexOf(ql) >= 0 ||
               (d.x || '').toLowerCase().indexOf(ql) >= 0;
      });
      why.push('search “' + q + '”');
    }
    var _ac = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _nA = _ac ? Object.keys(_ac).length : 0;
    var _partA = !!(_nA && window.__sfLibSize && _nA < window.__sfLibSize);
    var BASE = _partA ? DOCS.filter(function (d) { return _ac[d.c]; }) : DOCS;
    var pool = parts.length ? BASE.filter(function (d) { return parts.every(function (f) { return f(d); }); }) : BASE;
    if ($('fltStat')) $('fltStat').innerHTML = '<b>' + fmt(pool.length) + '</b> of ' + fmt(_partA ? _nA : DOCS.length) + ' documents — ' + (why.length ? why.join(' + ') : (_partA ? 'every document in the trial copy' : 'every document in this edition'));
    var list = $('fltList');
    if (list && !list.hidden) {
      var ql2 = q.toLowerCase();
      list.innerHTML = pool.slice(0, 400).map(function (d) {
        var snip = '';
        if (ql2 && (d.x || '').toLowerCase().indexOf(ql2) >= 0) {
          var i = (d.x || '').toLowerCase().indexOf(ql2);
          var a = Math.max(0, i - 45), b = Math.min(d.x.length, i + ql2.length + 75);
          snip = '<u>' + esc(d.x.slice(a, b)) + '</u>';
        }
        return '<div class="fr"><b class="code" dir="ltr">' + esc(d.c) + '</b><span>' + esc(d.t) +
          (snip ? '<br><small class="snip">…' + snip + '…</small>' : '') + '</span><i>' + esc(d.f) + '</i></div>';
      }).join('') || '<div class="fr empty">No document matches this filter.</div>';
    }
    if ($('fltToggle')) $('fltToggle').textContent = (list && list.hidden ? 'Show' : 'Hide') + ' documents (' + fmt(pool.length) + ')';
  }
  function initFilters() {
    if (!$('fltField')) return;
    var _ac0 = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _n0 = _ac0 ? Object.keys(_ac0).length : 0;
    var _part0 = !!(_n0 && window.__sfLibSize && _n0 < window.__sfLibSize);
    var BASE = _part0 ? DOCS.filter(function (d) { return _ac0[d.c]; }) : DOCS;
    var opts = '<option value="">All fields</option>';
    CATALOG.forEach(function (f) { var _c = BASE.filter(function (d) { return d.k.indexOf(f.key) >= 0; }).length; opts += '<option value="' + esc(f.key) + '">' + esc(f.label_en || f.label) + ' — ' + _c + '</option>'; });
    $('fltField').innerHTML = opts;
    $('fltField').onchange = applyFilter;
    $('fltSearch').oninput = applyFilter;
    $('fltClear').onclick = function () {
      $('fltField').value = ''; $('fltSearch').value = '';
      if ($('fltFolder')) $('fltFolder').value = '';
      applyFilter();
    };
    $('fltToggle').onclick = function () { $('fltList').hidden = !$('fltList').hidden; applyFilter(); };
    $('fltStat').onclick = $('fltToggle').onclick;
    if ($('fltFolder')) {
      var fds = [];
      BASE.forEach(function (d) { if (d.f && fds.indexOf(d.f) < 0) fds.push(d.f); });
      fds.sort();
      $('fltFolder').innerHTML = '<option value="">All folders</option>' + fds.map(function (f) { return '<option value="' + esc(f) + '">' + esc(__sfFolderEn(f)) + '</option>'; }).join('');
      $('fltFolder').onchange = applyFilter;
    }
    applyFilter();
  }

  /* ---------- save / load the card ---------- */
  function cardData() {
    return {
      kind: 'safety-file-card', version: 1, edition: EDITION, type: state.type,
      country: $('geoCountry') ? $('geoCountry').value : '',
      region: $('geoRegion') ? $('geoRegion').value : '',
      city: $('geoCity') ? $('geoCity').value : '',
      values: readFields(), savedAt: new Date().toISOString()
    };
  }
  function loadCard(data) {
    if (!data || data.kind !== 'safety-file-card' || !data.values) { toast('That file is not a safety-file data card.'); return; }
    if (data.type && TYPES[data.type]) applyType(data.type);
    if (data.country && $('geoCountry') && GEO[data.country]) {
      $('geoCountry').value = data.country;
      fillSelect($('geoRegion'), regionsOf(data.country), data.region, '— Governorate / region —');
      fillSelect($('geoCity'), citiesOf(data.country, $('geoRegion').value), data.city, '— City —');
    }
    Object.keys(data.values).forEach(function (k) { var el = $('f_' + k); if (el) el.value = data.values[k] || ''; });
    paintAll(false); applyFilter();
    toast('Card loaded.');
  }

  /* ---------- حفظ تلقائي لبيانات البطاقة (localStorage) ---------- */
  var DRAFT_KEY = 'sf-draft-v1', draftTimer = null;
  function saveDraft() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(function () {
      try {
        var d = cardData();
        localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
      } catch (e) {}
    }, 400);
  }
  function restoreDraft() {
    var raw = null;
    try { raw = localStorage.getItem(DRAFT_KEY); } catch (e) { raw = null; }
    if (!raw) return false;
    var d = null;
    try { d = JSON.parse(raw); } catch (e) { return false; }
    if (!d || d.kind !== 'safety-file-card' || !d.values) return false;
    var any = Object.keys(d.values).some(function (k) { return (d.values[k] || '').trim(); });
    if (!any) return false;
    if (d.type && TYPES[d.type]) applyType(d.type);
    if (d.country && $('geoCountry') && GEO[d.country]) {
      $('geoCountry').value = d.country;
      fillSelect($('geoRegion'), regionsOf(d.country), d.region, '— المحافظة / المنطقة —');
      fillSelect($('geoCity'), citiesOf(d.country, $('geoRegion').value), d.city, '— المدينة —');
    }
    Object.keys(d.values).forEach(function (k) {
      var el = $('f_' + k);
      if (el && !$(FIELDS.filter(function (f) { return f.key === k; }).map(function (f) { return f.wrap; })[0] || '').hidden) el.value = d.values[k] || '';
    });
    paintAll(false);
    applyFilter();
    return true;
  }
  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
  }
  function readFields() {
    var v = {};
    FIELDS.forEach(function (f) {
      v[f.key] = $(f.wrap).hidden ? '' : ($(f.input).value || '').trim();
    });
    return v;
  }
  function isBadCode(v) { return v && v.toUpperCase() === 'PRJ-2027-014'; }

  var MSG_DEFAULT = {};
  function paintField(f, touched) {
    var el = $(f.input), wrap = $(f.wrap);
    if (wrap.hidden) { wrap.classList.remove('ok', 'err'); return; }
    var v = (el.value || '').trim();
    var invalid = (isReq(f.key) && (!v || (f.key === 'code' && isBadCode(v))));
    var msg = wrap.querySelector('.msg');
    if (msg) {
      if (!MSG_DEFAULT[f.key]) MSG_DEFAULT[f.key] = msg.textContent;
      msg.textContent = (invalid && touched) ? 'This field is required — fill it before generating.' : MSG_DEFAULT[f.key];
    }
    wrap.classList.toggle('ok', !!v && !invalid);
    wrap.classList.toggle('err', !!invalid && !!touched);
  }
  // النجمة تظهر على الحقول الإجبارية بس — مش على كل حقل
  function paintStars() {
    FIELDS.forEach(function (f) {
      var w = $(f.wrap); if (!w) return;
      var b = w.querySelector('.req'); if (!b) return;
      b.style.display = (isReq(f.key) && !w.hidden) ? '' : 'none';
    });
  }
  function paintAll(touched) {
    FIELDS.forEach(function (f) { paintField(f, touched); });
    paintStars();
    paintPreview();
    paintRing();
  }

  var PREVIEW_EMPTY = {
    company: 'still empty', project: 'the project name appears here',
    code: '—', site: '—', client: '—', safety: '—'
  };
  function paintPreview() {
    var v = readFields();
    FIELDS.forEach(function (f) {
      var el = $(PREVIEW[f.key]);
      if (!el) return;
      var val = v[f.key];
      el.textContent = val || PREVIEW_EMPTY[f.key];
      el.classList.toggle('empty', !val);
    });
    var ch = $('pvRowClient');
    if (ch) ch.hidden = (TYPES[state.type].hidden || []).indexOf('client') >= 0;
  }

  function paintRing() {
    var req = FIELDS.filter(function (f) { return isReq(f.key) && !$(f.wrap).hidden; });
    var done = req.filter(function (f) {
      var v = ($(f.input).value || '').trim();
      return v && !(f.key === 'code' && isBadCode(v));
    }).length;
    var C = 97.4;
    $('ringFill').style.strokeDashoffset = String(C - (C * done / Math.max(1, req.length)));
    $('reqDone').textContent = done;
    if ($('reqTotal')) $('reqTotal').textContent = req.length;
  }

  function validateAll() {
    var v = readFields(), bad = null;
    FIELDS.forEach(function (f) {
      if ($(f.wrap).hidden) return;
      paintField(f, true);
      var el = $(f.input);
      var empty = !v[f.key] || (f.key === 'code' && isBadCode(v[f.key]));
      if (isReq(f.key) && empty && !bad) bad = el;
    });
    if (bad) {
      bad.focus();
      try { bad.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { bad.scrollIntoView(); }
      return null;
    }
    return v;
  }

  /* ---------- نوع الجهة ---------- */
  function renderTypes() {
    var box = $('typeChips');
    if (!box) return;
    box.innerHTML = '';
    TYPE_ORDER.forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (k === state.type ? ' active' : '');
      b.appendChild(document.createTextNode(TYPES[k].name));
      b.onclick = function () { applyType(k); };
      box.appendChild(b);
    });
  }

  function applyType(k) {
    if (!TYPES[k]) return;
    state.type = k;
    var T = TYPES[k];
    FIELDS.forEach(function (f) {
      var cfg = T.fields[f.key];
      var wrap = $(f.wrap);
      if (cfg) {
        var lt = wrap.querySelector('.lt');
        if (lt) lt.textContent = cfg.l;
        var el = $(f.input);
        if (cfg.p) el.placeholder = cfg.p;
        var msg = wrap.querySelector('.msg');
        if (msg && cfg.h != null) { msg.textContent = cfg.h; MSG_DEFAULT[f.key] = cfg.h; }
      }
      var hide = (T.hidden || []).indexOf(f.key) >= 0;
      wrap.hidden = hide;
      if (hide) { $(f.input).value = ''; wrap.classList.remove('ok', 'err'); }
    });
    if ($('formTitleTxt')) $('formTitleTxt').textContent = T.title;
    if ($('heroAccent')) $('heroAccent').textContent = T.hero;
    var pv = T.preview || {};
    if ($('pvLblCode') && pv.code) $('pvLblCode').textContent = pv.code;
    if ($('pvLblSite') && pv.site) $('pvLblSite').textContent = pv.site;
    if ($('pvLblClient') && pv.client) $('pvLblClient').textContent = pv.client;
    if ($('pvLblSafety') && pv.safety) $('pvLblSafety').textContent = pv.safety;
    PREVIEW_EMPTY.project = (k === 'project') ? 'the project name appears here' : 'optional — empty covers the whole facility';
    renderTypes();
    paintAll(false);
    $('demoBanner').hidden = true;
  }



  /* ---------- بيانات وهمية ---------- */
  $('btnDummy').onclick = function () {
    var map = { company: 'f_company', code: 'f_code', project: 'f_project', site: 'f_site', client: 'f_client', safety: 'f_safety', pm: 'f_pm' };
    var d = TYPES[state.type].dummy;
    Object.keys(d).forEach(function (k) {
      if (!map[k]) return;
      var el = $(map[k]);
      var field = el.closest('.field');
      if (field && field.hidden) return;
      el.value = d[k];
    });
    paintAll(false);
    saveDraft();
    $('demoBanner').hidden = false;
    toast('Filled with sample data — press “Generate documents” to see the result.');
  };
  $('demoClose').onclick = function () { $('demoBanner').hidden = true; };
  if ($('btnClearDraft')) $('btnClearDraft').onclick = function () {
    clearDraft();
    FIELDS.forEach(function (f) { var el = $(f.input); if (el) el.value = ''; });
    paintAll(false); applyFilter();
    toast('Cleared the details saved on this device.');
  };

  /* ---------- إضافة إصدار من مجلد ---------- */
  $('addEdition').onclick = function () { $('editionInput').click(); };
  $('editionInput').addEventListener('change', function (ev) {
    var files = Array.prototype.slice.call(ev.target.files || []);
    if (!files.length) return;
    var added = 0, skipped = 0;
    files.forEach(function (f) {
      var rel = f.webkitRelativePath || '';
      var parts = rel.split('/');
      if (parts.length > 1 && /أرشيف|archive/i.test(parts[0])) rel = parts.slice(1).join('/');
      if (rel.split('/').length < 2) { skipped++; return; }
      state.pending = state.pending || [];
      state.pending.push({ path: rel, file: f });
      added++;
    });
    if (!added) { toast('Pick the edition folder itself (the one holding the document folders), not loose files.'); return; }
    toast('Added ' + added + ' files from the folder' + (skipped ? ' (' + skipped + ' ignored outside an edition folder)' : '') + '. Reading…');
    readPending();
  });

  function readPending() {
    var list = state.pending || [];
    if (!list.length) return;
    state.pending = [];
    var out = [], i = 0;
    function step() {
      if (i >= list.length) {
        state.archive = state.archive.concat(out);
        setEditions(state.archive.map(function (f) { return f.path; }));
        var eds = {};
        out.forEach(function (f) { eds[f.path.split('/')[0]] = 1; });
        var edName = Object.keys(eds)[0];
        if (edName) {
          state.added = state.added || {};
          state.added[edName] = out;
          state.edition = edName;
          SF_EDITIONS.save(edName, out);
          SF_EDITIONS.merge(state, setEditions, state.archive.map(function (f) { return f.path; }));
        }
        toast('Edition added: ' + Object.keys(eds).join(', '));
        return;
      }
      var item = list[i++];
      item.file.arrayBuffer().then(function (buf) {
        out.push({ path: item.path, data: new Uint8Array(buf) });
        if (i % 20 === 0) setTimeout(step, 0); else step();
      }).catch(function () { step(); });
    }
    step();
  }

  /* ---------- التنقل بين الشاشات ---------- */
  function show(view) {
    ['viewForm', 'viewRun', 'viewDone'].forEach(function (id) {
      var el = $(id);
      el.hidden = id !== ('view' + view.charAt(0).toUpperCase() + view.slice(1));
      el.classList.remove('view-in');
    });
    var cur = $('view' + view.charAt(0).toUpperCase() + view.slice(1));
    void cur.offsetWidth;
    cur.classList.add('view-in');
  }

  function setStage(n) {
    var box = $('stages');
    if (!box) return;
    Array.prototype.forEach.call(box.children, function (el) {
      var i = +el.getAttribute('data-s');
      el.classList.toggle('done', i < n);
      el.classList.toggle('active', i === n);
    });
  }

  function setProgress(pct, countText, docName) {
    pct = Math.max(0, Math.min(100, pct));
    $('barFill').style.width = pct + '%';
    $('pct').textContent = String(Math.round(pct));
    if (countText != null) $('runCount').textContent = countText;
    if (docName != null && docName) $('runDoc').textContent = docName;
  }

  function etaText(ms) {
    var s = Math.max(1, Math.round(ms / 1000));
    if (s < 3) return 'almost there';
    if (s < 60) return s + ' seconds left';
    var m = Math.round(s / 60);
    return m + ' minutes left';
  }

  var recent = [];
  function pushRecent(title) {
    if (!title) return;
    if (recent[0] === title) return;
    recent.unshift(title);
    recent = recent.slice(0, 3);
    var box = $('recentList');
    box.innerHTML = '';
    recent.slice(1).forEach(function (t) {
      var d = document.createElement('div');
      d.className = 'r';
      d.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';
      var s = document.createElement('span');
      s.textContent = t;
      d.appendChild(s);
      box.appendChild(d);
    });
  }

  /* ---------- التشغيل ---------- */
  $('btnRun').onclick = function () {
    if (state.busy) return;
    var v = validateAll();
    if (!v) { toast('A required field is empty — check the fields marked in red.'); return; }
    if (!state.edition) { toast(archiveWhy('en')); return; }
    if (window.SF_LICENSE && SF_LICENSE.load && SF_LICENSE.load() && SF_LICENSE.wordOk && !SF_LICENSE.wordOk(state.edition)) {
      toast('Word export is available with admin approval.');
      return;
    }
    if (typeof DecompressionStream === 'undefined') {
      toast('This browser is a bit old. Open the file in a recent Edge or Chrome.');
      return;
    }
    state.busy = true;
    $('btnRun').disabled = true;
    state.startedAt = Date.now();
    recent = [];
    $('recentList').innerHTML = '';
    show('run');
    $('runTitle').textContent = 'Preparing the library…';
    $('runStage').textContent = 'Unpacking the archive and reading the documents';
    $('etaText').textContent = 'Estimating…';
    $('runDoc').textContent = 'Opening the archive…';
    setStage(0);
    var cur = currentEdition() || { docx: 0 };
    setProgress(0, '0 / ' + fmt(cur.docx));

    var labelMap = JSON.parse($('labelmap').textContent);
    var values = {};
    FIELDS.forEach(function (f) { values[VALUE_KEY[f.key] || f.key] = v[f.key] || ''; });
    values.code = v.code;

    setTimeout(function () {
      SF_EDITIONS.entriesFor(state, state.edition).then(function (archive) {
        setStage(1);
        $('runTitle').textContent = 'Filling the documents…';
        $('runStage').textContent = 'Each document is opened, filled and saved again';
        return __sfPdfsMap().then(function (pdfsMap) { return SFEngine.run({
          archive: archive,
          edition: state.edition,
          values: values,
          labelMap: labelMap,
          extraDocs: (function () { try { return JSON.parse($('extraDocs').textContent || '[]'); } catch (e) { return []; } })(),
          lang: 'en',
          pdfs: pdfsMap,
          pdfOnly: !(window.SF_LICENSE && SF_LICENSE.wordOk && SF_LICENSE.wordOk(state.edition)),
          withPreview: true,
          fieldKeys: (function () {
            var m = {};
            try { (DOCS || []).forEach(function (d) { if (d && d.c) m[d.c] = d.k || []; }); } catch (e) {}
            return m;
          })(),
          footerLang: (window.__SF_LANG === 'en') ? 'en' : 'ar',
          editionEn: edLabel(state.edition),
          fieldLabels: (function () {
            var m = {};
            Object.keys(FIELD_META).forEach(function (k) { m[FIELD_META[k].ek] = FIELD_META[k].label; });
            return m;
          })(),
          onProgress: function (done, total, title) {
            var elapsed = Date.now() - state.startedAt;
            setProgress(done / total * 100, fmt(done) + ' / ' + fmt(total), title || '');
            pushRecent(title || '');
            if (done > 0 && done < total) $('etaText').textContent = etaText(elapsed / done * (total - done));
            else if (done >= total) { $('etaText').textContent = 'Building the final file…'; setStage(2); }
          }
        }); });
      }).then(function (res) {
        finish(res, v);
      }).catch(function (err) {
        state.busy = false;
        $('btnRun').disabled = false;
        show('form');
        toast('Run stopped: ' + (err && err.message ? err.message : 'unknown error') + ' — your details are kept, try again.');
        console.error(err);
      });
    }, 60);
  };

  function countUp(el, to) {
    var from = 0, t0 = performance.now(), dur = 760;
    function frame(t) {
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(from + (to - from) * e));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderDash(rows) {
    if (!$('dash')) return;
    var body = rows.slice(1);
    var full = 0, part = 0, empty = 0, noField = 0, items = [];
    body.forEach(function (r) {
      var filled = r[6] | 0, left = r[7] | 0;
      if (filled === 0 && left === 0) { noField++; return; }
      if (left === 0) full++;
      else if (filled > 0) part++;
      else empty++;
      if (left > 0) items.push({ code: r[1], title: r[2], left: left, filled: filled });
    });
    var withFields = full + part + empty;
    var pct = withFields ? Math.round(full / withFields * 100) : 0;
    $('dashFull').textContent = fmt(full);
    $('dashPart').textContent = fmt(part);
    $('dashEmpty').textContent = fmt(empty);
    $('dashNoField').textContent = fmt(noField);
    $('dashReady').textContent = withFields
      ? ('Readiness ' + pct + '% — ' + fmt(full) + ' of ' + fmt(withFields) + ' documents with identity fields')
      : ('No identity fields in ' + fmt(noField) + ' documents — these are PDFs; filling applies to Word');
    $('dashFill').style.width = pct + '%';
    items.sort(function (a, b) { return b.left - a.left; });
    $('dashList').innerHTML = items.slice(0, 40).map(function (it) {
      return '<div class="dr"><b class="code" dir="ltr">' + esc(it.code) + '</b><span>' + esc(it.title) +
        '</span><i>' + fmt(it.filled) + ' filled</i><em>' + fmt(it.left) + ' left</em></div>';
    }).join('') || '<div class="dr"><span>Every document with identity fields is fully filled.</span></div>';
  }

  function finish(res, v) {
    state.result = res;
    state.busy = false;
    $('btnRun').disabled = false;
    /* نروح لشاشة النتيجة فورًا: لو أي خطوة تانية وقعت، المستخدم لازم يلاقي زرار التنزيل */
    try { show('done'); } catch (e) {}
    var s = res.stats;
    countUp($('stDocs'), (s.total || s.docx));
    countUp($('stFilled'), s.filled);
    countUp($('stLeft'), s.left);
    $('doneSub').innerHTML = 'Edition ' + esc(edLabel(state.edition)) + ' · ' + esc(v.company) + ' · <bdi dir="ltr">' + esc(v.code) + '</bdi>';
    $('doneSub2').textContent = s.withCode + ' of ' + (s.total || s.docx) + ' documents carry the project code in the footer · '
      + s.xlsx + ' Excel files copied as they are · the ZIP is ' + (res.zipBytes.length / 1048576).toFixed(1) + ' MB';
    $('doneCode').textContent = res.safeCode;
    try { if ($('zipSize')) $('zipSize').textContent = '~' + (res.zipBytes.length / 1048576).toFixed(1) + (window.__SF_LANG === 'en' ? ' MB' : ' ميجا'); } catch (e) {}
    renderDash(res.rows);
    renderScope();
var warn = $('codeWarn');
    if (warn && s.pdfAvailable === false && s.pdfOnlyFlag) {
      warn.hidden = false;
      $('codeWarnTxt').textContent = 'This package came out as Word, not PDF: the stamped-PDF library file is not present in this build. Expected on the demo site; do not deliver it to a paying client.';
    } else if (warn) {
      var _tot = (s.total || s.docx);
      var ratio = _tot ? (s.withCode / _tot) : 0;
      if (s.docx && ratio === 0) {
        warn.hidden = false;
        $('codeWarnTxt').textContent = 'These documents have no PRJCODE field — the project code is written into the identity band at the top of every document header instead.';
      } else if (s.docx && ratio < 0.5) {
        warn.hidden = false;
        $('codeWarnTxt').textContent = 'Only ' + s.withCode + ' of ' + (s.total || s.docx) + ' documents carry the project code — it should be all of them. Check the archive before delivery.';
      } else {
        warn.hidden = true;
      }
    }
        var tags = $('leftTags');
    tags.innerHTML = '';
    var shown = res.topLeft.filter(function (t) {
      return t[0].indexOf('(free text)') < 0 && t[0].indexOf('(no label)') < 0;
    }).slice(0, 8);
    shown.forEach(function (t) {
      var d = document.createElement('span');
      d.className = 'tag';
      d.appendChild(document.createTextNode(t[0]));
      var b = document.createElement('b');
      b.textContent = t[1];
      d.appendChild(b);
      tags.appendChild(d);
    });
    $('leftTags').closest('.ll').hidden = !shown.length;
    show('done');
    setProgress(100, '', '');
    if (s && s.pdfAvailable === false && s.pdfOnlyFlag) {
      toast('Package ready, but the stamped PDFs are missing — read the warning above before downloading.', true);
    } else if (s && (s.pdfFail > 0 || s.pdfMissing > 0)) {
      toast('Generation finished, but ' + (s.pdfFail + s.pdfMissing) + ' document(s) came out without a PDF stamp — check the details before downloading.', true);
    } else {
      toast('Generation finished — your file is ready to download.');
    }
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  }

  $('btnDownload').onclick = function () {
    var r = state.result;
    if (!r || !r.zipBytes || !r.zipBytes.length) {
      toast(window.SF_ARCHIVE_ERROR ? archiveWhy(window.__SF_LANG || 'ar') : (window.__SF_LANG === 'en'
        ? 'Nothing is ready to download yet — press "Start filling" first.'
        : 'مفيش ملف جاهز للتنزيل — اضغط «ابدأ التعبئة» الأول.'));
      return;
    }
    var blob = new Blob([r.zipBytes], { type: 'application/zip' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = asciiName(r.safeCode, 'safety-file') + '.zip';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 4000);
    toast('Downloading ' + r.safeCode + '.zip — unzip it to see the document folder.');
  };

  var PV_LABEL = {};
  function pvInit() {
    var doc = null;
    try { doc = $('previewFrame').contentDocument; } catch (e) { doc = null; }
    if (!doc) return;
    var docs = [].slice.call(doc.querySelectorAll('.doc'));
    var keys = [];
    docs.forEach(function (d) {
      (d.getAttribute('data-k') || '').split(' ').forEach(function (k) { if (k && keys.indexOf(k) < 0) keys.push(k); });
    });
    keys.sort(function (a, b) { return (PV_LABEL[a] || a).localeCompare(PV_LABEL[b] || b); });
    var sel = $('pvField');
    var keep = sel.value;
    sel.innerHTML = '<option value="">All documents</option>' + keys.map(function (k) {
      return '<option value="' + k + '">' + (PV_LABEL[k] || k) + '</option>';
    }).join('');
    if (keep && keys.indexOf(keep) >= 0) sel.value = keep;
    pvRun();
  }
  function pvRun() {
    var doc = null;
    try { doc = $('previewFrame').contentDocument; } catch (e) { doc = null; }
    if (!doc) return;
    var k = $('pvField').value, q = ($('pvQ').value || '').trim().toLowerCase(), n = 0;
    var docs = [].slice.call(doc.querySelectorAll('.doc'));
    docs.forEach(function (d) {
      var ok = !k || (' ' + (d.getAttribute('data-k') || '') + ' ').indexOf(' ' + k + ' ') > -1;
      if (ok && q) ok = (d.textContent || '').toLowerCase().indexOf(q) > -1;
      d.classList.toggle('hide', !ok);
      if (ok) n++;
    });
    $('pvCount').textContent = n + ' / ' + docs.length;
  }
  $('pvField').onchange = pvRun;
  $('pvQ').oninput = pvRun;
  $('btnPreview').onclick = function () {
    if (!state.result) return;
    PV_LABEL = {};
    Object.keys(FIELD_META).forEach(function (k) { PV_LABEL[FIELD_META[k].ek] = FIELD_META[k].label; });
    $('overlay').hidden = false;
    $('previewFrame').onload = function () { setTimeout(pvInit, 120); };
    $('previewFrame').srcdoc = state.result.previewHtml;
  };
  $('overlayClose').onclick = function () { $('overlay').hidden = true; $('previewFrame').srcdoc = ''; };
  $('overlay').addEventListener('click', function (e) { if (e.target === $('overlay')) $('overlayClose').click(); });
  document.addEventListener('keydown', function (e) { var _o = $('overlay'), _c = $('overlayClose'); if (e.key === 'Escape' && _o && _c && !_o.hidden) _c.click(); });

  $('btnAgain').onclick = function () {
    show('form');
    state.result = null;
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  };

  if ($('btnSaveCard')) $('btnSaveCard').onclick = function () {
    var blob = new Blob([JSON.stringify(cardData(), null, 1)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var nm = (readFields().company || 'card').replace(/[\\/:*?"<>|]/g, '-');
    a.href = url; a.download = 'safety-file-card-' + asciiName(nm, 'card') + '.json';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 3000);
    toast('Card saved — load it any time from the same button.');
  };
  if ($('btnLoadCard')) $('btnLoadCard').onclick = function () { $('cardInput').click(); };
  if ($('cardInput')) $('cardInput').addEventListener('change', function (ev) {
    var f = (ev.target.files || [])[0];
    if (!f) return;
    var rd = new FileReader();
    rd.onload = function () { try { loadCard(JSON.parse(String(rd.result))); } catch (e) { toast('That file is not valid JSON.'); } };
    rd.readAsText(f);
    ev.target.value = '';
  });

  /* ---------- الإقلاع ---------- */
  function boot() {
    if (window.__sfBooted) return;   // متتنفذش مرتين (نفس حارس البلوك العربي)
    window.__sfBooted = true;
    try {
      var t0 = Date.now();
      var _rawB64 = ($('archiveB64') && $('archiveB64').textContent || '').replace(/\s+/g, '');
      if (!_rawB64) {
        /* الأرشيف لسه ما وصلش: نعرض الهيكل وليستة الإصدارات من docs.json فورًا،
           ونطلب الأرشيف في الخلفية، وأول ما يوصل نعيد الإقلاع مرة واحدة. */
        try { window.__sfBooted = false; } catch (e0) {}
        try {
          if (typeof __SF_MOUNT_ONE === 'function') __SF_MOUNT_ONE(__SF_MOD || 'safety', window.__SF_LANG || 'ar');
          var _en = (typeof DOCS !== 'undefined' && DOCS ? DOCS : []).map(function (d) {
            return 'EG/' + (d.f || '') + '/' + (d.t || d.c) + '.pdf';
          });
          if (_en.length) setEditions(_en);
        } catch (e1) {}
        try { if (typeof window.__sfEnsureArchive === 'function') window.__sfEnsureArchive(); } catch (e2) {}
        return;
      }
      var bytes = b64ToBytes(_rawB64);
      state.bytes = bytes;
      var names = SFEngine.zipNames(bytes);
      try { window.SF_ARCHIVE_NAMES = names; } catch (e) {}
      state.archive = [];
      setEditions(names);
      SF_EDITIONS.merge(state, setEditions, names).then(function (rows) {
        if (rows.length && state.edition && state.added && state.added[state.edition]) { /* إصدار محفوظ مختار */ }
      });
      buildCard();
      initGeo();
      initScope();
      initFilters();
      loadScope();
      initScope();
      applyType('project');
      paintAll(false);
      try { if (window.__sfPaintPkgLabels) window.__sfPaintPkgLabels(); } catch (e) {}
      applyFilter();
      if (restoreDraft()) toast('Restored the last details you entered on this device.');
      enableWhenReady();
      if (names.length && !state.editions.length) toast('No edition inside the archive — the file may be incomplete.');
      console.log('archive ready in', Date.now() - t0, 'ms ·', names.length, 'files');
      try { performance.mark('sf-ready'); performance.measure('sf-ready', 'navigationStart', 'sf-ready'); } catch (e) {}
    } catch (err) {
      window.SF_ARCHIVE_ERROR = { code: 'corrupt', detail: (err && err.message) || String(err) };
      archiveDev();
      var _b2 = document.querySelector('#boot');
      if (_b2) { var _m2 = _b2.querySelector('.bootmsg, p, div'); if (_m2) _m2.textContent = archiveWhy('en'); }
      toast(archiveWhy('en'));
      console.error(err);
    }
    var b = $('boot');
    if (b) {
      b.classList.add('gone');
      setTimeout(function () { if (b && b.parentNode) b.parentNode.removeChild(b); }, 600);
    }
  }
  /* عرض فوري: ليستة الإصدارات من فهرس docs.json (٦٥ كيلو) — مش من الأرشيف (١٫٩ ميجا) */
  try {
    if (!state.editions || !state.editions.length) {
      var _en = (typeof DOCS !== 'undefined' && DOCS ? DOCS : []).map(function (d) {
        return 'EG/' + (d.f || '') + '/' + (d.t || d.c) + '.pdf';
      });
      if (_en.length) setEditions(_en);
    }
  } catch (e) {}
  if (typeof window.__sfWhenArchiveReady === 'function') {
    boot();                                               /* أول رسم فورًا: الهيكل + ليستة الإصدارات من docs.json */
    window.__sfWhenArchiveReady(boot);                    /* ولما الأرشيف يوصل، إقلاع كامل مرة واحدة */
    setTimeout(function () { try { window.__sfEnsureArchive(); } catch (e) {} }, 300);
  }
  else if (document.readyState === 'complete') setTimeout(boot, 40);
  else window.addEventListener('load', function () { setTimeout(boot, 40); });
})();
  }
};
(function () {
  'use strict';
  var T = {
    ar: {
      brandN: 'مكسب المشروع', brandS: 'حساب احتياج المشروع', offline: 'يعمل أوفلاين — بدون إنترنت',
      h1a: 'كم عمالة ومعدات وكام يوم،', h1b: 'وأقل سعر يحقق الهامش',
      heroP: 'اختار النشاط من مكتبة الأداة، اكتب الكمية ومعدل الإنتاج، واليوميات اللي أنت عارفها. البرنامج يحسب يوم-صنايعي ويوم-معدة والمدة والتكلفة وأقل سعر للهامش اللي تحدده.',
      cardTitle: 'بيانات النشاط', fActivity: 'النشاط', fQty: 'الكمية', fProd: 'معدل الإنتاج (وحدة/يوم)',
      fProdHint: 'من واقع موقعك أو خبرتك — مفيش رقم جوه البرنامج.',
      fFixed: 'تكاليف ثابتة يومية', fFixedHint: 'إشراف، مكاتب موقع، أي تكلفة يومية.',
      fMarkup: 'نسبة الإضافة على التكلفة %', fMarkupHint: 'السعر = التكلفة + النسبة دي من التكلفة.',
      fMargin: 'الهامش من سعر البيع %', fMarginHint: 'السعر = التكلفة ÷ (١ − النسبة دي).',
      fBasis: 'بتحسب بأنهي؟', basisMarkup: 'إضافة على التكلفة', basisMargin: 'هامش من سعر البيع',
      fBasisHint: 'اكتب في أي خانة وهيختارها لوحده. النتيجة بتعرض النسبتين على أي حال.',
      opt: 'اختياري',
      crewTitle: 'الطاقم المطلوب', eqTitle: 'المعدات',
      thProf: 'المهنة', thNum: 'العدد', thRate: 'اليومية', thManDays: 'يوم-صنايعي', thCost: 'التكلفة',
      thEq: 'المعدة', thEqRate: 'الإيجار/يوم', thEqDays: 'يوم-معدة',
      export: 'نزّل الحساب (CSV)', reset: 'ابدأ من جديد',
      mini: 'كل رقم في النتيجة جاي من خانة كتبتها أنت — مفيش تقديرات جوه البرنامج.',
      resTitle: 'النتيجة', live: 'تتحدّث فورًا',
      rDur: 'المدة', rMan: 'إجمالي يوم-صنايعي', rEq: 'إجمالي يوم-معدة',
      rLab: 'تكلفة العمالة', rEqc: 'تكلفة المعدات', rFix: 'التكاليف الثابتة',
      missLead: 'ناقص عشان يطلع السعر:',
      missQty: 'الكمية ومعدل الإنتاج',
      missCrew: 'عدد وأجر صف واحد على الأقل من العمالة',
      missEq: 'عدد وأجر صف واحد على الأقل من المعدات',
      missRate: 'نسبة الإضافة أو الهامش',
      rCost: 'إجمالي التكلفة', rPrice: 'السعر المحسوب', rProfit: 'الربح',
      rProfitPrice: 'الربح % من سعر البيع', rProfitCost: 'الربح % من التكلفة',
      howTitle: 'إزاي بيحسب', how1: 'المدة = الكمية ÷ معدل الإنتاج.',
      how2: 'يوم-صنايعي = عدد المهنة × المدة، ولكل مهنة يوميتها.',
      how3: 'إضافة على التكلفة: السعر = التكلفة × (١ + النسبة).',
      how4: 'هامش من سعر البيع: السعر = التكلفة ÷ (١ − النسبة).',
      how5: 'الربح % من السعر = الربح ÷ السعر · الربح % من التكلفة = الربح ÷ التكلفة.',
      day: 'يوم', noEq: 'النشاط ده مش محتاج معدات في المكتبة.', pick: '— اختار نشاط —',
      src: 'المصدر: أداة احتياج المشروع Rev04 — ١٣٠ نشاط · ١١٧ مهنة · الطواقم والمعدات من الأرشيف.',
      csvName: 'حساب-المشروع',
      matTitle: 'الخامات', matItem: 'الخامة', matQty: 'الكمية لكل وحدة', matWaste: 'الفقد %', matCost: 'التكلفة',
      matAdd: 'أضف خامة من قاعدة الأسعار', matHint: 'السعر من قاعدة الأسعار بتاريخه. البند غير المتسعّر بيظهر «محتاج سعر» ومش بيتحسب صفر.',
      matNone: 'مفيش خامات في الحساب — البند بيتحسب عمالة ومعدات بس.', matNeed: 'محتاج سعر',
      scenTitle: 'سيناريوهات السعر', scenOp: 'نوع العملية', scenMargin: 'الهامش %', scenPrice: 'السعر', scenProfit: 'الربح',
      scenHint: 'الهوامش من سياسة الأسعار المقفولة — مش أرقام مكتوبة في البرنامج.', scenNeed: 'السعر لسه مش جاهز — كمّل الطاقم والمعدات والأجر.',
      polMissing: 'نسب السياسة (إداريات/تجهيز موقع/مخاطرة) مش موثّقة في قاعدة الأسعار — السعر مش نهائي.',
      rMat: 'الخامات'
    },
    en: {
      matTitle: 'Materials', matItem: 'Material', matQty: 'Qty per unit', matWaste: 'Waste %', matCost: 'Cost',
      matAdd: 'Add a material from the price base', matHint: 'The price comes from the dated price base. An item with no documented price shows “needs a price” and is never counted as zero.',
      matNone: 'No materials in this calculation — labour and equipment only.', matNeed: 'Needs a price',
      scenTitle: 'Price scenarios', scenOp: 'Operation type', scenMargin: 'Margin %', scenPrice: 'Price', scenProfit: 'Profit',
      scenHint: 'Margins come from the locked price policy — not numbers written into the program.', scenNeed: 'Price is not ready yet — complete the crew, equipment and rates.',
      polMissing: 'Policy percentages (overheads / site setup / risk) are not documented in the price base — the price is not final.',
      rMat: 'Materials',
      fOpType: 'Operation type', rDirect: 'Direct cost', rOh: 'Overheads', rSite: 'Site setup', rRisk: 'Risk',
      opTypeMsg: 'Defaults to the activity — change it if the project differs.',
      brandN: 'Maksab Project', brandS: 'Project requirement calculator', offline: 'Works offline — no internet',
      h1a: 'How much labour, equipment and time,', h1b: 'and the lowest price that holds your margin',
      heroP: 'Pick the activity from the tool library, enter the quantity and productivity, and the day rates you know. The program works out man-days, equipment-days, duration, cost and the lowest price for the margin you set.',
      cardTitle: 'Activity details', fActivity: 'Activity', fQty: 'Quantity', fProd: 'Productivity (unit/day)',
      fProdHint: 'From your site or your experience — no built-in figure.',
      fFixed: 'Fixed daily costs', fFixedHint: 'Supervision, site offices, any daily cost.',
      fMarkup: 'Mark-up on cost %', fMarkupHint: 'Price = cost + this percentage of cost.',
      fMargin: 'Margin on selling price %', fMarginHint: 'Price = cost ÷ (1 − this percentage).',
      fBasis: 'Which one are you calculating with?', basisMarkup: 'Mark-up on cost', basisMargin: 'Margin on price',
      fBasisHint: 'Type in either field and it is selected. The result shows both percentages anyway.',
      opt: 'optional',
      crewTitle: 'Crew required', eqTitle: 'Equipment',
      thProf: 'Profession', thNum: 'Count', thRate: 'Day rate', thManDays: 'Man-days', thCost: 'Cost',
      thEq: 'Equipment', thEqRate: 'Rent/day', thEqDays: 'Equip-days',
      export: 'Download the calculation (CSV)', reset: 'Start again',
      mini: 'Every number in the result comes from a field you typed — nothing is estimated inside the program.',
      resTitle: 'Result', live: 'updates instantly',
      rDur: 'Duration', rMan: 'Total man-days', rEq: 'Total equipment-days',
      rLab: 'Labour cost', rEqc: 'Equipment cost', rFix: 'Fixed costs',
      missLead: 'Still needed before a price:',
      missQty: 'quantity and productivity',
      missCrew: 'count and rate for at least one labour row',
      missEq: 'count and rate for at least one equipment row',
      missRate: 'mark-up or margin percentage',
      rCost: 'Total cost', rPrice: 'Calculated price', rProfit: 'Profit',
      rProfitPrice: 'Profit % of selling price', rProfitCost: 'Profit % of cost',
      howTitle: 'How it calculates', how1: 'Duration = quantity ÷ productivity.',
      how2: 'Man-days = count × duration, at that trade\'s day rate.',
      how3: 'Mark-up on cost: price = cost × (1 + rate).',
      how4: 'Margin on price: price = cost ÷ (1 − rate).',
      how5: 'Profit % of price = profit ÷ price · profit % of cost = profit ÷ cost.',
      day: 'days', noEq: 'This activity needs no equipment in the library.', pick: '— pick an activity —',
      src: 'Source: Project Requirement Tool Rev04 — 130 activities · 117 professions · crews and equipment from the archive.',
      csvName: 'project-calculation'
    }
  };

  var LANG = 'ar';
  var DATA = null;
  var ACT = null;
  var BASIS = 'markup';
  var PROFS = 0;

  function $(id) { return document.getElementById(id); }
  function fmt(n) {
    if (n === null || n === undefined || isNaN(n)) return '—';
    var s = (Math.round(n * 100) / 100).toString();
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }
  function num(el) {
    var v = parseFloat(String(el && el.value || '').replace(/,/g, ''));
    return isNaN(v) ? 0 : v;
  }

  function applyLang(lang) {
    LANG = lang === 'en' ? 'en' : 'ar';
    var d = T[LANG];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k]) el.textContent = d[k];
    });
    var b = $('calcLangBtn');
    if (b) { b.textContent = LANG === 'ar' ? 'EN' : 'AR'; b.title = LANG === 'ar' ? 'Switch to English' : 'Switch to Arabic';
      b.setAttribute('aria-label', LANG === 'ar' ? 'Switch to English' : 'Switch to Arabic'); }
    if ($('opTypeMsg')) $('opTypeMsg').textContent = d.opTypeMsg || '';
    if ($('calcSrc')) $('calcSrc').textContent = d.src;
    if ($('calcSource')) $('calcSource').textContent = 'Rev04 · ' + DATA.activities.length + (LANG === 'ar' ? ' نشاط' : ' activities') + ' · ' + PROFS + (LANG === 'ar' ? ' مهنة' : ' trades');
    if (ACT) { $('qtyUnit').textContent = window.SF_UNIT ? window.SF_UNIT(ACT.unit) : (ACT.unit || '—');
      var _crewTxt = ACT.crewText || '';
      if (window.SF_EN && window.SF_EN() && ACT.crew && ACT.crew.length) _crewTxt = ACT.crew.map(function (c) { return c.en || ''; }).filter(Boolean).join(', ');
      $('actDoc').textContent = (ACT.doc || '') + (_crewTxt ? ' · ' + _crewTxt : ''); }
    render();
  }

  function fillActivities() {
    var sel = $('c_activity');
    sel.innerHTML = '';
    var opt = document.createElement('option');
    opt.value = '';
    opt.textContent = T[LANG].pick;
    sel.appendChild(opt);
    var groups = {};
    var _enPick = (LANG === 'en');
    DATA.activities.forEach(function (a) {
      var g = a.field || '—';
      if (!groups[g]) {
        var og = document.createElement('optgroup');
        og.label = _enPick ? (FIELD_EN[g] || g.replace(/^\d+\s*·\s*/, '')) : g;
        groups[g] = og;
        sel.appendChild(og);
      }
      var o = document.createElement('option');
      o.value = a.code;
      o.textContent = a.code + ' · ' + (_enPick ? (a.en || '') : a.ar);
      groups[g].appendChild(o);
    });
  }

  function buildRows() {
    if (!ACT) return;
    var tb = $('crewTable').querySelector('tbody');
    tb.innerHTML = '';
    ACT.crew.forEach(function (c) {
      var tr = document.createElement('tr');
      var pid = (window.SF_PRICES && window.SF_PRICES.labourId) ? window.SF_PRICES.labourId(c.code) : null;
      if (pid) tr.setAttribute('data-pid', pid);
      var ovr = pid && window.SF_PRICES ? window.SF_PRICES.overrides()[pid] : null;
      var _en2 = !!(window.SF_EN && window.SF_EN());
      tr.innerHTML = '<td class="nm">' + (_en2 ? (c.en || c.ar) : c.ar) + '<div class="u">' + c.code + (!_en2 && c.en ? ' · ' + c.en : '') + '</div></td>' +
        '<td><input type="number" min="0" step="1" data-k="num" placeholder="—"></td>' +
        '<td><input type="number" min="0" step="any" data-k="rate" placeholder="—"' + (ovr ? ' value="' + ovr + '"' : '') + '><div class="bm" data-bm></div></td>' +
        '<td class="num md">—</td><td class="num cost">—</td>';
      tb.appendChild(tr);
    });
    $('crewCount').textContent = ACT.crew.length + (LANG === 'ar' ? ' مهنة' : ' trades');
    annotateBenchmarks();
    Array.prototype.forEach.call($('crewTable').querySelectorAll('tbody tr'), function (tr) {
      var inp = tr.querySelector('[data-k=rate]'); if (!inp) return;
      inp.addEventListener('input', function () {
        var pid = tr.getAttribute('data-pid'); if (!pid || !window.SF_PRICES) return;
        var e = window.SF_PRICES.effective('EG', pid); if (!e) return;
        var v = parseFloat(inp.value);
        if (e.open) window.SF_PRICES.setOverride(pid, isNaN(v) ? '' : v);
        var box = tr.querySelector('[data-bm]'); if (!box) return;
        if (isNaN(v) || !e.documented || !e.benchmark) { box.classList.remove('warn'); return; }
        var pct = (v - e.benchmark) / e.benchmark * 100;
        var lim = (window.SF_PRICES.policy() && window.SF_PRICES.policy().deviation_alert_pct) || 25;
        if (Math.abs(pct) >= lim) {
          box.classList.add('warn');
          box.innerHTML = 'تنبيه: سعرك ' + fmt(Math.round(pct)) + '٪ ' + (pct > 0 ? 'أعلى' : 'أقل') +
            ' من الاسترشادي (' + fmt(e.benchmark) + ' ' + (e.currency || '') + ') — الحد المسموح ' + lim + '٪';
        } else { box.classList.remove('warn'); annotateBenchmarks(); }
      });
    });

    var eb = $('eqTable').querySelector('tbody');
    eb.innerHTML = '';
    if (!ACT.equipment.length) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td colspan="5" class="empty">' + T[LANG].noEq + '</td>';
      eb.appendChild(tr);
      $('eqHead').style.display = '';
    } else {
      ACT.equipment.forEach(function (e) {
        var tr = document.createElement('tr');
        tr.innerHTML = '<td class="nm">' + ((window.SF_EN && window.SF_EN() && e.en) ? e.en : e.ar) + '<div class="u">' + e.code + '</div></td>' +
          '<td><input type="number" min="0" step="1" data-k="num" placeholder="—"></td>' +
          '<td><input type="number" min="0" step="any" data-k="rate" placeholder="—"></td>' +
          '<td class="num ed">—</td><td class="num cost">—</td>';
        eb.appendChild(tr);
      });
    }
    $('eqCount').textContent = ACT.equipment.length ? ACT.equipment.length + (LANG === 'ar' ? ' معدة' : ' items') : '';
    $('qtyUnit').textContent = window.SF_UNIT ? window.SF_UNIT(ACT.unit) : (ACT.unit || '—');
    var _ct = ACT.crewText || '';
    if (window.SF_EN && window.SF_EN() && ACT.crew && ACT.crew.length) _ct = ACT.crew.map(function (c) { return c.en || ''; }).filter(Boolean).join(', ');
    $('actDoc').textContent = (ACT.doc || '') + (_ct ? ' · ' + _ct : '');
    if ($('actField')) { var _f = ACT.field || ''; if (window.SF_EN && window.SF_EN()) _f = FIELD_EN[_f] || _f.replace(/^\d+\s*·\s*/, ''); $('actField').textContent = _f; $('actField').style.display = _f ? '' : 'none'; }
  }

  var OP_TYPE = null, OP_DEFAULT = null;
  /* سعر اليومية: سعر المستخدم، ولو فاضي يمشي على الاسترشادي من القاعدة */
  function rateOf(tr) {
    var inp = tr.querySelector('[data-k=rate]');
    var v = inp ? num(inp) : 0;
    if (v > 0) return v;
    var pid = tr.getAttribute('data-pid');
    if (pid && window.SF_PRICES) {
      var e = window.SF_PRICES.effective('EG', pid);
      if (e && e.value) return e.value;
    }
    return 0;
  }
  /* سطر الاسترشادي تحت خانة اليومية */
  function annotateBenchmarks() {
    if (!window.SF_PRICES || !$('crewTable')) return;
    window.SF_PRICES.loadCountry('EG').then(function () {
      Array.prototype.forEach.call($('crewTable').querySelectorAll('tbody tr'), function (tr) {
        var pid = tr.getAttribute('data-pid'); if (!pid) return;
        var e = window.SF_PRICES.effective('EG', pid); if (!e) return;
        var box = tr.querySelector('[data-bm]'); if (!box) return;
        var cur = e.currency || 'EGP';
        var txt;
        var ENb = LANG === 'en';
        if (!e.documented) {
          txt = '<span class="und">' + (ENb ? 'Undocumented' : 'غير موثّق') + '</span>' +
            ((ENb ? (e.note_en || '') : (e.note_ar || '')) ? ' — ' + (ENb ? (e.note_en || '') : e.note_ar) : '');
        } else {
          txt = (ENb ? 'Indicative ' : 'استرشادي ') + fmt(e.benchmark) + ' ' + cur;
          if (e.market && e.market.min != null) {
            var rel = e.market.relation === 'below_official' ? (ENb ? 'below official' : 'أقل من الرسمي')
              : (e.market.relation === 'above_official' ? (ENb ? 'above official' : 'أعلى من الرسمي') : (ENb ? 'inside the range' : 'داخل النطاق'));
            txt += (ENb ? ' · market ' : ' · السوق ') + fmt(e.market.min) + '–' + fmt(e.market.max) + ' (' + rel + ')';
          }
          if (e.computed) txt += ENb ? ' · computed' : ' · محسوب';
          if ((e.flags || []).indexOf('low_confidence') >= 0) txt += ENb ? ' · low confidence' : ' · ثقة ضعيفة';
          if ((e.flags || []).indexOf('verify_with_contractor') >= 0) txt += ENb ? ' · check with a contractor' : ' · راجع مع مقاول';
          if (e.price_date) txt += ' · ' + e.price_date;
        }
        box.innerHTML = txt;
        var _note = ENb ? (e.note_en || '') : (e.note_ar || '');
        var _src = '';
        if (e.sources && e.sources[0]) {
          var _nm = ENb ? (e.sources[0].name_en || '') : (e.sources[0].name || '');
          var _u = e.sources[0].url || '';
          _src = ((ENb ? 'Source: ' : 'المصدر: ') + [_nm, _u].filter(Boolean).join(' — ')).replace(/\s+$/, '');
        }
        box.title = [_note, _src].filter(Boolean).join('\n');
      });
    }).catch(function (e) { console.warn('prices', e); });
  }
  function policyNums() {
    var p = (window.SF_PRICES && window.SF_PRICES.policy && window.SF_PRICES.policy()) || {};
    return {
      oh: (p.overhead_pct != null ? p.overhead_pct : null),
      site: (p.site_setup_pct != null ? p.site_setup_pct : null),
      risk: (p.risk_pct != null ? p.risk_pct : null),
      margins: p.margin_pct_by_operation || {},
      dev: p.deviation_alert_pct != null ? p.deviation_alert_pct : null,
      version: p.version || null, updated: p.updated || null
    };
  }
  function initOpType() {
    var sel = $('c_optype');
    if (!sel || !window.SF_PRICES) return;
    window.SF_PRICES.loadCountry('EG').then(function () {
      var names = { construction: 'إنشاءات', finishing: 'تشطيبات', maintenance: 'صيانة', supply_only: 'توريد فقط' };
      if (LANG === 'en') names = { construction: 'Construction', finishing: 'Finishing', maintenance: 'Maintenance', supply_only: 'Supply only' };
      var types = Object.keys(names);
      sel.innerHTML = types.map(function (k) { return '<option value="' + k + '">' + names[k] + '</option>'; }).join('');
      OP_DEFAULT = (ACT && ACT.op_type) || 'construction';
      OP_TYPE = OP_TYPE || OP_DEFAULT;
      sel.value = OP_TYPE;
      sel.onchange = function () { OP_TYPE = sel.value; render(); };
      render();
    });
  }
  /* ---------- الخامات: بنود من قاعدة الأسعار + كمية لكل وحدة + فقد ---------- */
  var MATDB = null;
  function matItems() {
    if (!MATDB || !window.SF_PRICING) return [];
    return window.SF_PRICING.itemList(MATDB);
  }
  function matPriceOf(id) {
    if (!MATDB || !window.SF_PRICING) return null;
    var it = window.SF_PRICING.itemById(MATDB, id);
    if (!it) return null;
    var p = window.SF_PRICING.priceOf(it);
    return (p && typeof p.value === 'number') ? p : { value: null, as_of: (p && p.as_of) || null, currency: it.currency || 'EGP' };
  }
  function matRows() {
    var tb = $('matTable') && $('matTable').querySelector('tbody');
    if (!tb) return [];
    return Array.prototype.map.call(tb.querySelectorAll('tr'), function (tr) {
      var sel = tr.querySelector('[data-mk=item]');
      var id = sel ? sel.value : '';
      var qty = num(tr.querySelector('[data-mk=qty]'));
      var waste = num(tr.querySelector('[data-mk=waste]'));
      var pr = id ? matPriceOf(id) : null;
      var unit = pr ? pr.value : null;
      var cost = (unit != null && qty > 0) ? unit * qty * (1 + waste / 100) : null;
      return { id: id, qty: qty, waste: waste, unit: unit, as_of: pr ? pr.as_of : null, cost: cost, ok: cost != null };
    });
  }
  function matAdd() {
    var tb = $('matTable') && $('matTable').querySelector('tbody');
    if (!tb) return;
    var items = matItems();
    var tr = document.createElement('tr');
    var opts = '<option value="">' + (LANG === 'ar' ? '— اختار خامة —' : '— pick a material —') + '</option>' +
      items.map(function (it) {
        var nm = (LANG === 'en' && it.name_en) ? it.name_en : (it.name_ar || it.id);
        var und = (it.benchmark && typeof it.benchmark.value === 'number') ? '' : (LANG === 'ar' ? ' (محتاج سعر)' : ' (needs a price)');
        return '<option value="' + it.id + '">' + nm + und + '</option>';
      }).join('');
    tr.innerHTML = '<td class="nm"><select data-mk="item">' + opts + '</select></td>' +
      '<td><input type="number" min="0" step="any" data-mk="qty" placeholder="—"></td>' +
      '<td><input type="number" min="0" step="any" data-mk="waste" placeholder="—"></td>' +
      '<td class="num cost">—</td>';
    tb.appendChild(tr);
    tr.querySelectorAll('select,input').forEach(function (el) { el.addEventListener('input', render); el.addEventListener('change', render); });
    render();
  }
  function matRender(r) {
    var tb = $('matTable') && $('matTable').querySelector('tbody');
    if (!tb) return;
    Array.prototype.forEach.call(tb.querySelectorAll('tr'), function (tr, i) {
      var row = r.materials[i] || {};
      var cell = tr.querySelector('.cost');
      if (cell) cell.textContent = (row.cost != null) ? fmt(row.cost) : (row.id ? (LANG === 'ar' ? 'محتاج سعر' : 'needs a price') : '—');
    });
    if ($('matCount')) $('matCount').textContent = r.materials.length ? (r.materials.length + (LANG === 'ar' ? ' بند' : ' items')) : '';
    if ($('matNote')) $('matNote').textContent = r.materials.length ? T[LANG].matHint : T[LANG].matNone;
  }
  function matInit() {
    if ($('matAdd') && !$('matAdd').__sfBound) {
      $('matAdd').__sfBound = 1;
      $('matAdd').onclick = matAdd;
    }
    if (!MATDB && window.SF_PRICES) {
      window.SF_PRICES.loadCountry('EG').then(function (db) { MATDB = db; }).catch(function () {});
    }
  }
  function compute() {
    if (!ACT) return null;
    var qty = num($('c_qty')), prod = num($('c_prod'));
    var fixed = num($('c_fixed'));
    var markup = num($('c_markup')), margin = num($('c_margin'));
    var rate = BASIS === 'margin' ? margin : markup;
    var rateFilled = markup > 0 || margin > 0;   // مفيش هامش مدخل = مفيش سعر
    var days = (qty > 0 && prod > 0) ? qty / prod : 0;

    var labour = 0, manDays = 0, eqCost = 0, eqDays = 0;
    $('crewTable').querySelectorAll('tbody tr').forEach(function (tr) {
      var n = num(tr.querySelector('[data-k=num]')), r = rateOf(tr);
      var md = days * n;
      var cost = md * r;
      tr.querySelector('.md').textContent = days && n ? fmt(md) : '—';
      tr.querySelector('.cost').textContent = cost ? fmt(cost) : '—';
      manDays += md; labour += cost;
    });
    $('eqTable').querySelectorAll('tbody tr').forEach(function (tr) {
      var inp = tr.querySelector('[data-k=num]');
      if (!inp) return;
      var n = num(inp), r = num(tr.querySelector('[data-k=rate]'));
      var ed = days * n;
      var cost = ed * r;
      tr.querySelector('.ed').textContent = days && n ? fmt(ed) : '—';
      tr.querySelector('.cost').textContent = cost ? fmt(cost) : '—';
      eqDays += ed; eqCost += cost;
    });

    var crewRows = $('crewTable').querySelectorAll('tbody tr');
    var crewOk = false, eqOk = false, wageRows = 0;
    crewRows.forEach(function (tr) {
      var inp = tr.querySelector('[data-k=num]');
      var rt = tr.querySelector('[data-k=rate]');
      if (inp && rt && num(inp) > 0 && rateOf(tr) > 0) { crewOk = true; wageRows++; }
    });
    $('eqTable').querySelectorAll('tbody tr').forEach(function (tr) {
      var inp = tr.querySelector('[data-k=num]');
      var rt = tr.querySelector('[data-k=rate]');
      if (inp && rt && num(inp) > 0 && num(rt) > 0) eqOk = true;
    });
    // المعدات اختيارية: صف فاضي = تكلفة 0، مش مانع لظهور السعر
    eqOk = true;
    var fixedCost = fixed * days;
    /* الخامات: سعر القاعدة × الكمية لكل وحدة × كمية النشاط × (١+الفقد). غير المتسعّر مايدخلش كصفر. */
    var materials = matRows(), matCost = 0, matPending = 0;
    materials.forEach(function (m) {
      if (m.ok && qty > 0) { matCost += m.cost * qty; } else if (m.id) { matPending += 1; }
    });
    var direct = labour + eqCost + fixedCost + matCost;
    var pol = policyNums();
    var polMissing = (pol.oh == null || pol.site == null || pol.risk == null);
    var oh = direct * (pol.oh || 0) / 100, siteC = direct * (pol.site || 0) / 100, riskC = direct * (pol.risk || 0) / 100;
    var total = direct + oh + siteC + riskC;
    var effRate = rate;
    if (!rateFilled) {
      var m = pol.margins[OP_TYPE || (ACT && ACT.op_type) || 'construction'];
      if (m != null) { effRate = m; rateFilled = true; }
    }
    var price;
    if (BASIS === 'margin') {
      price = (effRate > 0 && effRate < 100) ? total / (1 - effRate / 100) : total;
    } else {
      price = total * (1 + effRate / 100);
    }
    var profit = price - total;
    var pctPrice = price > 0 ? profit / price * 100 : 0;
    var pctCost = total > 0 ? profit / total * 100 : 0;
    return { rateFilled: rateFilled, crewOk: crewOk, eqOk: eqOk, wageRows: wageRows, qty: qty, prod: prod, days: days, manDays: manDays, eqDays: eqDays,
             labour: labour, eqCost: eqCost, fixed: fixedCost, matCost: matCost, matPending: matPending, materials: materials, direct: direct, oh: oh, site: siteC, risk: riskC,
             total: total, price: price, profit: profit, basis: BASIS, rate: effRate, pctPrice: pctPrice, pctCost: pctCost,
             polMissing: polMissing, pol: pol };
  }

  /* سيناريوهات السعر: لكل نوع عملية في السياسة — الهامش المقفول والسعر الناتج */
  function scenRender(r) {
    var tb = $('scenTable') && $('scenTable').querySelector('tbody');
    if (!tb) return;
    var marg = (r && r.pol && r.pol.margins) || {};
    var keys = Object.keys(marg);
    var opNames = { construction: LANG === 'ar' ? 'إنشاءات' : 'Construction', finishing: LANG === 'ar' ? 'تشطيبات' : 'Finishing',
                    maintenance: LANG === 'ar' ? 'صيانة' : 'Maintenance', supply_only: LANG === 'ar' ? 'توريد فقط' : 'Supply only' };
    if (!keys.length) {
      tb.innerHTML = '<tr><td colspan="4">' + (LANG === 'ar' ? 'السياسة مش فيها هوامش لكل نوع عملية — مفيش سيناريوهات.' : 'The policy has no margins per operation type — no scenarios.') + '</td></tr>';
      return;
    }
    var cost = (r && r.total) || 0;
    var cur = OP_TYPE || (ACT && ACT.op_type) || 'construction';
    var basis = BASIS;
    tb.innerHTML = keys.map(function (k) {
      var m = marg[k];
      var price = null;
      if (cost > 0) price = (basis === 'margin') ? (m < 100 ? cost / (1 - m / 100) : null) : cost * (1 + m / 100);
      var profit = (price != null) ? price - cost : null;
      var isCur = (k === cur);
      var formula = (basis === 'margin') ? ('cost / (1 - ' + m + '/100)') : ('cost * (1 + ' + m + '/100)');
      return '<tr' + (isCur ? ' class="cur"' : '') + ' title="' + (LANG === 'ar' ? 'السعر = ' : 'Price = ') + formula + ' · cost = ' + fmt(cost) + '">' +
        '<td>' + (opNames[k] || k) + (isCur ? ' ●' : '') + '</td>' +
        '<td class="num">' + m + '%</td>' +
        '<td class="num">' + (price != null ? fmt(price) : '—') + '</td>' +
        '<td class="num">' + (profit != null ? fmt(profit) : '—') + '</td></tr>';
    }).join('');
    if ($('scenNote')) $('scenNote').textContent = (cost > 0) ? T[LANG].scenHint : T[LANG].scenNeed;
  }
  /* كل رقم في النتيجة: الصيغة بتاعته على العنصر نفسه (title) */
  function formulaTitles(r) {
    if (!r) return;
    var set = function (id, txt) { var el = $(id); if (el) el.title = txt; };
    var ar = LANG === 'ar';
    set('r_days', ar ? 'المدة = الكمية ÷ معدل الإنتاج = ' + fmt(r.qty) + ' ÷ ' + fmt(r.prod) : 'Duration = qty ÷ productivity = ' + fmt(r.qty) + ' ÷ ' + fmt(r.prod));
    set('r_man', ar ? 'مجموع (عدد المهنة × المدة) لكل مهنة' : 'Sum of (trade count × duration) for every trade');
    set('r_lab', ar ? 'تكلفة العمالة = مجموع (يوم-صنايعي × اليومية)' : 'Labour cost = sum of (man-days × day rate)');
    set('r_eqc', ar ? 'تكلفة المعدات = مجموع (يوم-معدة × إيجار اليوم)' : 'Equipment cost = sum of (equipment-days × day rate)');
    set('r_mat', ar ? 'الخامات = سعر القاعدة × الكمية لكل وحدة × كمية النشاط × (١ + الفقد)' : 'Materials = base price × qty per unit × activity qty × (1 + waste)');
    set('r_direct', ar ? 'التكلفة المباشرة = عمالة + معدات + خامات + تكاليف ثابتة' : 'Direct cost = labour + equipment + materials + fixed');
    set('r_oh', ar ? 'إداريات = التكلفة المباشرة × نسبة السياسة' : 'Overheads = direct cost × policy %');
    set('r_site', ar ? 'تجهيز الموقع = التكلفة المباشرة × نسبة السياسة' : 'Site setup = direct cost × policy %');
    set('r_risk', ar ? 'مخاطرة = التكلفة المباشرة × نسبة السياسة' : 'Risk = direct cost × policy %');
    set('r_cost', ar ? 'الإجمالي = التكلفة المباشرة + إداريات + تجهيز موقع + مخاطرة' : 'Total = direct + overheads + site setup + risk');
    set('r_price', ar ? (r.basis === 'margin' ? 'السعر = الإجمالي ÷ (١ − الهامش)' : 'السعر = الإجمالي × (١ + النسبة)') : (r.basis === 'margin' ? 'Price = total ÷ (1 − margin)' : 'Price = total × (1 + markup)'));
    set('r_profit', ar ? 'الربح = السعر − الإجمالي' : 'Profit = price − total');
  }
  function render() {
    var r = compute();
    if (!r) {
      ['r_days','r_man','r_eq','r_lab','r_eqc','r_fix','r_direct','r_oh','r_site','r_risk','r_cost','r_price','r_profit','r_profit_pct_price','r_profit_pct_cost'].forEach(function (id) {
        if ($(id)) $(id).textContent = '—';
      });
      return;
    }
    var ready = r.qty > 0 && r.prod > 0;
    var priced = ready && r.crewOk && r.eqOk && r.rateFilled;
    var miss = [];
    if (!ready) miss.push(T[LANG].missQty);
    if (!r.crewOk) miss.push(T[LANG].missCrew);
    if (!r.eqOk) miss.push(T[LANG].missEq);
    if (!r.rateFilled) miss.push(T[LANG].missRate);
    if (r.polMissing) miss.push(T[LANG].polMissing);
    var mEl = $('calcMissing');
    if (mEl) {
      if (miss.length) { mEl.style.display = ''; mEl.textContent = T[LANG].missLead + ' ' + miss.join(' · '); }
      else { mEl.style.display = 'none'; mEl.textContent = ''; }
    }
    $('r_days').textContent = ready ? fmt(r.days) + ' ' + T[LANG].day : '—';
    $('r_man').textContent = r.crewOk ? fmt(r.manDays) : '—';
    $('r_lab').textContent = r.crewOk ? fmt(r.labour) : '—';
    $('r_eq').textContent = r.eqOk ? fmt(r.eqDays) : '—';
    $('r_eqc').textContent = r.eqOk ? fmt(r.eqCost) : '—';
    formulaTitles(r);
    scenRender(r);
    if ($('r_mat')) $('r_mat').textContent = (r.materials && r.materials.length) ? (fmt(r.matCost) + (r.matPending ? ' + ' + r.matPending + (LANG === 'ar' ? ' محتاج سعر' : ' needs a price') : '')) : '—';
    matRender(r);
    $('r_fix').textContent = ready ? fmt(r.fixed) : '—';
    if ($('r_direct')) $('r_direct').textContent = ready ? fmt(r.direct) : '—';
    if ($('r_oh')) $('r_oh').textContent = ready ? fmt(r.oh) : '—';
    if ($('r_site')) $('r_site').textContent = ready ? fmt(r.site) : '—';
    if ($('r_risk')) $('r_risk').textContent = ready ? fmt(r.risk) : '—';
    $('r_cost').textContent = priced ? fmt(r.total) : '—';
    $('r_price').textContent = priced ? fmt(r.price) : '—';
    $('r_profit').textContent = priced ? fmt(r.profit) : '—';
    $('r_profit_pct_price').textContent = priced ? fmt(r.pctPrice) + '%' : '—';
    $('r_profit_pct_cost').textContent = priced ? fmt(r.pctCost) + '%' : '—';
  }

  function exportCsv() {
    var r = compute();
    if (!r) return;
    var d = T[LANG];
    var lines = [];
    lines.push([d.brandN, ACT.code + ' · ' + ACT.ar].join(';'));
    lines.push([d.fQty, r.qty, ACT.unit].join(';'));
    lines.push([d.fProd, r.prod].join(';'));
    lines.push([d.rDur, Math.round(r.days * 100) / 100].join(';'));
    lines.push('');
    lines.push([d.thProf, d.thNum, d.thRate, d.thManDays, d.thCost].join(';'));
    $('crewTable').querySelectorAll('tbody tr').forEach(function (tr) {
      var cells = tr.querySelectorAll('td');
      var n = tr.querySelector('[data-k=num]').value, rate = tr.querySelector('[data-k=rate]').value;
      lines.push([cells[0].childNodes[0].textContent.trim(), n, rate, cells[3].textContent, cells[4].textContent].join(';'));
    });
    if (ACT.equipment.length) {
      lines.push('');
      lines.push([d.thEq, d.thNum, d.thEqRate, d.thEqDays, d.thCost].join(';'));
      $('eqTable').querySelectorAll('tbody tr').forEach(function (tr) {
        var inp = tr.querySelector('[data-k=num]');
        if (!inp) return;
        var cells = tr.querySelectorAll('td');
        lines.push([cells[0].childNodes[0].textContent.trim(), inp.value, tr.querySelector('[data-k=rate]').value, cells[3].textContent, cells[4].textContent].join(';'));
      });
    }
    /* الخامات في الملف المصدَّر — نفس اللي على الشاشة بالحرف */
    if (r.materials && r.materials.length) {
      lines.push('');
      lines.push([d.matItem, d.matQty, d.matWaste, d.matCost].join(';'));
      var mrows = document.querySelectorAll('#matTable tbody tr');
      r.materials.forEach(function (m, i) {
        var nm = m.id;
        try {
          var sel = mrows[i] && mrows[i].querySelector('[data-mk=item]');
          if (sel && sel.selectedIndex >= 0) nm = sel.options[sel.selectedIndex].textContent.replace(/\s*\((محتاج سعر|needs a price)\)\s*$/, '');
        } catch (e) {}
        lines.push([nm, m.qty, m.waste, (m.cost != null ? (Math.round(m.cost * 100) / 100) : d.matNeed)].join(';'));
      });
    }
    lines.push('');
    var r2 = function (v) { return Math.round((Number(v) || 0) * 100) / 100; };
    lines.push([d.rLab, r2(r.labour)].join(';'));
    lines.push([d.rEqc, r2(r.eqCost)].join(';'));
    if (r.materials && r.materials.length) lines.push([d.rMat, r2(r.matCost)].join(';'));
    lines.push([d.rFix, r2(r.fixed)].join(';'));
    lines.push([d.rCost, r2(r.total)].join(';'));
    lines.push([d.rPrice, r2(r.price)].join(';'));
    lines.push([d.rProfit, r2(r.profit)].join(';'));
    lines.push([d.rProfitPrice, Math.round(r.pctPrice * 100) / 100].join(';'));
    lines.push([d.rProfitCost, Math.round(r.pctCost * 100) / 100].join(';'));
    lines.push([d.fBasis, BASIS === 'margin' ? d.basisMargin : d.basisMarkup].join(';'));
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    var an = window.__sfAsciiName || function (v, f) { return f || 'file'; };
    a.download = an(d.csvName, 'project-needs') + '-' + an(ACT.code, 'activity') + '.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 3000);
  }

  function reset() {
    $('c_qty').value = ''; $('c_prod').value = ''; $('c_fixed').value = ''; $('c_markup').value = ''; $('c_margin').value = '';
    document.querySelectorAll('.tbl input').forEach(function (i) { i.value = ''; });
    render();
  }

  /* ================= لوحة أسعار الخامات (قاعدة الأسعار) ================= */
  var CAT_AR = { steel:'حديد', cement:'أسمنت', aggregate:'ركام', masonry:'طوب وبلوك', concrete:'خرسانة',
                 paint:'دهانات', pipes:'مواسير', electrical:'كهرباء', fuel:'وقود', labour:'عمالة' };
  var UNIT_AR = { tonne:'طن', cubic_metre:'م³', thousand_pieces:'ألف قطعة', kg:'كجم', gallon_3_75l:'جالون 3.75ل',
                  linear_metre:'متر طولي', roll_100m:'لفة 100م', litre:'لتر', day:'يومية' };
  var CAT_EN = { steel:'Steel', cement:'Cement', aggregate:'Aggregate', masonry:'Bricks and blocks', concrete:'Concrete',
                 paint:'Paint', pipes:'Pipes', electrical:'Electrical', fuel:'Fuel', labour:'Labour' };
  function fmtD(d) { return d ? d : '—'; }
  function renderMaterials() {
    if (!window.SF_PRICES) return;
    window.SF_PRICES.loadCountry('EG').then(function () {
      var c = window.SF_PRICES.cache().EG; if (!c) return;
      var host = document.getElementById('matPanel');
      if (!host) {
        var wrap = document.querySelector('.calc-wrap') || document.body;
        host = document.createElement('div');
        host.id = 'matPanel';
        host.className = 'rail-card light matpanel';
        wrap.appendChild(host);
      }
      /* عربي وإنجليزي: العناوين والفئات بالإنجليزي، وأسماء البنود والمصادر عربي زي ما هي
         لأنها بتغذّي حساب السعر — ترجمتها بتفتح باب مصطلح غلط */
      var _en = !!(window.SF_EN && window.SF_EN());
      var T = function (ar, en) { return _en ? en : ar; };
      var cats = {};
      Object.keys(c.items).forEach(function (id) { var it = c.items[id]; (cats[it.category] = cats[it.category] || []).push(id); });
      var pol = window.SF_PRICES.policy() || {};
      var mode = window.SF_PRICES.projectBasis();
      var html = '<div class="rail-head"><div class="t"><i></i> ' + T('أسعار الخامات والعمالة (قاعدة ', 'Material and labour prices (base ') + '<bdi dir="ltr">' +
        (c.release ? c.release.version : '') + '</bdi>)</div><div class="h">' + T('استرشادي — القاعدة مش بديل عن عرض سعر', 'Indicative — the base is not a substitute for a quotation') + '</div></div>';
      if (_en) html += '<div class="matnote" style="background:#FBF6EA;color:#41556b;border-radius:10px;padding:10px 12px;margin:10px 0 0;font-size:11.5px;line-height:1.5;font-weight:600">Prices are for the Egyptian market. Item names and source notes are kept in Arabic so the price calculation stays unchanged.</div>';
      var lic = (window.SF_LICENSE && window.SF_LICENSE.load()) || null;
      var licTier = window.SF_LICENSE ? window.SF_LICENSE.tier() : 'free';
      html += '<div class="licbar">' + T('الترخيص: ', 'Licence: ') + '<b>' + (licTier === 'premium' ? T('مميز', 'Premium') + (lic && lic.name ? ' — ' + lic.name : '') + (lic && lic.exp ? ' · ' + T('ينتهي ', 'expires ') + lic.exp : '') : T('مجاني', 'Free')) +
        '</b><span id="licBox"></span> <button type="button" id="licBtn">' + (licTier === 'premium' ? T('تغيير الكود', 'Change code') : T('أدخل كود الترخيص', 'Enter licence code')) + '</button></div>';
      html += '<div class="basissw">' + T('سعر الحساب: ', 'Price basis: ') +
        '<button type="button" data-basis="market" class="' + (mode === 'market' ? 'on' : '') + '">' + T('متوسط السوق', 'Market average') + '</button>' +
        '<button type="button" data-basis="official" class="' + (mode === 'official' ? 'on' : '') + '">' + T('النشرة الرسمية', 'Official bulletin') + '</button>' +
        '<span class="bhint">' + T('الاتنين معروضين بتاريخهم — التبديل بيتحفظ للمشروع', 'Both are shown with their dates — the choice is saved with the project') + '</span></div>';
      html += '<div class="matnote">' + T('الفئات المفتوحة: ', 'Open categories: ') + (pol.open_categories || []).map(function (x) { return _en ? (CAT_EN[x] || x) : x; }).join(' · ') +
        T(' — تقدر تعدّلها بمصدر وتاريخ. الفئات المقفولة منشورات رسمية.', ' — you can edit them with a source and date. Locked categories are official bulletins.') + '</div>';
      var _licensed = !!(window.SF_LICENSE && window.SF_LICENSE.has('prices'));
      Object.keys(cats).forEach(function (cat) {
        html += '<div class="matgrp">' + ((_en ? CAT_EN[cat] : CAT_AR[cat]) || cat) + '</div>';
        var _hasLocked = !_licensed && cats[cat].some(function (id) {
          var _e = window.SF_PRICES.effective('EG', id);
          return _e && _e.premium;
        });
        if (_hasLocked) {
          html += '<div class="locked catnote">🔒 ' + T('فئة منشورة رسميًا — التعديل مقفول. عدّل هامشك بدل السعر. (الاشتراك المميز بيفتح تعديل أسعار الخامات بكود ترخيص)',
            'Officially published category — prices are locked. Adjust your margin instead of the price. (The premium licence unlocks editing the material prices.)') + '</div>';
        }
        cats[cat].forEach(function (id) {
          var e = window.SF_PRICES.effective('EG', id);
          if (!e) return;
          var priceCell;
          if (e.derived) {
            priceCell = '<b class="der">مشتق</b> <span class="f">' + (e.derived.formula_ar || '') + '</span>';
            priceCell += '<div class="comp">' + (e.derived.components || []).map(function (x) {
              return (x ? x.name_ar + ': ' + (x.value != null ? fmt(x.value) : 'غير موثّق') : '—');
            }).join(' · ') + '</div>';
            if (e.derived.ratio == null) {
              priceCell += '<div class="warnline">نسبة الحديد كجم/م³ مطلوبة — القيمة «—» لحد ما تتحدد</div>' +
                '<div class="ratio"><input type="number" min="0" step="any" data-ratio="' + id + '" placeholder="كجم/م³"><button data-setratio="' + id + '">احسب</button></div>';
            } else {
              priceCell += '<div class="calc">' + fmt(e.derived.ratio) + ' كجم/م³ → <b>' + fmt(e.derived_value || 0) + '</b> ' + (e.currency || '') + '</div>';
            }
          } else if (e.manual) {
            priceCell = '<b>' + fmt(e.manual.value) + '</b> ' + (e.currency || '') +
              ' <span class="man">مُدخل يدويًا — ' + e.manual.source_name + ' — ' + e.manual.price_date + '</span>';
            if (e.documented_value != null && e.documented_value !== e.manual.value) {
              priceCell += '<div class="comp">موثّق في القاعدة: ' + fmt(e.documented_value) + ' ' + (e.currency || '') + ' — الاثنان معروضان</div>';
            }
          } else if (!e.documented) {
            priceCell = '<b class="und">غير موثّق</b> <span class="f">' + (e.note_ar || '') + '</span>';
          } else {
            var cur = e.currency || '';
            priceCell = '<b class="calc">' + fmt(e.value) + ' ' + cur + '</b> <span class="tagc">سعر الحساب</span>';
            priceCell += '<div class="both"><span class="off">النشرة: ' + fmt(e.official_value) + ' ' + cur + (e.price_date ? ' · ' + e.price_date : '') + '</span>';
            if (e.market_avg != null) {
              priceCell += ' <span class="mk">السوق: ' + fmt(e.market.min) + '–' + fmt(e.market.max) +
                ' (متوسط ' + fmt(e.market_avg) + ')' + (e.market.date ? ' · ' + e.market.date : '') + '</span>';
            }
            priceCell += '</div>';
            if (e.gap_pct != null && Math.abs(e.gap_pct) >= 10) {
              priceCell += '<div class="gapw">النشرة الرسمية ' + (e.gap_pct > 0 ? 'أعلى' : 'أقل') + ' ' +
                fmt(Math.abs(Math.round(e.gap_pct))) + '٪ من السوق — راجع قبل التسعير</div>';
            }
            if (e.computed) priceCell += ' <span class="tagc">محسوب</span>';
            if ((e.flags || []).indexOf('low_confidence') >= 0) priceCell += ' <span class="tagw">ثقة ضعيفة</span>';
            if ((e.flags || []).indexOf('verify_with_contractor') >= 0) priceCell += ' <span class="tagw">راجع مع مقاول</span>';
            if (e.market_avg != null) {
              priceCell += '<div class="basisrow"><button type="button" data-item-basis="' + id + '" data-to="' +
                (e.basis_used === 'market' ? 'official' : 'market') + '">استخدم ' +
                (e.basis_used === 'market' ? 'النشرة الرسمية' : 'متوسط السوق') + ' للبند ده</button></div>';
            }
          }
          var edit = '';
          if (e.open) {
            edit = '<div class="manrow"><input type="number" step="any" data-mval="' + id + '" placeholder="قيمتك">' +
              '<input type="text" data-msrc="' + id + '" placeholder="المصدر (مطلوب)">' +
              '<input type="date" data-mdate="' + id + '" title="تاريخ السعر (مطلوب)">' +
              '<button data-msave="' + id + '">حفظ</button></div>';
          } else if (e.premium) {
            /* الشرح بيتكتب مرة تحت عنوان الفئة — هنا علامة صغيرة بس */
            edit = '<div class="locked"><span class="lk" title="' + T('فئة منشورة رسميًا — السعر مقفول', 'Officially published category — price locked') + '">🔒</span></div>';
            if (_licensed) {
              edit += '<div class="manrow"><input type="number" step="any" data-mval="' + id + '" placeholder="قيمتك">' +
                '<input type="text" data-msrc="' + id + '" placeholder="المصدر (مطلوب)">' +
                '<input type="date" data-mdate="' + id + '" title="تاريخ السعر (مطلوب)">' +
                '<button data-msave="' + id + '">حفظ</button></div>';
            }
          }
          /* الصف كله عربي (اسم البند + المصدر) — بنعزله RTL عشان في الواجهة الإنجليزية
             الأرقام والعملة ما تتقلبش حوالين النص العربي */
          html += '<div class="matrow" dir="rtl"><div class="mn">' + e.name_ar + ' <span class="u">' + (UNIT_AR[e.unit] || e.unit) + '</span></div>' +
            '<div class="mp">' + priceCell + edit + '</div></div>';
        });
      });
      host.innerHTML = html;
      // handlers
      var lb = document.getElementById('licBtn');
      if (lb) lb.onclick = function () {
        var box = document.getElementById('licBox');
        box.innerHTML = '<input id="licIn" type="text" placeholder="الصق كود الترخيص" dir="ltr" style="min-width:260px">' +
          '<button type="button" id="licGo">تحقق</button>';
        document.getElementById('licGo').onclick = function () {
          var _li = document.getElementById('licIn');
          var code = _li ? _li.value : '';
          window.SF_LICENSE.verify(code).then(function (r) {
            if (!r.ok) { alert(r.reason); return; }
            window.SF_LICENSE.save(code, r.payload);
            renderMaterials();
          });
        };
      };
      host.querySelectorAll('[data-basis]').forEach(function (b) {
        b.onclick = function () { window.SF_PRICES.setProjectBasis(b.getAttribute('data-basis')); renderMaterials(); };
      });
      host.querySelectorAll('[data-item-basis]').forEach(function (b) {
        b.onclick = function () { window.SF_PRICES.setItemBasis(b.getAttribute('data-item-basis'), b.getAttribute('data-to')); renderMaterials(); };
      });
      host.querySelectorAll('[data-msave]').forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute('data-msave');
          var v = host.querySelector('[data-mval="' + id + '"]').value;
          var sname = host.querySelector('[data-msrc="' + id + '"]').value;
          var dt = host.querySelector('[data-mdate="' + id + '"]').value;
          var r = window.SF_PRICES.setManual(id, { value: v, source_name: sname, price_date: dt });
          if (r.rejected) alert(r.reason); else renderMaterials();
        };
      });
      host.querySelectorAll('[data-setratio]').forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute('data-setratio');
          var kg = host.querySelector('[data-ratio="' + id + '"]').value;
          window.SF_PRICES.setRatio(id, kg);
          renderMaterials();
        };
      });
    }).catch(function (e) { console.warn('materials', e); });
  }
  window.__SF_CALC = function (lang) {
    var rawCalc = (document.getElementById('calcData') || {}).textContent || '';
    if (!rawCalc || rawCalc.trim().length < 2) return;   // النسخة الأونلاين: البيانات لسه مقفولة
    try { DATA = JSON.parse(rawCalc); } catch (e) { console.warn('calcData', e); return; }
    var seen = {};
    DATA.activities.forEach(function (a) { (a.crew || []).forEach(function (c) { seen[c.code] = 1; }); });
    PROFS = (DATA.professions && Object.keys(DATA.professions).length) || Object.keys(seen).length;
    var sel = $('c_activity');
    LANG = lang === 'en' ? 'en' : 'ar';
    fillActivities();
    matInit();
    sel.onchange = function () {
      ACT = DATA.activities.filter(function (a) { return a.code === sel.value; })[0] || null;
      buildRows();
      render();
    };
    document.querySelectorAll('#c_qty,#c_prod,#c_fixed,#c_markup,#c_margin').forEach(function (i) {
      i.addEventListener('input', render);
    });
    function setBasis(b) {
      BASIS = b;
      document.querySelectorAll('#c_basis button').forEach(function (x) {
        x.classList.toggle('on', x.getAttribute('data-basis') === b);
      });
      render();
    }
    document.querySelectorAll('#c_basis button').forEach(function (x) {
      x.onclick = function () { setBasis(x.getAttribute('data-basis')); };
    });
    $('c_markup').addEventListener('input', function () { if ($('c_markup').value !== '') setBasis('markup'); });
    $('c_margin').addEventListener('input', function () { if ($('c_margin').value !== '') setBasis('margin'); });
    setBasis('markup');
    document.querySelectorAll('.tbl').forEach(function (t) {
      t.addEventListener('input', render);
    });
    $('c_export').onclick = exportCsv;
    $('c_reset').onclick = reset;
    $('calcLangBtn').onclick = function () {
      var next = LANG === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('sf-lang', next); } catch (e) {}
      location.reload();
    };
    initOpType();
    renderMaterials();
    var first = DATA.activities[0];
    if (first) {
      sel.value = first.code;
      ACT = first;
      buildRows();
    }
    applyLang(LANG);
  };
})();
/* المخرجات اللي البرنامج بيولّدها غير المستندات — أي إضافة هنا بتظهر في العدّاد تلقائيًا */
var SF_GEN_ARTIFACTS = ['preview.html', 'result.txt', 'report.json'];
var __SF_MOD = 'safety', __SF_LANG = 'ar';
function __SF_MOUNT_ONE(mod, lang) {
  __SF_MOD = mod; __SF_LANG = lang;
  var id = (mod === 'calc') ? 'tpl-calc' : (mod === 'project' ? ('tpl-project-' + lang) : ('tpl-' + mod + '-' + lang));
  var tpl = document.getElementById(id)
    || document.getElementById('tpl-' + mod + '-ar')     // قوالب محايدة اللغة (التفتيش/المقارنة/السؤال)
    || document.getElementById('tpl-' + mod)
    || document.getElementById('tpl-safety-ar');
  /* الشاشة بتتبني مرة واحدة وتتخزن؛ الرجوع ليها بيلزقها تاني بدل ما يهدمها ويعيد بناءها.
     السبب: innerHTML + init من جديد كان بياخد 327 مللي في تاب إدارة المشروع. */
  var _root = document.getElementById('sfroot');
  var _key = mod + ':' + lang;
  window.__SF_VIEWS = window.__SF_VIEWS || {};
  var _nodes = window.__SF_VIEWS[_key];
  var _reuse = !!(_nodes && _nodes.length) && window.SF_NO_CACHE !== true;
  if (!_reuse) {
    /* أول زيارة: نبني زي الأول بالظبط، وبعدين نحتفظ بالعُقد نفسها — من غير حاوية زيادة
       (الحاوية الزيادة كانت بتكسر قواعد #sfroot > … وتخلي الشاشة أعرض من الشاشة) */
    _root.innerHTML = tpl.innerHTML;
    window.__SF_VIEWS[_key] = Array.prototype.slice.call(_root.childNodes);
  } else {
    while (_root.firstChild) _root.removeChild(_root.firstChild);
    for (var _i = 0; _i < _nodes.length; _i++) _root.appendChild(_nodes[_i]);
  }
  var __reusedView = _reuse;
  if (mod === 'project' || mod === 'calc' || mod === 'inspect' || mod === 'ask' || mod === 'compare' || mod === 'expiry') {
    var b0 = document.getElementById('boot');
    if (b0) { b0.classList.add('gone'); setTimeout(function () { if (b0 && b0.parentNode) b0.parentNode.removeChild(b0); }, 500); }
  }
  document.documentElement.lang = lang;
  // شريط المعاينة عنصر واحد مشترك — نصوصه بتتغير مع اللغة
  (function () {
    var t = document.getElementById('ovTitle'), c = document.getElementById('overlayClose');
    var f = document.getElementById('pvField'), q = document.getElementById('pvQ');
    if (t) t.textContent = (lang === 'en') ? 'Preview the index and documents' : 'معاينة الفهرس والمستندات';
    if (c) c.textContent = (lang === 'en') ? 'Close' : 'إغلاق';
    if (f) f.setAttribute('aria-label', (lang === 'en') ? 'Filter by field' : 'فلتر الحقل');
    if (q) q.placeholder = (lang === 'en') ? 'Search name or code' : 'بحث بالاسم أو الكود';
    var lb = document.getElementById('langBtn');
  if (lb) { lb.onclick = function () { __sfSetLang(lang === 'en' ? 'ar' : 'en'); };
    lb.title = (lang === 'en') ? 'Switch to Arabic' : 'التبديل للإنجليزية'; }
  /* زرار اللغة في الشريط العلوي — موجود في كل الشاشات، مش في شاشة ملف السلامة بس */
  var lbt = document.getElementById('langBtnTop');
  if (lbt) {
    lbt.textContent = (lang === 'en') ? 'ع' : 'EN';
    lbt.title = (lang === 'en') ? 'Switch to Arabic' : 'التبديل للإنجليزية';
    lbt.setAttribute('aria-label', (lang === 'en') ? 'Switch to Arabic' : 'Switch to English');
    lbt.onclick = function () { __sfSetLang(lang === 'en' ? 'ar' : 'en'); };
  }
  document.querySelectorAll('.ab-tabs button').forEach(function (b) {
      b.querySelectorAll('.ab-ar').forEach(function (s) { s.style.display = (lang === 'en') ? 'none' : ''; });
      b.querySelectorAll('.ab-en').forEach(function (s) { s.style.display = (lang === 'en') ? '' : 'none'; });
    });
  })();
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  var m = document.querySelector('meta[name="sf-title-' + lang + '"]');
  if (m) document.title = m.getAttribute('content');
  document.querySelectorAll('.ab-tabs button').forEach(function (b) {
    b.classList.toggle('on', b.getAttribute('data-mod') === mod);
  });
  document.querySelectorAll('header.topbar').forEach(function (h) {
    h.style.display = (mod === 'safety' || h.classList.contains('calc-top')) ? '' : 'none';
  });
  var pb = document.getElementById('sfPwaBar');
  if (pb) pb.style.display = (mod === 'safety') ? '' : 'none';
  try { localStorage.setItem('sf-mod', mod); } catch (e) {}
  window.__sfBooted = false;   // كل تركيب جديد لازم يقلع من جديد (التبديل بين التابين)
  if (window.SF_PWA_RELANG) { try { window.SF_PWA_RELANG(); } catch (e) {} }
  if (!__reusedView) {
    if (mod === 'calc') { window.__SF_CALC(lang); if (window.SF_PRICING_UI && SF_PRICING_UI.paint) SF_PRICING_UI.paint(); }
    else if (mod === 'project') { var PU = (lang === 'en' && window.__SF_PM_UI_EN) ? window.__SF_PM_UI_EN : window.__SF_PM_UI; if (PU) PU(lang); }
    else if (mod === 'inspect') { var IN = (lang === 'en' && window.SF_INSPECT_EN) ? window.SF_INSPECT_EN : window.SF_INSPECT; if (IN) IN.init(lang); }
    else if (mod === 'ask') { if (window.SF_ASK) window.SF_ASK.init(lang); }
    else if (mod === 'compare') { if (window.SF_DIFF) window.SF_DIFF.init(lang); }
    else if (mod === 'expiry') { if (window.SF_EXPIRY) window.SF_EXPIRY.init(lang); }
    else { __SF_UI[lang](); }
    if (mod === 'safety') setTimeout(function () { if (window.__sfProjectUI) window.__sfProjectUI(); }, 120);
    if (mod === 'safety') setTimeout(function () { if (window.__sfPaintPkgLabels) window.__sfPaintPkgLabels(); }, 260);
    if (mod === 'calc') {
      /* التاب بيبني فورم الحاسبة بعد شوية — نستنى لحد ما #c_margin يظهر بدل ميعاد ثابت */
      var _ct = 0;
      (function _calcGo() {
        if (document.getElementById('c_margin')) { if (window.__sfCalcIndicators) window.__sfCalcIndicators(); return; }
        if (++_ct < 20) setTimeout(_calcGo, 250);
      })();
    }
  } else {
    /* رجوع لشاشة موجودة: تحديث رخيص بس (أسعار/مؤشرات) — مفيش إعادة بناء */
    if (mod === 'calc') { if (window.SF_PRICING_UI && SF_PRICING_UI.paint) SF_PRICING_UI.paint(); if (window.__sfCalcIndicators) window.__sfCalcIndicators(); }
    if (mod === 'expiry' && window.SF_EXPIRY && SF_EXPIRY.refresh) SF_EXPIRY.refresh(lang);
    if (mod === 'safety') { try { if (window.__sfProjectUI) window.__sfProjectUI(); } catch (e) {} }
    if (mod === 'safety' && window.__sfPaintPkgLabels) try { window.__sfPaintPkgLabels(); } catch (e) {}
  }
}
/* مكتبة الـPDF: التحميل والفك مشتركين بين اللغتين — قبل كده مسار الإنجليزي مكانش
   بيبعت الـpdfs خالص، فالتصدير الإنجليزي كان بيطلع Word بس وصفر PDF في صمت. */
function __sfPdfsMap() {
  return fetch('data/pdfs.b64').then(function (r) {
    if (!r.ok) throw new Error('pdfs ' + r.status);
    return r.text();
  }).then(function (t) {
    var bin = atob(t.replace(/\s+/g, '')), u8 = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return SFEngine.unzip(u8);
  }).then(function (list) {
    var m = new Map();
    list.forEach(function (e) { if (/\.pdf$/i.test(e.name)) m.set(e.name, e.data); });
    window.SF_PDF_UNAVAILABLE = false;
    return m;
  }).catch(function () { window.SF_PDF_UNAVAILABLE = true; return new Map(); });
}
var __SF_EN_OK = ['safety', 'calc', 'ask', 'compare', 'inspect', 'expiry', 'project'];
function __sfMount(mod, lang) {
  if (lang === 'en' && __SF_EN_OK.indexOf(mod) < 0) mod = 'safety';   // شاشة مش مترجمة بالكامل متتفتحش مكسورة
  __SF_MOUNT_ONE(mod, lang);
  document.querySelectorAll('.ab-tabs button').forEach(function (b) {
    var m = b.getAttribute('data-mod');
    b.style.display = (lang === 'en' && __SF_EN_OK.indexOf(m) < 0) ? 'none' : '';
  });
}
function __sfSetLang(lang) {
  try { localStorage.setItem('sf-lang', lang); } catch (e) {}
  location.reload();
}
window.__sfSetLang = __sfSetLang;
(function () {
  var lang = 'ar', mod = 'safety';
  try {
    lang = localStorage.getItem('sf-lang') || 'ar';
    mod = localStorage.getItem('sf-mod') || 'safety';
  } catch (e) {}
  if (lang !== 'en') lang = 'ar';
  if (['calc','project','inspect','ask','compare','expiry'].indexOf(mod) < 0) mod = 'safety';
  document.querySelectorAll('.ab-tabs button').forEach(function (b) {
    b.onclick = function () { __sfMount(b.getAttribute('data-mod'), __SF_LANG); };
  });
  __sfMount(mod, lang);
  /* رابط عميق: #doc=CODE&s=sN — يفتح المستند على البند */
  (function () {
    var h = String(location.hash || '');
    if (h.indexOf('doc=') < 0) return;
    var m = /doc=([^&]+)/.exec(h), sec = /s=([A-Za-z0-9]+)/.exec(h);
    if (!m) return;
    setTimeout(function () {
      __sfMount('inspect', lang);
      setTimeout(function () {
        if (window.SF_INSPECT && window.SF_INSPECT.openAt) window.SF_INSPECT.openAt(decodeURIComponent(m[1]), sec ? sec[1] : null);
      }, 240);
    }, 220);
  })();
})();


/* ---------- مؤشرات لونية في تاب الحاسبة (هامش · سعر مقابل السوق · انحراف التكلفة) ---------- */
function __sfCalcIndicators() {
  var host = document.getElementById('c_margin');
  if (!host || !window.SF_IND) return;
  var panel = document.getElementById('indPanel');
  if (!panel || !panel.isConnected) {
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'indPanel';
      panel.style.cssText = 'margin:10px 0;padding:10px 12px;border:1px solid #E3DAC8;border-radius:12px;background:#FBF8F1';
    }
    /* التاب بيتبني من جديد في كل دخول، فالمرساة ممكن ماتكونش موجودة — لازم مكان بديل مضمون */
    var anchor = document.querySelector('.res, #res, .results');
    var box = (anchor && anchor.parentNode) || document.getElementById('sfroot') || host.parentNode || document.body;
    if (box) {
      if (anchor && anchor.parentNode === box) box.insertBefore(panel, anchor);
      else box.appendChild(panel);
    }
  }
  function opType() {
    var sel = document.querySelector('[data-op], #c_op, select[name="op"]');
    if (!sel) return 'construction';
    var v = sel.value || '';
    if (['construction', 'finishing', 'maintenance', 'supply_only'].indexOf(v) >= 0) return v;
    var opt = sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex] : null;
    var t = opt ? (opt.textContent || '') : '';
    if (/تشطيب/.test(t)) return 'finishing';
    if (/صيانة/.test(t)) return 'maintenance';
    if (/توريد/.test(t)) return 'supply_only';
    return 'construction';
  }
  function paint() {
    /* التاب ممكن يكون اتفكّ والـDOM اتغيّر — الحراسة هنا وفي المستمع وفي الـsetTimeout */
    var _el = document.getElementById('c_margin');
    if (!_el || !panel || !panel.isConnected) return;
    var m = parseFloat(_el.value);
    var op = opType();
    var marginRes = window.SF_IND.margin(isNaN(m) ? null : m, op);
    var devRes = { level: null, text: 'مفيش مقارنة', why: 'مفيش بند خامات محدد.' };
    try {
      var e = window.SF_PRICES && window.SF_PRICES.effective ? window.SF_PRICES.effective('EG', 'rebar_12mm') : null;
      if (e && e.market && e.market.min != null && e.market.max != null) {
        var avg = (e.market.min + e.market.max) / 2;
        var chosen = (e.chosen && e.chosen.value) || e.benchmark;
        devRes = window.SF_IND.priceDeviation(chosen, avg);
      }
    } catch (err) {}
    var costRes = window.SF_IND.costDeviation(null, null);
    /* المؤشرات بالعربي والإنجليزي: نفس الحدود ونفس الألوان، والنص بيتغيّر بس */
    var _enI = !!(window.SF_EN && window.SF_EN());
    var _chip = function (r) {
      if (!_enI) return window.SF_IND.chip(r);
      if (!r || !r.level) return '<span class="ind ind-none" title="' + ((r && r.why) || '') + '">—</span>';
      var icon = r.level === 'green' ? '●' : (r.level === 'amber' ? '▲' : '▼');
      var txt = r.level === 'green' ? 'Safe' : (r.level === 'amber' ? 'Near the limit' : 'Below the limit');
      return '<span class="ind ind-' + r.level + '" title="' + (r.why || '') + '"><b>' + icon + '</b> ' + txt + '</span>';
    };
    panel.innerHTML = '<div style="font-size:11px;color:#41556b;margin-bottom:6px;font-weight:600">' + (_enI ? 'Quick indicators' : 'مؤشرات سريعة') + '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<span style="font-size:10.5px;color:#64758A">' + (_enI ? 'Margin:' : 'الهامش:') + '</span>' + _chip(marginRes) +
      '<span style="font-size:10.5px;color:#64758A">' + (_enI ? 'Price vs market:' : 'السعر مقابل السوق:') + '</span>' + _chip(devRes) +
      '<span style="font-size:10.5px;color:#64758A">' + (_enI ? 'Cost variance:' : 'انحراف التكلفة:') + '</span>' + _chip(costRes) +
      '</div><div class="ind-legend">' + (_enI ? '● Safe · ▲ Near the limit · ▼ Below the limit or far · Limits derived from the price-base policy' : '● آمن · ▲ قريب من الحد · ▼ تحت الحد أو بعيد · الحدود مشتقة من سياسة قاعدة الأسعار') + '</div>';
  }
  document.getElementById('c_margin').addEventListener('input', paint);
  /* مستمع واحد على مستوى الصفحة: يتشال قبل ما نضيف واحد جديد، وبيشيل نفسه أول ما التاب يختفي.
     قبله كان بيتراكم مع كل دخول للتاب، ويفضل شغال بعد ما #c_margin يتشال. */
  if (window.__sfCalcChangeHandler) {
    document.removeEventListener('change', window.__sfCalcChangeHandler);
    window.__sfCalcChangeHandler = null;
  }
  var _onChange = function (e) {
    if (!document.getElementById('c_margin')) {
      document.removeEventListener('change', _onChange);
      if (window.__sfCalcChangeHandler === _onChange) window.__sfCalcChangeHandler = null;
      return;
    }
    if (e.target && e.target.matches && e.target.matches('[data-op],#c_op')) paint();
  };
  window.__sfCalcChangeHandler = _onChange;
  document.addEventListener('change', _onChange);
  setTimeout(function () { if (document.getElementById('c_margin')) paint(); }, 400);
}

/* ---------- الدفعة ١: ملف الشركة + درجة الجاهزية + حزمة المشروع ---------- */
function __sfProjectUI() {
  var $ = function (id) { return document.getElementById(id); };
  if (!$('btnPkg') && !$('btnCompany')) return;

  function requiredCodes() {
    try { return (window.__sfScopeApi && window.__sfScopeApi.requiredCodes()) || []; } catch (e) { return []; }
  }
  function rowsNow() {
    try { return (window.__sfScopeApi && window.__sfScopeApi.rows()) || null; } catch (e) { return null; }
  }
  function fmtN(n) { return (window.__sfScopeApi && window.__sfScopeApi.fmt) ? window.__sfScopeApi.fmt(n) : String(n); }
  function paintReady() {
    var box = $('readyBox'); if (!box) return;
    var req = requiredCodes();
    if (!window.SF_PROJ || !window.SF_PROJ.readiness) { box.hidden = true; return; }
    var r = window.SF_PROJ.readiness(req, rowsNow());
    box.hidden = false;
    /* النص بيتكتب في JS مش في القالب — فلازم يتبع اللغة، مش يفضل عربي في الواجهة الإنجليزية */
    var _en = !!(window.SF_EN && window.SF_EN());
    if (!r.total) { box.innerHTML = _en ? 'No document list for this activity — <b>readiness is not available</b>.'
                                        : 'مفيش قايمة مستندات للنشاط ده — <b>الجاهزية مش متاحة</b>.'; return; }
    var miss = r.known
      ? (r.missing.length
        ? '<div class="miss">' + (_en ? 'Missing ' : 'ناقص ') + fmtN(r.missing.length) + (_en ? ' document(s): ' : ' مستند: ') +
          r.missing.slice(0, 6).join(_en ? ', ' : '، ') + (r.missing.length > 6 ? ' …' : '') + '</div>'
        : '<div class="miss" style="background:#E4F2E7;color:#22683A">' + (_en ? 'Every required document is generated with its fields.' : 'كل المطلوب اتولد بخاناته.') + '</div>')
      : '';
    box.innerHTML = (_en ? 'Readiness: ' : 'درجة الجاهزية: ') + '<b>' + (r.known ? r.pct + '%' : '—') + '</b>' +
      '<div class="ready-bar"><i style="width:' + (r.known ? r.pct : 0) + '%"></i></div>' +
      '<div style="margin-top:6px">' + (r.known
        ? (_en ? (r.done + ' of ' + r.total + ' documents have fields · out of ' + (r.required || r.total) + ' required')
               : (r.done + ' من ' + r.total + ' مستند فيه خانات · من أصل ' + (r.required || r.total) + ' مستند مطلوب'))
        : (_en ? (r.total + ' documents required for your activity — counted after you enter the project details')
               : (r.total + ' مستندات مطلوبة لنشاطك — بتتحسب بعد إدخال بيانات المشروع'))) + '</div>' + miss;
  }
  // نسخة مصغّرة من الجاهزية جوه شاشة النتيجة (لأن فورم المشروع بيتخفي بعد التوليد)
  function paintReadyMini() {
    var host = document.getElementById('dash') || document.querySelector('.dash');
    if (!host) return;
    var mini = document.getElementById('readyMini');
    if (!mini) {
      mini = document.createElement('div');
      mini.id = 'readyMini';
      mini.style.cssText = 'margin:8px 0 0;font-size:11.5px;color:#28425C';
      host.parentNode.insertBefore(mini, host.nextSibling);
    }
    mini.innerHTML = document.getElementById('readyBox') ? document.getElementById('readyBox').innerHTML : '';
  }
  var _paint = paintReady;
  window.__sfPaintReady = function () { _paint(); paintReadyMini(); };
  /* على النسخة التجريبية: زرار بيصدّر العينة كلها، وسطر بيربط العينة بالمنتج الكامل */
  function paintPkgLabels() {
    var ac = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var n = ac ? Object.keys(ac).length : 0;
    var partial = !!(n && window.__sfLibSize && n < window.__sfLibSize);
    var en = (window.__SF_LANG === 'en');
    var btn = $('btnPkg');
    if (btn) btn.textContent = partial
      ? (en ? ('Export the trial set (' + n + ')') : ('صدّر النسخة التجريبية (' + n + ')'))
      : (en ? 'Export my project package (required only)' : 'صدّر حزمة مشروعي (المطلوبة بس)');
    var line = $('demoLine');
    if (line) {
      var _s = window.SF_ARCHIVE_STATS || {};
      var _d = _s.docs || 0, _f = _s.folders || 0;
      line.hidden = !partial;
      if (partial) line.textContent = en
        ? ('Trial copy: ' + n + ' documents, watermarked. The full program: ' + _d + ' documents across ' + _f + ' folders.')
        : ('النسخة التجريبية: ' + n + ' مستندًا بعلامة مائية. البرنامج الكامل: ' + _d + ' مستندًا في ' + _f + ' مجلدًا.');
    }
  }
  window.__sfPaintPkgLabels = paintPkgLabels;
  try { paintPkgLabels(); } catch (e) {}
  if ($('btnPkg')) $('btnPkg').onclick = function () {
    var req = requiredCodes();
    if (!req.length) { alert('مفيش قايمة مستندات للنشاط اللي مختاره.'); return; }
    /* تحقق قبل التصدير: حزمة ناقصة ماتتصدّرش */
    var g = (window.SF_INSPECT && window.SF_INSPECT.gate) ? window.SF_INSPECT.gate() : null;
    /* أرشيف جزئي (نسخة تجريبية): البوابة بتنبّه بس وماتمنعش — الزائر لازم يجرّب التصدير */
    var _ac2 = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _partial = !!(_ac2 && window.__sfLibSize && Object.keys(_ac2).length < window.__sfLibSize);
    if (g && !g.ok && !_partial) {
      var miss = g.missing.length, un = g.unassessed.length;
      var sample = (g.missing.concat(g.unassessed)).slice(0, 8).join(' · ');
      var box = document.createElement('div');
      box.style.cssText = 'position:fixed;inset:0;z-index:140;background:rgba(6,15,26,.72);display:flex;align-items:center;justify-content:center;padding:16px';
      box.innerHTML = '<div style="background:#fff;border-radius:16px;max-width:460px;width:100%;padding:18px;direction:rtl">' +
        '<h3 style="margin:0 0 8px;font-size:15px;color:#8E2F22">مش هينفع تصدّر حزمة ناقصة</h3>' +
        '<div style="font-size:11.5px;color:#41556b;line-height:1.9">' +
        'الحزمة فيها <b>' + miss + '</b> مستند متسجّل «ناقص» و<b>' + un + '</b> مستند لسه مااتفتش من ' + g.total + '. ' +
        'التصدير بيقف لحد ما كل مستند يكون «موجود» أو «مش مطلوب» بسبب مكتوب.<br><br>' +
        'أول النواقص: <span style="font-family:monospace;direction:ltr">' + sample + '</span></div>' +
        '<div style="display:flex;gap:8px;margin-top:14px">' +
        '<button type="button" id="gateGo" style="flex:1;height:40px;border:0;border-radius:10px;background:#0F2B45;color:#F3E8CE;font-family:inherit;font-weight:700;cursor:pointer">افتح وضع التفتيش</button>' +
        '<button type="button" id="gateNo" style="height:40px;padding:0 16px;border:1px solid #DCD3C0;border-radius:10px;background:#fff;font-family:inherit;cursor:pointer">إغلاق</button></div></div>';
      document.body.appendChild(box);
      box.querySelector('#gateNo').onclick = function () { box.remove(); };
      box.querySelector('#gateGo').onclick = function () { box.remove(); window.__sfMount('inspect', window.__SF_LANG || 'ar'); };
      return;
    }
    /* الديمو: الأرشيف اللي فيه كله بيتصدّر — الفلترة بالنشاط والحجم مالهاش معنى في نسخة عرض من ١٢ مستند */
    if (_partial && _ac2) req = Object.keys(_ac2);
    if (!confirm('هيتصدّر ' + req.length + ' مستند' + (_partial ? ' (كل مستندات النسخة التجريبية)' : ' بس (المطلوبة لنشاطك)') + '. تكمل؟')) return;
    window.SF_ONLY_CODES = req;
    var run = $('btnRun');
    if (!run) { window.SF_ONLY_CODES = null; return; }
    run.click();
    var t = setInterval(function () {
      if (!run.disabled) { clearInterval(t); window.SF_ONLY_CODES = null; paintReady(); }
    }, 900);
  };
  if ($('btnCompany') && window.SF_PROJ && window.SF_PROJ.company) $('btnCompany').onclick = function () {
    var c = window.SF_PROJ.company();
    var labels = { company: 'اسم الشركة', address: 'العنوان', ceo: 'المدير العام', safety_manager: 'مدير السلامة', safety_officer: 'مسؤول السلامة', project_manager: 'مدير المشروع', quality_manager: 'مدير الجودة', client: 'العميل الافتراضي', site: 'الموقع الافتراضي', insurance_no: 'رقم التأمين', permit_no: 'رقم التصريح' };
    var html = '<div id="coModal" style="position:fixed;inset:0;z-index:120;background:rgba(6,15,26,.72);display:flex;align-items:center;justify-content:center;padding:16px">' +
      '<div style="background:#fff;border-radius:16px;max-width:520px;width:100%;padding:18px;max-height:86vh;overflow:auto;direction:rtl">' +
      '<h3 style="margin:0 0 4px;font-size:15px;color:#0B3A5B">ملف الشركة</h3>' +
      '<p style="margin:0 0 12px;font-size:11.5px;color:#64758A">تُدخل مرة واحدة، وكل مشروع جديد بياخدها أوتوماتيك.</p>';
    window.SF_PROJ.COMPANY_KEYS.forEach(function (k) {
      html += '<label style="display:block;font-size:11.5px;margin-bottom:8px;color:#41556b">' + (labels[k] || k) +
        '<input data-co="' + k + '" value="' + String(c[k] || '').replace(/"/g, '&quot;') + '" style="width:100%;height:34px;border:1px solid #E3DAC8;border-radius:8px;padding:0 8px;font-family:inherit;font-size:12px;margin-top:3px"></label>';
    });
    html += '<div style="display:flex;gap:8px;margin-top:10px"><button type="button" id="coSave" style="flex:1;height:38px;border:0;border-radius:10px;background:#0F2B45;color:#F3E8CE;font-family:inherit;font-weight:700;cursor:pointer">احفظ</button>' +
      '<button type="button" id="coClose" style="height:38px;padding:0 14px;border:1px solid #E3DAC8;border-radius:10px;background:#fff;font-family:inherit;cursor:pointer">إلغاء</button></div></div></div>';
    var host = document.createElement('div'); host.innerHTML = html; document.body.appendChild(host);
    var close = function () { host.remove(); };
    host.querySelector('#coClose').onclick = close;
    host.querySelector('#coSave').onclick = function () {
      var obj = {};
      host.querySelectorAll('[data-co]').forEach(function (i) { obj[i.getAttribute('data-co')] = i.value; });
      var r = window.SF_PROJ.saveCompany(obj);
      // يطبّق على الفورم الحالي فورًا
      Object.keys(obj).forEach(function (k) {
        var el = (window.__sfScopeApi && window.__sfScopeApi.fieldEl(k)) || document.getElementById('f_' + k);
        if (el && !el.value) { el.value = obj[k]; el.dispatchEvent(new Event('input', { bubbles: true })); }
      });
      close();
      alert('اتحفظ ' + r.saved + ' خانة في ملف الشركة، وهتتعبّى أوتوماتيك في كل مشروع جديد.');
    };
  };
  // تعبئة أوتوماتيك من ملف الشركة لو الفورم فاضي
  var co = (window.SF_PROJ && window.SF_PROJ.company) ? window.SF_PROJ.company() : {};
  Object.keys(co).forEach(function (k) {
    if (k === 'saved_at') return;
    var el = (window.__sfScopeApi && window.__sfScopeApi.fieldEl(k)) || document.getElementById('f_' + k);
    if (el && !el.value && co[k]) el.value = co[k];
  });
  paintReady();
}

;
/* ==== js/pwa.js ==== */
/* PWA: تسجيل الـservice worker، شريط الجهاز/النسخة الاحتياطية، التحديث، وتنبيه قاعدة الأسعار القديمة */
(function (root) {
  'use strict';
  var BUILD = root.SF_BUILD || 'dev';
  var STALE_DAYS = 30;
  var doc = document;
  var bar = null, rows = {};

  function el(tag, cls, txt) { var e = doc.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function btn(txt, fn, cls) { var b = el('button', 'sfpb-btn' + (cls ? ' ' + cls : ''), txt); b.type = 'button'; b.onclick = fn; return b; }

  function ensureBar() {
    if (bar) return bar;
    bar = el('div'); bar.id = 'sfPwaBar';
    var body = doc.body || doc.documentElement;
    body.insertBefore(bar, body.firstChild);
    return bar;
  }
  function row(name, cls) {
    if (rows[name]) return rows[name];
    var r = el('div', 'sfpb-row' + (cls ? ' ' + cls : ''));
    ensureBar().appendChild(r);
    rows[name] = r;
    return r;
  }
  function hide(name) { if (rows[name]) { rows[name].remove(); delete rows[name]; } }

  /* إعادة بناء الشريط باللغة الحالية — الشريط بيتبني مرة واحدة وقت الإقلاع قبل ما اللغة تتطبق */
  root.SF_PWA_RELANG = function () {
    try { hide('data'); dataRow(); } catch (e) {}
  };

  /* ---------- شريط الجهاز + النسخة الاحتياطية ---------- */
  function dataRow() {
    var r = row('data');
    r.appendChild(el('span', 'sfpb-txt', (window.SF_T2 ? SF_T2('بياناتك على الجهاز ده — اعمل نسخة احتياطية قبل ما تغيّر جهاز.', 'Your data lives on this device — take a backup before you change devices.') : 'بياناتك على الجهاز ده — اعمل نسخة احتياطية قبل ما تغيّر جهاز.')));
    r.appendChild(btn((window.SF_T2 ? SF_T2('نسخة احتياطية', 'Backup') : 'نسخة احتياطية'), function () {
      var res = root.SF_BACKUP.exportFile('manual');
      r.querySelector('.sfpb-note') && r.querySelector('.sfpb-note').remove();
      var n = el('span', 'sfpb-note ok', (window.SF_T2 ? SF_T2('نزل ملف: ', 'Downloaded: ') : 'نزل ملف: ') + res.file + ' (' + res.keys + (window.SF_T2 ? SF_T2(' مفتاح)', ' keys)') : ' مفتاح)'));
      r.appendChild(n);
    }));
    var fileIn = el('input'); fileIn.type = 'file'; fileIn.accept = '.json,application/json'; fileIn.style.display = 'none';
    fileIn.onchange = function () {
      var f = fileIn.files && fileIn.files[0]; if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        var p = root.SF_BACKUP.parse(String(fr.result || ''));
        if (!p.ok) { alert(p.reason); fileIn.value = ''; return; }
        var keys = Object.keys(p.data.keys).length;
        var when = (p.data.created_at || '').slice(0, 16).replace('T', ' ');
        var _q = window.SF_T2 ? SF_T2('استيراد نسخة احتياطية فيها ' + keys + ' مفتاح (اتعملت ' + when + ').\nهيتم استبدال البيانات الحالية على الجهاز.',
          'Import a backup with ' + keys + ' keys (created ' + when + ').\nThis replaces the data on this device.') : 'Import backup';
        if (!confirm(_q)) { fileIn.value = ''; return; }
        var n = root.SF_BACKUP.restore(p.data, 'replace');
        alert((window.SF_T2 ? SF_T2('تم استيراد ', 'Imported ') : 'تم استيراد ') + n + (window.SF_T2 ? SF_T2(' مفتاح. هيعيد التحميل.', ' keys. The page will reload.') : ' مفتاح. هيعيد التحميل.'));
        location.reload();
      };
      fr.readAsText(f);
    };
    r.appendChild(fileIn);
    r.appendChild(btn((window.SF_T2 ? SF_T2('استيراد', 'Import') : 'استيراد'), function () { fileIn.click(); }, 'ghost'));
    if (!root.SF_BACKUP.hasData()) {
      var m = el('div', 'sfpb-row sub');
      m.appendChild(el('span', 'sfpb-txt', (window.SF_T2 ? SF_T2('مفيش بيانات مشاريع على الجهاز ده. لو كنت بتستخدم نسخة الإكستنشن، صدّر منها بـ«نسخة احتياطية» واستورد الملف هنا.', 'No project data on this device. If you use the extension, export a backup there and import the file here.') : 'مفيش بيانات مشاريع على الجهاز ده. لو كنت بتستخدم نسخة الإكستنشن، صدّر منها بـ«نسخة احتياطية» واستورد الملف هنا.')));
      ensureBar().appendChild(m);
      rows.migrate = m;
    }
  }

  /* ---------- تنبيه قاعدة الأسعار القديمة ---------- */
  function staleness() {
    var rel = root.SF_PRICES && root.SF_PRICES.releaseInfo ? root.SF_PRICES.releaseInfo() : null;
    if (!rel || !rel.newest_price_date) return;
    var d = new Date(rel.newest_price_date + 'T00:00:00');
    var days = Math.floor((Date.now() - d.getTime()) / 86400000);
    if (days <= STALE_DAYS) return;
    var r = row('stale');
    r.appendChild(el('span', 'sfpb-txt warn',
      'قاعدة الأسعار من إصدار ' + rel.release + ' — أحدث سعر فيها بتاريخ ' + rel.newest_price_date + ' (أقدم من ' + STALE_DAYS + ' يوم). ' +
      'الأسعار دي مش أسعار النهارده؛ عدّلها من لوحة الأسعار أو استنى الإصدار الجديد.'));
  }

  /* ---------- التحديث ---------- */
  var reg = null;
  function checkUpdate() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    fetch('version.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
      if (!v || !v.build) return;
      if (String(v.build) !== String(BUILD)) showUpdate(v);
    }).catch(function () {});
  }
  function showUpdate(v) {
    hide('update');
    var r = row('update', 'upd');
    r.appendChild(el('span', 'sfpb-txt', 'فيه تحديث جديد (' + v.build + ').'));
    r.appendChild(btn('تحديث', function () {
      // النسخة الاحتياطية إجبارية قبل التفعيل
      var res = root.SF_BACKUP.exportFile('before-update');
      r.innerHTML = '';
      r.appendChild(el('span', 'sfpb-txt', 'نزّل ملف النسخة الاحتياطية: ' + res.file + ' (' + res.keys + ' مفتاح).'));
      var lab = el('label', 'sfpb-chk');
      var cb = el('input'); cb.type = 'checkbox';
      lab.appendChild(cb); lab.appendChild(el('span', null, 'الملف اتنزّل عندي'));
      r.appendChild(lab);
      var go = btn('فعّل التحديث', function () {
        go.disabled = true;
        if (reg && reg.waiting) { reg.waiting.postMessage({ type: 'SKIP_WAITING' }); }
        else { location.reload(); }
      });
      go.disabled = true;
      cb.onchange = function () { go.disabled = !cb.checked; };
      r.appendChild(go);
    }));
  }
  /* الموقع العام مالوش بيانات محلية → يتحدّث لوحده. نسخة العميل فيها بيانات → تسأل الأول */
  function hasLocalData() {
    try {
      var ks = Object.keys(localStorage);
      for (var i = 0; i < ks.length; i++) {
        if (/^sf-(proj|data|fields|state|vals|input)/.test(ks[i])) return true;
      }
    } catch (e) {}
    return false;
  }
  function registerSw() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register('sw.js', { scope: './' }).then(function (r) {
      reg = r;
      if (r.waiting) { if (hasLocalData()) showUpdate({ build: 'جديد' }); else r.waiting.postMessage({ type: 'SKIP_WAITING' }); }
      r.addEventListener('updatefound', function () {
        var nw = r.installing;
        if (!nw) return;
        nw.addEventListener('statechange', function () {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            if (hasLocalData()) showUpdate({ build: 'جديد' });
            else nw.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      });
    }).catch(function (e) { console.warn('SW', e && e.message); });
    var reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloaded) return; reloaded = true; location.reload();
    });
  }

  function init() {
    dataRow();
    var tries = 0;
    (function waitPrices() {
      if (root.SF_PRICES && root.SF_PRICES.releaseInfo && root.SF_PRICES.releaseInfo()) { staleness(); return; }
      if (++tries > 40) return;
      setTimeout(waitPrices, 250);
    })();
    registerSw();
    setTimeout(checkUpdate, 1500);
    setInterval(checkUpdate, 30 * 60 * 1000);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})(typeof window !== 'undefined' ? window : this);
