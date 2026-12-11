<h1>Hellsinker Guides</h1>
<hr />

<div class="selector">
	<input type="checkbox" id="chara" class="chars" />

	<a href="guide/howto">
		<div class="box box--top">How to Play Hellsinker</div>
	</a>

	<div class="selector__row">
		<label for="chara" class="box box--chara">Character Overviews</label>
		<a href="guide/system">
			<div class="box box--sys">System Mechanics</div>
		</a>
	</div>

	<div class="chara">
		<div class="chara__inner">
			<a class="chara__a" href="guide/howto/deadliar">
				<img src="img/howto/DEADLIAR.png" alt="DEADLIAR" />
			</a>
			<a class="chara__a" href="guide/howto/fossilmaiden">
				<img src="img/howto/FOSSILMAIDEN.png" alt="FOSSILMAIDEN" />
			</a>
			<a class="chara__a" href="guide/howto/minogame">
				<img src="img/howto/MINOGAME.png" alt="MINOGAME" />
			</a>
			<a class="chara__a" href="guide/howto/kagura">
				<img src="img/howto/KAGURA.png" alt="KAGURA" />
			</a>
		</div>
	</div>

	<a href="guide/segments">
		<div class="box box--seg">Segment Walkthroughs</div>
	</a>
</div>

<style>
	.selector {
		position: relative;
		display: grid;
		max-width: 600px;
		border: 2px solid #222;
		font-family: "Hellsinker Main", "Segoe UI", Roboto;
		font-size: 0.8em;
	}

	.chars {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
		pointer-events: none;
	}

	.selector__row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		border-block: 2px solid #222;
	}

	.selector__row > .box + .box {
		border-left: 2px solid #222;
	}

	.box {
		display: grid;
		place-items: center;
		min-height: 120px;
		padding: 16px;
		box-sizing: border-box;
		text-align: center;
		background: var(--box-color);
		color: #fff;
		transition: filter 100ms ease;
	}
	.box:hover {
		filter: brightness(1.5);
	}
	.box--top {
		--box-color: #8b2020;
		min-height: 80px;
	}
	.box--chara {
		--box-color: #174e5a;
		cursor: pointer;
	}
	.box--sys {
		--box-color: #4b356b;
	}
	.box--seg {
		--box-color: #66501b;
	}

	.chars:focus-visible ~ .selector__row .box--chara {
		outline: 2px solid #fff;
		outline-offset: -6px;
	}

	.chara {
		display: grid;
		grid-template-rows: 0fr;
		overflow: hidden;
		background: #111;
		transition: grid-template-rows 300ms ease;
	}

	.chars:checked ~ .chara {
		grid-template-rows: 1fr;
	}

	.chara__inner {
		display: flex;
		min-height: 0;
		overflow: hidden;
	}

	.chara__a {
		flex: 1 1 0;
		min-width: 0;
		display: block;
	}

	.chara__a img {
		display: block;
		width: 100%;
		height: auto;
	}

	.chara__a:hover,
	.chara__a:focus-visible {
		outline: 4px solid #fff;
		outline-offset: -4px;
	}
</style>
