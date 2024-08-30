// import { MatchTvType } from '~/models/MatchTvs.model';
// import { TvType } from '~/models/Tv.model';

// export const fetchTvById = async (id: MatchTvType['id']) => {
// 	try {
// 		const response = await fetch(
// 			`https://api.soccersapi.com/v2.2/broadcast/?user=pjorbenadze&token=95a334549dffc74c288e6bc9d20f2767&t=info&id=${id}`,
// 			{ headers: { 'Content-Type': 'application/json' } },
// 		);

// 		if (!response.ok) throw new Error(`Response status: ${response.status}`);

// 		const { data } = await response.json();

// 		return data as TvType;
// 	} catch (error) {
// 		throw new Error(`${error}`);
// 	}
// };
