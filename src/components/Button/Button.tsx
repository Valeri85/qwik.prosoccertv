import { Slot, component$ } from '@builder.io/qwik';
import type { ButtonProps } from './Button.types';

export const Button = component$<ButtonProps>(({ ...props }) => {
	return (
		<button {...props}>
			<Slot />
		</button>
	);
});
