import type { TeamsType } from '~/models/Teams.model';
import type { ClassType } from '~/types';

export type TeamProps = {
	figureClass?: ClassType;
	imgClass?: ClassType;
	shortCodeClass?: ClassType;
	teamClass?: ClassType;
	src: TeamsType['home']['img'] | TeamsType['away']['img'];
	width: number;
	height: number;
	alt: string;
	teamName: TeamsType['home']['name'] | TeamsType['away']['name'];
	shortCode?: TeamsType['home']['short_code'] | TeamsType['away']['short_code'];
};
