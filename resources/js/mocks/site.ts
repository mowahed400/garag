import type { Localized } from '@/i18n';
import type { SiteIconName } from '@/components/site/SiteIcon.vue';
import { governorates as governorateNames } from './common';

/**
 * Content of the Mawqif public website (Figma page "Website", 11:630).
 * Arabic is exactly as in the design; locations are the design's examples.
 */

export type GovernorateSlug = 'baghdad' | 'basra';

export type Garage = {
    id: string;
    code: string;
    name: Localized;
    address: Localized;
    governorate: GovernorateSlug;
    /** Marker position on the illustrative map, in % of the map box. */
    map: { x: number; y: number };
    /** Free spots shown on the map marker (illustrative), or full. */
    spots: number | 'full';
};

export const garages: Garage[] = [
    {
        id: 'kahramana',
        code: 'BG-014',
        name: { ar: 'موقف ساحة كهرمانة', en: 'Kahramana Square Parking' },
        address: {
            ar: 'الكرادة، قرب ساحة كهرمانة',
            en: 'Karrada, near Kahramana Square',
        },
        governorate: 'baghdad',
        map: { x: 64, y: 38 },
        spots: 24,
    },
    {
        id: 'abu-nuwas',
        code: 'BG-022',
        name: { ar: 'موقف حدائق أبو نؤاس', en: 'Abu Nuwas Gardens Parking' },
        address: {
            ar: 'شارع أبو نؤاس، قرب الحدائق',
            en: 'Abu Nuwas Street, near the gardens',
        },
        governorate: 'baghdad',
        map: { x: 30, y: 56 },
        spots: 'full',
    },
    {
        id: 'jadriya',
        code: 'BG-031',
        name: { ar: 'موقف الجادرية', en: 'Jadriya Parking' },
        address: { ar: 'الجادرية، قرب الجسر', en: 'Jadriya, near the bridge' },
        governorate: 'baghdad',
        map: { x: 46, y: 12 },
        spots: 6,
    },
];

export type Governorate = {
    slug: GovernorateSlug;
    name: Localized;
    /** Card copy on the governorates page. */
    description: Localized;
    status: Localized;
    cta: Localized;
};

export const governorates: Governorate[] = [
    {
        slug: 'baghdad',
        name: governorateNames.baghdad,
        description: {
            ar: 'استكشف مواقع الكراجات في الكرادة وأبو نؤاس والجادرية.',
            en: 'Explore garage locations in Karrada, Abu Nuwas and Jadriya.',
        },
        status: { ar: '٣ كراجات توضيحية', en: '3 sample garages' },
        cta: { ar: 'استكشف بغداد', en: 'Explore Baghdad' },
    },
    {
        slug: 'basra',
        name: governorateNames.basra,
        description: {
            ar: 'بعد ما أضفنا كراجات مؤكدة بالبصرة إلى الدليل.',
            en: "We haven't added confirmed garages in Basra to the directory yet.",
        },
        status: { ar: 'ماكو مواقع مدرجة', en: 'No listed locations' },
        cta: { ar: 'عرض حالة البصرة', en: 'View Basra status' },
    },
];

export const garagesIn = (slug: GovernorateSlug): Garage[] =>
    garages.filter((garage) => garage.governorate === slug);

export type ServiceKind = 'garages' | 'charging' | 'fuel';

export type Service = {
    kind: ServiceKind;
    icon: SiteIconName;
    available: boolean;
    title: Localized;
    /** Home page card text. */
    summary: Localized;
    /** Services page card text. */
    detail: Localized;
    /** Short chip label on the explore filters. */
    chip: Localized;
};

/** In Arabic reading order: the core service first. */
export const services: Service[] = [
    {
        kind: 'garages',
        icon: 'car',
        available: true,
        title: { ar: 'الكراجات ومواقف السيارات', en: 'Garages & car parks' },
        summary: {
            ar: 'استكشف مواقع الكراجات وتفاصيلها، واحجز موقفك من التطبيق.',
            en: 'Explore garage locations and details, and book your spot in the app.',
        },
        detail: {
            ar: 'اطّلع على الاسم والمنطقة والموقع. الحجز يتم من تطبيق مَوقِف.',
            en: 'See the name, area and location. Booking happens in the Mawqif app.',
        },
        chip: { ar: 'الكراجات', en: 'Garages' },
    },
    {
        kind: 'charging',
        icon: 'bolt',
        available: false,
        title: { ar: 'شحن السيارات الكهربائية', en: 'EV charging' },
        summary: {
            ar: 'اعثر على محطات الشحن وتفاصيلها حسب المحافظة عند توفرها.',
            en: 'Find charging stations and their details by governorate once available.',
        },
        detail: {
            ar: 'دليل محطات الشحن حسب المحافظة عند توفرها.',
            en: 'A directory of charging stations by governorate, once available.',
        },
        chip: { ar: 'الشحن · قريباً', en: 'Charging · Soon' },
    },
    {
        kind: 'fuel',
        icon: 'fuel',
        available: false,
        title: { ar: 'محطات الوقود', en: 'Fuel stations' },
        summary: {
            ar: 'تعرّف على البانزيخانات ومواقعها عند إطلاق الخدمة.',
            en: 'Get to know petrol stations and their locations when the service launches.',
        },
        detail: {
            ar: 'دليل البانزيخانات حسب المحافظة عند إطلاق الخدمة.',
            en: 'A directory of petrol stations by governorate when the service launches.',
        },
        chip: { ar: 'الوقود · قريباً', en: 'Fuel · Soon' },
    },
];

export type Feature = { icon: SiteIconName; title: Localized; body: Localized };

/** Safety section (home 12:240), Arabic reading order. */
export const trustPoints: Feature[] = [
    {
        icon: 'lock',
        title: { ar: 'تصفّح بدون حساب', en: 'Browse without an account' },
        body: {
            ar: 'اطّلع على الخدمات والمواقع بدون ما تدخل معلوماتك الشخصية.',
            en: 'See services and locations without entering your personal details.',
        },
    },
    {
        icon: 'qr',
        title: { ar: 'رمز لكل حجز', en: 'A code for every booking' },
        body: {
            ar: 'استخدم رمز الحجز من التطبيق عند الوصول للموقف.',
            en: 'Use the booking code from the app when you arrive.',
        },
    },
    {
        icon: 'receipt',
        title: { ar: 'تفاصيل واضحة', en: 'Clear details' },
        body: {
            ar: 'راجع تفاصيل الموقف والحجز وتلقَّ إيصالك الرقمي من التطبيق.',
            en: 'Review the parking and booking details and get your digital receipt in the app.',
        },
    },
];

/** Why Garajy page (13:404), Arabic reading order. */
export const garajyFeatures: Feature[] = [
    {
        icon: 'qr',
        title: { ar: 'تحقّق من الحجوزات', en: 'Verify bookings' },
        body: {
            ar: 'امسح رمز الحجز عند وصول السيارة إلى الكراج.',
            en: 'Scan the booking code when the car arrives at the garage.',
        },
    },
    {
        icon: 'clock',
        title: { ar: 'نظّم الدخول والخروج', en: 'Organise entry and exit' },
        body: {
            ar: 'استعرض حالة السيارة والجلسة من شاشة التشغيل.',
            en: 'See the car and session status from the operations screen.',
        },
    },
    {
        icon: 'chart',
        title: { ar: 'تابع الإشغال', en: 'Track occupancy' },
        body: {
            ar: 'اطّلع على إشغال المواقف والحجوزات القادمة.',
            en: 'See parking occupancy and upcoming bookings.',
        },
    },
];

/** Garage owner steps (home 12:267). */
export const ownerSteps: { title: Localized; body: Localized }[] = [
    {
        title: { ar: 'سجّل كمالك كراج', en: 'Sign up as a garage owner' },
        body: {
            ar: 'ابدأ ببيانات الحساب.',
            en: 'Start with your account details.',
        },
    },
    {
        title: { ar: 'أضف بيانات الكراج', en: 'Add your garage details' },
        body: {
            ar: 'حدّد الاسم والمحافظة والعنوان.',
            en: 'Set the name, governorate and address.',
        },
    },
    {
        title: { ar: 'ادخل إلى لوحة التحكم', en: 'Log in to the dashboard' },
        body: {
            ar: 'استخدم حساب الكراج بعد تفعيله.',
            en: 'Use your garage account once it is activated.',
        },
    },
];

export type AppPreviewRow = { title: Localized; subtitle: Localized };

export type App = {
    id: 'mawqif' | 'garajy';
    tone: 'green' | 'sky';
    audience: Localized;
    name: Localized;
    body: Localized;
    preview: {
        title: Localized;
        subtitle: Localized;
        heading: Localized;
        rows: AppPreviewRow[];
        action: Localized;
    };
};

/** Arabic reading order: Mawqif (users) first. */
export const apps: App[] = [
    {
        id: 'mawqif',
        tone: 'green',
        audience: { ar: 'للمستخدمين', en: 'For drivers' },
        name: { ar: 'مَوقِف', en: 'Mawqif' },
        body: {
            ar: 'اكتشف المواقف القريبة واحجز وتابع جلستك من الموبايل.',
            en: 'Discover nearby parking, book, and follow your session from your phone.',
        },
        preview: {
            title: { ar: 'مَوقِف', en: 'Mawqif' },
            subtitle: { ar: 'دليل المواقف', en: 'Parking guide' },
            heading: { ar: 'مواقف بغداد', en: 'Baghdad parking' },
            rows: [
                {
                    title: { ar: 'ساحة كهرمانة', en: 'Kahramana Sq.' },
                    subtitle: { ar: 'الكرادة', en: 'Karrada' },
                },
                {
                    title: { ar: 'حدائق أبو نؤاس', en: 'Abu Nuwas Gardens' },
                    subtitle: { ar: 'شارع أبو نؤاس', en: 'Abu Nuwas St.' },
                },
                {
                    title: { ar: 'موقف الجادرية', en: 'Jadriya Parking' },
                    subtitle: { ar: 'قرب الجسر', en: 'Near the bridge' },
                },
            ],
            action: { ar: 'استكشف المواقع', en: 'Explore locations' },
        },
    },
    {
        id: 'garajy',
        tone: 'sky',
        audience: { ar: 'للكراجات', en: 'For garages' },
        name: { ar: 'كراجي', en: 'Garajy' },
        body: {
            ar: 'تابع الحجوزات والإشغال ونظّم دخول المركبات وخروجها.',
            en: 'Follow bookings and occupancy, and organise vehicles coming in and out.',
        },
        preview: {
            title: { ar: 'كراجي', en: 'Garajy' },
            subtitle: { ar: 'مساحة عمل الكراج', en: 'Garage workspace' },
            heading: { ar: 'نظرة على الكراج', en: 'Garage at a glance' },
            rows: [
                {
                    title: { ar: 'الحجوزات', en: 'Bookings' },
                    subtitle: {
                        ar: 'تابع الحجوزات القادمة',
                        en: 'Upcoming bookings',
                    },
                },
                {
                    title: { ar: 'الإشغال', en: 'Occupancy' },
                    subtitle: {
                        ar: 'راجع حالة المواقف',
                        en: 'Check parking status',
                    },
                },
                {
                    title: { ar: 'دخول وخروج', en: 'Entry & exit' },
                    subtitle: { ar: 'إدارة المركبات', en: 'Manage vehicles' },
                },
            ],
            action: { ar: 'عرض الحجوزات', en: 'View bookings' },
        },
    },
];

export type LegalSection = { id: string; title: Localized; body: Localized };

/** Privacy policy (12:498). Text marked with a dagger completes cropped Figma copy. */
export const privacySections: LegalSection[] = [
    {
        id: 'browsing',
        title: { ar: 'التصفّح العام', en: 'Public browsing' },
        body: {
            // †
            ar: 'يمكنك استكشاف الخدمات والمحافظات والمواقع المعروضة من دون إنشاء حساب.',
            en: 'You can explore the services, governorates and listed locations without creating an account.',
        },
    },
    {
        id: 'account',
        title: {
            ar: 'معلومات الحساب والكراج',
            en: 'Account & garage information',
        },
        body: {
            // †
            ar: 'قد يطلب التسجيل اسمك ورقم موبايلك وبيانات الكراج لمعالجة طلب التسجيل.',
            en: 'Registration may ask for your name, mobile number and garage details to process the request.',
        },
    },
    {
        id: 'permissions',
        title: { ar: 'الصلاحيات في التطبيق', en: 'App permissions' },
        body: {
            ar: 'يُستخدم الموقع لعرض المواقف القريبة، والكاميرا عند مسح رمز الحجز.',
            en: 'Location is used to show nearby parking, and the camera when scanning a booking code.',
        },
    },
    {
        id: 'requests',
        title: { ar: 'طلبات البيانات', en: 'Data requests' },
        body: {
            // †
            ar: 'قبل الإطلاق، تُحدد قناة التواصل ومدة الاحتفاظ بالبيانات وآلية طلب حذفها.',
            en: 'Before launch, the contact channel, data retention period and deletion request process will be set.',
        },
    },
];

/** Terms of use (12:517). Text marked with a dagger completes cropped Figma copy. */
export const termsSections: LegalSection[] = [
    {
        id: 'directory',
        title: { ar: 'دليل المواقع', en: 'Location directory' },
        body: {
            // †
            ar: 'المواقع والتغطية المعروضة أمثلة توضيحية، ولا تثبت توفر موقف أو محطة.',
            en: 'The locations and coverage shown are examples and do not prove that a spot or station is available.',
        },
    },
    {
        id: 'booking',
        title: { ar: 'الحجز والدفع', en: 'Booking & payment' },
        body: {
            // †
            ar: 'الموقع العام مخصّص للاستكشاف؛ لا تُجرى فيه حجوزات أو مدفوعات. تُنفّذ الحجوزات من تطبيق مَوقِف.',
            en: 'The public website is for exploring; no bookings or payments are made here. Bookings happen in the Mawqif app.',
        },
    },
    {
        id: 'garage-account',
        title: { ar: 'حساب الكراج', en: 'Garage account' },
        body: {
            // †
            ar: 'قدّم معلومات صحيحة عن الكراج، وحافظ على سرّية بيانات الدخول. تُستخدم لوحة التحكم بعد تفعيل الحساب.',
            en: 'Provide accurate garage information and keep your login details secret. The dashboard is used once the account is activated.',
        },
    },
    {
        id: 'upcoming',
        title: { ar: 'الخدمات القادمة', en: 'Upcoming services' },
        body: {
            // †
            ar: 'لا تُعد محطات الوقود والشحن متاحة ضمن الدليل إلى أن تُؤكَّد بياناتها.',
            en: 'Fuel and charging stations are not considered available in the directory until their details are confirmed.',
        },
    },
];

export type AssistantTopic = {
    id: string;
    question: Localized;
    answer: Localized;
    link: { label: Localized; route: 'explore' | 'governorates' | 'register' };
};

/** Mawqif assistant topics (13:455). Answers are not in the design. */
export const assistantTopics: AssistantTopic[] = [
    {
        id: 'find',
        question: { ar: 'وين ألكى كراج؟', en: 'Where can I find a garage?' },
        answer: {
            ar: 'افتح "استكشف المواقع" واختَر المحافظة، وتطلعلك الكراجات المدرجة بالدليل مع عناوينها.',
            en: 'Open "Explore locations" and pick a governorate to see the listed garages and their addresses.',
        },
        link: {
            label: { ar: 'استكشف المواقع', en: 'Explore locations' },
            route: 'explore',
        },
    },
    {
        id: 'coverage',
        question: {
            ar: 'شنو المحافظات المعروضة؟',
            en: 'Which governorates are shown?',
        },
        answer: {
            ar: 'حالياً بغداد هي المعروضة بالدليل التوضيحي. تُضاف المحافظات الأخرى عند تأكيد التغطية.',
            en: 'Baghdad is shown in the demo directory for now. Other governorates are added once coverage is confirmed.',
        },
        link: {
            label: { ar: 'المحافظات', en: 'Governorates' },
            route: 'governorates',
        },
    },
    {
        id: 'register',
        question: {
            ar: 'شلون أسجّل كراجي؟',
            en: 'How do I register my garage?',
        },
        answer: {
            ar: 'سجّل كمالك كراج، أضف بيانات الكراج، وبعد تفعيل الحساب تدخل إلى لوحة التحكم.',
            en: 'Sign up as a garage owner and add your garage details. Once the account is activated you can log in to the dashboard.',
        },
        link: {
            label: { ar: 'سجّل كراجك', en: 'Register your garage' },
            route: 'register',
        },
    },
];

/** Reply to anything typed into the assistant (not in the design). */
export const assistantFallback: Localized = {
    ar: 'هذا مساعد توضيحي. اختَر واحد من المواضيع، أو تصفّح الدليل من القائمة.',
    en: 'This is a demo assistant. Pick one of the topics, or browse the directory from the menu.',
};
