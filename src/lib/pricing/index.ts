import { allPlans } from '#content-collections';

export type Plan = (typeof allPlans)[number];
export type BillingInterval = 'monthly' | 'yearly';

/** Alle Pakete aus `content/plans`, sortiert nach `order`. */
export const plans: Plan[] = allPlans.toSorted(
	(a, b) => a.order - b.order || a.priceMonthly - b.priceMonthly
);

const euro = new Intl.NumberFormat('de-DE', {
	style: 'currency',
	currency: 'EUR',
	minimumFractionDigits: 0,
	maximumFractionDigits: 2
});

/** 29 → „29 €“, 24.1666 → „24,17 €“. */
export function formatPrice(value: number): string {
	return euro.format(Math.round(value * 100) / 100);
}

/** Ersparnis der Jahreszahlung gegenüber zwölf Monatszahlungen, in ganzen Prozent. */
export function yearlySaving(plan: Pick<Plan, 'priceMonthly' | 'priceYearly'>): number {
	if (plan.priceMonthly === 0) return 0;
	return Math.max(0, Math.round((1 - plan.priceYearly / (plan.priceMonthly * 12)) * 100));
}

/** Größte Ersparnis über alle Pakete – für den Hinweis am Jährlich-Reiter. */
export function maxYearlySaving(list: Plan[] = plans): number {
	return Math.max(0, ...list.map(yearlySaving));
}
