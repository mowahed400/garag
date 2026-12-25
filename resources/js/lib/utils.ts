import type { InertiaLinkProps } from '@inertiajs/vue3';
import { clsx } from 'clsx';
import type { ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// The custom radii and type scale (resources/css/app.css @theme): without them
// tailwind-merge reads e.g. `text-control` as a colour and drops it when a
// `text-white` follows.
const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            radius: [
                'frame',
                'card',
                'cta',
                'stat',
                'info',
                'control',
                'chip',
                'row',
                'bar',
                'site-card',
                'site-tile',
            ],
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
