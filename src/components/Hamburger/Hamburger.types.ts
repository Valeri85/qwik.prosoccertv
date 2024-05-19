import type { QRL, Signal } from '@builder.io/qwik';

export type HamburgerProps = {
	expanded: Signal<boolean>;
	clickHandler: QRL<() => boolean>;
};
