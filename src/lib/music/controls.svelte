<script lang="ts">
	import { onMount } from "svelte";
	import Slider from "./slider.svelte";
	import PlayButton from "./button.svelte";
	import {
		status,
		isPlaying,
		audioPlayer,
		index,
		playlist,
		loadTrack,
		playIndex,
	} from "./stores.js";
	import { format } from "./utils";

	let duration = $state(0);
	let currentTime = $state(0);
	let volume = $state(0.5);

	/** Where the progress handle is while the user drags it, before seeking. */
	let seekPosition: number | null = $state(null);

	const current = $derived($playlist[$index]);
	const shownTime = $derived(seekPosition ?? currentTime);

	function previousTrack() {
		if ($playlist.length === 0) return;
		playIndex($index > 0 ? $index - 1 : $playlist.length - 1);
	}

	function nextTrack() {
		if ($playlist.length === 0) return;
		playIndex($index < $playlist.length - 1 ? $index + 1 : 0);
	}

	function seek(time: number) {
		if ($audioPlayer) $audioPlayer.currentTime = time;
		seekPosition = null;
	}

	onMount(() => {
		loadTrack($index);
	});
</script>
<!-- FUN FACT: we have this thing below because we don't like disabled people -->
<!-- svelte-ignore a11y_media_has_caption -->
<audio
	bind:this={$audioPlayer}
	bind:duration
	bind:currentTime
	bind:volume
	oncanplay={() => ($status = "can play some")}
	oncanplaythrough={() => ($status = "can play all")}
	onwaiting={() => ($status = "waiting")}
	ontimeupdate={() => ($status = "playing")}
	onseeking={() => ($status = "seeking")}
	onpause={() => ($isPlaying = false)}
	onended={() => {
		$isPlaying = false;
		currentTime = 0;
	}}
></audio>

<div class="box">
	<div class="info">
		<div class="title">
			<p><strong>Title</strong></p>
			<p>{current?.title ?? "—"}</p>
		</div>
		<div class="artist">
			<p><strong>Artist</strong></p>
			<p>{current?.artist ?? "—"}</p>
		</div>
	</div>

	<div class="buttons">
		<button class="prev" onclick={previousTrack}>Prev</button>

		<PlayButton controls />

		<button class="next" onclick={nextTrack}>Next</button>

		<p><strong>Volume</strong></p>

		<div class="volume-slider">
			<Slider
				min={0}
				max={1}
				step={0.01}
				precision={2}
				formatter={(v: number) => Math.round(v * 100)}
				bind:value={volume}
			/>
		</div>
	</div>

	<div class="progress">
		<span class="time">{format(shownTime)}</span>

		<div class="progress-slider">
			<Slider
				min={0}
				max={duration || 0}
				value={shownTime}
				step={0.01}
				precision={2}
				formatter={(v: number) => format(v)}
				oninput={(v) => (seekPosition = v)}
				onchange={seek}
			/>
		</div>

		<span class="duration">{format(duration)}</span>
	</div>

	<!-- 	<div class='debugger'> -->

	<!-- 		<p><strong>Index</strong></p><p>{$index}</p> -->
	<!-- 		<p><strong>Volume</strong></p><p>{volume}</p> -->
	<!-- 		<p><strong>Loading</strong></p><p>{$status}</p> -->
	<!-- 		<p><strong>Playing</strong></p><p>{$isPlaying}</p> -->
	<!-- 		<p><strong>Time</strong></p><p>{currentTime}</p> -->
	<!-- 		<p><strong>Duration</strong></p><p>{duration}</p> -->

	<!-- 	</div> -->
</div>
<!-- TODO: music player controls should be hidden until a track is initialized where it then stays always on top in a corner (or segment of the screen rather) until manually closed, also persists through routes & things like that -->
<style>
	audio {
		display: none;
	}

	div {
		display: grid;
		grid-auto-flow: row;
	}

	button {
		margin: 0;
		padding: 0;
		width: 4rem;
		height: 2rem;
		border-radius: 4px;
		border: 1px solid #bbb;
		background: #fcfcfc;
	}

	p {
		margin: 0;
		padding: 0;
		line-height: 1;
		user-select: none;
	}

	strong {
		margin: 0;
		padding: 0;
		font-size: 14px;
		line-height: 1;
	}

	span {
		display: inline-grid;
		margin: 0;
		padding: 0.25rem 0.75rem;
		width: 2.5rem;
		background: #f3f3f3;
		border: 1px solid #bbb;
		border-radius: 6px;
		place-items: center;
		font-size: 14px;
	}

	.box {
		margin: 0;
		padding: 1rem;
		padding-top: 1.5rem;
		background: #eee;
		grid-auto-flow: row;
		row-gap: 1rem;
		align-items: center;
		border: 1px solid #bbb;
		border-radius: 10px;
	}

	.info {
		margin: 0;
		padding: 0;
		width: 100%;
		grid-template-columns: 1fr;
		grid-template-rows: 2;
		justify-items: start;
		row-gap: 0.75rem;
	}

	.title,
	.artist {
		display: grid;
		grid-auto-flow: column;
		grid-template-columns: 4rem 1fr;
		row-gap: 1rem;
		margin: 0;
		padding: 0;
	}

	.title {
		grid-row: 1 / 2;
	}

	.artist {
		grid-row: 2 / 3;
	}

	.buttons {
		grid-template-columns: 4rem 4rem 4rem 4rem 1fr;
		place-items: center;
		column-gap: 1rem;
	}

	.volume-slider {
		margin: 0;
		padding: 0;
		width: 100%;
	}

	.progress {
		grid-template-columns: 6rem 1fr 6rem;
		place-items: center;
	}

	.time {
		justify-self: start;
	}

	.duration {
		justify-self: end;
	}

	.progress-slider {
		width: 100%;
	}

	.prev,
	.next {
		border-radius: 2rem;
	}

	/* 	.debugger {
		padding: 1rem;
		place-items: center;
		column-gap: 1rem;
		border: 1px solid #bbb;
		border-radius: 8px;
		background: #ddd;
		grid-template-columns: 4rem 1fr 4rem 1fr;
		justify-items: start;
		align-items: center;
		row-gap: 0.5rem;
	} */
</style>
