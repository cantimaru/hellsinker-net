<script>
	import { page } from "$app/state";
	const x = Object.keys(import.meta.glob("./*/+page.svelte")).map(
		(path) => path.split("/")[1],
	);
	const b = $derived(page.url.pathname.replace(/\/$/, ""));
</script>

<ul>
	{#each x as p}
		<li><a href="{b}/{p}">{p}</a></li>
	{/each}
</ul>
