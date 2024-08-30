import { z } from '@builder.io/qwik-city';
import { matchTvsSchema } from './MatchTvs.model';
import { teamsSchema } from './Teams.model';
import { timeSchema } from './Time.model';

export const matchSchema = z.object({
	id: z.number(),
	round_name: z.string(),
	referee_id: z.string().nullable(),
	venue_id: z.string().nullable(),
	time: timeSchema,
	teams: teamsSchema,
	league: z.object({
		name: z.string(),
		country_id: z.string(),
		country_name: z.string(),
		country_flag: z.string().url().nullable(),
	}),
	scores: z.object({
		home_score: z.string(),
		away_score: z.string(),
	}),
	weather_report: z
		.object({
			desc: z.string(),
		})
		.nullable(),
	tvs: matchTvsSchema,
});

export type MatchType = z.infer<typeof matchSchema>;
