import { getContext, setContext } from 'svelte';

/**
 * Gemeinsamer Zustand einer <Accordion>-Gruppe. Im Standardmodus ist immer nur ein Eintrag
 * offen: Öffnet sich einer, schließen sich die anderen. Mit `multiple` bleiben alle unabhängig.
 */
export class AccordionGroup {
	/** Id des zuletzt geöffneten Eintrags. */
	current = $state<string | null>(null);

	#multiple: () => boolean;

	constructor(multiple: () => boolean) {
		this.#multiple = multiple;
	}

	get multiple() {
		return this.#multiple();
	}

	activate(id: string) {
		this.current = id;
	}
}

const key = Symbol('accordion-group');

/** Liefert `undefined`, wenn der Eintrag allein (ohne <Accordion>) verwendet wird. */
export function getAccordionGroup(): AccordionGroup | undefined {
	return getContext<AccordionGroup | undefined>(key);
}

export function setAccordionGroup(group: AccordionGroup) {
	setContext(key, group);
}
