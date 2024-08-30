import { component$, useSignal } from '@builder.io/qwik';
import type { TeamProps } from './Team.types';

export const Team = component$<TeamProps>(props => {
	const imgSrc = useSignal(props.src || 'https://via.placeholder.com/25');

	return (
		<figure class={props.figureClass}>
			<img
				class={props.imgClass}
				src={imgSrc.value}
				width={props.width}
				height={props.height}
				alt={`${props.teamName}'s logo`}
				onError$={() => (imgSrc.value = 'https://via.placeholder.com/25')}
			/>
			<figcaption class={props.teamClass}>{props.teamName}</figcaption>
			<abbr class={props.shortCodeClass} title={props.teamName}>
				{props.shortCode}
			</abbr>
		</figure>
	);
});
