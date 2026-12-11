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
	<circle
		cx="12"
		cy="12"
		r="8"
		fill="none"
		stroke="currentColor"
		stroke-width="2.5"
		stroke-linecap="round"
		stroke-dasharray="36 14"
	/>
</svg>

<style>
	svg {
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
