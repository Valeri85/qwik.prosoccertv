import { component$ } from '@builder.io/qwik';
import type { RelativeMatchTimeProps } from './RelativeMatchTime.types';

export const RelativeMatchTime = component$((props: RelativeMatchTimeProps) => {
	const matchDate = new Date(props.timestamp * 1000);

	const formatTime = (time: number) => time.toString().padStart(2, '0');

	const formattedMatchTime = (date: Date): string => {
		const hour = formatTime(date.getHours());
		const minute = formatTime(date.getMinutes());
		return `${hour}:${minute}`;
	};

	const matchTime = formattedMatchTime(matchDate);

	return (
		<time dateTime={matchTime} {...props}>
			{matchTime}
		</time>
	);
});
