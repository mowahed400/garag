import type { InertiaLinkProps } from '@inertiajs/vue3';
import { clsx } from 'clsx';
import type { ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// The custom type scale (resources/css/app.css @theme --text-*): without it
// tailwind-merge reads e.g. `text-control` as a colour and drops it when a
// `text-white` follows.
const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            text: [
                'hero',
                'headline',
                'lead',
                'display',
                'kpi',
                'logo',
                'title',
                'body',
                'control',
                'label',
                'small',
                'caption',
                'tag',
            ],
        },
    },
});

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function toUrl(href: NonNullable<InertiaLinkProps['href']>) {
    return typeof href === 'string' ? href : href?.url;
}
