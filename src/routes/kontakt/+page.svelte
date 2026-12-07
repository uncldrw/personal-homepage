<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '#lib/components/Button.svelte';
	import PageTemplate from '#lib/components/PageTemplate.svelte';
	import { site } from '#lib/config/site.ts';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();

	const errors = $derived(form && 'errors' in form ? form.errors : undefined);
	const values = $derived(form && 'values' in form ? form.values : undefined);
	const sendError = $derived(form && 'sendError' in form ? form.sendError : false);

	const field =
		'mt-1 block w-full rounded-lg border border-ink-muted/40 bg-surface px-3 py-2 text-ink aria-invalid:border-accent-500';
</script>

{#snippet error(id: string, messages: string[] | undefined)}
	{#if messages}
		<p {id} class="mt-1 text-sm font-medium text-primary-700">{messages[0]}</p>
	{/if}
{/snippet}

<PageTemplate
	title="Kontakt"
	description="Schreib mir eine Nachricht – ich melde mich so schnell wie möglich."
>
	<p>
		Du hast eine Frage oder ein Projekt im Kopf? Schreib mir über das Formular oder direkt an
		<a href="mailto:{site.email}">{site.email}</a>.
	</p>

	{#if form?.success}
		<p role="status" class="not-prose rounded-lg bg-primary-50 p-4 font-medium text-primary-700">
			Danke für deine Nachricht! Ich melde mich bald bei dir.
		</p>
	{:else}
		<form method="POST" use:enhance novalidate class="not-prose mt-8 space-y-6">
			{#if errors}
				<p role="alert" class="rounded-lg bg-primary-50 p-4 font-medium text-primary-700">
					Bitte prüfe die markierten Felder.
				</p>
			{:else if sendError}
				<p role="alert" class="rounded-lg bg-primary-50 p-4 font-medium text-primary-700">
					Deine Nachricht konnte gerade nicht gesendet werden. Bitte versuch es später noch einmal
					oder schreib direkt an <a href="mailto:{site.email}" class="underline">{site.email}</a>.
				</p>
			{/if}

			<div>
				<label for="name" class="font-medium">Name</label>
				<input
					id="name"
					name="name"
					autocomplete="name"
					maxlength="100"
					required
					value={values?.name ?? ''}
					aria-invalid={errors?.name ? 'true' : undefined}
					aria-describedby={errors?.name ? 'name-error' : undefined}
					class={field}
				/>
				{@render error('name-error', errors?.name)}
			</div>

			<div>
				<label for="email" class="font-medium">E-Mail</label>
				<input
					id="email"
					name="email"
					type="email"
					autocomplete="email"
					maxlength="254"
					required
					value={values?.email ?? ''}
					aria-invalid={errors?.email ? 'true' : undefined}
					aria-describedby={errors?.email ? 'email-error' : undefined}
					class={field}
				/>
				{@render error('email-error', errors?.email)}
			</div>

			<div>
				<label for="message" class="font-medium">Nachricht</label>
				<textarea
					id="message"
					name="message"
					rows="6"
					maxlength="5000"
					required
					value={values?.message ?? ''}
					aria-invalid={errors?.message ? 'true' : undefined}
					aria-describedby={errors?.message ? 'message-error' : undefined}
					class={field}></textarea>
				{@render error('message-error', errors?.message)}
			</div>

			<!-- Honeypot: für Menschen unsichtbar, Bots füllen es aus. -->
			<div class="hidden" aria-hidden="true">
				<label for="website">Website</label>
				<input id="website" name="website" tabindex="-1" autocomplete="off" />
			</div>

			<div>
				<div class="flex items-start gap-3">
					<input
						id="privacy"
						name="privacy"
						type="checkbox"
						required
						class="mt-1 size-4 accent-primary-600"
						aria-invalid={errors?.privacy ? 'true' : undefined}
						aria-describedby={errors?.privacy ? 'privacy-error' : undefined}
					/>
					<label for="privacy" class="[&_a]:text-primary-600 [&_a]:underline">
						Ich habe die <a href="/datenschutz">Datenschutzerklärung</a> gelesen.
					</label>
				</div>
				{@render error('privacy-error', errors?.privacy)}
			</div>

			<Button type="submit">Nachricht senden</Button>
		</form>
	{/if}
</PageTemplate>
