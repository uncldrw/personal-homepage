<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		/** Seitlichen Innenabstand entfernen, z. B. für randlose Inhalte. */
		padded?: boolean;
		children: Snippet;
	};

	let { padded = true, children }: Props = $props();
</script>

<div class="mx-auto {padded ? 'px-3' : ''}">
	{@render children()}
</div>
