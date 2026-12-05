<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import { consent } from '#lib/consent/consent.svelte.ts';
	import { activeServices } from '#lib/consent/active.ts';
	import { categoryLabels, type ServiceCategory } from '#lib/consent/registry.ts';

	let dialog = $state<HTMLDialogElement>();
	let selection = $state<Record<string, boolean>>({});

	const groups = $derived(
		(Object.keys(categoryLabels) as ServiceCategory[])
			.map((category) => ({
				category,
				...categoryLabels[category],
				services: activeServices.filter((s) => s.category === category)
			}))
			.filter((g) => g.services.length > 0)
	);

	$effect(() => {
		if (!dialog) return;
		if (consent.settingsOpen && !dialog.open) {
			selection = { ...consent.decisions };
			dialog.showModal();
		} else if (!consent.settingsOpen && dialog.open) {
			dialog.close();
		}
	});
</script>

<dialog
	bind:this={dialog}
	aria-labelledby="consent-settings-title"
	onclose={() => (consent.settingsOpen = false)}
	class="m-auto max-h-[85vh] w-[min(40rem,calc(100%-2rem))] rounded-2xl bg-surface p-0 text-ink shadow-2xl backdrop:bg-ink/50"
>
	<div class="p-6">
		<h2 id="consent-settings-title" class="text-xl font-semibold">Cookie-Einstellungen</h2>
		<p class="mt-2 text-sm text-ink-muted">
			Wählen Sie, welche Dienste geladen werden dürfen. Details finden Sie in der
			<a href="/datenschutz" class="underline">Datenschutzerklärung</a>.
		</p>

		{#each groups as group (group.category)}
			<fieldset class="mt-6">
				<legend class="font-semibold">{group.label}</legend>
				<p class="text-sm text-ink-muted">{group.description}</p>
				<ul class="mt-3 space-y-2">
					{#each group.services as service (service.id)}
						<li class="flex items-start justify-between gap-4 rounded-lg bg-surface-alt p-3">
							<label for="consent-{service.id}" class="text-sm">
								<span class="font-medium">{service.name}</span>
								<span class="block text-ink-muted">{service.provider.name}</span>
							</label>
							{#if service.requiresConsent}
								<input
									id="consent-{service.id}"
									type="checkbox"
									class="mt-1 size-5 accent-primary-600"
									bind:checked={selection[service.id]}
								/>
							{:else}
								<input
									id="consent-{service.id}"
									type="checkbox"
									class="mt-1 size-5"
									checked
									disabled
								/>
							{/if}
						</li>
					{/each}
				</ul>
			</fieldset>
		{/each}

		<div class="mt-6 flex flex-wrap justify-end gap-3">
			<Button variant="ghost" onclick={() => consent.rejectAll()}>Nur notwendige</Button>
			<Button variant="secondary" onclick={() => consent.save(selection)}>Auswahl speichern</Button>
			<Button onclick={() => consent.acceptAll()}>Alle akzeptieren</Button>
		</div>
	</div>
</dialog>
