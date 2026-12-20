import { defineStore } from 'pinia';
import { ref } from 'vue';

/**
 * Selection shared by the explore map and its results list: picking a
 * garage in either highlights it in both.
 */
export const useExploreStore = defineStore('explore', () => {
    const selectedId = ref<string | null>(null);

    function select(id: string): void {
        selectedId.value = selectedId.value === id ? null : id;
    }

    function clear(): void {
        selectedId.value = null;
    }

    return { selectedId, select, clear };
});
