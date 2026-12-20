// Arabic copy, taken verbatim from the Figma design.
// Keys are shared with en.ts; Arabic is the source of truth.
export default {
    'app.name': 'كراجي',
    'app.tagline': 'MASTER ADMIN',
    'locale.switch': 'English',
    'currency.iqd': 'د.ع',

    // App shell
    'shell.root': 'الإدارة المركزية',
    'shell.search': 'بحث في المنصة',
    'shell.notifications': 'الإشعارات',
    'shell.adminName': 'مسؤول المنصة',
    'shell.adminScope': 'الصلاحية: إدارة مركزية',
    'shell.logout': 'تسجيل الخروج',
    'shell.mainNav': 'التنقل الرئيسي',

    // Sidebar groups
    'nav.group.platform': 'إدارة المنصة',
    'nav.group.operations': 'التشغيل والماليات',
    'nav.group.admin': 'التواصل والإدارة',

    // Sidebar items
    'nav.overview': 'نظرة عامة',
    'nav.analytics': 'تحليلات المنصة',
    'nav.users': 'المستخدمون',
    'nav.companies': 'الشركات والبلديات',
    'nav.garages': 'الكراجات',
    'nav.fuelStations': 'محطات الوقود',
    'nav.team': 'الفريق والمراقبون',
    'nav.finance': 'الإيرادات والتسويات',
    'nav.subscriptions': 'الاشتراكات',
    'nav.invoices': 'الفواتير',
    'nav.fines': 'الغرامات',
    'nav.support': 'الدعم الفني',
    'nav.messages': 'الإشعارات والرسائل',
    'nav.roles': 'الأدوار والصلاحيات',
    'nav.auditLog': 'سجل التدقيق',

    // Auth: brand panel (لوحة الهوية)
    'auth.brand.scope': 'GARAJY  /  PLATFORM CONTROL',
    'auth.brand.heroLine1': 'إدارة مركزية.',
    'auth.brand.heroLine2': 'رؤية أوضح.',
    'auth.brand.lead': 'من تسجيل السائق إلى تشغيل الكراج وتسوية المدفوعات.',
    'auth.brand.mawqif': 'مَوقِف',
    'auth.brand.mawqifDesc': 'حسابات السائقين والحجوزات',
    'auth.brand.garajy': 'كراجي',
    'auth.brand.garajyDesc': 'الكراجات والشركات والفرق',
    'auth.brand.website': 'الموقع العام',
    'auth.brand.websiteDesc': 'التسجيل وقنوات الوصول',
    'auth.restricted': 'وصول مخصّص للمسؤولين المخوّلين فقط.',

    // شاشة البداية
    'auth.splash.title': 'منصة واحدة لإدارة المنظومة',
    'auth.splash.subtitle':
        'راقب تشغيل كراجي وتجربة السائق في مَوقِف والموقع العام من مساحة واحدة.',
    'auth.splash.start': 'ابدأ',

    // تسجيل الدخول
    'auth.login.title': 'تسجيل دخول الإدارة',
    'auth.login.subtitle':
        'استخدم بريد العمل وكلمة المرور المخصّصة لمسؤول المنصة.',
    'auth.login.email': 'البريد الإلكتروني للعمل',
    'auth.login.emailPlaceholder': 'admin@garajy.example',
    'auth.login.password': 'كلمة المرور',
    'auth.login.submit': 'متابعة تسجيل الدخول',
    'auth.login.demo': 'دخول تجريبي',
    'auth.login.demoHint': 'بيئة التطوير فقط · الدخول كـ',
    'auth.login.forgot': 'نسيت كلمة المرور؟ تواصل مع مسؤول الصلاحيات.',

    // التحقق الثنائي (Fortify TOTP: the design's e-mail copy is adapted)
    'auth.twoFactor.title': 'تحقّق من هويتك',
    'auth.twoFactor.subtitle':
        'أدخل رمز التحقق المكوّن من ٦ أرقام من تطبيق المصادقة.',
    'auth.twoFactor.code': 'رمز التحقق',
    'auth.twoFactor.codePlaceholder': '٤  ٨  ١  ٦  ٣  ٢',
    'auth.twoFactor.useRecovery': 'استخدم رمز الاسترداد بدلاً من ذلك',
    'auth.twoFactor.recoveryTitle': 'رمز الاسترداد',
    'auth.twoFactor.recoverySubtitle':
        'أدخل أحد رموز الاسترداد الاحتياطية للوصول إلى حسابك.',
    'auth.twoFactor.recoveryCode': 'رمز الاسترداد',
    'auth.twoFactor.useApp': 'استخدم رمز تطبيق المصادقة بدلاً من ذلك',
    'auth.twoFactor.submit': 'تحقق وافتح لوحة الإدارة',

    // Not in the design (Fortify screens), same layout
    'auth.confirm.title': 'تأكيد كلمة المرور',
    'auth.confirm.subtitle': 'هذه منطقة محمية. أكّد كلمة المرور للمتابعة.',
    'auth.confirm.submit': 'تأكيد كلمة المرور',
    'auth.confirm.passkey': 'التأكيد بمفتاح المرور',
    'auth.confirm.passkeyLoading': 'جارٍ التأكيد…',
    'auth.confirm.or': 'أو التأكيد بكلمة المرور',
    'auth.verify.title': 'تأكيد البريد الإلكتروني',
    'auth.verify.subtitle': 'أكّد بريدك الإلكتروني عبر الرابط الذي أرسلناه إليك.',
    'auth.verify.sent': 'أُرسل رابط تأكيد جديد إلى بريدك الإلكتروني.',
    'auth.verify.resend': 'إعادة إرسال رابط التأكيد',

    // Units & shared filters
    'unit.millionIqd': ':value مليون د.ع',
    'unit.million': ':value مليون',
    'unit.percent': ':value٪',
    'unit.ratio': ':value / :total',
    'filter.from': 'من :date',
    'filter.to': 'إلى :date',
    'filter.allSources': 'كل المصادر',
    'filter.allGovernorates': 'كل المحافظات',
    'filter.last30Days': 'آخر ٣٠ يوماً',
    'filter.sourceAll': 'المصدر: الكل',
    'filter.groupingDaily': 'تجميع: يومي',
    'filter.governorateAll': 'محافظة: الكل',
    'status.completed': 'اكتمل',
    'status.inReview': 'قيد المراجعة',
    'status.unpaid': 'غير مدفوعة',

    // نظرة عامة
    'overview.subtitle':
        'ابدأ بالمهام المعلّقة، ثم تابع مؤشرات مَوقِف وكراجي والموقع العام.',
    'overview.export': 'تصدير الملخص',
    'overview.tasks.title': 'يحتاج إجراء',
    'overview.tasks.subtitle':
        'قائمة عمل اليوم · :date · لا تتأثر بفلاتر مؤشرات الفترة',
    'overview.tasks.approvals': ':count طلبات اعتماد',
    'overview.tasks.approvalsDesc': 'طلبات كراجات جديدة',
    'overview.tasks.approvalsAction': 'مراجعة الكراجات',
    'overview.tasks.tickets': ':count تذكرة معلّقة',
    'overview.tasks.ticketsDesc': 'تذاكر بانتظار رد الدعم',
    'overview.tasks.ticketsAction': 'فتح التذاكر',
    'overview.tasks.invoices': ':count فواتير متأخرة',
    'overview.tasks.invoicesDesc': 'اشتراكات تحتاج متابعة',
    'overview.tasks.invoicesAction': 'متابعة الفواتير',
    'overview.tasks.transfer': ':amount قيد التحويل',
    'overview.tasks.transferAction': 'متابعة التحويل',
    'overview.kpi.users': 'المستخدمون المسجّلون',
    'overview.kpi.usersHint': ':count تسجيلاً في الفترة',
    'overview.kpi.activeGarages': 'الكراجات النشطة',
    'overview.kpi.activeGaragesHint': ':count قيد المراجعة أو موقوفة',
    'overview.kpi.garageIncome': 'دخل الكراجات',
    'overview.kpi.garageIncomeHint': 'الوقوف والحجوزات · آخر ٣٠ يوماً',
    'overview.kpi.platformRevenue': 'إيراد المنصة',
    'overview.kpi.platformRevenueHint': 'اشتراكات + عمولات · آخر ٣٠ يوماً',
    'overview.activity.title': 'آخر نشاط',
    'overview.activity.event': 'الحدث',
    'overview.activity.source': 'المصدر',
    'overview.activity.time': 'التوقيت',
    'overview.activity.status': 'الحالة',
    'overview.trend.title': 'اتجاه دخل الكراجات',
    'overview.trend.subtitle': 'الدخل اليومي المحصّل · آخر ٧ أيام',
    'overview.trend.unit': 'مليون د.ع',

    // تحليلات المنصة
    'analytics.subtitle':
        'قارن التسجيلات والكراجات والإيرادات حسب المحافظة والتاريخ والمصدر.',
    'analytics.export': 'تصدير التحليلات',
    'analytics.kpi.signups': 'التسجيلات',
    'analytics.kpi.signupsHint': 'في فترة التقرير',
    'analytics.kpi.garagesAdded': 'الكراجات المضافة',
    'analytics.kpi.garagesAddedHint': ':count اعتمدت حديثاً',
    'analytics.kpi.occupancy': 'متوسط الإشغال',
    'analytics.kpi.occupancyHint': 'في الكراجات النشطة',
    'analytics.kpi.income': 'الدخل التشغيلي',
    'analytics.kpi.incomeHint': 'د.ع قبل العمولة',
    'analytics.byGovernorate.title': 'التسجيلات حسب المحافظة',
    'analytics.byGovernorate.subtitle': 'توزيع آخر ٣٠ يوماً',
    'analytics.byDay.title': 'التسجيلات حسب اليوم',
    'analytics.byDay.subtitle': 'مستخدمو مَوقِف والموقع',
    'analytics.newAccounts': 'حساب جديد',
    'analytics.table.title': 'مؤشرات حسب المحافظة',
    'analytics.table.governorate': 'المحافظة',
    'analytics.table.activeGarages': 'كراجات نشطة',
    'analytics.table.occupancy': 'متوسط الإشغال',
    'analytics.table.income': 'الدخل للفترة',

    // Placeholder (pages not built yet)
    'placeholder.title': 'قيد الإنشاء',
    'placeholder.body': 'هذه الصفحة جزء من التصميم وسيتم بناؤها في مرحلة لاحقة.',

    // Shared
    'common.pagination':
        'عرض :from–:to من :total نتيجة · الصفحة :page من :pages',
} as const;
