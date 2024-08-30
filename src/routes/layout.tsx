import { component$, Slot } from '@builder.io/qwik';
import { type RequestHandler } from '@builder.io/qwik-city';
import { Footer } from '~/components/Footer/Footer';
import { Header } from '~/components/Header/Header';

export const onGet: RequestHandler = async props => {
	// Control caching for this request for best performance and to reduce hosting costs:
	// https://qwik.dev/docs/caching/
	props.cacheControl({
		// Always serve a cached response by default, up to a week stale
		staleWhileRevalidate: 60 * 60 * 24 * 7,
		// Max once every 5 seconds, revalidate on the server to get a fresh version of this page
		maxAge: 5,
	});
};

export default component$(() => (
	<>
		<Header />
		<main id='main-content'>
			<Slot />
		</main>
		<Footer />
	</>
));
