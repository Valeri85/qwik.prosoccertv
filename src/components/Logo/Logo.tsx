import { component$, useStylesScoped$ } from '@builder.io/qwik';
import { Link } from '@builder.io/qwik-city';
import SiteLogo from '../../../public/site-logo.webp?jsx';
import styles from './Logo.css?inline';

export const Logo = component$(() => {
	const { scopeId } = useStylesScoped$(styles);

	return (
		<Link class={['logo', scopeId]} href='/' aria-label='Go to home page'>
			<SiteLogo alt='Site logo' loading='eager' />
		</Link>
	);
});
