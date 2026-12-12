import { writable, get } from "svelte/store";

/**
 * A track the audio player can play.
 * @typedef {{ title: string; artist: string; file: string }} PlayerTrack
 */

/**
 * @typedef {"default" | "loading" | "waiting" | "can play some" | "can play all" | "playing" | "seeking"} PlayerStatus
 */

/** @type {import("svelte/store").Writable<HTMLAudioElement | undefined>} */
export const audioPlayer = writable();
/** @type {import("svelte/store").Writable<PlayerStatus>} */
export const status = writable("default");
export const isPlaying = writable(false);
export const index = writable(0);

/** Tracks queued in the audio player. */
/** @type {import("svelte/store").Writable<PlayerTrack[]>} */
export const playlist = writable([]);

export const trackList = [
	{
		track: "TR_00",
		fanTitle: "THE GRAVEYARD",
		link: "/files/Hellsinker OST/01 Menu 1.flac",
		desc: "Title theme.",
	},
	{
		track: "TR_01",
		fanTitle: "EDGE OF THE GARDEN",
		link: "/files/Hellsinker OST/02 Segment 1b.flac",
		desc: "SEGMENT 1 BEHIND",
	},
	{
		track: "TR_02",
		fanTitle: "AN AWESOME PRAYER",
		link: "/files/Hellsinker OST/03 Segment 1-2 - Boss.flac",
		desc: "General Boss Theme",
	},
	{
		track: "TR_03",
		fanTitle: "OFF THE GULF OF SECT",
		link: "/files/Hellsinker OST/04 Segment 2b.flac",
		desc: "SEGMENT 2 BEHIND",
	},
	{
		track: "TR_04",
		fanTitle: "OPPOSITE OF THE VEIL",
		link: "/files/Hellsinker OST/05 Segment 3b.flac",
		desc: "SEGMENT 3 BEHIND",
		motifs: ["TR_02"],
	},
	{
		track: "TR_05",
		fanTitle: "SECRET PASSAGE",
		link: "/files/Hellsinker OST/06 Segment 4.flac",
		desc: "SEGMENT 4",
	},
	{
		track: "TR_06",
		fanTitle: "RUSTED DRAGON",
		link: "/files/Hellsinker OST/07 Segment 4 - Boss.flac",
		desc: "Rusted Dragon Boss Theme",
	},
	{
		track: "TR_07",
		fanTitle: "DRIVING FACTOR",
		link: "/files/Hellsinker OST/08 Menu 2 (Original Factor).flac",
		desc: "2nd title theme.",
	},
	{
		track: "TR_08",
		fanTitle: "DECIDE DESTINATION",
		link: "/files/Hellsinker OST/09 Segment Select.flac",
		desc: "Choosing between LEAD or BEHIND.",
	},
	{
		track: "TR_09",
		fanTitle: "ENTERING TO GARDEN",
		link: "/files/Hellsinker OST/10 Segment 1l.flac",
		desc: "SEGMENT 1 LEAD",
		motifs: ["TR_01", "TR_07"],
	},
	{
		track: "TR_10",
		fanTitle: "UNBREAKABLE CHAIN",
		link: "/files/Hellsinker OST/11 Segment 2l.flac",
		desc: "SEGMENT 2 LEAD",
	},
	{
		track: "TR_11",
		fanTitle: "SCARLET QUEEN",
		link: "/files/Hellsinker OST/12 Segment 2l - Secret Boss.flac",
		desc: "Secret form of the Scarlet Queen fight.",
		motifs: ["TR_02"],
	},
	{
		track: "TR_12",
		fanTitle: "INVISIBLE CRACKS",
		link: "/files/Hellsinker OST/13 Segment 3l.flac",
		desc: "SEGMENT 3 LEAD",
	},
	{
		track: "TR_13",
		fanTitle: "WATCHING THE STARS",
		link: "/files/Hellsinker OST/14 Text.flac",
		desc: "Intermission theme.",
	},
	{
		track: "TR_14",
		fanTitle: "ON THE MEDALLION",
		link: "/files/Hellsinker OST/15 Segment 5 - Sol.flac",
		desc: "SEGMENT 5 - SOL Side",
		motifs: ["TR_06"],
	},
	{
		track: "TR_15",
		fanTitle: "ENIGMATIC UTERUS",
		link: "/files/Hellsinker OST/16 Segment 5 - Luna.flac",
		desc: "SEGMENT 5 - LUNA Side",
		motifs: ["TR_14"],
	},
	{
		track: "TR_16",
		fanTitle: "PERPETUAL CALENDAR",
		link: "/files/Hellsinker OST/17 Segment 5 - Boss (Sol).flac",
		desc: "Perpetual Calendar Boss Theme, Sol side.",
	},
	{
		track: "TR_17",
		fanTitle: "THE GREAT CLOCK",
		link: "/files/Hellsinker OST/18 Segment 5 - Boss (Luna).flac",
		desc: "Perpetual Calendar Boss Theme, Luna side.",
		motifs: ["TR_16"],
	},
	{
		track: "TR_18",
		fanTitle: "INTO CARDINAL",
		link: "/files/Hellsinker OST/19 Segment 6a.flac",
		desc: "SEGMENT 6s introduction.",
		motifs: ["TR_00"],
	},
	{
		track: "TR_19",
		fanTitle: "CAVITIES OF DELUSION",
		link: "/files/Hellsinker OST/20 Segment 6b.flac",
		desc: "SEGMENT 6s theme.",
	},
	{
		track: "TR_20-21",
		fanTitle: "PAST RISINGS AGAIN",
		link: "/files/Hellsinker OST/21 Segment 6 - Boss.flac",
		desc: "Dawn and Dusks / Apostles of the Seed boss theme. Is, in fact, a remix of Radio Zondes boss music.",
	},
	{
		track: "TR_22",
		fanTitle: "MASTERLESS AND LOST",
		link: "/files/Hellsinker OST/22 Segment 7.flac",
		desc: "Entirety of SEGMENT 7s theme.",
	},
	{
		track: "TR_23",
		fanTitle: "We are Prayer.",
		link: "/files/Hellsinker OST/23 Ending (Segment 7).flac",
		desc: "Bad ending theme.",
	},
	{
    track: "TR_24",
		fanTitle: "SHRINE OF FAREWELL",
		link: "/files/Hellsinker OST/24 Shrine Of Farewell.flac",
		desc: "Mausoleum",
	},
	{
		track: "TR_25",
		fanTitle: "DESTINATION",
		link: "/files/Hellsinker OST/25 Text 2.flac",
		desc: "SEGMENT 8 intermission.",
		motifs: ["TR_08"],
	},
	{
		track: "TR_26",
		fanTitle: "LAST DAWN WILL COME",
		link: "/files/Hellsinker OST/26 Segment 8a.flac",
		desc: "SEGMENT 8s introduction.",
		motifs: ["TR_01"],
	},
	{
		track: "TR_27",
		fanTitle: "Even if this body feels no sun.",
		link: "/files/Hellsinker OST/27 Segment 8b - Menu 3 (A Thing Left Behind).flac",
		desc: "SEGMENT 8s theme, and the 3rd title theme.",
	},
	{
		track: "TR_28-29",
		fanTitle: "FATAL ATTRACTION",
		link: "/files/Hellsinker OST/28 Segment 8 - Boss.flac",
		desc: "The Fatal Attraction be described as Hellsinker...",
	},
	{
		track: "TR_30",
		fanTitle: "KAREIDOSCOPE",
		link: "/files/Hellsinker OST/29 Final Boss Lv1.flac",
		desc: "Last Boss I",
		motifs: ["TR_01", "TR_09"],
	},
	{
		track: "TR_31",
		fanTitle: "PARADISE",
		link: "/files/Hellsinker OST/30 Ending (Final Boss Lv1).flac",
		desc: "Ending I",
	},
	{
		track: "TR_32",
		fanTitle: "FLOCCINAUCINIHILIPILIFICATION",
		link: "/files/Hellsinker OST/31 Final Boss Lv2.flac",
		desc: "Last Boss II",
		motifs: ["TR_03", "TR_23"],
	},
	{
		track: "TR_33",
		fanTitle: "<<VICTORY>>",
		link: "/files/Hellsinker OST/32 Ending (Final Boss Lv2).flac",
		desc: "Ending II",
		motifs: ["TR_03"],
	},
	{
		track: "TR_34",
		fanTitle: "Brief Honeymoon",
		link: "/files/Hellsinker OST/33 Name Input.flac",

		desc: "Name Entry",
	},
	{
		track: "TR_35",
		fanTitle: "GARLAND",
		link: "/files/Hellsinker OST/34 Final Boss Lv3a.flac",
		desc: "Last Boss III",
		motifs: ["TR_23"],
	},
	{
		track: "TR_36",
		fanTitle: "LOST PROPERTY 771",
		link: "/files/Hellsinker OST/35 Final Boss Lv3b.flac",

		desc: "True Finale",
		motifs: ["TR_03", "TR_06"],
	},
	{
		track: "TR_37",
		fanTitle: "A Thing Left Behind",
		link: "/files/Hellsinker OST/36 Name Input 2.flac",
		desc: "Name Entry, Full Clear",
		motifs: ["TR_34"],
	},
	{
		track: "TR_38",
		fanTitle: "MEMENTO",
		link: "/files/Hellsinker OST/37 Main Menu 4.flac",
		desc: "4th title theme.",
	},
	{
		track: "TR_39",
		fanTitle: "THE GREAT MAJORITY",
		link: "/files/Hellsinker OST/38 The Great Majority.flac",
		desc: "Extra Stage.",
		motifs: ["TR_14", "TR_15"],
	},
	{
		track: "TR_40",
		link: "/files/Hellsinker OST/39 The Way Of All Flesh.flac",
		fanTitle: "THE WAY OF ALL FLESH",
		desc: "Second Extra Stage.",
		motifs: [
			"TR_00",
			"TR_05",
			"TR_06",
			"TR_10",
			"TR_14",
			"TR_15",
			"TR_21",
			"TR_39",
		],
	},
	{
		track: "TR_41",
		fanTitle: "THE AFTERIMAGE",
		link: "40 The [Quadruple One] After Image.flac",
		desc: "Intermission surrounding THE GREAT MAJORITY.",
	},
	{
		track: "TR_42",
		fanTitle: "ON THE EDGE OF CIRCLE",
		link: "/files/Hellsinker OST/41 On The Edge Of Circle [Epilogue].flac",
		desc: "Ending Intermission after THE WAY OF ALL FLESH.",
	},
	{
		track: "TR_43",
		fanTitle: "Its Absolutely.",
		link: "/files/Hellsinker OST/42 Game Over.flac",
		desc: "Game over, man, game over!",
	},
	{
		track: "TR_44",
		fanTitle: "A NOISY TEAPOT",
		link: "/files/Hellsinker OST/43 Tutorial.flac",
		desc: `Originally a seperate track on TONNORs SoundCloud of which an older variation exists.`,
		motifs: ["TR_00"],
	},
	{
		track: "TR_45",
		fanTitle: "EXPERIMENTAL CHAMBER",
		link: "/files/Hellsinker OST/44 Training.flac",
		desc: `Originally a seperate track on TONNORs SoundCloud of which an older variation exists.`,
		motifs: ["TR_00"],
	},
];

// unused tracks are stored on my homelab in the bbt_pak naming scheme so i genuinely dont know what maps to what so im just gonna place it here for now so that i can fix this later when i know what goes where
// all of them are prefixed with their proper pathing so just ctrl alt l that whole gay string and u can paste em in ezpz
/*
bbt_pak-0000000001.ogg | https://youtu.be/R-g1uIvmrNY?si=F8jbRhIPjGxUPW3N
bbt_pak-0000000005.ogg 
bbt_pak-0000000006.ogg
bbt_pak-0000000007.ogg | shrine.ogg
bbt_pak-0000000008.ogg
bbt_pak-0000000009.ogg | alt mix of ex1
bbt_pak-0000000011.ogg | https://youtu.be/mLsU3E6QMbg?si=O9bo0oeDEVFofuw6 (alternative credits track?)
bbt_pak-0000000012.ogg
bbt_pak-0000000013.ogg
bbt_pak-0000000016.ogg
bbt_pak-0000000017.ogg
bbt_pak-0000000018.ogg
bbt_pak-0000000022.ogg | https://youtu.be/S6vnS0vDIqo?si=8BU5T3pq0vASC0On
bbt_pak-0000000030.ogg | alt mix of tlb2
bbt_pak-0000000033.ogg | https://youtu.be/aZT5gsDcwzc?si=XFTc0BhRIfKhrVz2
bbt_pak-0000000037.ogg | https://youtu.be/bIwh9fBlml4?si=3uP_-xTg7rM-xjVr
bbt_pak-0000000041.ogg | https://youtu.be/CMOBm4K2fEY?si=3UXLPDSSN6CY3lVc
bbt_pak-0000000052.ogg | hs_stg4.ogg
bbt_pak-0000000053.ogg | alt mix of seg 5 sol cathedral
bbt_pak-0000000055.ogg | alt mix of seg 7 
bbt_pak-0000000057.ogg | alt mix of seg 6 body (tr_19)
bbt_pak-0000000059.ogg | alt mix of behind/lead select screen
*/

export const unusedTrackList = [
	{
		track: "p_c_3a",
		fanTitle: "Knows Only Blazing",

		link: "/files/Hellsinker Unused OST/",
		desc: `Song from TONNORs SoundCloud that did not make it into the game. So while it technically isnt "unused",
			its here because the prototypes of the training themes were also posted on there. Therefore, Id like to imagine
			it just didnt end up having a place, though I strongly feel itd fit well for a boss rush mode...`,
		motifs: ["TR_01", "TR_09", "TR_12"],
	},
	{
		track: "hs_cstr_fwin",

		link: "/files/Hellsinker Unused OST/",
		desc: `A short track that is named as part of the True Last Boss filename convention.
			It may have been something cinematic akin to the intro of DUSK & DAWN given the only appended characters
			are "in" ("in"tro - 773s is named hs_cstr_fw and TLB3 is just hs_cstr). This is still problematic considering
			it does not cleanly flow between TR_35 and TR_36 - that, and the feel of the track is a complete tonal and inertial shift.
			It may have not been intended to loop similarly to 773, and couldve been one last final phase, though Id argue
			it couldve also come after 773 altogether.`,
		motifs: ["TR_03"],
	},
	{
		track: "hs_boss2",
		link: "/files/Hellsinker Unused OST/",
		desc: `An unused boss theme for awesome prayers. Given the gap found in v0.95 filenames,
			it was probably a remnant from that prototype.`,
	},
	{
		track: "HS_TASK_OLD",
		link: "/files/Hellsinker Unused OST/",
		desc: `An unused track that implies to have possibly been the old BEHIND/LEAD selection screen, if not some other menu.`,
	},
	{
		track: "way_of_all_flesh",
		link: "/files/Hellsinker Unused OST/",
		desc: `An alternative mix EX2: THE WAY OF ALL FLESH. Mostly more subdued and quiet with some different basses and synths.
			Practically missing THE GRAVEYARDs leitmotif. (TODO: Wait, where is the final version loaded from/the filename?)`,
	},
	{
		track: `CHRONIC_PAIN`,
		link: "/files/Hellsinker Unused OST/",
		desc: `A 1:20 minute track with howling winds and an ominous organ humming in the background, seemingly an unused credits track.`,
	},
	{
		track: `gameover2`,
		link: "/files/Hellsinker Unused OST/",
		desc: `An alternative "GAME OVER" track.`,
	},
	{
		track: `hs_inter2`,
		link: "/files/Hellsinker Unused OST/",
		desc: `A long track, possibly an intermission theme given its strong connection to THE GREAT MAJORITY in particular.`,
		motifs: ["TR_39"],
	},
	{
		track: `hs_cs_sol`,
		link: "/files/Hellsinker Unused OST/",
		desc: `An alternative variant of the TLB3 section 2 track, less complex and structured in its sound design, also tonally a lot more tame.
			(TODO: I have the same burning curiosity with EX2, last time Ill mention it)`,
	},
	{
		track: "hs_inter6",
		link: "/files/Hellsinker Unused OST/",
		desc: `Freakishly jazzy for Hellsinker. Completely alien to the soundtrack that was and is.
			Perhaps it couldve fit one of the lengthier unused intermission scripts?
			A theory is that it has to do with the unused briefings such as int_w_ex and arsenal.`,
	},
	{
		track: "hs_stg5",
		link: "/files/Hellsinker Unused OST/",
		desc: "An alternative version of stage 5s SOL side, ON THE MEDALLION. A little bit thumpier.",
	},
	{
		track: "hs_stg6",
		link: "/files/Hellsinker Unused OST/",
		desc: `An alternative version of segment 7s, MASTERLESS AND LOST. The body is noticably different
			in its mixing, and the boss section feels a lot "lighter."`,
	},
	{
		track: "hs_stg7b",
		link: "/files/Hellsinker Unused OST/",
		desc: `An alternative version of segment 6s second half. Immediately has some additional synths to add to the pressure,
			but is otherwise identical. Maybe it couldve been an alternatively-triggered version.`,
	},
];

export const demo95Tracklist = [
	{
		track: "menu",
        link:"",
		desc: "Menu theme. Why do I feel like I just downloaded a keygen?",
	},
	{
		track: "gameover",
        link:"",
		desc: "Has the awesome prayer motif.",
	},
	{
		track: "hs_stg1",
        link:"",
		desc: "Segment 1 Lead. The lead wind-sounding synth and electric piano sounds like it was carried over.",
	},
	{
		track: "hs_stg2",
        link:"",
		desc: "Segment 2 Lead. MIDI goodness. Much more subdued.",
	},
	{
		track: "hs_stg3",
        link:"",
		desc: `Segment 3 Behind. My suspicions over it being a leftover that wasnt quite touched up
        in the final game feels vindicated.`,
	},
	{
		track: "hs_stg4",
        link:"",
		desc: `Segment 4. Very much familiar but arguably more upbeat and akin to the arcade feeling.`,
	},
	{
		track: "hs_boss1",
        link:"",
		desc: `Boss theme.`,
	},
	{
		track: "hs_boss4",
        link:"",
		desc: `Rusted Dragon theme. Organs galore. Doesnt seem like it crossed over in any way aside from the melody a minute in.
        Feels more "scary"...`,
	},
	{
		track: "hs_boss3",
        link:"",
		desc: `Unused boss theme that seems left behind. Theorized to be the shrine theme.`,
	},
	{
		track: "shrine",
        link:"",
		desc: `A short 9 second loop featuring chimes and chants. Feels more like a WIP intermission. Was also from v0.95`,
	},
];

/**
 * Queue a track in the player, or reuse it if it is already queued.
 * @param {PlayerTrack} track
 * @returns {number} the tracks position in the playlist
 */
export const addTrack = (track) => {
	const existing = get(playlist).findIndex((t) => t.file === track.file);
	if (existing !== -1) return existing;
	playlist.update((v) => [...v, track]);
	return get(playlist).length - 1;
};

/** Load the playlist entry at `i` into the audio element. */
export const loadTrack = (/** @type {number} */ i) => {
	const audio = get(audioPlayer);
	const track = get(playlist)[i];
	if (!audio || !track) return;
	index.set(i);
	status.set("loading");
	audio.src = track.file;
	audio.load();
};

export const playTrack = () => {
	const audio = get(audioPlayer);
	if (!audio || !audio.src) return;
	isPlaying.set(true);
	audio.play().catch(() => isPlaying.set(false));
};

export const pauseTrack = () => {
	get(audioPlayer)?.pause();
	isPlaying.set(false);
};

/** Load the playlist entry at `i` and start playing it. */
export const playIndex = (/** @type {number} */ i) => {
	loadTrack(i);
	playTrack();
};
