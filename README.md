# Algorithm Visualizer — مُصوِّر الخوارزميات

تطبيق ويب (واجهة أمامية فقط، بلا خادم) يعرض كيف تعمل الخوارزميات خطوةً بخطوة بصريًا.

- **الفرز:** مصفوفة أرقام تُعرض كأعمدة، وتتحرك أثناء المقارنة والتبديل.
- **إيجاد المسار:** شبكة يرسم المستخدم جدرانها، وتُعرض الخلايا المزارة ثم المسار.
- **التحكم:** تشغيل، إيقاف مؤقت، خطوة بخطوة، سرعة، حجم المصفوفة.
- **الإحصاءات:** عدد المقارنات والتبديلات، الخلايا المزارة، طول المسار، الزمن، والتعقيد الزمني.
- **الواجهة:** عربية (RTL) وإنجليزية، ووضع داكن وفاتح.

## التقنيات

- Vite (قالب `vanilla-ts`) و TypeScript خالصة، دون React أو Vue أو أي إطار عمل
- Tailwind CSS عبر `@tailwindcss/vite`
- المولِّدات `function*` لإنتاج خطوات التنفيذ واحدة تلو الأخرى
- Vitest لاختبارات الوحدة
- GitHub Actions للنشر على GitHub Pages

## التشغيل

```bash
npm install
npm run dev
```

## الاختبارات والبناء

```bash
npm test
npm run build
npm run preview
```

## الخوارزميات

### الفرز (`src/algorithms/sorting/`)

| الخوارزمية | الأفضل | المتوسط | الأسوأ | الذاكرة |
| --- | --- | --- | --- | --- |
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |

كل خوارزمية تُنفَّذ واجهة `SortAlgorithm` في `src/algorithms/types.ts`،
وتعيد مولِّدًا ينتج خطوات من نوع `compare` أو `swap` أو `overwrite` أو
`markSorted` أو `pivot`.

### إيجاد المسار (`src/algorithms/pathfinding/`)

| الخوارزمية | الخاصية |
| --- | --- |
| BFS | أقصر مسار، يستكشف مستوى بعد مستوى |
| DFS | يتعمق أولا، ولا يضمن أقصر مسار |
| Dijkstra | أقصر مسار، يوسع أرخص عقدة أولا |
| A* | أقصر مسار، مع تقدير المسافة إلى الهدف (Manhattan) |

كل خوارزمية تُنفَّذ واجهة `PathAlgorithm`، وتعيد مولِّدًا ينتج خطوات
`visit` ثم خطوات `path`.

## بنية المشروع

```
src/
  main.ts                  # بناء الصفحة وربط الأحداث
  types.ts                 # Bar و BarState
  algorithms/
    types.ts               # SortAlgorithm و PathAlgorithm وخطواتهما
    sorting/               # خوارزميات الفرز الخمس + اختباراتها
    pathfinding/           # خوارزميات المسار الأربع + اختبارها
  state/
    appState.ts            # حالة التطبيق (اللغة، الوضع، المصفوفة، الشبكة)
  ui/
    i18n.ts                # قاموس العربية والإنجليزية
    renderBars.ts          # رسم الأعمدة
    grid.ts                # رسم الشبكة
    sortingRunner.ts       # تشغيل مولِّد الفرز خطوة بخطوة
    pathfindingRunner.ts   # تشغيل مولِّد المسار خطوة بخطوة
```

## إضافة خوارزمية جديدة

1. أنشئ ملفا في `src/algorithms/sorting/` أو `src/algorithms/pathfinding/`.
2. نفِّذ الواجهة الموحدة (`SortAlgorithm` أو `PathAlgorithm`) بمولِّد `function*`.
3. أضف الخوارزمية إلى قائمة `sortingAlgorithms` أو `pathfindingAlgorithms`.
4. أضف اختبارا في ملف `*.test.ts` يتحقق من أنها تعمل على مصفوفة غير مرتبة
   ومرتبة ومعكوسة.

## النشر

عند الرفع إلى الفرع `main` ينشر GitHub Actions المشروع تلقائيا على
GitHub Pages عبر الملف `.github/workflows/deploy.yml`.
رابط التجربة المباشرة: https://younes-malloul.github.io/Algorithm-Visualizer/
