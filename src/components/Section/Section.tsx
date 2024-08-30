import { Slot, component$ } from '@builder.io/qwik';
import type { SectionProps } from './Section.types';

export const Section = component$((props: SectionProps) => (
	<section class={props.sectionClass} aria-labelledby={`${props.titleId}-title`}>
		<h2 id={`${props.titleId}-title`} class={[props.titleClass, `${props.srTitle ? 'sr-only' : ''}`]}>
			{props.title}
		</h2>
		<Slot />
	</section>
));
