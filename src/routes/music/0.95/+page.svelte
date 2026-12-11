<script>
	import { demo95Tracklist } from "$lib/music/stores";
	import TrackGrid from "$lib/tracks.svelte";

	const tracks = demo95Tracklist;
</script>

<main>
	<h1>0.95 Tracks</h1>
	<p>
		Tracks from the first public demo/prototype of Hellsinker. The tracks
		that were included were relatively rudimentary and dated in
		instrumentation, but lay familiar groundworks for how they'd end up
		sounding between the hazy period of being based off Radio Zonde's style
		and Hellsinker finding its own footing. Lots of SFX were also
		prototyped.
	</p>
	<TrackGrid {tracks} />
</main>
