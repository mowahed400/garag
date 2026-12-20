import type ar from './ar';

// English translations of the Arabic design copy.
const en: Record<keyof typeof ar, string> = {
    'app.name': 'Garajy',
    'app.tagline': 'MASTER ADMIN',
    'locale.switch': 'العربية',
    'currency.iqd': 'IQD',

    'shell.root': 'Central Admin',
    'shell.search': 'Search the platform',
    'shell.notifications': 'Notifications',
    'shell.adminName': 'Platform Admin',
    'shell.adminScope': 'Access: Central administration',
    'shell.logout': 'Log out',
    'shell.mainNav': 'Main navigation',

    'nav.group.platform': 'Platform',
    'nav.group.operations': 'Operations & Finance',
    'nav.group.admin': 'Communication & Admin',

    'nav.overview': 'Overview',
    'nav.analytics': 'Platform Analytics',
    'nav.users': 'Users',
    'nav.companies': 'Companies & Municipalities',
    'nav.garages': 'Garages',
    'nav.fuelStations': 'Fuel Stations',
    'nav.team': 'Team & Supervisors',
    'nav.finance': 'Revenue & Settlements',
    'nav.subscriptions': 'Subscriptions',
    'nav.invoices': 'Invoices',
    'nav.fines': 'Fines',
    'nav.support': 'Support',
    'nav.messages': 'Notifications & Messages',
    'nav.roles': 'Roles & Permissions',
    'nav.auditLog': 'Audit Log',

    'auth.brand.scope': 'GARAJY  /  PLATFORM CONTROL',
    'auth.brand.heroLine1': 'Central control.',
    'auth.brand.heroLine2': 'Clearer view.',
    'auth.brand.lead':
        'From driver sign-up to garage operations and payment settlement.',
    'auth.brand.mawqif': 'Mawqif',
    'auth.brand.mawqifDesc': 'Driver accounts & bookings',
    'auth.brand.garajy': 'Garajy',
    'auth.brand.garajyDesc': 'Garages, companies & teams',
    'auth.brand.website': 'Public website',
    'auth.brand.websiteDesc': 'Sign-up & access channels',
    'auth.restricted': 'Access is limited to authorised administrators.',

    'auth.splash.title': 'One platform to run the whole system',
    'auth.splash.subtitle':
        'Monitor Garajy operations and the driver experience in Mawqif and the public website from one place.',
    'auth.splash.start': 'Get started',

    'auth.login.title': 'Admin sign in',
    'auth.login.subtitle':
        'Use the work e-mail and password assigned to the platform admin.',
    'auth.login.email': 'Work e-mail',
    'auth.login.emailPlaceholder': 'admin@garajy.example',
    'auth.login.password': 'Password',
    'auth.login.submit': 'Continue',
    'auth.login.demo': 'Demo login',
    'auth.login.demoHint': 'Development only · signs in as',
    'auth.login.forgot': 'Forgot your password? Contact the permissions admin.',

    'auth.twoFactor.title': 'Verify your identity',
    'auth.twoFactor.subtitle':
        'Enter the 6-digit code from your authenticator app.',
    'auth.twoFactor.code': 'Verification code',
    'auth.twoFactor.codePlaceholder': '4  8  1  6  3  2',
    'auth.twoFactor.useRecovery': 'Use a recovery code instead',
    'auth.twoFactor.recoveryTitle': 'Recovery code',
    'auth.twoFactor.recoverySubtitle':
        'Enter one of your backup recovery codes to access your account.',
    'auth.twoFactor.recoveryCode': 'Recovery code',
    'auth.twoFactor.useApp': 'Use an authenticator app code instead',
    'auth.twoFactor.submit': 'Verify and open the dashboard',

    'auth.confirm.title': 'Confirm password',
    'auth.confirm.subtitle':
        'This is a secure area. Confirm your password to continue.',
    'auth.confirm.submit': 'Confirm password',
    'auth.confirm.passkey': 'Confirm with passkey',
    'auth.confirm.passkeyLoading': 'Confirming…',
    'auth.confirm.or': 'Or confirm with password',
    'auth.verify.title': 'Verify e-mail',
    'auth.verify.subtitle':
        'Verify your e-mail address using the link we sent you.',
    'auth.verify.sent': 'A new verification link has been sent to your e-mail.',
    'auth.verify.resend': 'Resend verification link',

    'placeholder.title': 'Coming soon',
    'placeholder.body':
        'This page is part of the design and will be built in a later step.',

    'common.pagination':
        'Showing :from–:to of :total results · Page :page of :pages',
};

export default en;
