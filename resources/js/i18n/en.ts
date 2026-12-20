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

    'placeholder.title': 'Coming soon',
    'placeholder.body':
        'This page is part of the design and will be built in a later step.',

    'common.pagination':
        'Showing :from–:to of :total results · Page :page of :pages',
};

export default en;
