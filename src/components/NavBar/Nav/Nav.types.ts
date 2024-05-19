import type { JSXOutput } from '@builder.io/qwik';

type ClassName = string | string[] | undefined;

export type NavProps = {
	menuList: { id: number; label: string; url: string }[];
	navClass?: ClassName;
	navMenuClass: ClassName;
	navItemClass: ClassName;
	navLinkClass: ClassName;
	navIconClass: ClassName;
	navIcon: JSXOutput;
	navAriaLabel?: string | undefined;
};
