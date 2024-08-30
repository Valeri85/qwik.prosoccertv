import { z } from '@builder.io/qwik-city';
import { teamSchema } from './Team.model';

export const teamsSchema = z.object({
	home: teamSchema,
	away: teamSchema,
});

export type TeamsType = z.infer<typeof teamsSchema>;
