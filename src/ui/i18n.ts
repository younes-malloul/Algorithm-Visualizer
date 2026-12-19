import type { Language } from '../state/appState.ts'

export type DictKey =
  | 'title'
  | 'subtitle'
  | 'sortingTab'
  | 'pathfindingTab'
  | 'algorithm'
  | 'play'
  | 'pause'
  | 'step'
  | 'reset'
  | 'newArray'
  | 'testColors'
  | 'speed'
  | 'arraySize'
  | 'comparisons'
  | 'swaps'
  | 'time'
  | 'visited'
  | 'pathLength'
  | 'best'
  | 'average'
  | 'worst'
  | 'space'
  | 'complexity'
  | 'status'
  | 'idle'
  | 'running'
  | 'finished'
  | 'notFound'
  | 'found'
  | 'clearWalls'
  | 'clearVisited'
  | 'gridSize'
  | 'gridHint'
  | 'legendNormal'
  | 'legendComparing'
  | 'legendSorted'
  | 'legendPivot'
  | 'legendWall'
  | 'legendVisited'
  | 'legendPath'
  | 'legendStart'
  | 'legendEnd'
  | 'darkMode'
  | 'lightMode'
  | 'language'

export const dict: Record<Language, Record<DictKey, string>> = {
  ar: {
    title: 'مُصوِّر الخوارزميات',
    subtitle: 'شاهد الخوارزميات وهي تعمل خطوة بخطوة',
    sortingTab: 'الفرز',
    pathfindingTab: 'إيجاد المسار',
    algorithm: 'الخوارزمية',
    play: 'تشغيل',
    pause: 'إيقاف مؤقت',
    step: 'خطوة',
    reset: 'إعادة تعيين',
    newArray: 'مصفوفة جديدة',
    testColors: 'تجربة الألوان',
    speed: 'السرعة',
    arraySize: 'حجم المصفوفة',
    comparisons: 'المقارنات',
    swaps: 'التبديلات / الكتابات',
    time: 'الزمن',
    visited: 'الخلايا المزارة',
    pathLength: 'طول المسار',
    best: 'الأفضل',
    average: 'المتوسط',
    worst: 'الأسوأ',
    space: 'الذاكرة',
    complexity: 'التعقيد الزمني',
    status: 'الحالة',
    idle: 'جاهز',
    running: 'يعمل…',
    finished: 'اكتمل',
    notFound: 'لا يوجد مسار',
    found: 'وجد المسار',
    clearWalls: 'مسح الجدران',
    clearVisited: 'مسح النتيجة',
    gridSize: 'حجم الشبكة',
    gridHint: 'اسحب بالفأرة لرسم الجدران، واسحب نقطة البداية أو النهاية لنقلها.',
    legendNormal: 'عادي',
    legendComparing: 'قيد المقارنة',
    legendSorted: 'مرتب',
    legendPivot: 'المحور',
    legendWall: 'جدار',
    legendVisited: 'مزارة',
    legendPath: 'المسار',
    legendStart: 'البداية',
    legendEnd: 'النهاية',
    darkMode: 'الوضع الداكن',
    lightMode: 'الوضع الفاتح',
    language: 'English',
  },
  en: {
    title: 'Algorithm Visualizer',
    subtitle: 'Watch algorithms work step by step',
    sortingTab: 'Sorting',
    pathfindingTab: 'Pathfinding',
    algorithm: 'Algorithm',
    play: 'Play',
    pause: 'Pause',
    step: 'Step',
    reset: 'Reset',
    newArray: 'New array',
    testColors: 'Test colors',
    speed: 'Speed',
    arraySize: 'Array size',
    comparisons: 'Comparisons',
    swaps: 'Swaps / writes',
    time: 'Time',
    visited: 'Visited cells',
    pathLength: 'Path length',
    best: 'Best',
    average: 'Average',
    worst: 'Worst',
    space: 'Space',
    complexity: 'Time complexity',
    status: 'Status',
    idle: 'Ready',
    running: 'Running…',
    finished: 'Finished',
    notFound: 'No path found',
    found: 'Path found',
    clearWalls: 'Clear walls',
    clearVisited: 'Clear result',
    gridSize: 'Grid size',
    gridHint: 'Drag with the mouse to draw walls, and drag the start or end point to move it.',
    legendNormal: 'Normal',
    legendComparing: 'Comparing',
    legendSorted: 'Sorted',
    legendPivot: 'Pivot',
    legendWall: 'Wall',
    legendVisited: 'Visited',
    legendPath: 'Path',
    legendStart: 'Start',
    legendEnd: 'End',
    darkMode: 'Dark mode',
    lightMode: 'Light mode',
    language: 'العربية',
  },
}

export function t(lang: Language, key: DictKey): string {
  return dict[lang][key]
}
