<script>
	const names = ["散神無", "劫殺", "緋輪", "神弥"];
	const subs = [
		"MOON CRADLE",
		"ECLIPTIC CHARIOT",
		"INFERNAL SABBATH",
		"XANTHEZ",
	];
	let active = $state(null);
	function select(i) {
		active = active === i ? null : i;
	}
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link
		rel="preconnect"
		href="https://fonts.gstatic.com"
		crossorigin="anonymous"
	/>
	<link
		href="https://fonts.googleapis.com/css2?family=WDXL+Lubrifont+JP+N&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<h1>KAGURA</h1>
<hr />

<div class="charahero">
	<img src="/img/howto/kg/hero.webp" alt="Kagura" />
</div>

<div class="paragraph">
	<p><span class="standout">KAGURA</span> is a being most cryptic.</p>
</div>

<div class="paragraph">
	<p>
		Unique to her, Kagura has four fully unique loadouts with weapons that
		share no similarities amongst each other. Effectively, she becomes four
		extra characters. Please choose from one of the four shot types for
		information.
	</p>
</div>

<div class="selector">
	{#each names as shottype, i}
		<button
			class="shottype"
			class:active={active === i}
			onclick={() => select(i)}
		>
			{shottype}
			<span class="eng">{subs[i]}</span>
		</button>
	{/each}
</div>

{#if active === 0}
	<section class="shotinfo">
		<!----------------------------------->

		<h1>Moon Cradle</h1>
		<p>Monkey type.</p>

		<!----------------------------------->
	</section>
{:else if active === 1}
	<section class="shotinfo">
		<!----------------------------------->

		<h1>Ecliptic Chariot</h1>
		<p>Big super robot type.</p>

		<!----------------------------------->
	</section>
{:else if active === 2}
	<section class="shotinfo">
		<!----------------------------------->

		<h1>Infernal Sabbath</h1>
		<p>Hot tamales type.</p>

		<!----------------------------------->
	</section>
{:else if active === 3}
	<section class="shotinfo">
		<!----------------------------------->

		<h1>Xanthez</h1>
		<p>Pew pew speen type.</p>

		<!----------------------------------->
	</section>
{/if}

<style>
	.selector {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 2.5rem;
		margin: 1rem 0;
	}

	.shottype {
		position: relative;
		padding: 8px;
		font-family: "WDXL Lubrifont JP N", sans-serif;
		font-size: 40px;
		white-space: nowrap;
		cursor: pointer;
	}

	.shottype.active {
		color: #1e6bff !important;
	}

	.shottype:hover {
		color: white;
		text-shadow: 0 0 3px rgba(0, 0, 0, 1);
	}

	.eng {
		position: absolute;
		top: 75%;
		left: 50%;
		transform: translateX(-50%);
		white-space: nowrap;
		font-family: "WDXL Lubrifont JP N", sans-serif;
		font-size: 12px;
		color: #888;
		pointer-events: none;
	}

	.eng:hover {
		color: black;
	}
	.shotinfo {
		margin-top: 1rem;
	}
</style>
