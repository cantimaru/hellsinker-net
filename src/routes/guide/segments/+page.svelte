<script>
	const scale = 1.15;
	const b_width = 210 * scale;
	const b_height = (b_width * 85) / 444;
	const b_angle = 14; // degrees, clockwise
	const ell_tilt = -8;
	const ell_speed = 14;
	const ell_thick = 4 * scale;
	const ell_gap = 5 * scale;
	const ell_length = 8 * scale;
	const ell_rx = 130;

	// dir name sub xoff yoff flip letter-spacing
	const segments = [
		{ id: '1B', title: '#1B: WAR RELICS',        sub: 'Sealed War Relics',     x: 20,  y: 0 },
		{ id: '1L',  title: '#1L: WAR RELICS',       sub: 'Sealed War Relics',     x: 166, y: 57,  flip: true },
		{ id: '2B', title: '#2B: RUINED CASTLE',     sub: 'Sea Area',              x: -36,  y: 40 },
		{ id: '2L',  title: '#2L: RUINED CASTLE',    sub: 'Old 7thSect',           x: 110, y: 97, flip: true },
		{ id: '3B', title: '#3B: CLOUDY OCEAN',      sub: 'Beyond Nimbus',         x: -30,   y: 110 },
		{ id: '3L',  title: '#3L: CLOUDY OCEAN',     sub: 'Ocean of Regret',       x: 116, y: 167, flip: true },
		{ id: '4',  title: '#4: UNDERPATH',          sub: 'Garden Sewage System',  x: 36,  y: 200 },
		{ id: '5',  title: '#5: ON THE MEDALLION',   sub: 'Garden Huge Archive',   x: 66,  y: 256 },
		{ id: '6',  title: '#6: INTO CARDINAL',      sub: 'Cardinalshaft Frame',   x: 26,  y: 296 },
		{ id: '7',  title: '#7: PAST RISINGS AGAIN', sub: 'Irreversible Lane',     x: 48,  y: 353 },
		{ id: '8',  title: '#8: LAST DAWN',          sub: 'Cardinalshaft Central', x: 74,  y: 409 },
		{ id: 'shrine',  title: 'SHRINE OF FAREWELL', sub: 'Under the Seal',        x: 16,  y: 444 },
		{ id: 'ex',  title: 'THE GREAT MAJORITY', sub: 'Submerged Necropolis', x: 10,  y: 500 },
		{ id: 'ex2',  title: 'THE WAY OF ALL FLESH', sub: 'Towards the Edge', x: 105,  y: 565, flip: true, spacing: '-1px' }
	];

	const rad = (b_angle * Math.PI) / 180;
	const cos = Math.cos(rad);
	const sin = Math.sin(rad);
	const placed = segments.map((b) => ({ ...b, x: b.x * scale, y: b.y * scale }));
	const pts = [];
	for (const b of placed) {
		const cx = b.x + b_width / 2;
		const cy = b.y + b_height / 2;
		for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
			const lx = (dx * b_width) / 2;
			const ly = (dy * b_height) / 2;
			pts.push([cx + lx * cos - ly * sin, cy + lx * sin + ly * cos]);
		}
	}

	const bx0 = Math.min(...pts.map((p) => p[0]));
	const bx1 = Math.max(...pts.map((p) => p[0]));
	const by0 = Math.min(...pts.map((p) => p[1]));
	const by1 = Math.max(...pts.map((p) => p[1]));
	const ell = {
		cx: (bx0 + bx1) / 2 + 0 * scale,
		cy: (by0 + by1) / 2 + 0 * scale,
		rx: ell_rx * scale,
		ry: (by1 - by0) / 2 + 3 * scale
	};
	const m = ell_length;
	pts.push([ell.cx - ell.rx - m, ell.cy - ell.ry - m], [ell.cx + ell.rx + m, ell.cy + ell.ry + m]);

	const minx = Math.min(...pts.map((p) => p[0]));
	const miny = Math.min(...pts.map((p) => p[1]));
	const maxX = Math.max(...pts.map((p) => p[0]));
	const maxY = Math.max(...pts.map((p) => p[1]));
	const offx = 16 - minx;
	const offy = 16 - miny;
	const s_width = Math.ceil(maxX - minx + 16 * 2);
	const s_height = Math.ceil(maxY - miny + 16 * 2);

	const a = ell.rx;
	const b2 = ell.ry;
	// and them called him ramanujan, interesting read
	const perimeter = Math.PI * (3 * (a + b2) - Math.sqrt((3 * a + b2) * (a + 3 * b2)));
	const dashCount = Math.round(perimeter / (ell_thick + ell_gap));
	const period = perimeter / dashCount;
	const dashlen = (period * ell_thick) / (ell_thick + ell_gap);
	const spint = ell_speed ? period / Math.abs(ell_speed) : 0;
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link
		href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="body" style="--scale:{scale};">
	<div class="vert vert-left">SEGMENT LOCATION</div>

	<div class="stage" style="width:{s_width}px; height:{s_height}px;">
		<svg class="ellipse" width={s_width} height={s_height} aria-hidden="true">
			<ellipse
				class:spin={ell_speed !== 0}
				cx={ell.cx + offx}
				cy={ell.cy + offy}
				rx={ell.rx}
				ry={ell.ry}
				transform="rotate({ell_tilt} {ell.cx + offx} {ell.cy + offy})"
				fill="none"
				stroke="#ccc"
				stroke-width={ell_length}
				stroke-dasharray="{dashlen} {period - dashlen}"
				style="--period:{period}px; --spin-dur:{spint}s; --spin-dir:{ell_speed < 0
					? 'reverse'
					: 'normal'};"
			/>
		</svg>

		{#each placed as b (b.id)}
			<a
				class="segment"
				class:flipped={b.flip}
				href="segments/{b.id}"
				style="left:{b.x + offx}px; top:{b.y + offy}px; width:{b_width}px; height:{b_height}px; transform:rotate({b_angle}deg);"
			>
				<span class="flip">
					<span class="fill"></span>
					<img src="/svg/sel_gg.svg" fill="black" alt="" class="shape" draggable="false" />
				</span>
				<span class="label">
					<span class="title" style:letter-spacing={b.spacing ?? null}>{b.title}</span>
					<span class="sub">({b.sub})</span>
				</span>
			</a>
		{/each}
	</div>

	<div class="vert vert-right" aria-hidden="true">GRAVEYARD's CURRENT ORDER</div>
</div>

<style>
	.body {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: calc(12px * var(--scale));
		box-sizing: border-box;
		color: black;
		font-family: 'Barlow Condensed', sans-serif;
	}

	.vert {
		writing-mode: vertical-rl;
		white-space: nowrap;
		line-height: 0;
		font-weight: 600;
	}

	.vert-left {
		font-size: calc(80px * var(--scale));
		justify-self: end;
	}

	.vert-right {
		font-size: calc(50px * var(--scale));
		transform: rotate(180deg);
		justify-self: start;
	}

	.stage {
		position: relative;
		top: -5%;
		flex: none;
	}

	.ellipse {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}

	.ellipse .spin { animation: dash var(--spin-dur) linear infinite var(--spin-dir); }

	@keyframes dash {
		from {
			stroke-dashoffset: 0;
		}
		to {
			stroke-dashoffset: calc(var(--period) * -1);
		}
	}
	@media (prefers-reduced-motion: reduce) { .ellipse .spin { animation: none; } }

	.segment {
		position: absolute;
		transform-origin: 50% 50%;
		display: block;
		color: inherit;
		text-decoration: none;
		container-type: size;
		outline: none;
	}

	.flip {
		position: absolute;
		inset: 0;
	}

	.flipped .flip {
		transform: rotate(180deg);
	}

	.shape,
	.fill {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.fill {
		opacity: 0;
		transition: opacity 140ms ease;
	}

	span.fill {
		background: #999;
		clip-path: polygon( 0.5% 50.6%, 11.3% 2.4%, 92.6% 2.4%, 99.3% 41.2%, 96.6% 65.9%, 74.8% 65.9%, 72.3% 97.6%, 16.2% 97.6% );
	}

	.segment:hover .fill,
	.segment:focus-visible .fill {
		opacity: 0.45;
	}

	.label {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}

	.title,
	.sub {
		position: absolute;
		display: block;
		white-space: nowrap;
		overflow: hidden;
	}

	.title {
		left: 12%;
		right: 7%;
		top: 4cqh;
		height: 56cqh;
		line-height: 56cqh;
		font-size: 40cqh;
		font-weight: 600;
		letter-spacing: 0.02em;
	}

	.sub {
		left: 20%;
		right: 30%;
		top: 60cqh;
		height: 32cqh;
		line-height: 32cqh;
		font-size: 25cqh;
		font-weight: 500;
		opacity: 0.9;
	}

	.flipped .title {
		left: 29%;
		right: 7%;
	}

	.flipped .sub {
		left: 29%;
		right: 14%;
	}
</style>
