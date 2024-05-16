import { component$, useStylesScoped$ } from '@builder.io/qwik';
import { Link } from '@builder.io/qwik-city';
import styles from './SkipLink.css?inline';

export const SkipLink = component$(() => {
	const { scopeId } = useStylesScoped$(styles);

	return (
		<div>
			<Link class={['skip-link', scopeId]} href='#main-content'>
				Skip to main content
			</Link>
		</div>
	);
});
