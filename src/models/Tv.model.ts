import { z } from '@builder.io/qwik-city';

export const tvSchema = z.object({
	id: z.string(),
	name: z.string(),
	img: z.string().url(),
	channel_url: z.string().url().nullable(),
	country: z.object({
		name: z.string(),
	}),
});

export type TvType = z.infer<typeof tvSchema>;
