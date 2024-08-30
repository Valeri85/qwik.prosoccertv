import { component$, useSignal, useStylesScoped$ } from '@builder.io/qwik';
import { Links } from '../Links/Links';
import { RelativeMatchTime } from '../RelativeMatchTime/RelativeMatchTime';
import { Team } from '../Team/Team';
import styles from './Match.css?inline';
import type { MatchProps } from './Match.types';

export const Match = component$<MatchProps>(props => {
	const { scopeId } = useStylesScoped$(styles);
	const countryFlag = useSignal(props.match.league.country_flag || 'https://via.placeholder.com/25');

	return (
		<>
			<tr class='match'>
				<td class='country'>
					<figure>
						<img
							class='img'
							src={countryFlag.value}
							width={25}
							height={25}
							alt={`${props.match.league.country_name}'s flag`}
							onError$={() => (countryFlag.value = 'https://via.placeholder.com/25')}
						/>
					</figure>
				</td>
				<td class={['cell', 'league']}>{props.match.league.name}</td>
				<td class='time'>
					<RelativeMatchTime timestamp={props.match.time.timestamp} />
				</td>
				<td class={['cell', 'home']}>
					<Team
						figureClass={['figure', scopeId]}
						src={props.match.teams.home.img}
						width={25}
						height={25}
						alt={props.match.teams.home.name}
						teamName={props.match.teams.home.name}
					/>
				</td>
				<td class={['cell', 'away']}>
					<Team
						figureClass={['figure', scopeId]}
						src={props.match.teams.away.img}
						width={25}
						height={25}
						alt={props.match.teams.away.name}
						teamName={props.match.teams.away.name}
					/>
				</td>
				<td class='links'>
					<Links match={props.match} />
				</td>
			</tr>
		</>
	);
});
