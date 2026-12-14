/* أسئلة لعبة كنز القيمة المنزلية — مشتركة بين اللعبة وصفحة التعديل */
(function () {
  const KEY = 'placeValueTreasureQuestions';

  /*
    أنواع الأسئلة:
      text    : سؤال نصي + مسألة/نمط (expr) يُقرأ من اليمين لليسار. «؟» مكان الفراغ، و«|» سطر جديد.
                لكل «؟» خياراته: الأول options/answer، والذي بعده في more بالترتيب.
      place   : العدد = (فراغ الآحاد) + (فراغ العشرات): الأول options/answer، والثاني more[0]
      digit   : عدد فيه رقم ملوّن بالأحمر (ask: الآحاد أو العشرات) والسؤال عن قيمته المنزلية
      compare : مقارنة عددين a (يمين) و b (يسار) بإحدى الإشارات
      order   : ترتيب أعداد تصاعديًا أو تنازليًا (لا خيارات)
      estimate: تقدير عدد مجموعة مرسومة (kind) فيها count عنصرًا، بجانب مجموعة مرجعية مكتوب عليها ref
      shapes  : نمط أشكال مرسومة (shape) أعدادها counts، و«؟» مكان المجموعة الناقصة
  */
  const DEFAULT_QUESTIONS = [
    { group: 'القيمة المنزلية', type: 'place', text: 'املئي الفراغ الأول بالعدد المناسب، ثم املئي الفراغ الثاني', num: '١٦', options: ['١٠', '٦', '٦٠'], answer: 1, more: [{ options: ['١', '٦٠', '١٠'], answer: 0 }] },
    { group: 'القيمة المنزلية', type: 'place', text: 'املئي الفراغ الأول بالعدد المناسب، ثم املئي الفراغ الثاني', num: '٢٠', options: ['٢', '٠', '٢٠'], answer: 1, more: [{ options: ['٢', '٠', '٢٠'], answer: 0 }] },
    { group: 'القيمة المنزلية', type: 'place', text: 'املئي الفراغ الأول بالعدد المناسب، ثم املئي الفراغ الثاني', num: '١٩', options: ['٩', '١٠', '٩٠'], answer: 0, more: [{ options: ['١', '٩', '١٠'], answer: 0 }] },

    { group: 'القيمة المنزلية', type: 'digit', text: 'اختاري القيمة المنزلية للرقم الملوّن باللون الأحمر', num: '١٤', ask: 'ones', options: ['١٠', '٤٠', '٤'], answer: 2 },
    { group: 'القيمة المنزلية', type: 'digit', text: 'اختاري القيمة المنزلية للرقم الملوّن باللون الأحمر', num: '١٠', ask: 'ones', options: ['١٠', '٠', '١'], answer: 1 },
    { group: 'القيمة المنزلية', type: 'digit', text: 'اختاري القيمة المنزلية للرقم الملوّن باللون الأحمر', num: '٢٠', ask: 'tens', options: ['٢٠', '٢', '٠'], answer: 0 },
    { group: 'القيمة المنزلية', type: 'digit', text: 'اختاري القيمة المنزلية للرقم الملوّن باللون الأحمر', num: '١٧', ask: 'tens', options: ['١٠', '٧', '١'], answer: 0 },

    { group: 'العدد المناسب', type: 'text', text: 'اختاري العدد المناسب:', expr: '١٢ ، ؟ ، ١٤', options: ['١١', '١٣', '١٢'], answer: 1 },
    { group: 'العدد المناسب', type: 'text', text: 'اختاري العدد المناسب:', expr: '١٧ ، ؟ ، ١٩', options: ['١٦', '١٥', '١٨'], answer: 2 },
    { group: 'العدد المناسب', type: 'text', text: 'اختاري العدد المناسب:', expr: '٢٩ ، ؟ ، ٣١', options: ['٢٩', '٣٠', '٤١'], answer: 1 },
    { group: 'العدد المناسب', type: 'text', text: 'اختاري العدد المناسب:', expr: '٤٥ ، ؟ ، ٤٧', options: ['٤٤', '٤٣', '٤٦'], answer: 2 },
    { group: 'العدد المناسب', type: 'text', text: 'اختاري العدد المناسب:', expr: '؟ ، ٣٣ ، ٣٤', options: ['٣٢', '٣٥', '٣٦'], answer: 0 },

    { group: 'العدد السابق', type: 'text', text: 'اختاري العدد السابق للعدد المطلوب', expr: '١١', options: ['١٠', '٩', '١٢'], answer: 0 },
    { group: 'العدد السابق', type: 'text', text: 'اختاري العدد السابق للعدد المطلوب', expr: '١٣', options: ['١١', '١٢', '١٤'], answer: 1 },
    { group: 'العدد السابق', type: 'text', text: 'اختاري العدد السابق للعدد المطلوب', expr: '١٨', options: ['١٧', '٢٠', '١٩'], answer: 0 },
    { group: 'العدد السابق', type: 'text', text: 'اختاري العدد السابق للعدد المطلوب', expr: '١٣', options: ['١٢', '١٤', '١٥'], answer: 0 },
    { group: 'العدد السابق', type: 'text', text: 'اختاري العدد السابق للعدد المطلوب', expr: '١٦', options: ['١٧', '٥', '١٥'], answer: 2 },
    { group: 'العدد السابق', type: 'text', text: 'اختاري العدد السابق للعدد المطلوب', expr: '١٠', options: ['٩', '١١', '٨'], answer: 0 },

    { group: 'المقارنة والترتيب', type: 'compare', text: 'قارني بين العددين', a: '٩', b: '١٣', options: ['>', '=', '<'], answer: 0 },
    { group: 'المقارنة والترتيب', type: 'compare', text: 'قارني بين العددين', a: '١٨', b: '١٧', options: ['>', '=', '<'], answer: 2 },
    { group: 'المقارنة والترتيب', type: 'compare', text: 'قارني بين العددين', a: '١٦', b: '١٦', options: ['>', '=', '<'], answer: 1 },
    { group: 'المقارنة والترتيب', type: 'compare', text: 'قارني بين العددين', a: '٢٠', b: '٢٠', options: ['>', '=', '<'], answer: 1 },
    { group: 'المقارنة والترتيب', type: 'order', text: 'رتّبي الأعداد تصاعديًا', nums: ['١٣', '١٥', '١٧', '٢٠'], dir: 'asc' },
    { group: 'المقارنة والترتيب', type: 'order', text: 'رتّبي الأعداد تنازليًا', nums: ['١٥', '١٤', '١١', '٨'], dir: 'desc' },

    { group: 'التقدير', type: 'estimate', text: 'قدّري العدد، واختاري الإجابة', kind: 'pencils', count: '٢٠', ref: '١٠ أقلام', options: ['٢٠ تقريبًا', '٤٠ تقريبًا', '٩٠ تقريبًا'], answer: 0 },
    { group: 'التقدير', type: 'estimate', text: 'قدّري العدد، واختاري الإجابة', kind: 'balls', count: '١٩', ref: '١٠ كرات', options: ['٢٠ تقريبًا', '٤٠ تقريبًا', '٧٠ تقريبًا'], answer: 0 },
    { group: 'التقدير', type: 'estimate', text: 'قدّري العدد، واختاري الإجابة', kind: 'flowers', count: '٢٩', ref: '١٠ زهرات', options: ['١٠ تقريبًا', '٣٠ تقريبًا', '١٠٠ تقريبًا'], answer: 1 },
    { group: 'التقدير', type: 'estimate', text: 'قدّري العدد، واختاري الإجابة', kind: 'grapes', count: '٤١', ref: '١٠ حبات', options: ['٢٠ تقريبًا', '٤٠ تقريبًا', '٨٠ تقريبًا'], answer: 1 },

    { group: 'الأنماط', type: 'shapes', text: 'أكملي رسم الشكل في النمط، ثم اختاري العدد', shape: 'star', counts: ['١', '٢', '٣', '٤', '؟'], options: ['٤', '٥', '٦'], answer: 1 },
    { group: 'الأنماط', type: 'shapes', text: 'أكملي رسم الشكل في النمط، ثم اختاري العدد', shape: 'triangle', counts: ['٦', '٥', '٤', '؟'], options: ['٣', '٥', '٢'], answer: 0 },
    { group: 'الأنماط', type: 'shapes', text: 'أكملي رسم الشكل في النمط، ثم اختاري العدد', shape: 'square', counts: ['٤', '٩', '١٦', '؟'], options: ['٢٠', '٢٥', '١٧'], answer: 1 },
    { group: 'الأنماط', type: 'shapes', text: 'أكملي رسم الشكل في النمط، ثم اختاري العدد', shape: 'circle', counts: ['٢', '٤', '٦', '؟'], options: ['٧', '١٠', '٨'], answer: 2 },
    { group: 'الأنماط', type: 'text', text: 'املئي الفراغ بالعدد المناسب', expr: '٥ ، ١٠ ، ١٥ ، ٢٠ ، ؟ ، ؟ ، ؟', options: ['٢١', '٢٥', '٣٠'], answer: 1,
      more: [{ options: ['٣٠', '٢٦', '٤٠'], answer: 0 }, { options: ['٣٦', '٤٠', '٣٥'], answer: 2 }] },
    { group: 'الأنماط', type: 'text', text: 'املئي الفراغ بالعدد المناسب', expr: '١٠ ، ٢٠ ، ٣٠ ، ؟ ، ٥٠ ، ؟ ، ؟ ، ٨٠', options: ['٤٠', '٣١', '٣٥'], answer: 0,
      more: [{ options: ['٥١', '٦٠', '٧٠'], answer: 1 }, { options: ['٦٠', '٨٠', '٧٠'], answer: 2 }] },
    { group: 'الأنماط', type: 'shapes', text: 'أكملي رسم الشكل في النمط، ثم اختاري العدد', shape: 'square', counts: ['٣', '٦', '٩', '؟'], options: ['١٠', '١٢', '١٥'], answer: 1 },
    { group: 'الأنماط', type: 'shapes', text: 'أكملي رسم الشكل في النمط، ثم اختاري العدد', shape: 'circle', counts: ['٩', '؟', '٥', '٣'], options: ['٧', '٦', '٨'], answer: 0 },
    { group: 'الأنماط', type: 'text', text: 'املئي الفراغ بالعدد المناسب، ثم صفي النمط', expr: '٣٤ ، ٣٦ ، ٣٨ ، ؟ | العدّ القفزي بـ ؟', options: ['٣٩', '٤٠', '٤٢'], answer: 1,
      more: [{ options: ['١', '٢', '٤'], answer: 1 }] },
    { group: 'الأنماط', type: 'text', text: 'املئي الفراغ بالعدد المناسب، ثم صفي النمط', expr: '١٠ ، ؟ ، ٣٠ ، ٤٠ | العدّ القفزي بـ ؟', options: ['٢٠', '١١', '٢٥'], answer: 0,
      more: [{ options: ['١', '٥', '١٠'], answer: 2 }] },
    { group: 'الأنماط', type: 'text', text: 'املئي الفراغ بالعدد المناسب، ثم صفي النمط', expr: '٥٥ ، ٥٨ ، ؟ ، ٦٤ | العدّ القفزي بـ ؟', options: ['٦٠', '٦١', '٦٢'], answer: 1,
      more: [{ options: ['٣', '٢', '٥'], answer: 0 }] },
    { group: 'الأنماط', type: 'text', text: 'املئي الفراغ بالعدد المناسب، ثم صفي النمط', expr: '٧٥ ، ؟ ، ؟ ، ٩٠ | العدّ القفزي بـ ؟', options: ['٧٦', '٨٠', '٨٥'], answer: 1,
      more: [{ options: ['٨٥', '٩٥', '٨١'], answer: 0 }, { options: ['١٠', '٢', '٥'], answer: 2 }] },
  ];


  const TYPES = ['text', 'place', 'digit', 'compare', 'order', 'estimate', 'shapes'];
  const KINDS = ['pencils', 'balls', 'flowers', 'grapes'];
  const SHAPES = ['star', 'triangle', 'square', 'circle'];

  // أرقام عربية + فاصلة وعلامة استفهام عربيتان
  const toArabic = s => String(s ?? '')
    .replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d])
    .replace(/,/g, '،')
    .replace(/\?/g, '؟')
    .replace(/(^|[\s٠-٩])-(?=[\s٠-٩]|$)/g, '$1−');
  const toLatin = s => String(s ?? '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  const toNum = s => parseInt(toLatin(s), 10);

  const clone = o => JSON.parse(JSON.stringify(o));
  const SYMS = ['>', '=', '<'];

  function normalize(list) {
    if (!Array.isArray(list) || !list.length) return null;
    return list.map(q => {
      q = q || {};
      const type = TYPES.includes(q.type) ? q.type : 'text';
      let options = (Array.isArray(q.options) ? q.options : []).slice(0, 3).map(o => toArabic(o).trim());
      if (type === 'compare') options = options.length === 3 && options.every(o => SYMS.includes(o)) ? options : SYMS.slice();
      while (options.length < 3) options.push('');
      const answer = Math.min(Math.max(0, q.answer | 0), 2);
      const nums = (Array.isArray(q.nums) ? q.nums : []).slice(0, 6).map(n => toArabic(n).trim());
      while (nums.length < 2) nums.push('');
      const counts = (Array.isArray(q.counts) ? q.counts : []).slice(0, 6).map(n => toArabic(n).trim());
      while (counts.length < 2) counts.push('');
      const expr = toArabic(q.expr || '');
      // عدد الفراغات = عدد الخطوات
      const steps = type === 'place' ? 2 : type === 'text' ? Math.max(1, (expr.match(/؟/g) || []).length) : 1;
      let more = Array.isArray(q.more) ? q.more : [];
      if (!more.length && Array.isArray(q.options2)) more = [{ options: q.options2, answer: q.answer2 }];
      more = Array.from({ length: steps - 1 }, (_, k) => {
        const m = more[k] || {};
        const o = (Array.isArray(m.options) ? m.options : []).slice(0, 3).map(x => toArabic(x).trim());
        while (o.length < 3) o.push('');
        return { options: o, answer: Math.min(Math.max(0, m.answer | 0), 2) };
      });
      return {
        group: toArabic(q.group || '').trim(),
        type,
        text: toArabic(q.text),
        expr,
        num: toArabic(q.num || '').trim(),
        ask: q.ask === 'tens' ? 'tens' : 'ones',
        a: toArabic(q.a || '').trim(),
        b: toArabic(q.b || '').trim(),
        nums,
        dir: q.dir === 'desc' ? 'desc' : 'asc',
        options,
        answer,
        more,
        kind: KINDS.includes(q.kind) ? q.kind : 'pencils',
        count: toArabic(q.count || '').trim(),
        ref: toArabic(q.ref || '').trim(),
        shape: SHAPES.includes(q.shape) ? q.shape : 'circle',
        counts,
      };
    });
  }

  // رابط قابل للمشاركة: الأسئلة مضمّنة في الرابط نفسه
  function encode(list) {
    const bytes = new TextEncoder().encode(JSON.stringify(list));
    let bin = '';
    bytes.forEach(b => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decode(str) {
    try {
      const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
      return normalize(JSON.parse(new TextDecoder().decode(bytes)));
    } catch (e) { return null; }
  }

  function loadSaved() {
    try { return normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return null; }
  }
  function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
  function reset() { localStorage.removeItem(KEY); }

  // اللعبة: الرابط أولاً، ثم المحفوظ على هذا الجهاز، ثم الأسئلة الأصلية
  function loadForGame() {
    const m = location.hash.match(/[#&]q=([^&]+)/);
    if (m) { const fromLink = decode(m[1]); if (fromLink) return fromLink; }
    return loadSaved() || normalize(clone(DEFAULT_QUESTIONS));
  }

  window.PVQuestions = {
    DEFAULT_QUESTIONS, TYPES, KINDS, SHAPES, normalize, toArabic, toLatin, toNum, encode, decode, loadSaved, save, reset, loadForGame,
    defaults: () => normalize(clone(DEFAULT_QUESTIONS)),
  };
})();
