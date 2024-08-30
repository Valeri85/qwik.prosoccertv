import { Slot, component$ } from '@builder.io/qwik';
import type { ButtonProps } from './Button.types';

export const Button = component$<ButtonProps>(props => (
	<button {...props}>
		<Slot />
	</button>
));
