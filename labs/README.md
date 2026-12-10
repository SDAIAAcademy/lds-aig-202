# تنظيمات الذكاء الاصطناعي ومعاييره في التطبيق العملي: المختبرات

خمسة مختبرات لمقرر أكاديمية سدايا **LDS-AIG-202**، وملفات المشروع الختامي والقراءة التحضيرية والمهمة المتعقَّبة بعد المقرر. المختبرات صفحات إرشادية بالعربية وملفات جداول: الهدف، والملفات، وخطوات بدقائقها، وأسئلة تحقق، وتمرين إضافي ✱، وملاحظات للمدرب. لا كود يكتبه المشارك.

كل المختبرات في جهة واحدة اصطناعية: **شركة نَباهة للتقنية**. النصوص النظامية والمعايير حقيقية، يقرؤها المشارك في مصادرها الرسمية، ولا نسخة منها في هذه الملفات؛ والاقتباسات الحرفية القليلة من مصادر تجيز إعادة الاستخدام (EUR-Lex، وNIST، وقانون مدينة نيويورك المحلي) مع ذكر المصدر.

## ما يحتاجه المشارك

- متصفح، وبرنامج جداول يفتح ملفات CSV (الملفات بترميز UTF-8 مع BOM لتظهر العربية في Excel).
- اتصال بالإنترنت لقراءة النصوص في مواقعها الرسمية.
- مساعد تعتمده جهتك، وهو اختياري: في المختبر 1.2 مسودة مكتوبة باسم المساعد الافتراضي «حَصيف» تقوم مقامه، وليست تشغيلًا لنموذج. لا يُنزَّل أي نموذج على الجهاز.
- المختبر 1.1 والقراءة الأولى في المختبر 1.2 **دون أي ذكاء اصطناعي**.

## نقطة البداية والحل

كل مختبر يبدأ من ملفات جاهزة ولا يعتمد على مخرج مختبر قبله.

| المختبر | الصفحة | يبدأ من | الحل المرجعي |
|---|---|---|---|
| 1.1 | `D1_1_legal_force.html` | `files/extracts.html`، `files/force_sheet.csv` | `solutions/reference/force_key.csv` |
| 1.2 | `D1_2_obligations_register.html` | `files/intiqa_card.html`، `files/sources_guide.html`، `files/register_template.csv`، `files/haseef_register_draft.csv` | `solutions/reference/register_reference.csv`، `haseef_faults.csv` |
| 1.3 | `D1_3_applicability.html` | `files/company_profile.html`، `files/applicability_template.csv` | `solutions/reference/applicability_reference.csv` |
| 2.1 | `D2_1_crosswalk.html` | `files/reference_register.csv`، `files/controls_catalogue.html`، `files/crosswalk_template.csv` | `solutions/reference/crosswalk_reference.csv` |
| 2.2 | `D2_2_horizon_log.html` | `files/pending_list.html`، `files/horizon_log_template.csv` | `solutions/reference/horizon_log_reference.csv` |
| المشروع الختامي | شرائح `slides/capstone.html` | `files/capstone/expansion_plan.html`، `map_template.html`، `gap_list_template.csv`، `files/reference_register.csv` | `solutions/answer_key.md` |

والقراءة التحضيرية في `files/prereading.html`، والمهمة المتعقَّبة بعد المقرر في `files/post_course_task.html`.

## تشغيل الحلول

```bash
node labs/solutions/check.mjs            # كل المختبرات والمشروع الختامي
node labs/solutions/check.mjs 1.3 2.1    # بعضها
```

يحتاج Node.js 20 أو أحدث فقط، بلا اعتماديات ولا اتصال. يطبع لكل مختبر ما أعاد حسابه و`PASS`، ولا يكتب شيئًا على القرص ولا يتصل بأي نموذج.

**ما يُشغَّل فعلًا:** توزيع مفتاح 1.1 على الفئات واحتمال النجاح بالتخمين (بصيغة ذات الحدين؛ والمحاكاة بمليوني ورقة تُظهر ندرته فقط، فهي أصغر من أن تقدّر احتمالًا بهذا الصغر)؛ مقارنة مسودة «حَصيف» بالسجل المرجعي صفًا صفًا في 1.2 حتى تظهر الأخطاء المزروعة وحدها؛ قواعد مستقلة للنطاق الإقليمي والدور وفئة المخاطر تعيد جدول 1.3؛ تغطية جدول المقابلة والفجوات في 2.1؛ قواعد سجل الرصد في 2.2؛ مصفوفة الإطار الوطني لإدارة المخاطر.

**ما لا يُشغَّل:** كل خطوة يؤديها المشارك في مساعد. مسودة «حَصيف» نص مكتوب فيه الأخطاء التي تقع فيها المساعدات. **لم يُشغَّل أي مختبر على نموذج حقيقي.** وقراءة النصوص الحقيقية قراءة بشرية: يعيدها المدرب للأعمدة المؤرخة قبل كل دفعة.

## إعادة توليد الملفات

`labs/_tools/case.mjs` مصدر الحالة الوحيد، و`node labs/_tools/build_files.mjs` يكتب منه ملفات المشاركين والملفات المرجعية. لا تحرر الملفات المولدة يدويًا.
