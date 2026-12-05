<script lang="ts">
	import { site } from '#lib/config/site.ts';
</script>

{#if site.legal.draft}
	<blockquote>
		<strong>Entwurf: vor Veröffentlichung rechtlich prüfen.</strong> Dieser Text wurde aus der Site-Konfiguration
		erzeugt und ersetzt keine Rechtsberatung.
	</blockquote>
{/if}
