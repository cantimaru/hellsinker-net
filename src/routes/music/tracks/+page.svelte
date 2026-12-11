<script>
	import TrackGrid from "$lib/tracks.svelte";
	import { trackList } from "$lib/music/stores";
	const tracks = trackList

	import Controls from "$lib/music/controls.svelte";
	import Track from "$lib/music/track.svelte";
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

	<div class='app'>
	
	<Controls/>
			
	<Track
		title='Hellinker'
		artist='TONNOR'
		file='https://hellsinker.net/files/Hellsinker OST/01 Menu 1.flac'
	/>


</div>
</main>
<!-- /mnt/hd1/music/Hellsinker OST
/usr/share/nginx/html/files/music -->