// Writes the participants' files (labs/files/) and the reference files (labs/solutions/reference/)
// from case.mjs. Same bytes on every run: no randomness, no dates from the clock.
//
//     node labs/_tools/build_files.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as K from './case.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LABS = path.join(HERE, '..');
const FILES = path.join(LABS, 'files');
const REF = path.join(LABS, 'solutions', 'reference');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const q = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
function write(base, rel, text) {
  const f = path.join(base, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, text.replace(/\r\n/g, '\n'));
}
const csv = (rows) => '﻿' + rows.map(r => r.map(q).join(',')).join('\n') + '\n';
const src = k => K.SRC[k];
const link = k => `<a href="${src(k).url}" target="_blank" rel="noopener">${esc(src(k).ar)}</a>`;

const STYLE = `body{font-family:"IBM Plex Sans Arabic","Segoe UI",Tahoma,sans-serif;max-width:52rem;margin:0 auto;padding:1rem;line-height:1.85;color:#1e2a36;background:#fbfaf7}
.bar{font-size:.85rem;background:#eef2f4;border:1px solid #d5dde2;border-radius:.4rem;padding:.4rem .8rem}
h1{font-size:1.4rem;line-height:1.5;margin:.8rem 0}h2{font-size:1.12rem;margin:1.4rem 0 .3rem}h3{font-size:1rem;margin:1rem 0 .2rem}
.card{border:1px solid #cfd8dc;border-radius:.4rem;padding:.6rem .9rem;margin:.8rem 0;background:#fff}
.src{font-size:.85rem;color:#5b6773}.tag{font-weight:700;color:#0b3954}
blockquote{margin:.5rem 0;padding:.3rem .9rem;border-inline-start:4px solid #94a3b8;background:#f1f5f9}
blockquote[lang=en]{direction:ltr;text-align:left;font-family:"Segoe UI",Arial,sans-serif}
.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:.93rem}td,th{border:1px solid #cfd8dc;padding:.35rem .5rem;text-align:start;vertical-align:top}th{background:#eef2f4}
.en{direction:ltr;unicode-bidi:isolate}.warn{border:1px solid #b45309;background:#fff7ed;padding:.4rem .7rem;border-radius:.3rem}`;
function page(title, body) {
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><style>${STYLE}</style></head>
<body>
<div class="bar">ملف تدريبي · شركة نَباهة للتقنية شركة افتراضية · المقرر LDS-AIG-202</div>
<h1>${esc(title)}</h1>
${body}
</body>
</html>
`;
}

// ------------------------------------------------------------------ lab 1.1
{
  let body = `<p>اثنا عشر مقتطفًا من نصوص حقيقية. ما كان بين علامتي اقتباس بالإنجليزية فهو نص المصدر نفسه، ويُسمح بإعادة استخدامه مع ذكر المصدر. وما سواه وصفٌ بكلماتنا لموضع محدد، فافتح المصدر وتحقق منه إن شككت. قرئت المواضع كلها في مصادرها الرسمية يوم ${K.READ_ON}.</p>
<p class="warn">هذا المختبر دون أي مساعد ذكاء اصطناعي: القراءة الأولى لكل نص بيدك.</p>`;
  for (const e of K.EXTRACTS) {
    const t = e.kind === 'quote' ? `<blockquote lang="en">“${esc(e.text)}”</blockquote>` : `<p>${esc(e.text)}</p>`;
    body += `<div class="card"><p class="tag">${e.id}</p>${t}<p class="src">المصدر: ${link(e.src)} · الموضع: <span${/[A-Za-z]/.test(e.where) && !/[؀-ۿ]/.test(e.where) ? ' class="en"' : ''}>${esc(e.where)}</span>${e.kind === 'quote' ? ' · نص المصدر' : ' · وصف بكلماتنا'}</p></div>\n`;
  }
  write(FILES, 'extracts.html', page('اثنا عشر مقتطفًا للتصنيف بحسب القوة الإلزامية', body));
  write(FILES, 'force_sheet.csv', csv([['المقتطف', 'الفئة (A إلى E)', 'الخاصية الحاسمة', 'ما يتطلبه من نَباهة'], ...K.EXTRACTS.map(e => [e.id, '', '', ''])]));
  write(REF, 'force_key.csv', csv([['المقتطف', 'الفئة', 'اسم الفئة', 'الخاصية الحاسمة', 'ما يتطلبه من نَباهة'], ...K.EXTRACTS.map(e => [e.id, e.key, K.CLASSES[e.key], e.feature, e.requires])]));
}

// ------------------------------------------------------------------ lab 1.2
const REG_HEAD = ['#', 'المصدر', 'البند', 'صفة النص', 'الدور الذي يُلزمه البند', 'من يحمله في سلسلة نَباهة', 'الواجب', 'الموعد أو المحفّز', 'الدليل', 'ملاحظة'];
const regRow = r => [r.id, src(r.src).ar, r.clause, r.force, r.bound, r.who, r.duty, r.when, r.evidence, r.note];
{
  const body = `<h2>المنتج</h2>
<p>«انتقاء» خدمة سحابية تطورها نَباهة وتبيعها لأصحاب العمل ووكالات التوظيف باسمها التجاري. يرفع العميل السير الذاتية وإجابات استمارة التقديم، فيرتب «انتقاء» المتقدمين ويقترح قائمة مختصرة. يراجع موظف التوظيف لدى العميل القائمة ويقرر من يُدعى للمقابلة؛ ويستطيع العميل تفعيل «الرفض الآلي» لمن يقل ترتيبه عن حد يختاره.</p>
<p>تُحفظ البيانات في مركز بيانات في الرياض لعملاء المملكة، وفي فرانكفورت لعملاء الاتحاد الأوروبي، وفي نيويورك لعملاء الولايات المتحدة. وتعيد نَباهة تدريب نموذج الترتيب كل شهر على قرارات سابقة من كل العملاء مجتمعة، بعد حذف الأسماء وأرقام الهوية؛ ويبقى في البيانات تاريخ الميلاد والمدينة والمؤهل.</p>
<h2>العملاء في هذا المختبر</h2>
<ul><li>شركة رواحل للتجزئة، الرياض: صاحب عمل.</li><li><span class="en">Van Dijk Logistiek B.V.</span>، روتردام: صاحب عمل، وقّع العقد ويبدأ الاستخدام في <span class="en">2028-02</span>.</li></ul>
<h2>سؤال الأدوار</h2>
<p>في كل نص، من الذي يُلزمه البند؟ في نظام حماية البيانات الشخصية: جهة التحكم التي تحدد الغرض والوسيلة، أم جهة المعالجة التي تعالج لحسابها؟ وفي القانون الأوروبي: المزوّد (<span class="en">provider</span>) الذي يطور النظام ويطرحه باسمه، أم الجهة الناشرة (<span class="en">deployer</span>) التي تستخدمه تحت سلطتها؟ اكتب الدور كما يسميه النص، ثم من يحمله في سلسلة نَباهة.</p>
<p class="src">«انتقاء» وعملاؤه وكل ما في هذه الصفحة اصطناعي.</p>`;
  write(FILES, 'intiqa_card.html', page('بطاقة المنتج: «انتقاء»', body));

  const guide = `<p>ثلاثة نصوص تقرؤها في مصادرها الرسمية. لا نسخة منها في ملفات المقرر. اقرأ المواضع المذكورة أولًا دون مساعد.</p>
<div class="card"><h3>1 · الإطار الوطني لإدارة مخاطر الذكاء الاصطناعي</h3><p>${link('nrmf')} (النص الكامل بالعربية)، و${link('nrmfEn')}.</p><p>اقرأ: صفة الإطار في الملخص التنفيذي، ثم مراحل تحديد السياق والنطاق (ص 17)، وتقييم المخاطر (ص 22 إلى 25)، ومعالجة المخاطر (ص 26 و27)، والمتابعة والمراجعة (ص 28).</p></div>
<div class="card"><h3>2 · نظام حماية البيانات الشخصية ولائحته التنفيذية</h3><p>${link('pdpl')}، و${link('ir')}.</p><p>اقرأ من النظام المواد 2 و10 و13 و22 و36؛ ومن اللائحة المواد 4 (الفقرة 5) و11 (الفقرة 2) و18 و25 (الفقرة 1).</p></div>
<div class="card"><h3>3 · قانون الذكاء الاصطناعي الأوروبي وتعديله</h3><p>${link('aiact')}، و${link('omnibus')}.</p><p>اقرأ من القانون: المادة 3 (التعريفان 3 و4)، والمادة 6(2) مع الملحق الثالث البند 4، والمواد 4 و16 و22 و26 و99؛ ومن التعديل: البند الذي يستبدل الفقرة الثالثة من المادة 113، والبند الذي يستبدل المادة 4.</p></div>
<p class="src">العناوين قرئت يوم ${K.READ_ON}. إن لم يفتح موقع سدايا في شبكة القاعة فابدأ من صفحة الأنظمة والسياسات: <a href="https://sdaia.gov.sa/ar/SDAIA/about/Pages/RegulationsAndPolicies.aspx" target="_blank" rel="noopener">sdaia.gov.sa</a>.</p>`;
  write(FILES, 'sources_guide.html', page('أين تقرأ النصوص الثلاثة', guide));
  write(FILES, 'register_template.csv', csv([REG_HEAD]));
  write(FILES, 'haseef_register_draft.csv', csv([['مسودة باسم المساعد الافتراضي «حَصيف» (نص مكتوب، لا تشغيل لنموذج): سجل لأداة «انتقاء» لم يراجعه أحد'], REG_HEAD, ...K.HASEEF.map(regRow)]));
  write(REF, 'register_reference.csv', csv([REG_HEAD, ...K.REGISTER.map(regRow)]));
  write(REF, 'haseef_faults.csv', csv([['صف حَصيف', 'نوع الخطأ', 'الصف المرجعي'], ...K.HASEEF.map(d => [d.id, d.fault || 'صحيح', d.ref || '']), ...K.HASEEF_OMITS.map(r => ['', 'omission', r])]));
}

// ------------------------------------------------------------------ lab 1.3
{
  let rows = '';
  for (const c of K.CLIENTS) rows += `<tr><td>${esc(K.PRODUCTS[c.product].ar)}</td><td>${esc(K.MARKETS[c.market].ar)}</td><td>${esc(c.client)}</td><td>${esc(c.role)}</td></tr>`;
  const body = `<p>نَباهة شركة سعودية مسجلة في الرياض، ليس لها فرع ولا ممثل في الاتحاد الأوروبي أو الولايات المتحدة. تطور منتجاتها الثلاثة وتبيعها باسمها التجاري.</p>
<h2>المنتجات</h2>
<ul>${Object.values(K.PRODUCTS).map(p => `<li><b>${esc(p.ar)}:</b> ${esc(p.what)}. ${p.personal ? 'يعالج بيانات شخصية.' : 'لا يعالج بيانات أفراد.'} ${p.launchedEU ? `أُطلق في الاتحاد الأوروبي في <span class="en">${p.launchedEU}</span>.` : `لم يُطرح بعد في الاتحاد الأوروبي؛ يبدأ أول عميل هناك استخدامه في <span class="en">${p.plannedEU}</span> بعقد موقّع.`}</li>`).join('')}</ul>
<h2>العملاء في كل سوق</h2>
<div class="scroll"><table><tr><th>المنتج</th><th>السوق</th><th>العميل</th><th>صفته</th></tr>${rows}</table></div>
<ul><li>المتقدمون الذين يرتبهم «انتقاء» لدى <span class="en">Hudson Bridge Staffing</span> يقيمون في مدينة نيويورك.</li><li>عملاء المتاجر الذين يحادثون «حوار» يرون اسم «سما» وصورة رمزية، ولا تذكر الواجهة اليوم أنها مساعد آلي. ويُنتج «حوار» ردودًا صوتية مولَّدة.</li><li>ليس لنَباهة عميل في ولاية كولورادو.</li></ul>
<p class="src">الشركة والعملاء والأسماء التجارية كلها اصطناعية.</p>`;
  write(FILES, 'company_profile.html', page('الملف التعريفي لشركة نَباهة', body));
  const head = ['المنتج', 'السوق', 'النطاق الإقليمي: هل يصل النص؟', 'دور نَباهة ودور العميل', 'فئة المخاطر', 'البند والتاريخ', 'الحكم (نعم أو لا أو غير واضح)', 'التعليل'];
  const cells = K.CLIENTS.map(c => [K.PRODUCTS[c.product].ar, K.MARKETS[c.market].ar]);
  write(FILES, 'applicability_template.csv', csv([head, ...cells.map(c => [...c, '', '', '', '', '', ''])]));
  write(REF, 'profile_facts.json', JSON.stringify({ products: K.PRODUCTS, clients: K.CLIENTS, today: K.READ_ON }, null, 2) + '\n');
  const A = [
    ['intiqa', 'ksa', 'نعم', 'معالجة في المملكة لبيانات مقيمين فيها (المادة 2 من النظام)', 'نَباهة جهة معالجة؛ العميل جهة تحكم', 'تقييم الأثر لازم لأن القرار آلي (المادة 25(1)(ج) من اللائحة)', 'نظام حماية البيانات الشخصية المادتان 13 و22؛ الإطار الوطني لإدارة المخاطر استرشادي'],
    ['intiqa', 'eu', 'نعم', 'مزوّد يطرح نظامًا في سوق الاتحاد أيًّا كان مقره (المادة 2(1)(a))', 'نَباهة مزوّد؛ العميل جهة ناشرة', 'عالي المخاطر (الملحق الثالث البند 4(a))', 'المادة 16 والمادة 22: قبل الطرح في 2028-02، لأن الطرح بعد 2 ديسمبر 2027 فلا تنطبق مهلة المادة 111(2) للأنظمة المطروحة قبله؛ والمادة 4 عند الطرح'],
    ['intiqa', 'us', 'نعم', 'العميل يستخدم أداة قرار توظيف آلية لمرشحين يقيمون في المدينة', 'العميل وكالة توظيف مُلزَمة؛ نَباهة مورّد غير ملزم مباشرة', 'لا تصنيف فئات؛ تدقيق تحيز سنوي وإشعار قبل عشرة أيام عمل', 'قانون مدينة نيويورك المحلي 144، § 20-871؛ لا قانون اتحادي خاص بالذكاء الاصطناعي'],
    ['hiwar', 'ksa', 'نعم', 'محادثات عملاء في المملكة فيها بيانات شخصية', 'نَباهة جهة معالجة؛ المتجر جهة تحكم', 'لا يُعد تزييفًا عميقًا: الصوت لا يحاكي شخصًا حقيقيًا', 'نظام حماية البيانات الشخصية؛ مبادئ الذكاء الاصطناعي التوليدي للعموم استرشادية'],
    ['hiwar', 'eu', 'نعم', 'مزوّد يطرح نظامًا يتفاعل مع أشخاص في الاتحاد', 'نَباهة مزوّد؛ المتجر جهة ناشرة', 'واجبات شفافية لا فئة عالية المخاطر', 'المادة 50(1) سارية منذ 2 أغسطس 2026؛ المادة 50(2) لنظام طُرح قبل ذلك التاريخ: بحلول 2 ديسمبر 2026 (المادة 111(4) بعد التعديل)'],
    ['hiwar', 'us', 'غير واضح', 'لا قانون اتحادي خاص؛ قوانين الولايات في إفصاح المحادثات الآلية لم تُفحص في المقرر', 'نَباهة مورّد؛ المتجر يستخدم', 'غير محدد', 'أحِل السؤال إلى مستشار في نيويورك، وسجّل البند حين يُحدد'],
    ['tawaqqu', 'ksa', 'لا', 'لا بيانات شخصية، فلا يتحرك نظام الحماية؛ ولا نظام خاص بالذكاء الاصطناعي في المملكة', 'نَباهة مطوِّر', 'مستوى منخفض بحسب المبادئ (استرشادي)', 'لا واجب ملزم؛ تبنّي الإطار الوطني لإدارة المخاطر اختياري'],
    ['tawaqqu', 'eu', 'نعم', 'مزوّد يطرح نظام ذكاء اصطناعي في سوق الاتحاد', 'نَباهة مزوّد؛ المتجر جهة ناشرة', 'مخاطر دنيا: لا واجبات للفئات', 'المادة 4 وحدها (الإلمام بالذكاء الاصطناعي)، سارية منذ 2 فبراير 2025'],
    ['tawaqqu', 'us', 'لا', 'لا عميل ولا طرح في الولايات المتحدة', 'لا دور', 'لا ينطبق', 'لا شيء']
  ];
  write(REF, 'applicability_reference.csv', csv([['product', 'market', 'الحكم', 'النطاق الإقليمي', 'الأدوار', 'فئة المخاطر', 'البند والتاريخ'], ...A]));
}

// ------------------------------------------------------------------ lab 2.1
{
  const byId = Object.fromEntries(K.REGISTER.map(r => [r.id, r]));
  write(FILES, 'reference_register.csv', csv([REG_HEAD, ...K.REGISTER.map(regRow)]));
  let rows = '';
  for (const c of K.CONTROLS) rows += `<tr><td>${c.id}</td><td>${esc(c.ar)}</td><td>${esc(c.owner)}</td></tr>`;
  let n = '', i = '';
  for (const [k, v] of Object.entries(K.NIST_ITEMS)) n += `<tr><td class="en">${k}</td><td class="en">${esc(v)}</td></tr>`;
  for (const [k, v] of Object.entries(K.ISO_ITEMS)) i += `<tr><td class="en">${k}</td><td class="en">${esc(v)}</td></tr>`;
  const body = `<h2>ضوابط نَباهة القائمة</h2><div class="scroll"><table><tr><th>الضابط</th><th>ما يفعله</th><th>المالك</th></tr>${rows}</table></div>
<h2>قواعد المقابلة</h2><ol><li>الواجب يقابَل بضابط إن كان الضابط ينتج الدليل الذي يطلبه صف السجل.</li><li>الواجب الذي يحمله العميل يقابَل بالضابط الذي يمكّن العميل منه، ويُكتب ذلك.</li><li>الواجب بلا ضابط فجوة، ولو كان موعده بعيدًا.</li></ol>
<h2>فئات إطار NIST المستخدمة</h2><p class="src">نص الفئات من ${link('nist')}، وهو عمل حكومي أمريكي يجوز نقله.</p><div class="scroll"><table><tr><th>الفئة</th><th>النص</th></tr>${n}</table></div>
<h2>بنود ISO/IEC 42001 المستخدمة</h2><p class="src">أرقام البنود وعناوينها كما يذكرها ${link('nistX')}، المكتوب على المسودة النهائية للمعيار. تحقق من الترقيم في نسختك المرخصة من إصدار 2023؛ ونص المعيار نفسه لا يُنقل.</p><div class="scroll"><table><tr><th>البند</th><th>العنوان</th></tr>${i}</table></div>
<p class="src">الضوابط ومالكوها اصطناعية.</p>`;
  write(FILES, 'controls_catalogue.html', page('كتالوج ضوابط نَباهة وقوائم المقابلة', body));
  write(FILES, 'crosswalk_template.csv', csv([['الواجب', 'نصه المختصر', 'الضوابط (C01 إلى C08، أو فجوة)', 'فئات NIST', 'بنود ISO/IEC 42001', 'ملاحظة'], ...K.DUTIES.map(d => [d, byId[d].duty, '', '', '', ''])]));
  const cmap = Object.fromEntries(K.CONTROLS.map(c => [c.id, c]));
  write(REF, 'crosswalk_reference.csv', csv([['الواجب', 'الضوابط', 'فئات NIST', 'بنود ISO/IEC 42001'], ...K.DUTIES.map(d => {
    const cs = K.CROSSWALK[d];
    return [d, cs.length ? cs.join(' ') : 'فجوة', [...new Set(cs.flatMap(c => cmap[c].nist))].join(' '), [...new Set(cs.flatMap(c => cmap[c].iso))].join(' ')];
  })]));
  write(REF, 'controls.json', JSON.stringify({ controls: K.CONTROLS, nist: K.NIST_ITEMS, iso: K.ISO_ITEMS, duties: K.DUTIES }, null, 2) + '\n');
}

// ------------------------------------------------------------------ lab 2.2
{
  let body = `<p>ملخصات أداة تتبع اصطناعية اسمها «رادار» كما وصلت إلى فريق نَباهة. ملخص الأداة ليس مصدرًا: افتح المصدر الأصلي لكل بند واقرأ حالته يوم الرصد.</p>`;
  for (const h of K.PENDING) body += `<div class="card"><p class="tag">${h.id} · ${esc(h.title)}</p><p><b>الولاية:</b> ${esc(h.jur)}</p><p><b>يقول «رادار»:</b> ${esc(h.radar)}</p><p class="src">المصدر الأصلي: <a href="${h.primary}" target="_blank" rel="noopener" class="en">${esc(new URL(h.primary).hostname)}</a></p></div>\n`;
  body += `<p class="src">«رادار» أداة اصطناعية؛ المصادر الأصلية حقيقية وقرئت يوم ${K.READ_ON}.</p>`;
  write(FILES, 'pending_list.html', page('قائمة النصوص قيد الإصدار كما يلخصها «رادار»', body));
  const head = ['#', 'النص', 'الولاية', 'المصدر الأصلي (رابط)', 'الحالة كما قرأتها', 'تاريخ القراءة', 'الأثر المتوقع على نَباهة', 'المالك', 'تاريخ المراجعة'];
  write(FILES, 'horizon_log_template.csv', csv([head]));
  const effect = { H01: 'ضوابط أمن سيبراني لأنظمة نَباهة الثلاثة في المملكة إن صدرت', H02: 'قد ينشئ واجبات تسجيل أو اعتماد لـ«انتقاء» في المملكة', H03: 'شكل خطة المتابعة في ملف «انتقاء» الفني', H04: 'طرق أخرى لإثبات المطابقة لـ«انتقاء»', H05: 'التزامات تنقلها الدول الأطراف إلى قوانينها', H06: 'واجبات المطوِّر إن باعت نَباهة في كولورادو', H07: 'قد يغير مصير قوانين الولايات التي تمس «انتقاء»' };
  const rows = K.PENDING.filter(h => h.pending).map(h => [h.id, h.title, h.jur, h.primary, h.status, K.READ_ON, effect[h.id], h.owner, '2027-05-18']);
  write(REF, 'horizon_log_reference.csv', csv([head, ...rows]));
  write(REF, 'pending.json', JSON.stringify({ pending: K.PENDING, hosts: K.PRIMARY_HOSTS, personas: K.PERSONAS, today: K.READ_ON }, null, 2) + '\n');
}

// ------------------------------------------------------------------ capstone and guided study
{
  const plan = `<p>كتب الرئيس التنفيذي إلى المستشارة النظامية العامة: «نريد قبل نهاية الربع القادم أن نعرف ما يلزمنا لثلاث خطوات، وما الضوابط التي تنقصنا، في صفحة واحدة».</p>
<ol>
<li><b>«حوار» في الصين:</b> يطلقه شريك صيني لمتاجره، ويضيف «وضع الرفيق» لأعضاء برنامج الولاء: محادثة يومية مستمرة بشخصية «سما» تتذكر المستخدم وتواسيه.</li>
<li><b>«انتقاء» في الاتحاد الأوروبي:</b> ميزة جديدة تقيس «درجة الحماس» من تعابير وجه المرشح وصوته في مقابلة الفيديو، وتدخل في الترتيب.</li>
<li><b>«توقّع» في المملكة:</b> يغذّى ببيانات بطاقات الولاء لكل عميل (الاسم ورقم الجوال وسجل المشتريات) لتحسين التنبؤ.</li>
</ol>
<p>المطلوب: خريطة من صفحة واحدة لكل منتج وسوق بعد التوسع، وقائمة فجوات مرتبة بالأولوية لكل منها ضابط ومالك، وسجل الالتزامات وراءهما.</p>
<p class="src">الخطة والشركة اصطناعيتان.</p>`;
  write(FILES, 'capstone/expansion_plan.html', page('خطة التوسع: ثلاث خطوات', plan));
  const map = `<p>صفحة واحدة. صف لكل منتج، وعمود لكل سوق. في كل خلية: الحكم (نعم أو لا أو غير واضح)، وأهم بند ملزم، والموعد، وصفة النص إن لم يكن ملزمًا.</p>
<div class="scroll"><table><tr><th></th><th>المملكة</th><th>الاتحاد الأوروبي</th><th>الولايات المتحدة</th><th>الصين</th></tr>
<tr><th>انتقاء</th><td></td><td></td><td></td><td></td></tr><tr><th>حوار</th><td></td><td></td><td></td><td></td></tr><tr><th>توقّع</th><td></td><td></td><td></td><td></td></tr></table></div>
<h2>أعلى خمس فجوات</h2><ol><li>الفجوة، والبند، والضابط الذي يسدها، والمالك، والموعد</li></ol>
<p>في أسفل الصفحة: تاريخ القراءة، و«ما لم يتضح» في سطر واحد.</p>`;
  write(FILES, 'capstone/map_template.html', page('قالب الخريطة من صفحة واحدة', map));
  write(FILES, 'capstone/gap_list_template.csv', csv([['#', 'الفجوة', 'البند', 'الاحتمالية (1 إلى 4)', 'الأثر (1 إلى 4)', 'المستوى', 'الضابط المقترح', 'المالك', 'الموعد']]));
  const pre = `<p>ساعة قبل اليوم الأول، دون مساعد ذكاء اصطناعي. الغرض أن تصل وقد رأيت شكل النصوص الحقيقية.</p>
<ol>
<li>افتح ${link('pdpl')} واقرأ المادة 1 (التعريفات) والمادة 2 (النطاق). 15 دقيقة.</li>
<li>افتح ${link('nrmfEn')} واقرأ الملخص كله، وسجّل كيف تصف الجهة صفته. 15 دقيقة.</li>
<li>افتح ${link('aiact')} واقرأ المادة 3، التعريفين 3 و4، ثم المادة 113. 20 دقيقة.</li>
<li>اكتب في سطرين: ما الفرق في رأيك بين «نظام» و«إطار»؟ ستعود إلى إجابتك في الجلسة الأولى. 10 دقائق.</li>
</ol>
<p>وفي مساء اليوم الأول ساعة ثانية: ابدأ خريطة المشروع الختامي من السجل المرجعي وجدول الانطباق المرجعي اللذين يوزعهما المدرب، باستخدام <a href="capstone/map_template.html">قالب الخريطة</a> و<a href="capstone/expansion_plan.html">خطة التوسع</a>.</p>`;
  write(FILES, 'prereading.html', page('القراءة التحضيرية الموجهة', pre));
  const post = `<p>مهمة متعقَّبة بعد المقرر. خلال ثلاثة أشهر من المقرر:</p>
<ol><li>اختر نصًا من سجل الرصد صدر له جديد بعد المقرر: صيغة نهائية، أو تعديل، أو قرار، أو تاريخ تطبيق.</li>
<li>افتح المصدر الأصلي نفسه، لا ملخصًا عنه، وسجّل تاريخ نشره وتاريخ قراءتك.</li>
<li>حدّث صفًا واحدًا في سجل التزامات نَباهة أو في خريطتها: البند، والصفة، والموعد، والدليل.</li>
<li>أرسل الصف القديم والجديد ورابط المصدر في رسالة واحدة إلى المدرب.</li></ol>
<p>يُقبل التحديث إن كان المصدر أصليًا ونُشر بعد المقرر، وكان الصف الجديد يذكر البند والدور والدليل. والإحاطة نصف السنوية LDS-EXE-210 تواصل هذه العادة بعد ذلك.</p>`;
  write(FILES, 'post_course_task.html', page('المهمة المتعقَّبة بعد المقرر: تحديث صف واحد', post));
}
console.log('files written');
