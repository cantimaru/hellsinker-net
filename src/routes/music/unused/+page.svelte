<script>
	import TrackGrid from "$lib/tracksGrid.svelte";
	import { unusedTrackList } from "$lib/music/stores";

</script>

<main>
	<h1>Unused Tracks</h1>
	<TrackGrid tracks={unusedTrackList} />
</main>
