import { Slot, component$ } from '@builder.io/qwik';
import type { SectionProps } from './Section.types';

export const Section = component$(({ title, titleId, sectionClass, titleClass, srTitle }: SectionProps) => (
	<section class={sectionClass} aria-labelledby={`${titleId}-title`}>
		<h2 id={`${titleId}-title`} class={[titleClass, `${srTitle ? 'sr-only' : ''}`]}>
			{title}
		</h2>
		<Slot />
	</section>
));
