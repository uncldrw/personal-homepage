<script lang="ts">
	import { site } from '#lib/config/site.ts';
	import Container from './Container.svelte';
	import ConsentSettingsLink from './consent/ConsentSettingsLink.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="border-t border-primary-100 bg-surface-alt py-8 text-sm text-ink-muted">
	<Container>
		<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
			<p>© {year} {site.name}</p>
			<nav aria-label="Rechtliches">
				<ul class="flex flex-wrap gap-x-6 gap-y-2">
					{#each site.footerLinks as link (link.href)}
						<li><a href={link.href} class="hover:text-primary-700">{link.label}</a></li>
					{/each}
					<li><ConsentSettingsLink class="hover:text-primary-700" /></li>
				</ul>
			</nav>
		</div>
	</Container>
</footer>
