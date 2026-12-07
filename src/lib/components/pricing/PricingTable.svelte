<!--
	Preispakete mit Umschalter Monatlich/Jährlich (Tabs im Stil `pill`). Der Umschalter gilt für
	alle Karten gleichzeitig.

	<PricingTable plans={data.plans} />
-->
<script lang="ts">
	import { Tabs, TabList, Tab, TabPanel } from '#lib/components/tabs/index.ts';
	import {
		formatPrice,
		maxYearlySaving,
		type BillingInterval,
		type Plan
	} from '#lib/pricing/index.ts';
	import PriceCard from './PriceCard.svelte';

	type Props = {
		plans: Plan[];
		/** Startwert des Umschalters, per `bind:billing` auch von außen steuerbar. */
		billing?: BillingInterval;
		headingLevel?: 2 | 3 | 4;
	};

	let { plans, billing = $bindable('monthly'), headingLevel = 3 }: Props = $props();

	const saving = $derived(maxYearlySaving(plans));
	const intervals: BillingInterval[] = ['monthly', 'yearly'];
</script>

<Tabs variant="pill" bind:value={billing}>
	<div class="flex justify-center">
		<TabList aria-label="Abrechnungszeitraum">
			<Tab value="monthly">Monatlich</Tab>
			<Tab value="yearly">
				Jährlich
				{#if saving > 0}
					<span
						class="ml-1 rounded-full bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary-700"
					>
						bis −{saving} %
					</span>
				{/if}
			</Tab>
		</TabList>
	</div>

	{#each intervals as interval (interval)}
		<TabPanel
			value={interval}
			class="mt-10 grid gap-8 rounded-2xl sm:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]"
		>
			{#each plans as plan (plan.name)}
				<PriceCard
					name={plan.name}
					description={plan.description}
					price={interval === 'monthly' ? plan.priceMonthly : plan.priceYearly}
					interval={interval === 'monthly' ? 'month' : 'year'}
					note={interval === 'monthly'
						? 'monatlich kündbar'
						: `entspricht ${formatPrice(plan.priceYearly / 12)} pro Monat`}
					features={plan.features}
					highlighted={plan.highlighted}
					badge={plan.badge}
					cta={plan.cta}
					{headingLevel}
				/>
			{/each}
		</TabPanel>
	{/each}
</Tabs>
