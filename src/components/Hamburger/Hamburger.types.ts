import type { PropFunction } from '@builder.io/qwik';

export type HamburgerProps = {
	expanded: boolean;
	clickHandler: PropFunction<() => boolean>;
};
