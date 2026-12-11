<script>
	import { segments } from "$lib/segments.js";
	const canv = { x: -150, y: -52, w: 645, h: 710 };
	const bld = { w: 210, h: (210 * 85) / 444, angle: 14 };
	const out = [
		[0.5, 50.6],
		[11.3, 2.4],
		[92.6, 2.4],
		[99.3, 41.2],
		[96.6, 65.9],
		[74.8, 65.9],
		[72.3, 97.6],
		[16.2, 97.6],
	];
	const pts = out
		.map(([px, py]) => `${(px / 100) * bld.w},${(py / 100) * bld.h}`)
		.join(" ");
	const stxt = {
		title: { x: 0.12, flipX: 0.29, y: 0.32, size: 0.4, weight: 600 },
		sub: { x: 0.2, flipX: 0.29, y: 0.76, size: 0.25, weight: 500 },
	};
	const bring = {
		cx: 187,
		cy: 303,
		rx: 130,
		ry: 330,
		tilt: -8,
		stroke: 8,
		dash: 4,
		gap: 5,
		speed: 14,
	};
	// ramanujan good read
	const { rx: a, ry: b } = bring;
	const perimeter =
		Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
	const count = Math.round(perimeter / (bring.dash + bring.gap));
	const period = perimeter / count;
	const dash = (period * bring.dash) / (bring.dash + bring.gap);
	const spin = bring.speed
		? `--period:${period}px; --dur:${period / Math.abs(bring.speed)}s; --dir:${bring.speed < 0 ? "reverse" : "normal"}`
		: "";
	const sides = [
		{ text: "SEGMENT LOCATION", x: -106, y: 338, size: 80, turn: 90 },
		{
			text: "GRAVEYARD's CURRENT ORDER",
			x: 466,
			y: 338,
			size: 50,
			turn: -90,
		},
	];
	const href = (id) => `/guide/segments/${id}`;
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link
		href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<svg
	class="map"
	viewBox="{canv.x} {canv.y} {canv.w} {canv.h}"
	style="max-width:{canv.w}px"
	role="group"
>
	{#each sides as c}
		<text
			class="sname"
			font-size={c.size}
			transform="translate({c.x} {c.y}) rotate({c.turn})"
			aria-hidden="true"
		>
			{c.text}
		</text>
	{/each}

	<ellipse
		class="ring"
		class:spin={bring.speed !== 0}
		cx={bring.cx}
		cy={bring.cy}
		rx={bring.rx}
		ry={bring.ry}
		transform="rotate({bring.tilt} {bring.cx} {bring.cy})"
		stroke-width={bring.stroke}
		stroke-dasharray="{dash} {period - dash}"
		style={spin}
		aria-hidden="true"
	/>

	{#each segments as s (s.id)}
		<a
			class="tab"
			href={href(s.id)}
			transform="translate({s.x} {s.y}) rotate({bld.angle} {bld.w /
				2} {bld.h / 2})"
		>
			<g
				transform={s.flip
					? `rotate(180 ${bld.w / 2} ${bld.h / 2})`
					: null}
			>
				<polygon class="fill" points={pts} />
				<image
					href="/svg/sel_gg.svg"
					width={bld.w}
					height={bld.h}
					preserveAspectRatio="none"
				/>
			</g>
			{#each ["title", "sub"] as key}
				<text
					class={key}
					x={(s.flip ? stxt[key].flipX : stxt[key].x) * bld.w}
					y={stxt[key].y * bld.h}
					font-size={stxt[key].size * bld.h}
					font-weight={stxt[key].weight}
					letter-spacing={key === "title"
						? (s.spacing ?? null)
						: null}
				>
					{key === "title" ? s.title : `(${s.sub})`}
				</text>
			{/each}
		</a>
	{/each}
</svg>

<style>
	.map {
		display: block;
		width: 100%;
		height: auto;
		margin-inline: auto;
		font-family: "Barlow Condensed", sans-serif;
		color: black;
	}

	.sname {
		font-weight: 600;
		text-anchor: middle;
		dominant-baseline: central;
		fill: currentColor;
	}

	.ring {
		fill: none;
		stroke: #ccc;
	}
	.ring.spin {
		animation: dash var(--dur) linear infinite var(--dir);
	}
	@keyframes dash {
		to {
			stroke-dashoffset: calc(var(--period) * -1);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.ring.spin {
			animation: none;
		}
	}

	.tab {
		outline: none;
		cursor: pointer;
		will-change: opacity;
	}
	.fill {
		fill: #999;
		fill-opacity: 0;
		transition: fill-opacity 140ms ease;
	}

	.tab:hover .fill,
	.tab:focus-visible .fill {
		fill-opacity: 0.45;
	}

	.title,
	.sub {
		dominant-baseline: central;
		fill: black;
		white-space: pre;
	}
	.sub {
		opacity: 0.9;
	}
</style>
