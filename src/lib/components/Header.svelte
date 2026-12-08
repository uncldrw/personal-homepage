<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { site } from '#lib/config/site.ts';
	import { Menu, ArrowUpRight, X } from '@lucide/svelte';
	import GradientBlur from '#lib/components/GradientBlur.svelte';
	import Button from '#lib/components/Button.svelte';

	const logo = site.logo ?? site.name;

	let open = $state(false);
	let scrollY = $state(0);
	// Blur erst einblenden, sobald die Seite nicht mehr ganz oben ist.
	const scrolled = $derived(scrollY > 0);

	/*
	 * Liegt unter dem Logo ein Element mit data-header-theme="dark" (z. B. eine farbige
	 * Sektion), wird das Logo hell dargestellt – damit es überall lesbar bleibt.
	 */
	let headerEl: HTMLElement;
	let onDark = $state(false);
	// Farbübergang erst nach der ersten Messung aktivieren – sonst blendet das Logo beim
	// Laden sichtbar von dunkel nach hell über.
	let themeReady = $state(false);

	function updateTheme() {
		const y = headerEl.offsetHeight / 2;
		onDark = [...document.querySelectorAll<HTMLElement>('[data-header-theme]')].some((el) => {
			const r = el.getBoundingClientRect();
			return r.top <= y && r.bottom > y && el.dataset.headerTheme === 'dark';
		});
	}

	$effect(() => {
		void scrollY;
		void page.url.pathname;
		updateTheme();
	});

	$effect(() => {
		requestAnimationFrame(() => (themeReady = true));
	});
	let dialog: HTMLDialogElement;

	// Anker-Links (/#about) gelten nie als aktive Seite.
	const isActive = (href: string) =>
		!href.includes('#') &&
		(page.url.pathname === href || (href !== '/' && page.url.pathname.startsWith(`${href}/`)));

	const buttonClass =
		'flex items-center gap-2 rounded-md bg-black text-white px-2 py-2 text-sm font-medium text-on-brand  transition-colors hover:bg-brand-hover';

	$effect(() => {
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
	});

	afterNavigate(() => {
		open = false;
		updateTheme();
	});
</script>

<svelte:window bind:scrollY onresize={updateTheme} />

<header bind:this={headerEl} class="sticky top-0 z-10 -mb-header bg-transparent">
	<!-- Blur reicht unter den Header hinaus und läuft dort weich aus. -->
	<div class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28">
		<GradientBlur side="top" layers={6} blur={4} fade="60%" active={scrolled} />
	</div>

	<div class="px-3">
		<div class="flex h-header items-center justify-between">
			<span
				class=" text-2xl font-bold {themeReady ? 'transition-colors duration-300' : ''} {onDark
					? 'text-surface'
					: 'text-ink'}"
			>
				<a class="p-3" href="/">{logo}</a>
			</span>

			<div class="flex items-center gap-2">
				<!-- {#if site.headerCta}
					hi
					<Button>Hi</Button>
				{/if} -->
				<Button size="sm" iconEnd={ArrowUpRight}>Hi</Button>
				<button
					type="button"
					class={buttonClass}
					aria-haspopup="dialog"
					aria-expanded={open}
					aria-controls="site-menu"
					onclick={() => (open = true)}
				>
					Termin buchen <Menu class="size-5" aria-hidden="true" />
				</button>
			</div>
		</div>
	</div>
</header>

<dialog
	bind:this={dialog}
	id="site-menu"
	aria-label="Hauptmenü"
	class="m-0 h-dvh max-h-none w-full max-w-none overflow-y-scroll bg-overlay p-0 text-on-overlay backdrop:bg-transparent"
	onclose={() => (open = false)}
>
	<div class="flex min-h-full flex-col px-2">
		<div class="flex h-18 shrink-0 items-center justify-between">
			<span class="px-4 text-2xl font-bold">
				<a href="/">{logo}</a>
			</span>
			<button type="button" class={buttonClass} onclick={() => (open = false)}>
				Schließen <X class="size-5" aria-hidden="true" />
			</button>
		</div>

		<nav aria-label="Hauptnavigation" class="flex flex-1 items-center px-4">
			<ul class="flex flex-col gap-4">
				{#each site.nav as link (link.href)}
					<li>
						<a
							href={link.href}
							aria-current={isActive(link.href) ? 'page' : undefined}
							class="font-display text-5xl font-bold transition-colors hover:text-brand aria-[current=page]:text-brand sm:text-7xl"
							onclick={() => (open = false)}
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</dialog>
