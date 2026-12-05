<script lang="ts">
	import PageTemplate from '#lib/components/PageTemplate.svelte';
	import Imprint from '#lib/components/legal/Imprint.svelte';
	import { site } from '#lib/config/site.ts';
</script>

<PageTemplate title="Impressum" description="Anbieterkennzeichnung von {site.name}.">
	<Imprint />
</PageTemplate>
