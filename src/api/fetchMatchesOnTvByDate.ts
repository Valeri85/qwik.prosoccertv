import { MatchType } from '~/models/Match.model';
import { formatDate } from '~/utils';

export const fetchMatchesOnTvByDate = async () => {
	try {
		const today = new Date();
		const { formattedDate } = formatDate(today);

		const response = await fetch(
			`https://api.soccersapi.com/v2.2/broadcast/?user=pjorbenadze&token=95a334549dffc74c288e6bc9d20f2767&t=schedule&d=${formattedDate}&include=tvs`,
			{
				headers: {
					'Content-Type': 'application/json',
				},
			},
		);

		if (!response.ok) throw new Error(`${response.status}`);

		const { data } = await response.json();

		return data as MatchType[];
	} catch (error) {
		throw new Error(`${error}`);
	}
};
