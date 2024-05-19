import { component$, useStylesScoped$ } from '@builder.io/qwik';
import { Button } from '../Button/Button';
import { NAVIGATIONS_ID } from '../NavBar/NavBar.constants';
import styles from './Hamburger.css?inline';
import type { HamburgerProps } from './Hamburger.types';

export const Hamburger = component$<HamburgerProps>(({ expanded, clickHandler }) => {
	const { scopeId } = useStylesScoped$(styles);

	return (
		<Button
			class={['hamburger', scopeId]}
			type='button'
			aria-label='Navigation'
			aria-controls={NAVIGATIONS_ID}
			aria-expanded={expanded.value}
			popovertarget={NAVIGATIONS_ID}
			popovertargetaction='show'
			onClick$={clickHandler}
		>
			<svg class='icon' viewBox='0 0 100 100' width='25' aria-hidden='true' focusable='false'>
				<rect class='line top' width='80' height='10' x='10' y='25' rx='5'></rect>
				<rect class='line middle' width='80' height='10' x='10' y='45' rx='5'></rect>
				<rect class='line bottom' width='80' height='10' x='10' y='65' rx='5'></rect>
			</svg>
			<span class='sr-only'>Open</span>
		</Button>
	);
});
