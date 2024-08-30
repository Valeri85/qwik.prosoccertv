import { component$, useStylesScoped$ } from '@builder.io/qwik';
import { Link } from '@builder.io/qwik-city';
import { useModal } from '~/hooks/ui/useModal';
import type { MatchType } from '~/models/Match.model';
import { formatSlug } from '~/utils';
import { Button } from '../Button/Button';
import { TvIcon, TvWithPlayIcon } from '../Icons/Icons';
import { Modal } from '../Modal/Modal';
import styles from './Links.css?inline';
import { LinksProps } from './Links.types';

export const Links = component$<LinksProps>(props => {
	const { scopeId } = useStylesScoped$(styles);
	const { modalRef, onModalClose, onModalOpen } = useModal();

	const league = formatSlug(props.match.league.name);
	const home = formatSlug(props.match.teams.home.name);
	const away = formatSlug(props.match.teams.away.name);

	const slug = `/${league}/${home}-vs-${away}/${props.match.id}`;

	const sanitizeTvs = (tvs: MatchType['tvs']) => tvs.filter(tv => tv !== null);

	return (
		<>
			<Link class={['link', scopeId]} href={slug} aria-label='Go to match details page'></Link>
			<Link class={['bet365', scopeId]} href='#'>
				<TvWithPlayIcon class={['tvWithPlay', scopeId]} />
				Bet 365
			</Link>
			<Button class={['channels', scopeId]} type='button' onClick$={onModalOpen}>
				<TvIcon class={['tvIcon', scopeId]} />
				TV
				<span>{sanitizeTvs(props.match.tvs).length}</span>
			</Button>
			<Modal match={props.match} modalRef={modalRef} onModalClose={onModalClose} />
		</>
	);
});
