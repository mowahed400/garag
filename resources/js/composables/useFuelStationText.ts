import { useI18n } from '@/i18n';
import {
    fuelLabel,
    fuelShortLabel,
    isOpenAt,
    PREVIEW,
    stationGovernorates,
} from '@/mocks/fuelStations';
import type { DayHours, FuelKey, FuelStation } from '@/mocks/fuelStations';

/** Text shared by the fuel station directory and details screens. */
export function useFuelStationText() {
    const { t, tl, time } = useI18n();

    /** Comma-separated fuel list ("Regular petrol, Premium petrol, Diesel"); short names in the directory. */
    const fuelList = (fuels: FuelKey[], short = false) =>
        fuels
            .map((fuel) => t((short ? fuelShortLabel : fuelLabel)[fuel]))
            .join(t('common.listSeparator'));

    /** "06:00–23:00", "24 hours" or "Closed", in the locale's digits. */
    const dayHours = (day: DayHours) => {
        if (day.mode === 'allDay') {
            return t('fuel.hours24', { count: 24 });
        }

        if (day.mode === 'closed') {
            return t('fuel.day.closed');
        }

        return `${time(day.open)}–${time(day.close)}`;
    };

    const todayHours = (station: FuelStation) =>
        dayHours(station.hours[PREVIEW.day]);

    /** "Baghdad, Al-Mansour · Al-Amirat St" */
    const listAddress = (station: FuelStation) =>
        t('fuel.listAddress', {
            governorate: tl(stationGovernorates[station.governorate]),
            area: tl(station.area),
            street: tl(station.street),
        });

    /** Today's status ("Open until 23:00") at the preview moment. */
    const todayStatus = (station: FuelStation) => {
        const today = station.hours[PREVIEW.day];

        if (today.mode === 'allDay') {
            return t('fuel.today.allDay');
        }

        if (today.mode === 'closed') {
            return t('fuel.today.closed');
        }

        if (isOpenAt(station.hours)) {
            return t('fuel.today.openUntil', { time: time(today.close) });
        }

        return PREVIEW.time < today.open
            ? t('fuel.today.opensAt', { time: time(today.open) })
            : t('fuel.today.closedAfter', { time: time(today.close) });
    };

    return { fuelList, dayHours, todayHours, listAddress, todayStatus };
}
