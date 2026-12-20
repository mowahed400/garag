<script setup lang="ts">
import SectionCard from '@/components/admin/SectionCard.vue';
import type { Localized } from '@/i18n';
import { useI18n } from '@/i18n';
import type { Branch } from '@/mocks/garages';

// Linked branches and locations
defineProps<{ owner: Localized; branches: Branch[] }>();

const { t, tl } = useI18n();
</script>

<template>
    <SectionCard :title="t('garage.branches')">
        <template v-if="branches.length">
            <p class="-mt-1 text-body font-medium text-ink-muted">
                {{ t('garage.branchesNote', { owner: tl(owner) }) }}
            </p>
            <div class="grid gap-2 md:grid-cols-2">
                <div
                    v-for="branch in branches"
                    :key="branch.name.ar"
                    class="flex flex-col gap-0.5 rounded-control bg-brand-soft px-2 py-2"
                >
                    <span class="text-control font-medium text-ink">
                        {{
                            t('garage.branchSpots', {
                                name: tl(branch.name),
                                count: branch.spots,
                            })
                        }}
                    </span>
                    <span class="text-body font-medium text-ink-muted">
                        {{ tl(branch.address) }}
                    </span>
                </div>
            </div>
        </template>
        <template v-else>
            <p class="-mt-1 text-body font-medium text-ink-muted">
                {{ t('garage.noBranches') }}
            </p>
            <p class="text-control font-medium text-ink">
                {{ t('garage.responsible', { owner: tl(owner) }) }}
            </p>
        </template>
    </SectionCard>
</template>
