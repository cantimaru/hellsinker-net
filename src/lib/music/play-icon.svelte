<script lang="ts">
	interface Props {
		/** Width and height in rem. */
		size?: number;
	}

	let { size = 2 }: Props = $props();
</script>

<svg
	width="{size}rem"
	height="{size}rem"
	viewBox="0 0 24 24"
	aria-hidden="true"
>
	<path d="M8 5v14l11-7z" fill="currentColor" />
</svg>
