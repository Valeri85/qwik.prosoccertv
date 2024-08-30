import { component$, useStylesScoped$ } from '@builder.io/qwik';
import { Button } from '../Button/Button';
import { SunIcon, WhistleIcon } from '../Icons/Icons';
import { RelativeMatchTime } from '../RelativeMatchTime/RelativeMatchTime';
import { Section } from '../Section/Section';
import { Team } from '../Team/Team';
import { Tvs } from '../Tvs/Tvs';
import styles from './Modal.css?inline';
import type { ModalProps } from './Modal.types';

export const Modal = component$<ModalProps>(props => {
	const { scopeId } = useStylesScoped$(styles);

	return (
		<dialog class='modal' aria-labelledby='descId' ref={props.modalRef}>
			<p class='sr-only' id='descId'>
				Find all channels for given match
			</p>
			<Button class={['close', scopeId]} onClick$={props.onModalClose} type='button'>
				X
			</Button>
			<div class='contentHeader'>
				<Team
					figureClass={['home', scopeId]}
					imgClass={['img', scopeId]}
					shortCodeClass={['shortCode', scopeId]}
					teamClass={['team', scopeId]}
					src={props.match.teams.home.img}
					width={50}
					height={50}
					alt={props.match.teams.home.name}
					teamName={props.match.teams.home.name}
					shortCode={props.match.teams.home.short_code}
				/>
				{props.match.scores.home_score ? (
					<p class='scores'>
						<span aria-label='home team score'>{props.match.scores.home_score}</span> :{' '}
						<span aria-label='away team score'>{props.match.scores.away_score}</span>
					</p>
				) : (
					<RelativeMatchTime class={['matchTime', scopeId]} timestamp={props.match.time.timestamp} />
				)}
				<Team
					figureClass={['away', scopeId]}
					imgClass={['img', scopeId]}
					shortCodeClass={['shortCode', scopeId]}
					teamClass={['team', scopeId]}
					src={props.match.teams.away.img}
					width={50}
					height={50}
					alt={props.match.teams.away.name}
					teamName={props.match.teams.away.name}
					shortCode={props.match.teams.away.short_code}
				/>
			</div>
			<Section sectionClass={['details', scopeId]} title='Match details' titleId='match-details' srTitle>
				<article class='detail'>
					<WhistleIcon class={['icons', scopeId]} />
					<h3 class='title'>referee</h3>
					{/* <p class='detailContent'>{referee.name}</p> */}
				</article>
				<article class='detail'>
					<SunIcon class={['icons', scopeId]} />
					<h3 class='title'>weather</h3>
					<p class='detailContent'>{props.match.weather_report ? props.match.weather_report.desc : '-'}</p>
				</article>
			</Section>
			<Tvs tvs={props.match.tvs} />
		</dialog>
	);
});
