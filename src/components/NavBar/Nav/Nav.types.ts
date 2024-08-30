import type { JSXOutput } from '@builder.io/qwik';
import type { ClassType } from '~/types';

export type NavProps = {
	menuList: { id: number; label: string; url: string }[];
	navClass?: ClassType;
	navMenuClass: ClassType;
	navItemClass: ClassType;
	navLinkClass: ClassType;
	navIconClass: ClassType;
	navIcon: JSXOutput;
	navAriaLabel?: string | undefined;
};
