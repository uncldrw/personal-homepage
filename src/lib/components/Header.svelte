<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { site } from '#lib/config/site.ts';
	import { Menu, ArrowUpRight, X } from '@lucide/svelte';

	let open = $state(false);
	let dialog: HTMLDialogElement;

	// Anker-Links (/#about) gelten nie als aktive Seite.
	const isActive = (href: string) =>
		!href.includes('#') &&
		(page.url.pathname === href || (href !== '/' && page.url.pathname.startsWith(`${href}/`)));

	const buttonClass =
		'flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-lg font-medium text-on-brand uppercase transition-colors hover:bg-brand-hover';

	$effect(() => {
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
		document.documentElement.style.overflow = open ? 'hidden' : '';
	});

	afterNavigate(() => {
		open = false;
	});
</script>

<header class="sticky top-0 z-10 bg-transparent">
	<div class="px-2">
		<div class="flex h-18 items-center justify-between">
			<span class="px-4 text-2xl font-bold">
				<a href="/">vonjay.</a>
			</span>

			<div class="flex gap-2">
				<a href="/#about" class={buttonClass}>
					Mehr erfahren <ArrowUpRight class="size-5" aria-hidden="true" />
				</a>
				<button
					type="button"
					class={buttonClass}
					aria-haspopup="dialog"
					aria-expanded={open}
					aria-controls="site-menu"
					onclick={() => (open = true)}
				>
					Menü <Menu class="size-5" aria-hidden="true" />
				</button>
			</div>
		</div>
	</div>
</header>

<dialog
	bind:this={dialog}
	id="site-menu"
	aria-label="Hauptmenü"
	class="m-0 h-dvh max-h-none w-full max-w-none bg-overlay p-0 text-on-overlay backdrop:bg-transparent"
	onclose={() => (open = false)}
>
	<div class="flex h-full flex-col px-2">
		<div class="flex h-18 shrink-0 items-center justify-between">
			<span class="px-4 text-2xl font-bold">
				<a href="/">vonjay.</a>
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
