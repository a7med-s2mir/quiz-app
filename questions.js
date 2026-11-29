const QUESTIONS = [
  { q: 'أي وسم HTML بيستخدم لأكبر عنوان في الصفحة؟', o: ['<h6>', '<h1>', '<head>', '<title>'], a: 1 },
  { q: 'أي خاصية CSS بتغير لون الخط؟', o: ['font-color', 'text-color', 'color', 'foreground'], a: 2 },
  { q: 'إيه ناتج typeof null في JavaScript؟', o: ['"null"', '"undefined"', '"object"', '"number"'], a: 2 },
  { q: 'أي دالة بتضيف عنصر في آخر المصفوفة؟', o: ['push()', 'pop()', 'shift()', 'unshift()'], a: 0 },
  { q: 'إيه ناتج 0.1 + 0.2 === 0.3 في JavaScript؟', o: ['true', 'false', 'undefined', 'error'], a: 1 },
  { q: 'أي كود حالة HTTP معناه "غير موجود"؟', o: ['200', '301', '404', '500'], a: 2 },
  { q: 'إيه استخدام display: flex؟', o: ['ترتيب العناصر في صف أو عمود بمرونة', 'إخفاء العنصر', 'تغيير الخط', 'عمل animation'], a: 0 },
  { q: 'أي أمر Git بينشئ فرع جديد وينتقل له؟', o: ['git branch', 'git checkout -b', 'git merge', 'git clone'], a: 1 },
  { q: 'إيه معنى REST API؟', o: ['لغة برمجة', 'قاعدة بيانات', 'أسلوب لتصميم واجهات الويب باستخدام HTTP', 'مكتبة CSS'], a: 2 },
  { q: 'أي كلمة في SQL بتجيب بيانات من جدول؟', o: ['INSERT', 'UPDATE', 'SELECT', 'DROP'], a: 2 },
];
if (typeof module !== 'undefined') module.exports = { QUESTIONS };
