import { Resource, component$, useStylesScoped$ } from '@builder.io/qwik';
import { useMatchesOnTvByDate } from '~/routes';
import { Match } from '../Match/Match';
import styles from './Matches.css?inline';

export const Matches = component$(() => {
	useStylesScoped$(styles);
	const matchesOnTvByDate = useMatchesOnTvByDate();

	return (
		<table class='table' aria-labelledby='match-details' aria-describedby='match-description'>
			<caption id='match-details' class='sr-only'>
				Table of Matches and Tvs<span id='match-description'> by date</span>
			</caption>
			<thead class='sr-only'>
				<tr>
					<th scope='col'>Country</th>
					<th scope='col'>League</th>
					<th scope='col'>Time</th>
					<th scope='col'>Home team</th>
					<th scope='col'>Away team</th>
					<th scope='col'>Links to watch</th>
				</tr>
			</thead>
			<tbody>
				<Resource
					value={matchesOnTvByDate}
					onPending={() => <p>Loading matches...</p>} //! Does not work!
					onRejected={error => <p>No matches found! {error.message}</p>}
					onResolved={matches => matches?.map(match => <Match key={match.id} match={match} />)}
				/>
			</tbody>
		</table>
	);
});
