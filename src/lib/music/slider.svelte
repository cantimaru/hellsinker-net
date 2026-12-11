<script lang="ts">
	type Formatter = (value: number) => string | number;

	interface Props {
		min?: number;
		max?: number;
		step?: number;
		value?: number;
		prefix?: string;
		suffix?: string;
		formatter?: Formatter;
		handleFormatter?: Formatter;
		precision?: number;
		square?: boolean;
		vertical?: boolean;
		/** Called whenever the user moves the handle. */
		oninput?: (value: number) => void;
		/** Called when the user lets go of the handle or commits a keyboard change. */
		onchange?: (value: number) => void;
	}

	let {
		min = 0,
		max = 100,
		step = 1,
		value = $bindable(50),
		prefix = "",
		suffix = "",
		formatter = (v: number) => v,
		handleFormatter = formatter,
		precision = 3,
		square = false,
		vertical = false,
		oninput,
		onchange,
	}: Props = $props();

	const hover = true;

	let slider: HTMLDivElement;

	let focus = $state(false);
	let handleActivated = $state(false);
	let handlePressed = $state(false);
	let keyboardActive = false;

	const percentageValue = $derived(
		percentOf(alignValueToStep(clampValue(value))),
	);

	function percentOf(v: number): number {
		if (max === min) return 0;
		const percent = ((v - min) / (max - min)) * 100;
		if (percent >= 100) return 100;
		if (percent <= 0) return 0;
		return parseFloat(percent.toFixed(precision));
	}

	function clampValue(v: number): number {
		return v <= min ? min : v >= max ? max : v;
	}

	function alignValueToStep(v: number): number {
		if (v <= min) return min;
		if (v >= max) return max;
		const remainder = (v - min) % step;
		let aligned = v - remainder;
		if (Math.abs(remainder) * 2 >= step) {
			aligned += remainder > 0 ? step : -step;
		}
		return parseFloat(clampValue(aligned).toFixed(precision));
	}

	function normalisedClient(
		event: MouseEvent | TouchEvent,
	): MouseEvent | Touch {
		return "touches" in event ? event.touches[0] : event;
	}

	function eventPosition(event: MouseEvent | TouchEvent): number {
		const client = normalisedClient(event);
		return vertical ? client.clientY : client.clientX;
	}

	function targetIsHandle(element: Node | null): boolean {
		const handles = slider.querySelectorAll(".handle");
		return Array.from(handles).some(
			(h) => h === element || h.contains(element),
		);
	}

	function setValue(v: number) {
		value = clampValue(v);
		oninput?.(value);
	}

	function moveHandle(v: number) {
		setValue(alignValueToStep(v));
		onchange?.(value);
	}

	function handleInteract(clientPosition: number) {
		const dimensions = slider.getBoundingClientRect();
		const position = vertical
			? clientPosition - dimensions.top
			: clientPosition - dimensions.left;
		const size = vertical ? dimensions.height : dimensions.width;
		const percent = (position / size) * 100;
		// thank you @jensa!
		setValue(((max - min) / 100) * percent + min);
	}

	function sliderBlurHandle() {
		if (keyboardActive) {
			focus = false;
			handleActivated = false;
			handlePressed = false;
		}
	}

	function sliderFocusHandle() {
		focus = true;
	}

	function sliderKeydown(e: KeyboardEvent) {
		let jump = e.ctrlKey || e.metaKey || e.shiftKey ? step * 10 : step;
		if (e.key === "PageUp" || e.key === "PageDown") jump *= 10;

		switch (e.key) {
			case "PageUp":
			case "ArrowRight":
			case "ArrowUp":
				moveHandle(value + jump);
				break;
			case "PageDown":
			case "ArrowLeft":
			case "ArrowDown":
				moveHandle(value - jump);
				break;
			case "Home":
				moveHandle(min);
				break;
			case "End":
				moveHandle(max);
				break;
			default:
				return;
		}
		e.preventDefault();
		e.stopPropagation();
	}

	function sliderInteractStart(event: MouseEvent | TouchEvent) {
		focus = true;
		handleActivated = true;
		handlePressed = true;
		if (event.type === "touchstart") {
			handleInteract(eventPosition(event));
		}
	}

	function sliderInteractEnd() {
		handlePressed = false;
	}

	function bodyInteractStart(event: MouseEvent | TouchEvent) {
		keyboardActive = false;
		if (
			focus &&
			event.target !== slider &&
			!slider.contains(event.target as Node | null)
		) {
			focus = false;
		}
	}

	function bodyInteract(event: MouseEvent | TouchEvent) {
		if (handleActivated) {
			handleInteract(eventPosition(event));
		}
	}

	function bodyMouseUp(event: MouseEvent) {
		const element = event.target as Node | null;
		if (
			handleActivated &&
			(element === slider || slider.contains(element))
		) {
			focus = true;
			if (!targetIsHandle(element)) {
				handleInteract(eventPosition(event));
			}
		}
		if (handleActivated) onchange?.(value);
		handleActivated = false;
		handlePressed = false;
	}

	function bodyTouchEnd() {
		if (handleActivated) onchange?.(value);
		handleActivated = false;
		handlePressed = false;
	}

	function bodyKeyDown(event: KeyboardEvent) {
		if (
			event.target === slider ||
			slider.contains(event.target as Node | null)
		) {
			keyboardActive = true;
		}
	}

	$effect(() => {
		const onTouchStart = (event: TouchEvent) => {
			event.preventDefault();
			sliderInteractStart(event);
		};
		slider.addEventListener("touchstart", onTouchStart, { passive: false });
		return () => slider.removeEventListener("touchstart", onTouchStart);
	});
</script>

<svelte:window
	onmousedown={bodyInteractStart}
	ontouchstart={bodyInteractStart}
	onmousemove={bodyInteract}
	ontouchmove={bodyInteract}
	onmouseup={bodyMouseUp}
	ontouchend={bodyTouchEnd}
	onkeydown={bodyKeyDown}
/>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="slider"
	bind:this={slider}
	class:square
	class:vertical
	class:focus
	onmousedown={sliderInteractStart}
	ontouchend={(e) => {
		e.preventDefault();
		sliderInteractEnd();
	}}
	onmouseup={sliderInteractEnd}
>
	<span
		class="handle"
		role="slider"
		tabindex="0"
		class:hoverable={hover}
		class:active={focus}
		class:press={handlePressed}
		onblur={sliderBlurHandle}
		onfocus={sliderFocusHandle}
		onkeydown={sliderKeydown}
		style="{vertical ? 'top' : 'left'}: {percentageValue}%;"
		aria-valuenow={value}
		aria-valuemin={min}
		aria-valuemax={max}
		aria-valuetext="{prefix}{handleFormatter(value)}{suffix}"
		aria-orientation={vertical ? "vertical" : "horizontal"}
	>
		<span class="nub"></span>
		<span class="float">{prefix}{handleFormatter(value)}{suffix}</span>
	</span>
	<span
		class="fill"
		class:square
		style="{vertical ? 'top' : 'left'}: 0%; {vertical
			? 'bottom'
			: 'right'}: {100 - percentageValue}%;"
	></span>
</div>

<style>
	.slider {
		--size: 0.5rem;
		--handle-border: hsla(0, 0%, 2%, 0.5);
	}

	.slider {
		position: relative;
		margin: 0;
		padding: 0;
		height: var(--size);
		border-radius: var(--size);
	}

	.slider,
	.slider * {
		user-select: none;
	}

	.slider.vertical {
		display: inline-block;
		border-radius: 100px;
		width: var(--size);
		min-height: 200px;
	}

	.slider .handle {
		position: absolute;
		display: block;
		height: calc(var(--size) * 2);
		width: calc(var(--size) * 2);
		top: calc(var(--size) / 2);
		left: calc(var(--size) / 2);
		transform: translateY(-50%) translateX(-50%);
		z-index: 3;
		outline: none;
	}

	.slider .nub,
	.slider .handle:before {
		position: absolute;
		left: 0;
		top: 0;
		display: block;
		border-radius: 2rem;
		height: 100%;
		width: 100%;
		transition: all 0.25s ease;
	}

	.slider .handle:before {
		content: "";
		left: 1px;
		top: 1px;
		bottom: 1px;
		right: 1px;
		height: auto;
		width: auto;
		box-shadow: 0 0 0 0 var(--handle-border);
		opacity: 0;
	}

	.slider .handle.hoverable:hover:before {
		box-shadow: 0 0 0 6px hsla(0, 0%, 0%, 1);
		opacity: 0.2;
	}

	.slider .handle.hoverable.press:before,
	.slider .handle.hoverable.press:hover:before {
		box-shadow: 0 0 0 8px var(--handle-border);
		opacity: 0.4;
	}

	.slider .float {
		display: block;
		position: absolute;
		left: 50%;
		top: -1rem;
		transform: translate(-50%, -100%);
		font-size: 1rem;
		text-align: center;
		opacity: 0;
		pointer-events: none;
		white-space: nowrap;
		transition: all 0.25s ease;
		font-size: 0.75rem;
		padding: 0.25rem 0.5rem;
		border-radius: 0.25rem;
	}

	.slider .handle.active .float,
	.slider .handle.hoverable:hover .float {
		opacity: 1;
		top: -0.5rem;
		transform: translate(-50%, -100%);
	}

	.slider .fill {
		position: absolute;
		display: block;
		transition: background 0.2s ease;
		/* border-radius: var(--size); */
		height: var(--size);
		top: 0;
		user-select: none;
		z-index: 1;
	}

	.fill {
		border-radius: var(--size);
	}

	.slider.vertical .fill {
		width: var(--size);
		height: auto;
	}

	.slider {
		background-color: hsla(0, 0%, 40%, 1);
	}

	.slider .fill {
		background-color: hsla(0, 0%, 75%, 1);
	}

	.slider .nub {
		background-color: hsla(0, 0%, 100%, 1);
		box-shadow: inset 0px 0px 1px 0px hsla(0, 0%, 50%, 1);
		box-shadow:
			inset 0px 0px 1px 0px hsla(0, 0%, 0%, 1),
			0px 0px 4px 0px hsla(0, 0%, 50%, 0.25);
	}

	.slider.focus .fill {
		background-color: hsla(182, 100%, 40%, 1);
	}

	.slider.focus .nub {
		background-color: hsla(182, 100%, 90%, 1);
	}

	.slider .handle.active .nub {
		background-color: hsla(182, 100%, 50%, 1);
	}

	.slider .float {
		color: hsla(0, 0%, 100%, 1);
		background-color: hsla(182, 100%, 40%, 1);
	}

	.slider.focus .float {
		background-color: hsla(182, 100%, 40%, 1);
	}

	.square {
		border-radius: 0;
	}
</style>
