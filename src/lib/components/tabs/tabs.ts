import { getContext, setContext } from 'svelte';

export type TabsVariant = 'underline' | 'pill';

/** Gemeinsamer Zustand einer <Tabs>-Gruppe, über Context an Tab/TabList/TabPanel verteilt. */
export interface TabsContext {
	readonly variant: TabsVariant;
	/** Aktiver Tab. */
	readonly value: string | undefined;
	/** Tab per Klick oder Tastatur aktivieren. */
	select(value: string): void;
	tabId(value: string): string;
	panelId(value: string): string;
}

const key = Symbol('tabs');

export function setTabs(context: TabsContext) {
	setContext(key, context);
}

export function getTabs(): TabsContext {
	const context = getContext<TabsContext | undefined>(key);
	if (!context) throw new Error('<Tab>, <TabList> und <TabPanel> müssen in <Tabs> stehen.');
	return context;
}

export const listStyles: Record<TabsVariant, string> = {
	// Reiter mit Unterstrich – z. B. für Bereiche in Dialogen (Cookie-Banner).
	underline: 'flex gap-1 border-b border-primary-100',
	// Segment-Schalter – z. B. Monatlich/Jährlich bei Preisen.
	pill: 'inline-flex gap-1 rounded-full bg-surface-alt p-1 ring-1 ring-ink/10'
};

const tabBase =
	'cursor-pointer text-sm font-medium text-ink-muted transition-colors hover:text-ink motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50 aria-selected:text-ink';

export const tabStyles: Record<TabsVariant, string> = {
	underline: `${tabBase} -mb-px border-b-2 border-transparent px-3 py-2 aria-selected:border-primary-600`,
	pill: `${tabBase} rounded-full px-4 py-1.5 aria-selected:bg-surface aria-selected:shadow-sm`
};
