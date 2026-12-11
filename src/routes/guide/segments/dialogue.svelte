<script module>
	const chara = {
		deadliar: { name: "DEADLIAR", img: "dl.png" },
		tobari: { name: "TOBARI-MARU", img: "tobari.png" },
		fossilmaiden: { name: "FOSSIL MAIDEN", img: "fm.png" },
		saraga: { name: "SARAGA-MARU", img: "saraga.png" },
		suzu: { name: "SUZU", img: "suzu.png" },
	};
</script>

<script>
	let { who, name, img, children } = $props();
	const speaker = $derived(chara[who] ?? {});
	const namae = $derived(name ?? speaker.name ?? who);
	const por = $derived(img ?? speaker.img);
</script>

<div class="talk">
	{#if por}
		<img class="por" src="/img/talk/{por}" alt="" />
	{/if}
	<div class="speech">
		<div class="name">{namae}:</div>
		<div class="line">{@render children?.()}</div>
	</div>
</div>

<style>
	.talk {
		--bg: #304070;
		--scan: #6080b0;
		position: relative;
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 10px 14px;
		background-color: var(--bg);
		color: #fff;
		text-shadow: 1px 1px 0 #000;
		font-size: 0.9em;
		line-height: 1.4;
		overflow: hidden;
	}

	.talk::before {
		content: "";
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			to bottom,
			transparent 0 1px,
			var(--scan) 1px 2px
		);
		opacity: 0.25;
		pointer-events: none;
	}

	.por,
	.speech {
		position: relative;
	}
	.por {
		flex: 0 0 auto;
		max-height: 48px;
	}
	.name {
		color: #ffff46;
		font-weight: 600;
	}
	.line :global(p) {
		margin: 0;
		text-indent: 0;
	}

	:global(.dlg) {
		--bar-fs: 14px;
		display: block;
		width: 100%;
		box-sizing: border-box;
		margin: 0.75rem 0 0;
	}

	:global(.dlg > summary) {
		position: relative;
		isolation: isolate;
		display: flex;
		align-items: center;
		gap: 0.6em;
		box-sizing: border-box;
		margin-inline: -100vw;
		padding: 2px calc(100vw + 12px);
		cursor: pointer;
		user-select: none;
		list-style: none;
		background: rgba(40, 90, 160, 0.45);
		border-top: 5px solid #b3ffff;
		border-bottom: 5px solid #b3ffff;
		color: #fff;
		text-shadow: 1px 1px 0 #000;
		font-size: var(--bar-fs);
		line-height: 1.4;
		transition:
			background-color 0.15s linear,
			border-color 0.15s linear;
	}
	:global(.dlg > summary::-webkit-details-marker) {
		display: none;
	}
	:global(.dlg > summary:hover),
	:global(.dlg > summary:focus-visible) {
		background: rgba(167, 175, 223, 0.55);
		border-color: #a7afdf;
		outline: none;
	}
	:global(.dlg > summary)::before {
		content: "";
		flex: none;
		border-left: 0.7em solid currentColor;
		border-top: 0.45em solid transparent;
		border-bottom: 0.45em solid transparent;
		transition: rotate 0.15s linear;
	}
	:global(.dlg[open] > summary)::before {
		rotate: 90deg;
	}
	:global(.dlg > summary)::after {
		content: "";
		position: absolute;
		inset: -5px 0;
		z-index: -1;
		pointer-events: none;
		background: repeating-linear-gradient(
			to bottom,
			rgba(0, 0, 0, 0.22) 0 1px,
			transparent 1px 2px
		);
		animation: dlg-flicker 120ms step-end infinite;
	}
	@keyframes dlg-flicker {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.7;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		:global(.dlg > summary)::after {
			animation: none;
			opacity: 0.9;
		}
	}
</style>
