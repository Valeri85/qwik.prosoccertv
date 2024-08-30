import { MatchTvType } from '~/models/MatchTvs.model';

export type countriesWithTVsType = Map<
	MatchTvType['country']['name'],
	{
		country: MatchTvType['country'];
		tvs: MatchTvType[];
	}
>;
