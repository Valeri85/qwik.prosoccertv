import { component$, useStylesScoped$ } from '@builder.io/qwik';
import { Logo } from '../Logo/Logo';
import { NavBar } from '../NavBar/NavBar';
import { SkipLink } from '../SkipLink/SkipLink';
import styles from './Header.css?inline';

export const Header = component$(() => {
	useStylesScoped$(styles);

	return (
		<header class='header'>
			<SkipLink />
			<Logo />
			<NavBar />
		</header>
	);
});
