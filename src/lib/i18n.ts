import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";

// ─────────────────────────────────────────────────────────────────────────────
// Chrome (i18next resources) — keyed strings used across the UI shell.
// ─────────────────────────────────────────────────────────────────────────────

const en = {
  brand: "AlgoNova",
  tagline: "Your journey to mastering algorithms starts here",
  welcome: "Welcome to AlgoNova",
  login: "Login",
  register: "Register",
  registerCta: "Don't have an account? Register",
  guest: "Continue as Guest",
  email: "Email",
  password: "Password",
  name: "Full name",
  username: "Username",
  signIn: "Sign in",
  signUp: "Create account",
  back: "Back",
  logout: "Logout",
  dashboard: "Dashboard",
  algorithms: "Algorithms",
  search: "Search algorithms…",
  guestBanner: "You're browsing as a guest. Sign up to save your progress and earn XP.",
  specQuestion: "What is your specialization?",
  pathQuestion: "How would you like to start?",
  takeAssessment: "Take a Level Assessment Test",
  takeAssessmentDesc: "Answer questions based on your specialization and we'll place you at the right level.",
  startScratch: "Start from Scratch",
  startScratchDesc: "Begin from the very beginning with Foundations.",
  se: "Software Engineering",
  seDesc: "Master the algorithms behind real software systems.",
  ai: "Artificial Intelligence",
  aiDesc: "From search trees to neural nets — the math behind machines.",
  cs: "Cybersecurity",
  csDesc: "Encryption, hashing, and the algorithms that defend systems.",
  gd: "Game Development",
  gdDesc: "Pathfinding, physics, and procedural worlds.",
  novice: "Novice",
  apprentice: "Apprentice",
  engineer: "Engineer",
  expert: "Expert",
  master: "Master",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  difficulty: "Difficulty",
  xpReward: "XP Reward",
  explanation: "Explanation",
  visualization: "Visualization",
  pseudocode: "Pseudocode",
  implementation: "Implementation",
  complexity: "Complexity Analysis",
  applications: "Real-World Applications",
  quiz: "Quiz",
  challenge: "Challenge",
  play: "Play",
  pause: "Pause",
  reset: "Reset",
  stepFwd: "Step →",
  stepBack: "← Step",
  speed: "Speed",
  customInput: "Custom input",
  apply: "Apply",
  runCode: "Run code",
  expected: "Expected",
  yourOutput: "Your output",
  correct: "Correct!",
  incorrect: "Incorrect",
  submitQuiz: "Submit answer",
  nextQuestion: "Next question",
  quizComplete: "Quiz complete",
  helloName: "Hello",
  continueLearning: "Continue learning",
  recommended: "Recommended next",
  overallProgress: "Overall progress",
  achievements: "Achievements",
  weeklyActivity: "Weekly activity",
  lessonsCompleted: "Lessons completed",
  quizzesPassed: "Quizzes passed",
  challengesSolved: "Challenges solved",
  adminPanel: "Admin Panel",
  totalUsers: "Total users",
  activeWeek: "Active this week",
  topAlgorithms: "Most viewed algorithms",
  passRates: "Quiz pass rates",
};

const ar: typeof en = {
  brand: "ألجو​نوفا",
  tagline: "رحلتك لإتقان الخوارزميات تبدأ هنا",
  welcome: "مرحبًا بك في ألجو​نوفا",
  login: "تسجيل الدخول",
  register: "إنشاء حساب",
  registerCta: "ليس لديك حساب؟ سجّل الآن",
  guest: "المتابعة كزائر",
  email: "البريد الإلكتروني",
  password: "كلمة المرور",
  name: "الاسم الكامل",
  username: "اسم المستخدم",
  signIn: "دخول",
  signUp: "إنشاء حساب",
  back: "رجوع",
  logout: "تسجيل الخروج",
  dashboard: "لوحة التحكم",
  algorithms: "الخوارزميات",
  search: "ابحث عن خوارزمية…",
  guestBanner: "أنت تتصفّح كزائر. سجّل لحفظ تقدّمك واكتساب نقاط الخبرة.",
  specQuestion: "ما هو تخصّصك؟",
  pathQuestion: "كيف تودّ البدء؟",
  takeAssessment: "خوض اختبار تحديد المستوى",
  takeAssessmentDesc: "أجب على أسئلة في تخصّصك لنضعك في المستوى المناسب.",
  startScratch: "البدء من الصفر",
  startScratchDesc: "ابدأ من البداية مع الأساسيات.",
  se: "هندسة البرمجيات",
  seDesc: "أتقن الخوارزميات وراء الأنظمة البرمجية الحقيقية.",
  ai: "الذكاء الاصطناعي",
  aiDesc: "من أشجار البحث إلى الشبكات العصبية — الرياضيات وراء الآلات.",
  cs: "الأمن السيبراني",
  csDesc: "التشفير والتجزئة والخوارزميات التي تحمي الأنظمة.",
  gd: "تطوير الألعاب",
  gdDesc: "إيجاد المسارات، الفيزياء، والعوالم التوليدية.",
  novice: "مبتدئ",
  apprentice: "متدرّب",
  engineer: "مهندس",
  expert: "خبير",
  master: "محترف",
  beginner: "مبتدئ",
  intermediate: "متوسّط",
  advanced: "متقدّم",
  difficulty: "الصعوبة",
  xpReward: "مكافأة الخبرة",
  explanation: "الشرح",
  visualization: "التصوّر",
  pseudocode: "الكود الافتراضي",
  implementation: "التطبيق",
  complexity: "تحليل التعقيد",
  applications: "التطبيقات الواقعية",
  quiz: "اختبار قصير",
  challenge: "تحدّي",
  play: "تشغيل",
  pause: "إيقاف",
  reset: "إعادة",
  stepFwd: "خطوة ←",
  stepBack: "→ خطوة",
  speed: "السرعة",
  customInput: "إدخال مخصّص",
  apply: "تطبيق",
  runCode: "تشغيل الكود",
  expected: "المتوقّع",
  yourOutput: "ناتجك",
  correct: "إجابة صحيحة!",
  incorrect: "إجابة خاطئة",
  submitQuiz: "إرسال الإجابة",
  nextQuestion: "السؤال التالي",
  quizComplete: "اكتمل الاختبار",
  helloName: "أهلاً",
  continueLearning: "تابع التعلّم",
  recommended: "الموصى به التالي",
  overallProgress: "التقدّم العام",
  achievements: "الإنجازات",
  weeklyActivity: "النشاط الأسبوعي",
  lessonsCompleted: "الدروس المكتملة",
  quizzesPassed: "الاختبارات الناجحة",
  challengesSolved: "التحديات المحلولة",
  adminPanel: "لوحة الإدارة",
  totalUsers: "إجمالي المستخدمين",
  activeWeek: "النشطون هذا الأسبوع",
  topAlgorithms: "الخوارزميات الأكثر مشاهدة",
  passRates: "معدّلات النجاح في الاختبارات",
  
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: { en: { translation: en }, ar: { translation: ar } },
    lng: typeof window !== "undefined" ? localStorage.getItem("algonova:lang") || "en" : "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });
}

export default i18n;
export type Lang = "en" | "ar";

// ─────────────────────────────────────────────────────────────────────────────
// Content translations (en → ar) — quiz Qs, options, explains, UI phrases,
// category labels, playground captions, buttons, empty states, etc.
// Anything user-facing that isn't a t() key is looked up here.
// Missing keys fall back to the original English string.
// ─────────────────────────────────────────────────────────────────────────────

export const CONTENT_AR: Record<string, string> = {
  // ── Categories & specializations ──────────────────────────────────────────
  Foundations: "الأساسيات",
  "Data Structures": "بنى البيانات",
  Sorting: "الترتيب",
  Searching: "البحث",
  Graphs: "الرسوم البيانية",
  AI: "الذكاء الاصطناعي",
  Security: "الأمن",
  Game: "الألعاب",
  All: "الكل",
  Core: "أساسي",
  SE: "هندسة",
  "Game Dev": "ألعاب",

  // ── AppShell / navigation ─────────────────────────────────────────────────
  "Toggle language": "تبديل اللغة",
  "Toggle theme": "تبديل السمة",

  // ── Welcome page ──────────────────────────────────────────────────────────
  "Interactive learning · v1.0": "تعلّم تفاعلي · الإصدار 1.0",
  "20+ Algorithms": "أكثر من 20 خوارزمية",
  "4 Tracks": "4 مسارات",
  Interactive: "تفاعلي",
  "your_username": "اسم_المستخدم",
  "3+ chars, letters/numbers/_": "3 أحرف فأكثر (حروف/أرقام/_)",
  "At least 6 characters.": "6 أحرف على الأقل.",
  "Signing in…": "جارٍ الدخول…",
  "Creating account…": "جارٍ إنشاء الحساب…",
  "No account?": "لا تملك حسابًا؟",
  "No email verification required — you'll be signed in immediately.":
    "لا حاجة للتحقق من البريد — سيتم تسجيل دخولك مباشرة.",
  "Welcome back!": "مرحبًا بعودتك!",
  "Account created!": "تم إنشاء الحساب!",
  "Login failed": "فشل تسجيل الدخول",
  "Registration failed": "فشل إنشاء الحساب",
  "Student learning algorithms on a laptop": "طالب يتعلّم الخوارزميات على حاسوب محمول",

  // ── Onboarding ────────────────────────────────────────────────────────────
  "1. Specialization": "١. التخصّص",
  "2. Path": "٢. المسار",
  "Pick the track that aligns with your goals — you can dive into others later.":
    "اختر المسار الذي يتوافق مع أهدافك — يمكنك استكشاف الآخرين لاحقًا.",
  "Both paths give you full access — pick what feels right.":
    "كلا المسارين يمنحك وصولًا كاملًا — اختر ما يناسبك.",
  "Choose this path": "اختر هذا المسار",
  "Let's begin from Foundations": "لنبدأ من الأساسيات",

  // ── Dashboard ─────────────────────────────────────────────────────────────
  "Guest": "زائر",
  "Start Learning": "ابدأ التعلّم",
  Start: "ابدأ",
  Continue: "تابع",
  Streak: "السلسلة",
  "Sign in to start tracking your streak.": "سجّل الدخول لتتبّع سلسلة نشاطك.",
  "Loading your activity…": "جارٍ تحميل نشاطك…",
  day: "يوم",
  days: "أيام",
  "Longest:": "الأطول:",
  "Active days:": "أيام النشاط:",
  "This week": "هذا الأسبوع",
  "Lessons, quizzes, and XP per day — last 7 days.":
    "الدروس والاختبارات ونقاط الخبرة يوميًا — آخر 7 أيام.",
  "Sign in to see your activity chart.": "سجّل الدخول لرؤية مخطط نشاطك.",
  Lessons: "دروس",
  Quizzes: "اختبارات",
  "XP this week": "خبرة هذا الأسبوع",
  "My Track": "مساري",
  Algorithms: "الخوارزميات",
  "Your placement": "مستواك",
  "Based on your assessment.": "استنادًا إلى اختبار التحديد.",
  "Score:": "النتيجة:",
  "Recommended start:": "بداية مقترحة:",
  "Take the placement assessment to get a recommended starting lesson.":
    "خُذ اختبار تحديد المستوى للحصول على درس بداية مقترح.",
  "Take assessment": "خذ الاختبار",

  // ── Algorithms index ──────────────────────────────────────────────────────
  "Admin view — every lesson across all specializations.":
    "عرض المشرف — كل الدروس عبر جميع التخصصات.",
  "Your specialization track. Complete lessons in order to unlock the next.":
    "مسار تخصّصك. أكمل الدروس بالترتيب لفتح التالي.",
  "Search by name, category…": "ابحث بالاسم أو الفئة…",
  "No algorithms match your search.": "لا توجد خوارزميات تطابق بحثك.",
  Completed: "مكتمل",
  Preview: "معاينة",
  Complete: "أكمل",
  "first": "أولًا",

  // ── LessonShell ───────────────────────────────────────────────────────────
  "All algorithms": "كل الخوارزميات",
  "Interactive Demo": "عرض تفاعلي",
  Code: "الكود",
  "Lesson completed": "الدرس مكتمل",
  "Mark lesson complete": "علّم الدرس كمكتمل",
  "Pass the quiz below to fully unlock the next lesson in your track.":
    "اجتز الاختبار أدناه لفتح الدرس التالي في مسارك بالكامل.",
  "You've already passed this quiz.": "لقد اجتزت هذا الاختبار بالفعل.",
  "is locked": "مقفل",
  "first to unlock this lesson.": "أولًا لفتح هذا الدرس.",
  "Open": "افتح",
  "Not in your specialization": "ليس ضمن تخصّصك",
  "belongs to a different specialization track. Focus on your own track to earn XP and unlock lessons.":
    "ينتمي إلى مسار تخصّص مختلف. ركّز على مسارك لكسب الخبرة وفتح الدروس.",
  "Back to my lessons": "العودة إلى دروسي",
  "Coming soon": "قريبًا",
  "Full interactive lesson coming soon": "الدرس التفاعلي الكامل قريبًا",
  "This lesson is still being authored. It cannot be completed, awards no XP, and does not unlock the next lesson in your track yet.":
    "لا يزال هذا الدرس قيد الإعداد. لا يمكن إكماله ولا يمنح خبرة ولا يفتح الدرس التالي بعد.",
  "Unavailable — lesson not yet published": "غير متاح — الدرس لم يُنشر بعد",
  "Algorithm not found": "الخوارزمية غير موجودة",
  "Back to algorithms": "العودة إلى الخوارزميات",

  // ── Quiz component ────────────────────────────────────────────────────────
  Question: "سؤال",
  of: "من",
  Score: "النتيجة",
  Submit: "إرسال",
  Finish: "إنهاء",
  "Next question": "السؤال التالي",
  "Quiz complete!": "اكتمل الاختبار!",
  "You scored": "حصلت على",
  "Try again": "حاول مجددًا",

  // ── StepPlayer ────────────────────────────────────────────────────────────
  Play: "تشغيل",
  Pause: "إيقاف",
  Step: "خطوة",
  "Speed:": "السرعة:",
  "ms / step": "مللي/خطوة",

  // ── Assessment page ───────────────────────────────────────────────────────
  "Placement Assessment": "اختبار تحديد المستوى",
  "Find your starting point": "اعثر على نقطة انطلاقك",
  "questions · tailored to your specialization": "سؤالًا · مُخصّصة لتخصّصك",
  "Pick the best answer": "اختر الإجابة الأصح",
  Correct: "صحيح",
  "Not quite": "ليس تمامًا",
  "See my placement": "شاهد مستواي",
  "Placement complete — beginner": "اكتمل التحديد — مبتدئ",
  "Placement complete — intermediate": "اكتمل التحديد — متوسّط",
  "Placement complete — advanced": "اكتمل التحديد — متقدّم",
  Strengths: "نقاط القوة",
  "To improve": "للتحسين",
  "Keep practicing across topics.": "استمر في التمرين على المواضيع.",
  "No weak spots detected — great!": "لم تُرصد نقاط ضعف — رائع!",
  "Recommended starting lesson": "الدرس المقترح للبدء",
  "earlier lessons unlocked as already-mastered.":
    "دروس سابقة فُتحت باعتبارها متقنة مسبقًا.",
  "Skip for now": "تخطَّ الآن",
  "Start learning": "ابدأ التعلّم",
  "Saving…": "جارٍ الحفظ…",
  "Could not save your assessment": "تعذّر حفظ اختبارك",

  // ── Admin ─────────────────────────────────────────────────────────────────
  Admin: "المشرف",
  "Control Center": "مركز التحكم",
  "Real-time platform metrics from your database":
    "مقاييس المنصة اللحظية من قاعدة بياناتك",
  "Admin Access": "صلاحية المشرف",
  "Total users": "إجمالي المستخدمين",
  "Active this week": "النشطون هذا الأسبوع",
  Published: "منشور",
  "Published lessons": "الدروس المنشورة",
  "Most completed lessons": "الدروس الأكثر اكتمالًا",
  "Real completion counts across all students.":
    "أعداد الإكمال الفعلية عبر جميع الطلاب.",
  "Registered users": "المستخدمون المسجّلون",
  "Loading…": "جارٍ التحميل…",
  "No registered students yet.": "لا يوجد طلاب مسجّلون بعد.",
  Name: "الاسم",
  Spec: "التخصّص",
  Level: "المستوى",
  XP: "خبرة",
  Overview: "نظرة عامة",
  Users: "المستخدمون",
  Activity: "النشاط",
  Content: "المحتوى",
  "Total XP earned": "إجمالي نقاط الخبرة المكتسبة",
  "Avg XP / user": "متوسّط الخبرة لكل مستخدم",
  "Lessons completed": "الدروس المكتملة",
  "Quizzes passed": "الاختبارات المجتازة",
  "Assessments taken": "اختبارات التحديد المُنجزة",
  "Search by name or email…": "ابحث بالاسم أو البريد…",
  Specialization: "التخصّص",
  All: "الكل",
  "Export CSV": "تصدير CSV",
  Showing: "عرض",
  "No results.": "لا توجد نتائج.",
  Email: "البريد الإلكتروني",
  Lessons: "الدروس",
  "Last active": "آخر نشاط",
  "Recent activity": "النشاط الأخير",
  "Latest 200 events from all users.": "آخر 200 حدث لجميع المستخدمين.",
  Kind: "النوع",
  When: "الوقت",
  User: "المستخدم",
  Item: "العنصر",
  "No activity yet.": "لا يوجد نشاط بعد.",
  lesson: "درس",
  quiz: "اختبار",
  challenge: "تحدٍّ",
  assessment: "تحديد مستوى",
  Draft: "مسودّة",
  easy: "سهل",
  medium: "متوسّط",
  hard: "صعب",


  // ── Common toasts / errors ────────────────────────────────────────────────
  "Progress could not be loaded": "تعذّر تحميل تقدّمك",
  "Failed to load your progress": "تعذّر تحميل تقدّمك",

  // ── Category labels used inline ───────────────────────────────────────────
  foundations: "الأساسيات",
  "data-structures": "بنى البيانات",
  sorting: "الترتيب",
  searching: "البحث",
  graph: "رسم بياني",
  ai: "ذكاء اصطناعي",
  security: "أمن",
  game: "لعبة",
  easy: "سهل",
  medium: "متوسّط",
  hard: "صعب",

  // ── Assessment questions ──────────────────────────────────────────────────
  "What is the result of `true AND false`?": "ما ناتج `true AND false`؟",
  "true": "صحيح",
  "false": "خطأ",
  "null": "لا شيء",
  "error": "خطأ",
  "Which operator means 'not equal' in most languages?":
    "أي معامل يعني «لا يساوي» في معظم اللغات؟",
  "A `for` loop is mainly used to…": "تُستخدم حلقة `for` أساسًا لـ…",
  "Make a decision": "اتخاذ قرار",
  "Repeat code a number of times": "تكرار الكود عددًا من المرّات",
  "Define a variable": "تعريف متغيّر",
  "Stop the program": "إيقاف البرنامج",
  "Which of these is a valid variable name in most languages?":
    "أيّ من هذه اسم متغيّر صالح في معظم اللغات؟",
  "user age": "user age",
  "user-age": "user-age",
  "What does `if (x > 0)` check?": "ماذا تتحقّق `if (x > 0)`؟",
  "Whether x is negative": "هل x سالب",
  "Whether x is positive": "هل x موجب",
  "Whether x equals 0": "هل x يساوي 0",
  "Whether x is a string": "هل x نصّ",
  "What is the index of the first element of an array in most languages?":
    "ما فهرس أول عنصر في المصفوفة في معظم اللغات؟",
  "depends": "يعتمد",
  "Accessing `arr[5]` on an array of length 3 typically…":
    "الوصول إلى `arr[5]` في مصفوفة طولها 3 عادةً…",
  "Returns 0": "يُعيد 0",
  "Returns the last element": "يُعيد آخر عنصر",
  "Throws / returns undefined": "يرمي خطأ / يُعيد undefined",
  "Resizes the array": "يُغيّر حجم المصفوفة",
  "Which complexity is fastest for large n?": "أيّ تعقيد هو الأسرع لـ n كبيرة؟",
  "Binary search on a sorted array runs in…":
    "البحث الثنائي على مصفوفة مرتّبة يعمل في…",
  "Every recursive function must have…": "كل دالة تعاودية يجب أن تحتوي على…",
  "A loop": "حلقة",
  "A base case": "حالة أساس",
  "A class": "صنف",
  "A global variable": "متغيّر عام",
  "A stack follows which order?": "المكدس يتبع أي ترتيب؟",
  "FIFO": "FIFO (الأول داخلًا الأول خارجًا)",
  "LIFO": "LIFO (الأخير داخلًا الأول خارجًا)",
  "Random": "عشوائي",
  "Sorted": "مرتّب",
  "A queue follows which order?": "الطابور يتبع أي ترتيب؟",
  "Average lookup time of a hash table is…":
    "متوسط زمن البحث في جدول التجزئة هو…",
  "Bubble sort's worst-case time is…": "أسوأ زمن لترتيب الفقاعة هو…",
  "BFS typically uses which data structure?": "BFS يستخدم عادةً أي بنية بيانات؟",
  "Stack": "مكدس",
  "Queue": "طابور",
  "Heap": "كومة",
  "Tree": "شجرة",
  "DFS is naturally implemented with…": "DFS يُنفّذ طبيعيًا بـ…",
  "Stack or recursion": "مكدس أو تعاودية",
  "Hash map": "خريطة تجزئة",
  "Array only": "مصفوفة فقط",
  "Merge sort's time complexity is…": "تعقيد ترتيب الدمج هو…",
  "Dijkstra's algorithm finds…": "خوارزمية Dijkstra تجد…",
  "Cycles": "الدورات",
  "Shortest paths from a source": "أقصر المسارات من مصدر",
  "Strongly connected components": "المكوّنات المتّصلة بقوّة",
  "Topological order": "الترتيب الطوبولوجي",
  "A binary search tree allows search in average…":
    "شجرة البحث الثنائي تسمح بالبحث في المتوسط…",
  "Quick sort's average complexity is…": "متوسط تعقيد الترتيب السريع هو…",
  "K-means clustering groups data based on…":
    "تجميع K-Means يُجمّع البيانات استنادًا إلى…",
  "Labels": "التسميات",
  "Distance to centroids": "المسافة إلى المراكز",
  "Random selection": "اختيار عشوائي",
  "Time of arrival": "وقت الوصول",
  "KNN is a…": "KNN هي…",
  "Clustering algorithm": "خوارزمية تجميع",
  "Classification algorithm": "خوارزمية تصنيف",
  "Sorting algorithm": "خوارزمية ترتيب",
  "Graph algorithm": "خوارزمية رسم بياني",
  "Gradient descent minimizes…": "الانحدار التدرّجي يُصغّر…",
  "The dataset": "مجموعة البيانات",
  "A loss function": "دالة الخسارة",
  "Memory usage": "استخدام الذاكرة",
  "The learning rate": "معدّل التعلّم",
  "Which is supervised learning?": "أيّها تعلّم مُوجَّه؟",
  "K-means": "K-Means",
  "KNN classification": "تصنيف KNN",
  "PCA": "PCA",
  "DBSCAN": "DBSCAN",
  "A high learning rate in gradient descent often causes…":
    "معدّل تعلّم مرتفع في الانحدار التدرّجي يسبّب غالبًا…",
  "Faster guaranteed convergence": "تقارب أسرع مضمون",
  "Overshooting / divergence": "تجاوز / تباعد",
  "Better accuracy always": "دقة أعلى دائمًا",
  "Nothing": "لا شيء",
  "Feature scaling helps which algorithm most?":
    "قياس الميزات يفيد أيّ خوارزمية أكثر؟",
  "Decision trees": "أشجار القرار",
  "KNN / gradient methods": "KNN / طرق التدرّج",
  "Bubble sort": "ترتيب الفقاعة",
  "BFS": "BFS",
  "A Caesar cipher works by…": "شيفرة قيصر تعمل عبر…",
  "Hashing": "التجزئة",
  "Shifting letters": "إزاحة الحروف",
  "Public-key crypto": "التشفير بالمفتاح العام",
  "Reversing bytes": "عكس البايتات",
  "SHA-256 is a…": "SHA-256 هي…",
  "Symmetric cipher": "شيفرة متماثلة",
  "Hash function": "دالة تجزئة",
  "Public-key cipher": "شيفرة بمفتاح عام",
  "Compression algorithm": "خوارزمية ضغط",
  "RSA security relies on…": "أمان RSA يعتمد على…",
  "Difficulty of factoring large primes": "صعوبة تحليل أعداد أوّلية كبيرة",
  "Letter frequency": "تكرار الحروف",
  "Hash collisions": "تصادمات التجزئة",
  "Random shuffling": "خلط عشوائي",
  "A hash function should be…": "دالة التجزئة يجب أن تكون…",
  "Reversible": "قابلة للعكس",
  "One-way": "أحادية الاتجاه",
  "Slow only on encryption": "بطيئة عند التشفير فقط",
  "Random per call": "عشوائية في كل استدعاء",
  "Public-key crypto uses…": "تشفير المفتاح العام يستخدم…",
  "One shared key": "مفتاح مشترك واحد",
  "Two keys (public + private)": "مفتاحان (عام + خاص)",
  "No keys": "بلا مفاتيح",
  "A password only": "كلمة مرور فقط",
  "Which is a symmetric cipher?": "أيّها شيفرة متماثلة؟",
  "RSA": "RSA",
  "AES": "AES",
  "SHA-256": "SHA-256",
  "ECC": "ECC",
  "Pathfinding in games most often uses…":
    "إيجاد المسارات في الألعاب يستخدم غالبًا…",
  "A* search": "بحث A*",
  "AABB collision means…": "تصادم AABB يعني…",
  "Axis-Aligned Bounding Box": "صندوق محاذاة للمحاور",
  "All-Angle Bounding Box": "صندوق شامل الزوايا",
  "Average Box Boundary": "متوسط حدود الصندوق",
  "Adaptive Boundary Box": "صندوق حدود تكيّفي",
  "BFS is suitable for…": "BFS مناسب لـ…",
  "Shortest path in unweighted grids": "أقصر مسار في الشبكات غير الموزونة",
  "Sorting items": "ترتيب العناصر",
  "Hashing strings": "تجزئة النصوص",
  "Encryption": "التشفير",
  "Two circles overlap when…": "دائرتان تتداخلان عندما…",
  "Distance < sum of radii": "المسافة < مجموع نصفي القطر",
  "Distance > sum of radii": "المسافة > مجموع نصفي القطر",
  "Distance == 0 only": "المسافة = 0 فقط",
  "Always": "دائمًا",
  "A* uses a heuristic that should be…":
    "A* يستخدم دالة تخمينية يجب أن تكون…",
  "Overestimating": "مُبالِغة",
  "Admissible (never overestimates)": "مقبولة (لا تُبالغ أبدًا)",
  "Negative": "سالبة",
  "An entity-component system primarily relies on…":
    "نظام الكيان-المكوّن يعتمد أساسًا على…",
  "Inheritance trees": "أشجار الوراثة",
  "Composition of components": "تركيب المكوّنات",
  "Recursion only": "تعاودية فقط",
  "Global state": "حالة عامة",

  // ── Common quiz options across many lessons ───────────────────────────────
  "O(1)": "O(1)",
  "O(log n)": "O(log n)",
  "O(n)": "O(n)",
  "O(n log n)": "O(n log n)",
  "O(n²)": "O(n²)",
  "O(2ⁿ)": "O(2ⁿ)",
  "O(V)": "O(V)",
  "O(E)": "O(E)",
  "O(V + E)": "O(V + E)",
  "O(V²)": "O(V²)",
  "O(V log V)": "O(V log V)",
  "O((V + E) log V)": "O((V + E) log V)",
  "O(V!)": "O(V!)",
  "O(k log n)": "O(k log n)",
  "O(3n)": "O(3n)",
  "O(n + 7)": "O(n + 7)",

  // ── Lesson: arrays ────────────────────────────────────────────────────────
  "What is the index of the first element of an array?":
    "ما فهرس أول عنصر في المصفوفة؟",
  "depends on the language": "يعتمد على اللغة",
  "Time complexity of reading arr[i]?":
    "تعقيد قراءة arr[i]؟",
  "Time complexity of inserting at the beginning?":
    "تعقيد الإدراج في البداية؟",
  "Every element must shift one position.":
    "كل عنصر يجب أن ينزاح موقعًا واحدًا.",
  "Given arr = [4, 8, 15, 16, 23], what is arr[3]?":
    "لو arr = [4, 8, 15, 16, 23]، فما arr[3]؟",
  "Which operation is amortized O(1) on a dynamic array?":
    "أي عملية تكون O(1) في المتوسط على مصفوفة ديناميكية؟",
  "Insert at start": "إدراج في البداية",
  "Push to end": "دفع إلى النهاية",
  "Delete from middle": "حذف من المنتصف",
  "Reverse": "عكس",

  // ── Lesson: big-o ─────────────────────────────────────────────────────────
  "Which is the FASTEST growth rate?": "أيّ معدّل نمو هو الأسرع؟",
  "An algorithm runs 3n + 7 steps. Its Big-O is…":
    "خوارزمية تُنفّذ 3n + 7 خطوات. تعقيدها Big-O هو…",
  "Two nested loops over n elements typically cost…":
    "حلقتان متداخلتان على n عنصر تكلّفان عادةً…",
  "Which complexity class becomes impractical fastest?":
    "أيّ فئة تعقيد تصبح غير عملية بأسرع وقت؟",
  "Why do we drop constants in Big-O?":
    "لماذا نُهمل الثوابت في Big-O؟",
  "They're hard to compute": "يصعب حسابها",
  "Hardware varies, growth rate doesn't":
    "العتاد يختلف، لكن معدّل النمو لا يختلف",
  "Constants are always 1": "الثوابت دائمًا 1",
  "To make the formula shorter": "لتقصير الصيغة",

  // ── Lesson: binary-search ─────────────────────────────────────────────────
  "What is the time complexity of binary search?":
    "ما تعقيد البحث الثنائي؟",
  "Binary search requires the array to be…":
    "البحث الثنائي يتطلّب أن تكون المصفوفة…",
  "Empty": "فارغة",
  "Unique": "فريدة",
  "Of even length": "ذات طول زوجي",
  "Roughly how many comparisons does binary search need for 1,000,000 items?":
    "تقريبًا كم مقارنة يحتاج البحث الثنائي لـ 1,000,000 عنصر؟",
  "~10": "~10",
  "~20": "~20",
  "~1,000": "~1,000",
  "~1,000,000": "~1,000,000",
  "log₂(1,000,000) ≈ 20.": "log₂(1,000,000) ≈ 20.",
  "If arr[mid] < target, which half do you keep?":
    "إذا كان arr[mid] < الهدف، أي نصف تحتفظ به؟",
  "Left": "الأيسر",
  "Right": "الأيمن",
  "Both": "كلاهما",
  "Neither": "لا شيء",
  "What does binary search return when the target is not found (typical convention)?":
    "ماذا يُعيد البحث الثنائي عند عدم إيجاد الهدف (العُرف الشائع)؟",
  "Throws an error": "يرمي خطأً",

  // ── Lesson: bubble-sort ───────────────────────────────────────────────────
  "What is the worst-case time complexity of Bubble Sort?":
    "ما أسوأ تعقيد زمني لترتيب الفقاعة؟",
  "After the first complete pass, where is the largest element guaranteed to be?":
    "بعد أول تمريرة كاملة، أين يكون أكبر عنصر مضمونًا؟",
  "At the start": "في البداية",
  "At the end": "في النهاية",
  "In the middle": "في المنتصف",
  "Unknown": "غير معروف",
  "What is the space complexity of Bubble Sort?":
    "ما تعقيد المكان لترتيب الفقاعة؟",
  "Bubble Sort is stable — what does that mean?":
    "ترتيب الفقاعة مستقر — ماذا يعني ذلك؟",
  "It never crashes": "لا يتعطّل أبدًا",
  "Equal elements keep their relative order":
    "العناصر المتساوية تحافظ على ترتيبها النسبي",
  "It uses constant memory": "يستخدم ذاكرة ثابتة",
  "It always runs in O(n)": "يعمل دائمًا في O(n)",
  "Best-case complexity with early-exit on a sorted array?":
    "أفضل تعقيد مع الخروج المبكر على مصفوفة مرتّبة؟",

  // ── Lesson: caesar-cipher ─────────────────────────────────────────────────
  "How many possible keys does the Caesar cipher have (English alphabet)?":
    "كم مفتاحًا ممكنًا لشيفرة قيصر (الأبجدية الإنجليزية)؟",
  "Is the Caesar cipher symmetric or asymmetric?":
    "هل شيفرة قيصر متماثلة أم غير متماثلة؟",
  "Symmetric": "متماثلة",
  "Asymmetric": "غير متماثلة",
  "Which attack defeats Caesar instantly?":
    "أي هجوم يهزم قيصر فورًا؟",
  "Side-channel": "قناة جانبية",
  "Brute force / frequency analysis": "قوّة غاشمة / تحليل تكرار",
  "Quantum": "كمّي",
  "Replay attack": "هجوم إعادة",
  "Decrypting Caesar with key K is the same as encrypting with…":
    "فك تشفير قيصر بمفتاح K مماثل للتشفير بـ…",
  "Should you use Caesar to protect real secrets?":
    "هل تستخدم قيصر لحماية أسرار فعلية؟",
  "Yes": "نعم",
  "Only for short messages": "للرسائل القصيرة فقط",
  "Only with K > 13": "فقط مع K > 13",
  "No — educational only": "لا — تعليمي فقط",

  // ── Lesson: collision-detection ───────────────────────────────────────────
  "What does AABB stand for?": "بماذا تُختصر AABB؟",
  "Always-Adjusted Bounding Box": "صندوق حدود دائم التعديل",
  "Approximate Adjacent Body Box": "صندوق جسم مجاور تقريبي",
  "Array of Adjacent Bit Bins": "مصفوفة صناديق بت مجاورة",
  "Two AABBs overlap when both axes overlap. True or false?":
    "يتداخل صندوقا AABB عند تداخل كلا المحورين. صواب أم خطأ؟",
  "True": "صواب",
  "False": "خطأ",
  "Why compare squared distance for circles instead of distance?":
    "لماذا نقارن المسافة المربّعة للدوائر بدل المسافة؟",
  "More accurate": "أدقّ",
  "Avoid an expensive sqrt": "تجنّب جذر تربيعي مكلف",
  "Required by the spec": "مطلوب في المواصفة",
  "Smaller numbers": "أرقام أصغر",
  "Naive pairwise collision detection on n objects costs…":
    "كشف التصادم الساذج للأزواج على n جسم يكلّف…",
  "Which technique speeds up the broad phase?":
    "أي تقنية تُسرّع المرحلة العريضة؟",
  "Quadtree / spatial grid": "شجرة رباعية / شبكة مكانية",
  "Hashing the textures": "تجزئة الأنسجة",
  "Lowering FPS": "خفض الإطارات في الثانية",

  // ── Lesson: bfs / dfs / dijkstra ──────────────────────────────────────────
  "BFS uses which data structure?": "BFS يستخدم أي بنية بيانات؟",
  "BFS finds the shortest path when edges are…":
    "BFS يجد أقصر مسار عندما تكون الأضلاع…",
  "Weighted": "موزونة",
  "Unweighted": "غير موزونة",
  "Directed": "موجّهة",
  "Time complexity of BFS?": "تعقيد BFS؟",
  "BFS explores nodes…": "BFS يستكشف العقد…",
  "Depth first": "عمقًا أولًا",
  "Level by level": "مستوى تلو الآخر",
  "Right to left": "من اليمين لليسار",
  "Common BFS application?": "تطبيق شائع لـ BFS؟",
  "Quick sort": "الترتيب السريع",
  "Shortest path on unweighted graphs":
    "أقصر مسار على رسوم غير موزونة",
  "Compression": "الضغط",
  "DFS uses which data structure?": "DFS يستخدم أي بنية بيانات؟",
  "Stack (or recursion)": "مكدس (أو تعاودية)",
  "DFS explores nodes…": "DFS يستكشف العقد…",
  "Deep before wide": "عميقًا قبل العرض",
  "Reverse order": "بالترتيب المعكوس",
  "Time complexity of DFS?": "تعقيد DFS؟",
  "Which problem is naturally solved with DFS?":
    "أي مشكلة تُحلّ طبيعيًا بـ DFS؟",
  "Shortest path on unweighted graph":
    "أقصر مسار على رسم غير موزون",
  "Topological sort": "ترتيب طوبولوجي",
  "Recursive DFS depth is bounded by…":
    "عمق DFS التعاودي محدود بـ…",
  "Longest path length": "طول أطول مسار",
  "V²": "V²",
  "Dijkstra finds…": "Dijkstra تجد…",
  "Longest path": "أطول مسار",
  "Shortest path from a source": "أقصر مسار من مصدر",
  "Spanning tree": "شجرة ممتدّة",
  "Dijkstra fails when edge weights are…":
    "Dijkstra تفشل عندما تكون أوزان الأضلاع…",
  "Large": "كبيرة",
  "Equal": "متساوية",
  "Floats": "كسريّة",
  "Best data structure for the unvisited set?":
    "أفضل بنية للمجموعة غير المزارة؟",
  "Min-heap / priority queue": "كومة صغرى / طابور أولوية",
  "Hash table": "جدول تجزئة",
  "Time complexity with a binary heap?": "التعقيد مع كومة ثنائية؟",
  "What does 'relaxing an edge' mean?": "ماذا يعني «تخفيف ضلع»؟",
  "Removing it": "إزالته",
  "Updating the neighbor's distance if a shorter path is found":
    "تحديث مسافة الجار عند إيجاد مسار أقصر",
  "Doubling its weight": "مضاعفة وزنه",
  "Reversing direction": "عكس الاتجاه",

  // ── Lesson: gradient descent ──────────────────────────────────────────────
  "Gradient descent moves the parameter…":
    "الانحدار التدرّجي يُحرّك المعامل…",
  "Along the gradient (uphill)": "على طول التدرّج (صعودًا)",
  "Against the gradient (downhill)": "عكس التدرّج (هبوطًا)",
  "Randomly": "عشوائيًا",
  "Perpendicular to the gradient": "متعامدًا على التدرّج",
  "What does the learning rate control?": "ماذا يتحكّم فيه معدّل التعلّم؟",
  "Step size": "حجم الخطوة",
  "Number of features": "عدد الميزات",
  "Loss function": "دالة الخسارة",
  "Batch size": "حجم الدُّفعة",
  "If the learning rate is too large…": "إذا كان معدّل التعلّم كبيرًا جدًا…",
  "Convergence is faster always": "التقارب أسرع دائمًا",
  "You may overshoot and diverge": "قد تتجاوز وتتباعد",
  "Gradient becomes zero": "التدرّج يصبح صفرًا",
  "Loss becomes negative": "الخسارة تصبح سالبة",
  "On a convex loss, gradient descent finds…":
    "على خسارة محدّبة، الانحدار التدرّجي يجد…",
  "Any local min": "أي دنيا محلّية",
  "The global minimum": "الدنيا العامة",
  "A saddle point only": "نقطة سرج فقط",
  "Stochastic gradient descent (SGD) updates using…":
    "الانحدار التدرّجي العشوائي (SGD) يُحدّث باستخدام…",
  "The full dataset each step": "كامل مجموعة البيانات في كل خطوة",
  "A single (or few) random samples": "عيّنة عشوائية واحدة (أو قليلة)",
  "The previous gradient only": "التدرّج السابق فقط",
  "No gradient": "بلا تدرّج",

  // ── Lesson: hash-table ────────────────────────────────────────────────────
  "Average lookup time in a hash table?":
    "متوسط زمن البحث في جدول التجزئة؟",
  "A collision happens when…": "يحدث تصادم عندما…",
  "The table is full": "يكون الجدول ممتلئًا",
  "Two keys hash to the same bucket":
    "مفتاحان يُنتجان نفس السلّة",
  "A key is null": "مفتاح لا شيء",
  "The value is too big": "القيمة كبيرة جدًا",
  "Two common collision-handling strategies?":
    "استراتيجيّتان شائعتان لمعالجة التصادم؟",
  "Sorting & merging": "الترتيب والدمج",
  "Chaining & open addressing": "التسلسل والعنونة المفتوحة",
  "Pivoting & partitioning": "المحور والتقسيم",
  "Heaping & queuing": "التكويم والطابور",
  "Worst-case lookup time?": "أسوأ زمن بحث؟",
  "Which built-in is essentially a hash table?":
    "أيّ نوع مدمج هو جدول تجزئة فعليًا؟",
  "Python list": "قائمة بايثون",
  "Python dict": "قاموس بايثون",
  "JS Array": "مصفوفة JS",
  "C int": "int لغة C",

  // ── Lesson: k-means ───────────────────────────────────────────────────────
  "K-Means is what kind of learning?": "K-Means أي نوع من التعلّم؟",
  "Supervised": "مُوجَّه",
  "Unsupervised": "غير مُوجَّه",
  "Reinforcement": "تعزيزي",
  "Self-supervised": "ذاتي الإشراف",
  "Who chooses K?": "من يختار K؟",
  "The algorithm": "الخوارزمية",
  "The user": "المستخدم",
  "Computed from data automatically": "يُحسب من البيانات تلقائيًا",
  "After assigning points, centroids move to the…":
    "بعد إسناد النقاط، تنتقل المراكز إلى…",
  "Median": "الوسيط",
  "Mode": "المنوال",
  "Mean of their points": "متوسط نقاطها",
  "Furthest point": "أبعد نقطة",
  "K-Means is sensitive to…": "K-Means حسّاسة لـ…",
  "The order of points": "ترتيب النقاط",
  "Initial centroid placement": "الوضع الابتدائي للمراكز",
  "The programming language": "لغة البرمجة",
  "Data type": "نوع البيانات",
  "K-Means works best when clusters are…":
    "K-Means تعمل بأفضل حال عندما تكون التجمّعات…",
  "Very elongated": "مستطيلة جدًا",
  "Roughly spherical and similar size":
    "شبه كروية ومتماثلة الحجم",
  "Hierarchical": "هرمية",

  // ── Lesson: knn ───────────────────────────────────────────────────────────
  "KNN is which type of algorithm?": "KNN أي نوع خوارزمية؟",
  "Unsupervised clustering": "تجميع غير مُوجَّه",
  "Supervised classification (lazy)": "تصنيف مُوجَّه (كسول)",
  "Reinforcement learning": "تعلّم تعزيزي",
  "Neural network": "شبكة عصبية",
  "When does KNN do its 'training'?": "متى تُنفّذ KNN «تدريبها»؟",
  "Before predicting": "قبل التنبّؤ",
  "It just stores data; work happens at prediction time":
    "تخزّن البيانات فقط؛ العمل يحصل وقت التنبّؤ",
  "Continuously online": "باستمرار عبر الإنترنت",
  "Never": "أبدًا",
  "K is too small → the model is…": "K صغيرة جدًا ⇐ النموذج…",
  "Smooth": "ناعم",
  "Noisy / sensitive to outliers": "مشوّش / حسّاس للشواذ",
  "Always wrong": "خاطئ دائمًا",
  "Constant": "ثابت",
  "Why normalize features?": "لماذا نُوحّد قياس الميزات؟",
  "Speeds up prediction only": "يُسرّع التنبّؤ فقط",
  "Otherwise large-scale features dominate distance":
    "وإلا فإن الميزات الكبيرة القياس تُهيمن على المسافة",
  "Makes labels integer": "يجعل التسميات صحيحة",
  "It's optional cosmetics": "تجميلي اختياري",
  "Per-query prediction cost on n training points?":
    "كلفة التنبّؤ لكل استعلام على n نقطة تدريب؟",

  // ── Lesson: linear-search ─────────────────────────────────────────────────
  "What is the worst-case time complexity of linear search?":
    "ما أسوأ تعقيد للبحث الخطّي؟",
  "Does linear search require the array to be sorted?":
    "هل يتطلّب البحث الخطّي مصفوفة مرتّبة؟",
  "Yes, always": "نعم دائمًا",
  "No": "لا",
  "Only for numbers": "للأرقام فقط",
  "Only for strings": "للنصوص فقط",
  "Best-case complexity (target is first element)?":
    "أفضل تعقيد (الهدف هو أول عنصر)؟",
  "Space complexity of linear search?": "تعقيد المكان للبحث الخطّي؟",
  "When does linear search return -1 (or 'not found')?":
    "متى يُعيد البحث الخطّي -1 (أو «غير موجود»)؟",
  "Halfway through": "في المنتصف",
  "After comparing every element": "بعد مقارنة كل عنصر",
  "Immediately": "فورًا",

  // ── Lesson: linked-list ───────────────────────────────────────────────────
  "Each linked-list node stores…": "كل عقدة قائمة مرتبطة تخزّن…",
  "Just a value": "قيمة فقط",
  "A value and a pointer to the next node":
    "قيمة ومؤشّرًا إلى العقدة التالية",
  "A value and its index": "قيمة وفهرسها",
  "Two values": "قيمتين",
  "Time to insert at the head of a linked list?":
    "زمن الإدراج في رأس القائمة المرتبطة؟",
  "Time to access the k-th element?": "زمن الوصول إلى العنصر k؟",
  "A doubly linked list adds…": "قائمة مرتبطة مزدوجة تُضيف…",
  "A value field": "حقل قيمة",
  "A pointer to the previous node": "مؤشّرًا إلى العقدة السابقة",
  "A hash": "تجزئة",
  "A length counter": "عدّاد طول",
  "Vs an array, a linked list typically uses…":
    "مقارنةً بالمصفوفة، القائمة المرتبطة تستخدم عادةً…",
  "Less memory": "ذاكرة أقلّ",
  "Same memory": "نفس الذاكرة",
  "More memory (extra pointers)": "ذاكرة أكثر (مؤشّرات إضافية)",
  "No memory": "بلا ذاكرة",

  // ── Lesson: logic-basics ──────────────────────────────────────────────────
  "What is the result of TRUE AND FALSE?":
    "ما ناتج TRUE AND FALSE؟",
  "TRUE": "TRUE",
  "FALSE": "FALSE",
  "Undefined": "غير معرَّف",
  "Error": "خطأ",
  "AND requires both operands to be true.":
    "AND تتطلّب أن يكون كلا الطرفين صحيحًا.",
  "Which operator returns TRUE if at least one operand is TRUE?":
    "أي معامل يُعيد TRUE إذا كان طرف واحد على الأقل TRUE؟",
  "AND": "AND",
  "OR": "OR",
  "NOT": "NOT",
  "XOR": "XOR",
  "NOT TRUE evaluates to…": "NOT TRUE تُقيَّم إلى…",
  "Either": "أحدهما",
  "Null": "لا شيء",
  "How many rows does a truth table for 3 boolean inputs have?":
    "كم صفًّا لجدول الحقيقة بثلاثة مداخل بولية؟",
  "2^3 = 8 combinations.": "2^3 = 8 تركيبات.",
  "XOR(TRUE, TRUE) is…": "XOR(TRUE, TRUE) هي…",
  "XOR is true only when inputs differ.":
    "XOR صحيحة فقط عندما تختلف المداخل.",

  // ── Lesson: merge-sort ────────────────────────────────────────────────────
  "Merge Sort uses which paradigm?": "ترتيب الدمج يستخدم أي نمط؟",
  "Greedy": "جشع",
  "Divide and conquer": "فرّق تسُد",
  "Dynamic programming": "برمجة ديناميكية",
  "Brute force": "قوّة غاشمة",
  "Time complexity of merge sort (all cases)?":
    "تعقيد ترتيب الدمج (لكل الحالات)؟",
  "Auxiliary space used by the merge step?":
    "المكان الإضافي لخطوة الدمج؟",
  "Merge Sort is…": "ترتيب الدمج…",
  "Stable": "مستقر",
  "Unstable": "غير مستقر",
  "Sometimes stable": "أحيانًا مستقر",
  "In-place only": "في المكان فقط",
  "Each merge of two sorted halves costs…":
    "دمج كل نصفين مرتّبين يكلّف…",

  // ── Lesson: programming-basics ────────────────────────────────────────────
  "What is a variable?": "ما هو المتغيّر؟",
  "A fixed number": "رقم ثابت",
  "A named container for a value that can change":
    "حاوية مُسمّاة لقيمة قابلة للتغيير",
  "A type of loop": "نوع من الحلقات",
  "A compiler": "مُصرّف",
  "Which keyword runs code only when a condition is true?":
    "أي كلمة مفتاحية تُشغّل الكود فقط عند تحقّق شرط؟",
  "After running: sum=0; for i in 1..3: sum+=i — what is sum?":
    "بعد تنفيذ: sum=0; for i in 1..3: sum+=i — كم قيمة sum؟",
  "1+2+3 = 6.": "1+2+3 = 6.",
  "What is the purpose of pseudocode?": "ما الغرض من الكود الافتراضي؟",
  "To run faster than real code": "ليعمل أسرع من الكود الفعلي",
  "To plan algorithm logic in plain language":
    "لتخطيط منطق الخوارزمية بلغة بسيطة",
  "To replace comments": "لاستبدال التعليقات",
  "To compile programs": "لتصريف البرامج",
  "Which loop is best when you don't know how many iterations you need in advance?":
    "أي حلقة أفضل حين لا تعرف عدد التكرارات مسبقًا؟",
  "do-once": "نفّذ مرّة",
  "switch": "switch",
  "while loops on a condition until it becomes false.":
    "حلقة while تعمل على شرط حتى يصبح خاطئًا.",

  // ── Lesson: queue ─────────────────────────────────────────────────────────
  "Queue order is…": "ترتيب الطابور هو…",
  "Which algorithm is built on a queue?":
    "أي خوارزمية مبنية على طابور؟",
  "DFS": "DFS",
  "Binary Search": "البحث الثنائي",
  "enqueue adds at the…": "enqueue يُضيف عند…",
  "Front": "الأمام",
  "Back": "الخلف",
  "Middle": "المنتصف",
  "Top": "الأعلى",
  "Best time complexity for dequeue with a proper implementation?":
    "أفضل تعقيد لـ dequeue بتنفيذ سليم؟",
  "A real-world example of a queue?": "مثال حقيقي على الطابور؟",
  "Browser back button": "زر الرجوع في المتصفّح",
  "Print job spooler": "طابور مهام الطباعة",
  "Function calls": "استدعاءات الدوال",
  "Undo history": "سجل التراجع",

  // ── Lesson: quick-sort ────────────────────────────────────────────────────
  "Average time complexity of Quick Sort?":
    "متوسط تعقيد الترتيب السريع؟",
  "Worst-case time complexity?": "أسوأ تعقيد زمني؟",
  "Quick Sort sorts…": "الترتيب السريع يرتّب…",
  "With O(n) extra memory": "بذاكرة إضافية O(n)",
  "In place": "في المكان",
  "Only linked lists": "قوائم مرتبطة فقط",
  "Only sorted input": "مدخلات مرتّبة فقط",
  "How is the worst case typically avoided in practice?":
    "كيف يُتجنَّب أسوأ الحالات عمليًا؟",
  "Always pick first element": "اختر دائمًا أول عنصر",
  "Random or median-of-three pivot": "محور عشوائي أو وسيط الثلاثة",
  "Sort the array first": "رتّب المصفوفة أولًا",
  "Use a queue": "استخدم طابورًا",
  "Is Quick Sort stable?": "هل الترتيب السريع مستقر؟",
  "Never (typical implementation)": "أبدًا (التنفيذ الشائع)",
  "Only for integers": "للأعداد الصحيحة فقط",
  "Only when sorted": "فقط عند الترتيب",

  // ── Lesson: recursion ─────────────────────────────────────────────────────
  "What must every recursive function have?":
    "ماذا يجب أن تحتوي كل دالة تعاودية؟",
  "What is `factorial(4)`?": "ما `factorial(4)`؟",
  "Too-deep recursion typically causes…":
    "التعاودية شديدة العمق تسبّب عادةً…",
  "A syntax error": "خطأ نحوي",
  "A stack overflow": "طفح مكدس",
  "Faster code": "كود أسرع",
  "A type error": "خطأ نوع",
  "Tail recursion can often be converted to…":
    "التعاودية الذيلية يمكن تحويلها غالبًا إلى…",
  "Which problem fits recursion most naturally?":
    "أي مسألة تناسب التعاودية أكثر طبيعيًا؟",
  "Tree traversal": "اجتياز شجرة",
  "Sum two numbers": "جمع رقمين",
  "Print a string": "طباعة نصّ",
  "Read a file": "قراءة ملف",

  // ── Lesson: rsa ───────────────────────────────────────────────────────────
  "RSA is what kind of cryptosystem?":
    "RSA أي نوع من أنظمة التشفير؟",
  "Asymmetric (public-key)": "غير متماثل (مفتاح عام)",
  "Stream cipher": "شيفرة تدفّق",
  "What math problem does RSA's security rely on?":
    "على أي مسألة رياضية يعتمد أمان RSA؟",
  "Factoring large integers": "تحليل أعداد صحيحة كبيرة",
  "Graph coloring": "تلوين الرسوم",
  "Polynomial multiplication": "ضرب متعدد الحدود",
  "Which key encrypts a message intended for Alice?":
    "أي مفتاح يشفّر رسالة موجّهة لأليس؟",
  "Alice's private key": "مفتاح أليس الخاص",
  "Alice's public key": "مفتاح أليس العام",
  "Bob's private key": "مفتاح بوب الخاص",
  "A shared secret": "سرّ مشترك",
  "Typical modern RSA key size?": "الحجم النموذجي لمفتاح RSA الحديث؟",
  "128 bits": "128 بت",
  "512 bits": "512 بت",
  "≥ 2048 bits": "≥ 2048 بت",
  "8 bits": "8 بت",
  "Encryption formula in RSA?": "صيغة التشفير في RSA؟",
  "c = m + e mod n": "c = m + e mod n",
  "c = mᵉ mod n": "c = mᵉ mod n",
  "c = e^m mod n": "c = e^m mod n",
  "c = m·d mod n": "c = m·d mod n",

  // ── Lesson: sha-256 ───────────────────────────────────────────────────────
  "Output length of SHA-256?": "طول ناتج SHA-256؟",
  "256 bits": "256 بت",
  "Variable": "متغيّر",
  "Symmetric encryption": "تشفير متماثل",
  "Asymmetric encryption": "تشفير غير متماثل",
  "A cryptographic hash": "تجزئة تعميّة",
  "What is the 'avalanche effect'?": "ما «تأثير الانهيار»؟",
  "Hashing is fast": "التجزئة سريعة",
  "Tiny input change ⇒ large output change":
    "تغيير صغير في المدخل ⇒ تغيير كبير في الناتج",
  "Long inputs hash faster": "المدخلات الطويلة تُجزَّأ أسرع",
  "Hashes can be reversed": "يمكن عكس التجزئات",
  "Is raw SHA-256 a safe password hash on its own?":
    "هل SHA-256 الخام آمنة كتجزئة لكلمة المرور وحدها؟",
  "No — use Argon2/bcrypt with a salt":
    "لا — استخدم Argon2/bcrypt مع مِلح",
  "Only with SSL": "فقط مع SSL",
  "Only on short passwords": "فقط لكلمات المرور القصيرة",
  "Can you recover the original input from a SHA-256 digest?":
    "هل يمكن استعادة المدخل الأصلي من ناتج SHA-256؟",
  "Yes, trivially": "نعم بسهولة",
  "No (one-way function)": "لا (دالة أحادية الاتجاه)",
  "Only with the key": "فقط بالمفتاح",
  "Only for short inputs": "فقط للمدخلات القصيرة",

  // ── Lesson: stack ─────────────────────────────────────────────────────────
  "Stack follows which order?": "المكدس يتبع أي ترتيب؟",
  "Which operation removes the top element?":
    "أي عملية تُزيل العنصر العلوي؟",
  "push()": "push()",
  "pop()": "pop()",
  "peek()": "peek()",
  "shift()": "shift()",
  "Time complexity of push and pop?": "تعقيد push و pop؟",
  "Which problem is naturally solved with a stack?":
    "أي مسألة تُحلّ طبيعيًا بمكدس؟",
  "Shortest path": "أقصر مسار",
  "Matching parentheses": "مطابقة الأقواس",
  "peek() does what?": "ماذا تفعل peek()؟",
  "Removes the top": "تُزيل الأعلى",
  "Returns the top without removing": "تُعيد الأعلى دون إزالة",
  "Reverses the stack": "تعكس المكدس",
  "Doubles the stack": "تُضاعف المكدس",

  // ── Lesson: binary-tree ───────────────────────────────────────────────────
  "How many children can a binary-tree node have?":
    "كم طفلًا لعقدة شجرة ثنائية؟",
  "Up to 1": "حتى 1",
  "Up to 2": "حتى 2",
  "Any number": "أي عدد",
  "In a BST, left subtree contains values that are…":
    "في BST، الشجرة اليسرى تحوي قيمًا…",
  "Larger": "أكبر",
  "Smaller": "أصغر",
  "In-order traversal of a BST gives values in…":
    "الاجتياز الترتيبي لـ BST يُعطي القيم بترتيب…",
  "Insertion order": "الإدراج",
  "Sorted order": "مرتّب",
  "Random order": "عشوائي",
  "Best-case search time in a balanced BST?":
    "أفضل زمن بحث في BST متوازنة؟",
  "Worst-case search in an unbalanced BST?":
    "أسوأ بحث في BST غير متوازنة؟",

  // ── Lesson: a-star ────────────────────────────────────────────────────────
  "A*'s score for a node is…": "نتيجة A* لعقدة هي…",
  "f = g + h": "f = g + h",
  "f = g · h": "f = g · h",
  "f = g − h": "f = g − h",
  "f = h only": "f = h فقط",
  "What does g(n) represent?": "ماذا يمثّل g(n)؟",
  "Estimated distance to goal": "مسافة مُقدّرة إلى الهدف",
  "Actual cost from start to n": "كلفة فعلية من البداية إلى n",
  "Number of neighbors": "عدد الجيران",
  "Random noise": "ضوضاء عشوائية",
  "What does h(n) represent?": "ماذا يمثّل h(n)؟",
  "Cost from start": "الكلفة من البداية",
  "Heuristic estimate of cost to goal":
    "تقدير تخميني لكلفة الوصول للهدف",
  "Number of obstacles": "عدد العوائق",
  "An ADMISSIBLE heuristic must…":
    "الدالة التخمينية المقبولة يجب أن…",
  "Always overestimate": "تُبالغ دائمًا",
  "Never overestimate the true remaining cost":
    "لا تُبالغ أبدًا في الكلفة المتبقية الحقيقية",
  "Be zero": "تكون صفرًا",
  "Be the Euclidean distance": "تكون المسافة الإقليدية",
  "Common heuristic on a 4-way grid?":
    "دالة تخمينية شائعة على شبكة رباعية الاتجاهات؟",
  "Euclidean": "إقليدية",
  "Manhattan": "مانهاتن",
  "Cosine": "جيب التمام",
};

// ─────────────────────────────────────────────────────────────────────────────
// Public helpers
// ─────────────────────────────────────────────────────────────────────────────

/** Non-hook variant. Uses current i18n language. */
export function tr(text: string | undefined | null): string {
  if (!text) return "";
  if (i18n.language !== "ar") return text;
  return CONTENT_AR[text] ?? text;
}

/**
 * React hook: returns a translator bound to the current language.
 * Re-renders subscribing components when the language changes.
 */
export function useTr() {
  const { i18n: i } = useTranslation();
  const lang = i.language;
  return (text: string | undefined | null): string => {
    if (!text) return "";
    if (lang !== "ar") return text;
    return CONTENT_AR[text] ?? text;
  };
}
