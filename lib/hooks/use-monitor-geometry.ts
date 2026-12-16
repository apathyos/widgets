import { PropertyValue } from '@/types/utils';
import { toAccessor, unpackAccessor } from '@/utils/misc';
import { Gdk } from 'ags/gtk4';
import { createEffect, createState, onCleanup } from 'gnim';

/**
 * Tracks geometry changes of given monitor and returns current value
 */
export const useMonitorGeometry = (monitor: PropertyValue<Gdk.Monitor | null>) => {
    const [geometry, setGeometry] = createState<Gdk.Rectangle | null>(null);

    createEffect(() => {
        const mon = unpackAccessor(toAccessor(monitor), true);

        if (!mon) {
            return;
        }

        const updateGeometry = () => setGeometry(mon.geometry);

        const subId = mon.connect('notify::geometry', updateGeometry);
        onCleanup(() => mon.disconnect(subId));

        updateGeometry();
    });

    return geometry;
};
