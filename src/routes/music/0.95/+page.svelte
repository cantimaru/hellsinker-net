<script>
	import TrackGrid from "$lib/tracks.svelte";

	const tracks = [
		{
			track: "menu",
			desc: "Menu theme. Why do I feel like I just downloaded a keygen?",
		},
		{
			track: "gameover",
			desc: "Has the awesome prayer motif.",
		},
		{
			track: "hs_stg1",
			desc: "Segment 1 Lead. The lead wind-sounding synth and electric piano sounds like it was carried over.",
		},
		{
			track: "hs_stg2",
			desc: "Segment 2 Lead. MIDI goodness. Much more subdued.",
		},
		{
			track: "hs_stg3",
			desc: `Segment 3 Behind. My suspicions over it being a leftover that wasn't quite touched up
			in the final game feels vindicated.`,
		},
		{
			track: "hs_stg4",
			desc: `Segment 4. Very much familiar but arguably more upbeat and akin to the arcade feeling.`,
		},
		{
			track: "hs_boss1",
			desc: `Boss theme.`,
		},
		{
			track: "hs_boss4",
			desc: `Rusted Dragon theme. Organs galore. Doesn't seem like it crossed over in any way aside from the melody a minute in.
			Feels more "scary"...`,
		},
		{
			track: "hs_boss3",
			desc: `Unused boss theme that seems left behind. Theorized to be the shrine theme.`,
		},
		{
			track: "shrine",
			desc: `A short 9 second loop featuring chimes and chants. Feels more like a WIP intermission. Was also from v0.95`,
		},
	];
</script>

<main>
	<h1>0.95 Tracks</h1>
	<p>
		Tracks from the first public demo/prototype of Hellsinker. The tracks that were included were relatively rudimentary
		and dated in instrumentation, but lay familiar groundworks for how they'd end up sounding between the hazy period of
		being based off Radio Zonde's style and Hellsinker finding its own footing. Lots of SFX were also prototyped.
	</p>
	<TrackGrid {tracks} />
</main>
