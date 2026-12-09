<script>
	import TrackGrid from "$lib/tracks.svelte";
	import { trackList } from "$lib/music/stores";
	const tracks = trackList
</script>

<main>
	<h1>Music Tracks</h1>

	<p>
		A listing of all the music belonging to Hellsinker's original
		soundtrack. Unintuitively, the tracks were simply named TR_XX in order,
		so given names by Nautichor are provided for you to agree or disagree
		with. Additionally, tracks will list any leitmotifs (reoccuring
		melodies) - if any - heard in prior tracks <i>only</i>, due to the
		linear nature of the game and soundtrack.<br />
		<small>
			Someday, it'd be neat to find the sound sources for Hellsinker's
			OST.<br>Unfun fact: some very specific leitmotifs might be inaudible
			with bad headphones!
		</small>
	</p>

	<TrackGrid {tracks} />

	<p>
		<small>
			It's rather interesting how SEGMENT 2 BEHIND's theme is the
			most-referenced despite the low percieved significance of that
			stage.
		</small>
	</p>

	<hr />
</main>
