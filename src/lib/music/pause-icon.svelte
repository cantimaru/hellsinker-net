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
	<path d="M6 5h4v14H6zm8 0h4v14h-4z" fill="currentColor" />
</svg>
