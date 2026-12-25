import type { SiteIconName } from '@/components/site/SiteIcon.vue';
import type { SiteKey } from '@/i18n/site';

/** Data of the public website, already in the visitor's locale. */

/** Shared with every website page (HandleInertiaRequests::website). */
export type SiteProps = {
    digits: 'arab' | 'latn';
    locales: { code: string; label: string }[];
    copy: Record<SiteKey, string>;
    assistant: SiteAssistantTopic[];
};

export type SiteAssistantTopic = {
    id: number;
    question: string;
    answer: string;
    link: 'explore' | 'governorates' | 'services' | 'apps' | 'register' | null;
    linkLabel: string;
};

export type SiteGovernorate = {
    slug: string;
    name: string;
    description: string;
    cta: string;
    garagesCount: number;
};

export type SiteGarage = {
    id: number;
    code: string;
    name: string;
    address: string;
    /** Marker position on the illustrative map, in % of the map box. */
    map: { x: number; y: number };
    /** Free spots shown on the map marker: 0 = full, null = unknown. */
    spots: number | null;
};

export type SiteService = {
    id: number;
    icon: SiteIconName;
    available: boolean;
    title: string;
    /** Home page card text. */
    summary: string;
    /** Services page card text. */
    detail: string;
    /** Short label on the home and explore filters. */
    chip: string;
};

export type SiteSection = { id: number; title: string; body: string };

export type SiteFeature = SiteSection & { icon: SiteIconName };

export type SiteApp = {
    id: number;
    tone: 'green' | 'sky';
    audience: string;
    name: string;
    body: string;
    appStoreUrl: string | null;
    googlePlayUrl: string | null;
    preview: {
        title: string;
        subtitle: string;
        heading: string;
        rows: { title: string; subtitle: string }[];
        action: string;
    };
};
