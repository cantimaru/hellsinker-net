<script>
	import TrackGrid from "$lib/tracks.svelte";
	import { unusedTrackList } from "$lib/music/stores";

	const tracks = unusedTrackList;
</script>

<main>
	<h1>Unused Tracks</h1>
	<TrackGrid {tracks} />
</main>
