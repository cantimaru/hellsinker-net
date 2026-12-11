<script lang="ts">
	import {
		status,
		isPlaying,
		index,
		playlist,
		addTrack,
		playIndex,
		playTrack,
		pauseTrack,
	} from "./stores.js";
	import PlayIcon from "./play-icon.svelte";
	import PauseIcon from "./pause-icon.svelte";
	import LoadingIcon from "./loading-icon.svelte";

	interface Props {
		controls?: boolean;
		track?: boolean;
		title?: string;
		artist?: string;
		file?: string;
	}

	let {
		controls = false,
		track = false,
		title = "",
		artist = "",
		file = "",
	}: Props = $props();

	const loading = $derived(
		$status === "loading" ||
			$status === "waiting" ||
			$status === "can play some" ||
			$status === "can play all",
	);

	const isCurrent = $derived($playlist[$index]?.file === file);

	function addAndPlayTrack() {
		playIndex(addTrack({ title, artist, file }));
	}
</script>

{#if controls}
	{#if !$isPlaying}
		<button
			class="play-button controls"
			aria-label="Play"
			onclick={playTrack}
		>
			<PlayIcon />
		</button>
	{:else if loading}
		<button
			class="play-button controls"
			aria-label="Pause"
			onclick={pauseTrack}
		>
			<LoadingIcon />
		</button>
	{:else}
		<button
			class="play-button controls"
			aria-label="Pause"
			onclick={pauseTrack}
		>
			<PauseIcon />
		</button>
	{/if}
{:else if track}
	{#if !isCurrent}
		<button
			class="play-button track"
			aria-label="Play {title}"
			onclick={addAndPlayTrack}
		>
			<PlayIcon size={2.5} />
		</button>
	{:else if $isPlaying && loading}
		<button
			class="play-button track playing"
			aria-label="Pause {title}"
			onclick={pauseTrack}
		>
			<LoadingIcon size={2.5} />
		</button>
	{:else if $isPlaying}
		<button
			class="play-button track playing"
			aria-label="Pause {title}"
			onclick={pauseTrack}
		>
			<PauseIcon size={2.5} />
		</button>
	{:else}
		<button
			class="play-button track playing"
			aria-label="Play {title}"
			onclick={playTrack}
		>
			<PlayIcon size={2.5} />
		</button>
	{/if}
{/if}

<style>
	.play-button {
		margin: 0;
		padding: 0;
		width: 4rem;
		height: 4rem;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 4rem;
		border: 1px solid #bbb;
		background: #fcfcfc;
	}

	.controls {
		width: 4rem;
		height: 4rem;
		border: 1px solid #000;
	}

	.track {
		width: 4rem;
		height: 4rem;
	}

	.playing {
		border: 1px solid #000;
	}
</style>
