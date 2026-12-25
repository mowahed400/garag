/** Website setup screens of the dashboard. */

export type WebsiteLocale = {
    id: number;
    code: string;
    name: string;
    dialect: string | null;
    label: string;
    direction: 'rtl' | 'ltr';
    digits: 'arab' | 'latn';
    fallback: string | null;
    isActive: boolean;
    isDefault: boolean;
};

export type WebsiteField = {
    name: string;
    type: 'text' | 'textarea' | 'number' | 'toggle' | 'select' | 'icon' | 'url';
    translatable: boolean;
    required: boolean;
    hint: boolean;
    options: string[];
};
