import { z } from '@builder.io/qwik-city';

export const teamSchema = z.object({
	name: z.string(),
	short_code: z.string(),
	img: z.string().url(),
});

export type TeamType = z.infer<typeof teamSchema>;
