import { z } from '@builder.io/qwik-city';

export const matchTvSchema = z.object({
	id: z.string(),
	name: z.string(),
	country: z.object({
		id: z.string().or(z.number()),
		name: z.string(),
	}),
});

export const matchTvsSchema = z.array(matchTvSchema.nullable());

export type MatchTvType = z.infer<typeof matchTvSchema>;
