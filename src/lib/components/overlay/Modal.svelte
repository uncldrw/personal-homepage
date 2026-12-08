<script lang="ts">
	import type { Snippet } from 'svelte';
	import { X } from '@lucide/svelte';
	import { overlay } from './overlay.svelte.ts';

	type Size = 'sm' | 'md' | 'lg' | 'xl' | 'full';
	type Placement = 'center' | 'bottom' | 'left' | 'right';

	type Props = {
		open?: boolean;
		id?: string;
		title?: string;
		description?: string;
		size?: Size;
		placement?: Placement;
		dismissible?: boolean;
		closeButton?: boolean;
		closeLabel?: string;
		class?: string;
		onopen?: () => void;
		onclose?: () => void;
		header?: Snippet<[{ close: () => void }]>;
		children: Snippet<[{ close: () => void }]>;
		footer?: Snippet<[{ close: () => void }]>;
	};

	let {
		open = $bindable(false),
		id,
		title,
		description,
		size = 'md',
		placement = 'center',
		dismissible = true,
		closeButton = true,
		closeLabel = 'Schließen',
		class: className = '',
		onopen,
		onclose,
		header,
		children,
		footer
	}: Props = $props();

	const uid = $props.id();
	const key = $derived(id ?? uid);
	const titleId = `${uid}-title`;
	const descriptionId = `${uid}-description`;

	let dialog = $state<HTMLDialogElement>();
	let pressedBackdrop = false;

	const isOpen = $derived(id ? overlay.isOpen(id) : open);

	const sizes: Record<Size, string> = {
		sm: 'w-[min(24rem,calc(100%-2rem))]',
		md: 'w-[min(40rem,calc(100%-2rem))]',
		lg: 'w-[min(56rem,calc(100%-2rem))]',
		xl: 'w-[min(72rem,calc(100%-2rem))]',
		full: 'm-0 h-full max-h-none w-full max-w-none'
	};

	const placements: Record<Placement, string> = {
		center: 'm-auto max-h-[85vh] rounded-2xl',
		bottom: 'mx-auto mt-auto mb-0 max-h-[85vh] rounded-t-2xl',
		left: 'mr-auto ml-0 h-full max-h-none w-[min(24rem,100%)]',
		right: 'ml-auto mr-0 h-full max-h-none w-[min(24rem,100%)]'
	};

	const frame = $derived(
		size === 'full'
			? sizes.full
			: placement === 'left' || placement === 'right'
				? placements[placement]
				: `${sizes[size]} ${placements[placement]}`
	);

	function close() {
		if (id) overlay.close(id);
		open = false;
	}

	$effect(() => {
		if (!dialog) return;
		if (isOpen && !dialog.open) {
			dialog.showModal();
			overlay.register(key);
			onopen?.();
		} else if (!isOpen && dialog.open) {
			dialog.close();
		}
	});

	$effect(() => () => overlay.unregister(key));

	function handleClose() {
		if (isOpen && !dismissible) {
			dialog?.showModal();
			return;
		}
		overlay.unregister(key);
		if (isOpen) close();
		onclose?.();
	}

	function handleCancel(event: Event) {
		if (!dismissible) event.preventDefault();
	}

	function handlePointerDown(event: PointerEvent) {
		pressedBackdrop = event.target === dialog;
	}

	function handleClick(event: MouseEvent) {
		if (dismissible && pressedBackdrop && event.target === dialog) close();
		pressedBackdrop = false;
	}
</script>

<dialog
	data-lenis-prevent
	bind:this={dialog}
	data-placement={placement}
	aria-labelledby={title ? titleId : undefined}
	aria-describedby={description ? descriptionId : undefined}
	onclose={handleClose}
	oncancel={handleCancel}
	onpointerdown={handlePointerDown}
	onclick={handleClick}
	class="overflow-hidden bg-surface p-0 text-ink shadow-2xl {frame} {className}"
>
	<div
		class="flex max-h-[inherit] flex-col {placement === 'center' && size !== 'full'
			? ''
			: 'h-full'}"
	>
		{#if header || title || (closeButton && dismissible)}
			<header class="flex items-start justify-between gap-4 px-6 pt-6">
				<div>
					{#if header}
						{@render header({ close })}
					{:else if title}
						<h2 id={titleId} class="text-xl font-semibold">{title}</h2>
					{/if}
					{#if description}
						<p id={descriptionId} class="mt-1 text-sm text-ink-muted">{description}</p>
					{/if}
				</div>
				{#if closeButton && dismissible}
					<button
						type="button"
						class="-mt-1 -mr-2 rounded-lg p-2 text-ink-muted hover:bg-surface-alt hover:text-ink"
						aria-label={closeLabel}
						onclick={close}
					>
						<X class="size-5" aria-hidden="true" />
					</button>
				{/if}
			</header>
		{/if}
		<div class="min-h-0 flex-1 overflow-y-auto px-6 py-4">
			{@render children({ close })}
		</div>
		{#if footer}
			<footer class="flex flex-wrap justify-end gap-3 border-t border-primary-100 px-6 py-4">
				{@render footer({ close })}
			</footer>
		{/if}
	</div>
</dialog>

<style>
	dialog {
		--enter: translateY(1rem);
		opacity: 0;
		transform: var(--enter);
		transition:
			opacity 0.2s ease,
			transform 0.25s ease,
			overlay 0.25s allow-discrete,
			display 0.25s allow-discrete;
	}

	dialog[data-placement='bottom'] {
		--enter: translateY(100%);
	}

	dialog[data-placement='left'] {
		--enter: translateX(-100%);
	}

	dialog[data-placement='right'] {
		--enter: translateX(100%);
	}

	dialog[open] {
		opacity: 1;
		transform: none;
	}

	@starting-style {
		dialog[open] {
			opacity: 0;
			transform: var(--enter);
		}
	}

	dialog::backdrop {
		background-color: transparent;
		transition:
			background-color 0.25s ease,
			overlay 0.25s allow-discrete,
			display 0.25s allow-discrete;
	}

	dialog[open]::backdrop {
		background-color: color-mix(in oklab, var(--color-overlay) 55%, transparent);
	}

	@starting-style {
		dialog[open]::backdrop {
			background-color: transparent;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		dialog,
		dialog::backdrop {
			transition: none;
		}
	}
</style>
