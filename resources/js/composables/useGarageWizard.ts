import { effectScope, reactive, watch } from 'vue';
import type { Locale, TranslationKey } from '@/i18n';
import { normalizeDigits } from '@/composables/useDemoForm';
import type { PlanKey } from '@/mocks/companies';
import { EQUIPMENT_KEYS, garageWizardSeeds } from '@/mocks/garages';
import type {
    ContractMode,
    EquipmentKey,
    GarageSlug,
    GovernorateKey,
    ManagerKey,
    OwnerKey,
    SiteType,
    garageStatus,
} from '@/mocks/garages';

/**
 * Front-end only state of the إضافة كراج / تعديل الكراج wizard, shared by
 * its three routes and kept in sessionStorage so a refresh keeps it.
 * Nothing is sent to the server.
 */
export type GarageDraft = {
    owner: OwnerKey | '';
    name: string;
    address: string;
    governorate: GovernorateKey | '';
    /** Digits only (Western); shown with the locale's digits. */
    floors: string;
    spots: string;
    status: keyof typeof garageStatus;
    manager: ManagerKey | '';
    contract: ContractMode;
    contractFile: string | null;
    equipment: Record<EquipmentKey, boolean>;
    siteType: SiteType | '';
    plan: PlanKey;
    billing: 'monthly' | 'yearly';
};

export type DraftErrors = Partial<Record<keyof GarageDraft, TranslationKey>>;

const blank = (): GarageDraft => ({
    owner: '',
    name: '',
    address: '',
    governorate: '',
    floors: '',
    spots: '',
    status: 'pending',
    manager: '',
    contract: 'upload',
    contractFile: null,
    equipment: Object.fromEntries(
        EQUIPMENT_KEYS.map((key) => [key, false]),
    ) as Record<EquipmentKey, boolean>,
    siteType: '',
    plan: 'basic',
    billing: 'monthly',
});

/** تعديل الكراج: the draft starts from the garage's mock data. */
function fromGarage(slug: GarageSlug, locale: Locale): GarageDraft {
    const seed = garageWizardSeeds[slug];

    return {
        ...blank(),
        owner: seed.owner,
        name: seed.name[locale],
        address: seed.address[locale],
        governorate: seed.governorate,
        floors: String(seed.floors),
        spots: String(seed.spots),
        status: seed.status,
        manager: seed.manager,
        siteType: seed.siteType,
        equipment: { ...seed.equipment },
        plan: seed.plan,
    };
}

const storageKey = (slug: GarageSlug | null) =>
    `garage-wizard:${slug ?? 'new'}`;

function load(slug: GarageSlug | null, locale: Locale): GarageDraft {
    const initial = slug ? fromGarage(slug, locale) : blank();

    try {
        const saved = sessionStorage.getItem(storageKey(slug));

        // Merge so a draft saved by an older version still has every field.
        return saved ? { ...initial, ...JSON.parse(saved) } : initial;
    } catch {
        return initial;
    }
}

/** Required fields of step 1 (marked * in the design). */
export function validateDetails(draft: GarageDraft): DraftErrors {
    const errors: DraftErrors = {};
    const required = 'garageWizard.error.required' as const;

    if (!draft.name.trim()) {
        errors.name = required;
    }

    if (!draft.owner) {
        errors.owner = required;
    }

    if (!draft.address.trim()) {
        errors.address = required;
    }

    if (!draft.governorate) {
        errors.governorate = required;
    }

    if (!draft.spots) {
        errors.spots = required;
    } else if (!/^\d+$/.test(draft.spots) || Number(draft.spots) < 1) {
        errors.spots = 'garageWizard.error.positive';
    }

    if (
        draft.floors &&
        (!/^\d+$/.test(draft.floors) || Number(draft.floors) < 1)
    ) {
        errors.floors = 'garageWizard.error.positive';
    }

    if (!draft.siteType) {
        errors.siteType = 'garageWizard.error.siteType';
    }

    return errors;
}

/** Keeps digits only, accepting Arabic-Indic input. */
export const digitsOnly = (value: string): string =>
    normalizeDigits(value).replace(/\D/g, '');

// One reactive draft per wizard (new garage, or the garage being edited),
// shared by the three step pages during the visit.
const drafts = new Map<string, GarageDraft>();

export function useGarageWizard(slug: GarageSlug | null, locale: Locale) {
    const key = storageKey(slug);
    let draft = drafts.get(key);

    if (!draft) {
        draft = reactive(load(slug, locale)) as GarageDraft;
        drafts.set(key, draft);

        // Detached scope: the watcher outlives the step page that created it.
        effectScope(true).run(() =>
            watch(
                draft!,
                (value) => {
                    try {
                        sessionStorage.setItem(key, JSON.stringify(value));
                    } catch {
                        // Storage full or disabled: the draft stays in memory.
                    }
                },
                { deep: true },
            ),
        );
    }

    /** Wayfinder options that keep ?garage=<slug> on links between steps. */
    const query = slug ? { query: { garage: slug } } : {};

    return { draft, query };
}
