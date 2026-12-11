<script lang="ts">
	import { page } from "$app/state";
	import "$lib/assets/shared.css";
	let { children } = $props();
	// static icons
	import greenSquare from "$lib/assets/navIco/top.gif";
	import blueDiamond from "$lib/assets/navIco/c_blue.gif";
	import blueArrow from "$lib/assets/navIco/p_blue.gif";
	import hsSeg from "$lib/assets/navIco/hs_seg.gif";
	import hsGly from "$lib/assets/navIco/hs_glyph.gif";
	import star from "$lib/assets/navIco/rz_star.gif";
	import down from "$lib/assets/navIco/rz_down.gif";
	import flash from "$lib/assets/navIco/hs_flash.gif";
	import life from "$lib/assets/navIco/hs_life.gif";
	import star0 from "$lib/assets/navIco/rz_star0.gif";
	// animated icons
	import youngStel from "$lib/assets/navIco/YOUNG_STELLA.gif";
	import oldStel from "$lib/assets/navIco/OLD_STELLA.gif";

	import bannerTop from "$lib/assets/banner_top.png";
	import logo from "$lib/assets/hellsinkernet.png"; //

	import "$lib/assets/font/fonts.css";

	const navItems = [
		{ href: "/", label: "Home", icon: greenSquare },
		{ label: "Hellsinker", icon: life },
		{ href: "/intro", label: "Introduction", icon: blueDiamond, indent: 1 },
		{ href: "/story", label: "Story", icon: star0, indent: 1 },
		{ href: "/guide", label: "Game Guide", icon: blueArrow, indent: 1 },
		{ href: "/guide/howto", label: "Primer", icon: blueArrow, indent: 2 },
		{
			href: "/guide/howto/deadliar",
			label: "DEADLIAR",
			icon: greenSquare,
			indent: 3,
		},
		{
			href: "/guide/howto/fossilmaiden",
			label: "FOSSILMAIDEN",
			icon: greenSquare,
			indent: 3,
		},
		{
			href: "/guide/howto/minogame",
			label: "MINOGAME",
			icon: greenSquare,
			indent: 3,
		},
		{
			href: "/guide/howto/kagura",
			label: "KAGURA",
			icon: greenSquare,
			indent: 3,
		},
		{
			href: "/guide/segments",
			label: "Segments",
			icon: blueArrow,
			indent: 2,
		},
		{
			href: "/guide/prayers",
			label: "Bestiary",
			icon: blueArrow,
			indent: 2,
		},
		{ href: "/music", label: "Music", icon: blueArrow, indent: 1 },
		{ href: "/cut-content", label: "Cut Content", icon: life, indent: 1 },
		{ href: "/downloads", label: "Downloads", icon: down },
		{ href: "/links", label: "Links", icon: blueArrow },
		{ href: "/fanworks", label: "Fanmade Works", icon: flash },
		{ href: "/archive", label: "Garland Archive", icon: hsSeg },
		{ href: "/art", label: "Art Gallery", icon: life },
		{ href: "/tonnor", label: "Tonnor Ludography", icon: blueDiamond },
		{ href: "/community", label: "Community Archives", icon: greenSquare },
		{ href: "/site", label: "About HS.Net", icon: hsGly },
		{ href: "/site/thanks", label: "Thanks", icon: oldStel, indent: 1 },
	];
</script>

<div class="max-w-4xl h-screen m-0 mx-auto">
	<div class="app-grid">
		<header class="app-header">
			<div class="header-logo">
				<img class="logo" src={logo} alt="Hellsinker.net" />
			</div>
		</header>

		<nav class="app-toc">
			<ul class="navList">
				{#each navItems as item}
					<li
						style="padding-left: {Number(item.indent ?? 0) *
							1.25}rem;"
					>
						{#if item.href}
							<a
								href={item.href}
								aria-current={item.href === "/music"
									? page.url.pathname.startsWith("/music")
									: item.href === "/fanworks"
										? page.url.pathname.startsWith(
												"/fanworks",
											)
										: item.href === "/art"
											? page.url.pathname.startsWith(
													"/art",
												)
											: page.url.pathname === item.href}
							>
								<img
									src={item.icon}
									width="16"
									height="16"
									alt="■"
									class="object-contain"
								/>
								{item.label}
							</a>
						{:else}
							<div>
								<img
									src={item.icon}
									width="16"
									height="16"
									alt="■"
									class="object-contain"
								/>
								{item.label}
							</div>
						{/if}
					</li>
				{/each}
			</ul>
		</nav>

		<main class="wrapper">
			{@render children()}
		</main>

		<footer class="app-footer flex justify-between hs-main">
			<p class="text-left">
				Hellsinker.<br />
				© Ruminant's Whimper
			</p>
			<p class="text-right ml-auto">
				canti * nautichor<br />
				2026 _ Present
			</p>
		</footer>
	</div>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
		overflow-wrap: break-word;

		background-image: url("$lib/assets/bg_ap.jpg");
	}

	.app-grid {
		display: grid;
		grid-template-columns: 250px 1fr;
		grid-template-rows: auto 1fr auto;
		min-height: 100vh;
	}

	.app-header {
		background-image: url("$lib/assets/banner_top.png");
		grid-column: 1 / -1;
		background-color: #1a1a1a;
		color: white;
		padding: 1rem;
	}

	.header-logo {
		padding-top: 4em;
	}

	.logo {
		transform: scale(2);
		transform-origin: left;
		image-rendering: pixelated;
	}

	.app-toc {
		grid-column: 1;
		background-color: #f4f4f4;
		padding: 1rem;
		border-right: 1px solid #ddd;
	}
	/* deprecated wrapper for posterity */
	/* .app-content {
		grid-column: 2;
		padding: 2rem;
		background-color: white;
	} */

	.wrapper {
		padding: 2rem;
		display:flex;
		flex-direction :column;
		width: 100%;
		height: 100%;
		overflow: hidden;
		background-color: white;
	}

	.wrapper > :global(*){
		max-width: 100%;
    	max-height: 100%;
    	min-width: 0;  /* Overrides flexbox default min-width: auto */
    	min-height: 0; /* Overrides flexbox default min-height: auto */
    	box-sizing: border-box;
	}

	.app-footer {
		grid-column: 1 / -1;
		background-color: #222;
		color: #ccc;
		text-align: center;
		padding: 1rem;
	}

	.navList {
		display: flex;
		flex-direction: column;
	}

	.navList a {
		display: flex;
	}

	.navList div {
		display: flex;
	}
</style>
