import { MatchType } from '~/models/Match.model';

export const fetchMatchById = async (id: MatchType['id']) => {
	try {
		const response = await fetch(
			`https://api.soccersapi.com/v2.2/fixtures/?user=pjorbenadze&token=95a334549dffc74c288e6bc9d20f2767&t=info&id=${id}`,
			{
				headers: {
					'Content-Type': 'application/json',
				},
			},
		);

		if (!response.ok) throw new Error(`An error has occurred: ${response.status}`);

		const { data } = await response.json();

		return data as MatchType;
	} catch (error) {
		throw new Error(`An error has occurred: ${error}`);
	}
};
