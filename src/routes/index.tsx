import { component$, useStylesScoped$ } from '@builder.io/qwik';
import { routeLoader$, type DocumentHead } from '@builder.io/qwik-city';
import { fetchMatchesOnTvByDate } from '~/api/fetchMatchesOnTvByDate';
import { Matches } from '~/components/Matches/Matches';
import { Section } from '~/components/Section/Section';
import styles from './index.css?inline';

export const head: DocumentHead = {
	title: 'Welcome to ProsoccerTV home page',
	meta: [
		{
			name: 'description',
			content: 'ProsoccerTV home site description',
		},
	],
};

export const useMatchesOnTvByDate = routeLoader$(() => async () => await fetchMatchesOnTvByDate());

export default component$(() => {
	const { scopeId } = useStylesScoped$(styles);

	return (
		<>
			<h1 class='page-title'>Page Title</h1>
			<Section
				sectionClass={['section', scopeId]}
				title='Find channel to watch your favorite team game'
				titleId='tv-chanels'
				srTitle
			>
				<Matches />
			</Section>
		</>
	);
});
