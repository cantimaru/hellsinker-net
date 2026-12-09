<script>
	import { page } from "$app/state";
	import "$lib/assets/shared.css";
	import HorizontalNavbar from "$lib/navbarH.svelte";
	let { children } = $props();

	const navItems = [
		{ href: "/music/tracks", label: "Release" },
		{ href: "/music/unused", label: "Unused" },
		{ href: "/music/0.95", label: "0.95 Trial" },
		{ href: "/music/edited", label: "Edited Order" },
	];
</script>

<main class="app-content">
	<HorizontalNavbar {navItems} />

	{@render children()}
</main>
