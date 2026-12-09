<script>
	import TrackGrid from "$lib/tracks.svelte";

	const tracks = [
		{
			track: "p_c_3a",
			fanTitle: "Knows Only Blazing",
			desc: `Song from TONNOR's SoundCloud that did not make it into the game. So while it technically isn't "unused",
			it's here because the prototypes of the training themes were also posted on there. Therefore, I'd like to imagine
			it just didn't end up having a place, though I strongly feel it'd fit well for a boss rush mode...`,
			motifs: ["TR_01", "TR_09", "TR_12"],
		},
		{
			track: "hs_cstr_fwin",
			desc: `A short track that is named as part of the True Last Boss filename convention.
			It may have been something cinematic akin to the intro of DUSK & DAWN given the only appended characters
			are "in" ("in"tro - 773's is named hs_cstr_fw and TLB3 is just hs_cstr). This is still problematic considering
			it does not cleanly flow between TR_35 and TR_36 - that, and the feel of the track is a complete tonal and inertial shift.
			It may have not been intended to loop similarly to 773, and could've been one last final phase, though I'd argue
			it could've also come after 773 altogether.`,
			motifs: ["TR_03"],
		},
		{
			track: "hs_boss2",
			desc: `An unused boss theme for awesome prayers. Given the gap found in v0.95 filenames,
			it was probably a remnant from that prototype.`,
		},
		{
			track: "HS_TASK_OLD",
			desc: `An unused track that implies to have possibly been the old BEHIND/LEAD selection screen, if not some other menu.`,
		},
		{
			track: "way_of_all_flesh",
			desc: `An alternative mix EX2: THE WAY OF ALL FLESH. Mostly more subdued and quiet with some different basses and synths.
			Practically missing THE GRAVEYARD's leitmotif. (TODO: Wait, where is the final version loaded from/the filename?)`,
		},
		{
			track: `CHRONIC_PAIN`,
			desc: `A 1:20 minute track with howling winds and an ominous organ humming in the background, seemingly an unused credits track.`,
		},
		{
			track: `gameover2`,
			desc: 'An alternative "GAME OVER" track.',
		},
		{
			track: `hs_inter2`,
			desc: `A long track, possibly an intermission theme given its strong connection to THE GREAT MAJORITY in particular.`,
			motifs: ["TR_39"],
		},
		{
			track: `hs_cs_sol`,
			desc: `An alternative variant of the TLB3 section 2 track, less complex and structured in its sound design, also tonally a lot more tame.
			(TODO: I have the same burning curiosity with EX2, last time I'll mention it)`,
		},
		{
			track: "hs_inter6",
			desc: `Freakishly jazzy for Hellsinker. Completely alien to the soundtrack that was and is.
			Perhaps it could've fit one of the lengthier unused intermission scripts?
			A theory is that it has to do with the unused briefings such as int_w_ex and arsenal.`,
		},
		{
			track: "hs_stg5",
			desc: "An alternative version of stage 5's SOL side, ON THE MEDALLION. A little bit thumpier.",
		},
		{
			track: "hs_stg6",
			desc: `An alternative version of segment 7's, MASTERLESS AND LOST. The body is noticably different
			in its mixing, and the boss section feels a lot "lighter."`,
		},
		{
			track: "hs_stg7b",
			desc: `An alternative version of segment 6's second half. Immediately has some additional synths to add to the pressure,
			but is otherwise identical. Maybe it could've been an alternatively-triggered version.`,
		},
	];
</script>

<main>
	<h1>Unused Tracks</h1>
	<TrackGrid {tracks} />
</main>
