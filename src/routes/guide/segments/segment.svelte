<script>
	import { page } from "$app/state";
	import { segments } from "$lib/segments.js";
	import blueArrow from "$lib/assets/navIco/p_blue.gif";
	const seqorder = [
		"tutorial",
		"1B",
		"2B",
		"3B",
		"1L",
		"2L",
		"3L",
		"4",
		"5",
		"shrine",
		"6",
		"7",
		"8",
		"ex1",
		"ex2",
	];
	let { children, after } = $props();
	const thisseg = $derived(
		page.params.id ?? page.url.pathname.split("/").filter(Boolean).at(-1),
	);
	const entry = $derived(segments.find((s) => s.id === thisseg));
	const p = $derived(entry?.page ?? {});
	const sshot = $derived(
		`/img/segment/${p.sshot ?? thisseg.toLowerCase()}.png`,
	);
	const head = $derived({
		src: "/img/segment/head.png",
		opacity: 0.2,
		rotate: 0,
		...p.head,
	});
	const navseq = $derived(
		seqorder
			.map((id) => segments.find((segment) => segment.id === id))
			.filter(Boolean),
	);
	const index = $derived(
		navseq.findIndex((segment) => segment.id === thisseg),
	);
	const prev = $derived(index > 0 ? navseq[index - 1] : null);
	const next = $derived(
		index >= 0 && index < navseq.length - 1 ? navseq[index + 1] : null,
	);
</script>

<main class="segment">
	<nav class="pager">
		<div class="prev">
			{#if prev}
				<a href={`/guide/segments/${prev.id}`}>
					<img
						class="arrow back"
						src={blueArrow}
						alt=""
					/>{prev.title}
				</a>
			{/if}
		</div>

		<span class="sep">|</span>

		<div class="next">
			{#if next}
				<a href={`/guide/segments/${next.id}`}>
					{next.title}<img class="arrow" src={blueArrow} alt="" />
				</a>
			{/if}
		</div>
	</nav>

	<header class="head">
		<img
			src={head.src}
			alt=""
			style:opacity={head.opacity}
			style:rotate={head.rotate ? `${head.rotate}deg` : null}
		/>
		<div class="hs-main title">
			<span class="bar">{p.seg}</span>
			<span class="bar hs-yellow">{p.name}</span>
		</div>
	</header>

	<div class="body">
		<div class="text">
			{#if p.tag}
				<div style="font-family: serif;">{p.tag}</div>
			{/if}

			<div class="paragraph">{@render children?.()}</div>

			<div class="hs-main foot">
				<span class="bar hs-blue">{p.sub}</span>
				{#if p.loc}<span class="bar">{p.loc}</span>{/if}
			</div>

			{#if after}
				<div class="paragraph">{@render after()}</div>
			{/if}
		</div>
		<img class="sshot" src={sshot} alt="" />
	</div>
</main>

<style>
	.segment {
		position: relative;
		container-type: inline-size;
		--fs: min(16px, 2cqw);
		--head-width: 65%;
		--title-lift: 30%;
		--sshot-width: 128px;
	}

	.head {
		position: relative;
		bottom: 5%;
	}
	.head img {
		display: block;
		width: var(--head-width);
	}
	.title {
		position: absolute;
		left: 0;
		bottom: var(--title-lift);
		z-index: 1;
		width: max-content;
		font-size: var(--fs);
		line-height: 1.15;
		white-space: nowrap;
	}
	.title span {
		display: block;
	}

	.bar {
		position: relative;
		z-index: 1;
	}
	.bar::before {
		content: "";
		position: absolute;
		z-index: -1;
		top: 0px;
		bottom: 0px;
		left: -100vw;
		right: -100vw;
		background: #000000d0;
	}

	.text {
		min-width: 0;
		margin-right: var(--sshot-width);
	}
	.sshot {
		position: absolute;
		top: -32px;
		right: -3%;
		width: var(--sshot-width);
		z-index: 0;
	}
	.title > .bar:first-child,
	.foot > .bar:last-child {
		color: white;
	}
	.foot {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		font-size: min(11px, 2cqw);
		line-height: 1.15;
		white-space: nowrap;
		margin-top: 0.5rem;
		margin-right: -30%;
	}

	.pager {
		position: absolute;
		left: 0;
		right: 0;
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: 0.75rem;
		padding: 0 1rem;
		z-index: 2;
		font-size: min(16px, 2.3cqw);
		white-space: nowrap;
		pointer-events: none;
	}

	.pager a,
	.pager .sep {
		pointer-events: auto;
	}

	.prev {
		justify-self: end;
		text-align: right;
	}

	.next {
		justify-self: start;
		text-align: left;
	}

	.sep {
		justify-self: center;
		opacity: 0.5;
	}

	.pager a {
		display: inline-flex;
		align-items: center;
		gap: 0.4em;
	}

	.arrow {
		height: 0.9em;
		width: auto;
	}
	.arrow.back {
		rotate: 180deg;
	}
	.pager a:hover {
		text-decoration: underline;
	}
</style>
