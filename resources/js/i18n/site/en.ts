import type ar from './ar';

/** English copy for the مَوقِف website (written for this build; not in Figma). */
const en: Record<keyof typeof ar, string> = {
    'site.brand': 'Mawqif',
    'site.brand.tagline': 'Your guide to parking and getting around Iraq.',
    'site.brand.latin': 'MAWQIF · IRAQ',
    'site.brand.copyright': '© Mawqif',

    'site.nav.home': 'Home',
    'site.nav.explore': 'Explore locations',
    'site.nav.services': 'Services',
    'site.nav.governorates': 'Governorates',
    'site.nav.why': 'Why Garajy?',
    'site.nav.apps': 'Apps',
    'site.nav.garageLogin': 'Garage login',
    'site.nav.register': 'Register your garage',
    'site.nav.menu': 'Menu',
    'site.nav.close': 'Close menu',

    'site.footer.legal': 'Legal',
    'site.footer.privacy': 'Privacy policy',
    'site.footer.terms': 'Terms of use',
    'site.footer.owners': 'For garage owners',
    'site.footer.register': 'Register your garage',
    'site.footer.dashboard': 'Dashboard login',
    'site.footer.explore': 'Explore',
    'site.footer.servicesGovernorates': 'Services & governorates',
    'site.footer.apps': 'Download the apps',

    'site.demo': 'Demo',
    'site.demoData': 'Sample data',
    'site.soon': 'Soon',
    'site.coreService': 'Core service',
    'site.examplesNote':
        'Locations shown are examples and do not confirm real availability.',
    'site.crumb.home': 'Home',
    'site.crumb.garagePortal': 'Garage portal',
    'site.crumb.legal': 'Legal',
    'site.storeSoon': 'Download links will be added when available.',
    'site.googlePlay': 'Google Play',
    'site.appStore': 'App Store',
    'site.learnGarajy': 'Meet Garajy',
    'site.dashboardLogin': 'Dashboard login',

    'site.map.title': 'Mawqif map',
    'site.map.titleFor': ':name map',
    'site.map.garages': 'Garages',
    'site.map.charging': 'EV charging',
    'site.map.fuel': 'Fuel stations',
    'site.map.label': 'Illustrative map of garage locations',
    'site.map.empty.title': 'No location markers to show',
    'site.map.empty.body':
        'Locations appear here once confirmed and added to the directory.',

    'site.home.title': 'Mawqif · Parking guide for Iraq',
    'site.hero.badge': 'Getting around Iraq',
    'site.hero.title': 'Your spot is closer than you think.',
    'site.hero.body':
        'Explore garages by governorate, and learn about the fuel and EV charging services coming to Mawqif.',
    'site.hero.explore': 'Explore locations',
    'site.hero.download': 'Download the apps',
    'site.hero.noSignup': 'Browse without signing up',
    'site.hero.forOwners': 'Services for garage owners',

    'site.services.eyebrow': '01 / Services',
    'site.services.title': 'Everything you need on the road',
    'site.services.subtitle':
        'Parking today, and more car services on the way.',

    'site.directory.eyebrow': '02 / Governorates & locations',
    'site.directory.title': 'Your guide to locations by governorate',
    'site.directory.subtitle':
        'Browse the garage directory by governorate. No sign-up needed to explore.',
    'site.directory.coverageTitle': 'Governorates',
    'site.directory.coverageBody':
        'Baghdad is the governorate shown in this demo directory.',
    'site.directory.shown': 'Shown',
    'site.directory.coverageNote':
        'Other governorates are added once coverage is confirmed.',
    'site.directory.listTitle': ':name locations',
    'site.directory.fuelSoon': 'Fuel · Soon',
    'site.directory.chargingSoon': 'Charging · Soon',
    'site.directory.garages': 'Garages',

    'site.trust.eyebrow': '03 / Safety & privacy',
    'site.trust.title': 'Why you can trust us',
    'site.trust.subtitle':
        'From exploring to booking, you know what you share and what to expect.',

    'site.owners.eyebrow': '04 / For garage owners',
    'site.owners.title': 'Own a garage? Let more people find it.',
    'site.owners.body':
        'Register your garage on Mawqif, or log in to the dashboard if you already have a garage account.',

    'site.apps.eyebrow': '05 / Download the apps',
    'site.apps.title': 'Mawqif for drivers, Garajy for your team.',
    'site.apps.subtitle': 'Pick the app that fits you.',

    'site.assistant.open': 'Open the Mawqif assistant',
    'site.assistant.close': 'Close the assistant',
    'site.assistant.name': 'Mawqif assistant',
    'site.assistant.role': 'Site & services guide',
    'site.assistant.welcome':
        'Hi! I can help you find a garage, check coverage, or register your garage. Pick a topic to start.',
    'site.assistant.placeholder': 'Type your question…',
    'site.assistant.send': 'Send',
    'site.assistant.warning':
        "Don't send your password or any sensitive information.",
    'site.assistant.reset': 'Back to topics',

    'site.register.title': 'Register on Mawqif',
    'site.register.subtitle':
        'Add your details and your garage details to submit a registration request.',
    'site.register.accountType': 'Garage owner',
    'site.register.accountTypeHint': 'Submit a request to register your garage',
    'site.register.section': 'Owner & garage details',
    'site.register.name': 'Full name',
    'site.register.namePlaceholder': 'Your full name',
    'site.register.phone': 'Mobile number',
    'site.register.phonePlaceholder': '07XX XXX XXXX',
    'site.register.garageName': 'Garage name',
    'site.register.garageNamePlaceholder':
        'Garage name as visitors will see it',
    'site.register.governorate': 'Governorate',
    'site.register.governoratePlaceholder': 'Choose a governorate',
    'site.register.address': 'Garage address',
    'site.register.addressPlaceholder': 'Area, street and nearest landmark',
    'site.register.password': 'Password',
    'site.register.passwordPlaceholder': 'Create a password',
    'site.register.confirm': 'Confirm password',
    'site.register.confirmPlaceholder': 'Re-enter the password',
    'site.register.agree':
        'I agree to the terms of use and the privacy policy.',
    'site.register.submit': 'Submit registration request',
    'site.register.haveAccount': 'Have a garage account?',
    'site.register.loginLink': 'Log in to the dashboard.',
    'site.register.asideTitle': 'Start by adding your garage',
    'site.register.asideBody':
        'Complete the owner and garage details and submit the request. You can log in to the dashboard once your account is activated.',
    'site.register.asideHaveAccount': 'I have a garage account',
    'site.register.sent':
        'We got your request (demo). Nothing is saved from this website.',

    'site.login.title': 'Garage login',
    'site.login.subtitle':
        'Log in with your garage account to follow bookings and manage parking.',
    'site.login.phone': 'Mobile number',
    'site.login.password': 'Password',
    'site.login.passwordPlaceholder': 'Enter your password',
    'site.login.forgot': 'Forgot your password?',
    'site.login.submit': 'Log in to the dashboard',
    'site.login.noAccount': "Don't have a garage account?",
    'site.login.registerLink': 'Register your garage.',
    'site.login.asideTitle': 'Run your garage from one place',
    'site.login.asideBody':
        "Follow bookings and occupancy from your activated garage account, and don't share your password with anyone.",
    'site.login.asideNoAccount': "I don't have a garage account",
    'site.login.sent': 'The garage dashboard is not available in this demo.',

    'site.form.required': 'This field is required.',
    'site.form.phone':
        'Enter an 11-digit Iraqi mobile number starting with 07.',
    'site.form.passwordLength': 'The password must be at least 8 characters.',
    'site.form.passwordMatch': "The passwords don't match.",
    'site.form.agree': 'You need to accept the terms and the privacy policy.',

    'site.legal.nav': 'Legal',
    'site.legal.onThisPage': 'On this page',
    'site.legal.draft': 'Illustrative draft, to be reviewed before publishing.',
    'site.privacy.title': 'Privacy policy',
    'site.privacy.subtitle': 'How information is used on Mawqif.',
    'site.terms.title': 'Terms of use',
    'site.terms.subtitle': 'The basic rules for using Mawqif.',

    'site.explore.title': 'Explore :name locations',
    'site.explore.subtitle':
        'Switch governorate to see the garages and services listed in the directory.',
    'site.explore.governorate': 'Governorate',
    'site.explore.type': 'Location type',
    'site.explore.resultsTitle': ':name garages',
    'site.explore.count': ':count sample locations',
    'site.explore.none': 'No listed locations',
    'site.explore.emptyTitle': 'No garages are listed in Basra yet.',
    'site.explore.emptyBody':
        "This doesn't mean there are no garages in the governorate. We just haven't added confirmed locations yet.",
    'site.explore.exploreBaghdad': 'Explore Baghdad',

    'site.governorates.title': 'Governorates & coverage',
    'site.governorates.subtitle':
        "Pick a governorate to see what's in the directory before you head out.",
    'site.governorates.choose': 'Choose a governorate',
    'site.governorates.note':
        'The governorate list is updated when confirmed coverage data is added.',

    'site.servicesPage.title': 'Mawqif services',
    'site.servicesPage.subtitle':
        'From finding the nearest garage to the charging and fuel services on the way.',
    'site.servicesPage.notListed': 'Locations not listed yet',
    'site.servicesPage.exploreGarages': 'Explore garages',
    'site.servicesPage.diffTitle': 'Explore here, book in the app.',
    'site.servicesPage.diffBody':
        'The public website shows information without an account. Booking and managing your session happen in the Mawqif app.',

    'site.why.title': 'Why Garajy?',
    'site.why.subtitle':
        'An app for garage teams: follow bookings and occupancy, and organise car movements.',
    'site.why.ctaTitle': 'Have a garage and want to join?',
    'site.why.ctaBody':
        'Submit a registration request, or log in if you have a garage account.',

    'site.appsPage.title': 'Download the apps',
    'site.appsPage.subtitle': 'Pick the app that fits you.',
};

export default en;
