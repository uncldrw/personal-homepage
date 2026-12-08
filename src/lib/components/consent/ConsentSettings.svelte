<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import { consent } from '#lib/consent/consent.svelte.ts';
	import { activeCategories } from '#lib/consent/active.ts';
	import type { ServiceCategory } from '#lib/consent/registry.ts';

	// Wird beim Öffnen des Tabs mit der gespeicherten Auswahl vorbelegt.
	let selection = $state<Record<string, boolean>>({ ...consent.decisions });

	function consentIds(category: ServiceCategory): string[] {
		return (
			activeCategories
				.find((g) => g.category === category)
				?.services.filter((s) => s.requiresConsent)
				.map((s) => s.id) ?? []
		);
	}

	function categoryChecked(category: ServiceCategory): boolean {
		const ids = consentIds(category);
		return ids.length > 0 && ids.every((id) => selection[id]);
	}

	function categoryMixed(category: ServiceCategory): boolean {
		const ids = consentIds(category);
		const on = ids.filter((id) => selection[id]).length;
		return on > 0 && on < ids.length;
	}

	function setCategory(category: ServiceCategory, value: boolean) {
		for (const id of consentIds(category)) selection[id] = value;
	}
</script>

<!-- Bei vielen Diensten scrollt nur die Liste, die Buttons bleiben sichtbar. -->
<div class="-mx-1 max-h-[min(50vh,28rem)] overflow-y-auto px-1" data-lenis-prevent>
	{#each activeCategories as group (group.category)}
		{@const required = consentIds(group.category).length === 0}
		<fieldset class="mt-4 rounded-xl bg-surface-alt p-4 first:mt-0">
			<div class="flex items-start justify-between gap-4">
				<legend class="contents">
					<label for="consent-cat-{group.category}" class="block">
						<span class="font-semibold">{group.label}</span>
						<span class="mt-1 block text-sm text-ink-muted">{group.description}</span>
					</label>
				</legend>
				{#if required}
					<span class="shrink-0 text-xs font-medium text-ink-muted">Immer aktiv</span>
				{:else}
					<input
						id="consent-cat-{group.category}"
						type="checkbox"
						role="switch"
						class="mt-1 size-5 shrink-0 accent-primary-600"
						checked={categoryChecked(group.category)}
						indeterminate={categoryMixed(group.category)}
						onchange={(e) => setCategory(group.category, e.currentTarget.checked)}
					/>
				{/if}
			</div>

			<details class="mt-3 text-sm">
				<summary class="cursor-pointer text-primary-700 hover:underline">
					{group.services.length}
					{group.services.length === 1 ? 'Dienst' : 'Dienste'} anzeigen
				</summary>
				<ul class="mt-3 space-y-2">
					{#each group.services as service (service.id)}
						<li class="rounded-lg bg-surface p-3">
							<div class="flex items-start justify-between gap-4">
								<label for="consent-{service.id}">
									<span class="font-medium">{service.name}</span>
									<span class="block text-ink-muted">{service.provider.name}</span>
								</label>
								{#if service.requiresConsent}
									<input
										id="consent-{service.id}"
										type="checkbox"
										class="mt-1 size-4 shrink-0 accent-primary-600"
										bind:checked={selection[service.id]}
									/>
								{/if}
							</div>
							<p class="mt-2 text-ink-muted">{service.purpose}</p>
							<a
								href={service.provider.privacyUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="mt-1 inline-block underline"
							>
								Datenschutzerklärung des Anbieters
							</a>
						</li>
					{/each}
				</ul>
			</details>
		</fieldset>
	{/each}

	<p class="mt-4 text-sm text-ink-muted">
		Details finden Sie in unserer <a href="/datenschutz" class="underline">Datenschutzerklärung</a>.
	</p>
</div>

<!-- Raster statt Zeile, damit nichts überläuft; Speichern über volle Breite. -->
<div class="mt-4 grid grid-cols-2 gap-2">
	<Button variant="secondary" size="sm" onclick={() => consent.rejectAll()}>Ablehnen</Button>
	<Button variant="secondary" size="sm" onclick={() => consent.acceptAll()}>
		Alle akzeptieren
	</Button>
	<Button size="sm" class="col-span-2" onclick={() => consent.save(selection)}>
		Auswahl speichern
	</Button>
</div>
