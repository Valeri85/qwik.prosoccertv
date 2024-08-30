import { Resource, component$, useStylesScoped$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { routeLoader$, useLocation } from '@builder.io/qwik-city';
import { fetchMatchById } from '~/api/fetchMatchById';
import { CalendarIcon, InfoIcon } from '~/components/Icons/Icons';
import { RelativeMatchTime } from '~/components/RelativeMatchTime/RelativeMatchTime';
import { Section } from '~/components/Section/Section';
import { Team } from '~/components/Team/Team';
import styles from './index.css?inline';

export const head: DocumentHead = {
	title: 'team1 - team2',
	meta: [
		{
			name: 'description',
			content: 'team1 - team2 match details',
		},
	],
};

export const useMatchById = routeLoader$(
	props => async () => await fetchMatchById(+props.params.teamsSlug.split('/')[1]),
);

export default component$(() => {
	const { scopeId } = useStylesScoped$(styles);
	const { params } = useLocation();
	const match = useMatchById();

	return (
		<>
			<h1 class='pageTitle'>Match details page</h1>
			<Section sectionClass={['section', scopeId]} title='Match Details' titleId='match-details' srTitle>
				<Resource
					value={match}
					onPending={() => <p>Loading match details...</p>} //! Does not work!
					onRejected={error => <p>No match details found! {error.message}</p>}
					onResolved={match => (
						<>
							<Team
								figureClass={['home', scopeId]}
								imgClass={['img', scopeId]}
								shortCodeClass={['shortCode', scopeId]}
								teamClass={['team', scopeId]}
								src={match.teams?.home?.img}
								width={50}
								height={50}
								alt={match.teams?.home?.name}
								teamName={match.teams?.home?.name}
								shortCode={match.teams?.home?.short_code}
							/>
							<div class='middle'>
								{/* <Time class='date' date={match.time.timestamp} /> */}
								{match.scores?.home_score ? (
									<p class='scores'>
										<span aria-label='home team score'>{match.scores?.home_score}</span> :{' '}
										<span aria-label='away team score'>{match.scores?.away_score}</span>
									</p>
								) : (
									<RelativeMatchTime class={['matchTime', scopeId]} timestamp={match.time.timestamp} />
								)}
								{/* <Time class='rlTime' date={match.time.timestamp} rlTimeAttr /> */}
							</div>
							<Team
								figureClass={['away', scopeId]}
								imgClass={['img', scopeId]}
								shortCodeClass={['shortCode', scopeId]}
								teamClass={['team', scopeId]}
								src={match.teams?.away?.img}
								width={50}
								height={50}
								alt={match.teams?.away?.name}
								teamName={match.teams?.away?.name}
								shortCode={match.teams?.away?.short_code}
							/>
							<ul class='moreDetails' role='list'>
								<li class={['moreDetail', 'leagueDetails']}>
									<InfoIcon class={['icons', scopeId]} />
									<span class='league'>{params.leagueSlug} -</span>
									<span class='round'>Round - {match.round_name}</span>
									<p class='country'>{match.league?.country_name}</p>
								</li>
								<li class={['moreDetail', 'timeDetails']}>
									<CalendarIcon class={['icons', scopeId]} />
									{/* <Time class='shortTime' time={match.time.timestamp} UTC /> */}
									{/* <Time class='fullDate' date={match.time.timestamp} fullUTC /> */}
								</li>
							</ul>
						</>
					)}
				/>
			</Section>
		</>
	);
});
