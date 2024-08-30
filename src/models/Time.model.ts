import { z } from '@builder.io/qwik-city';

export const timeSchema = z.object({
	timestamp: z.number(),
});

export type TimeType = z.infer<typeof timeSchema>;
