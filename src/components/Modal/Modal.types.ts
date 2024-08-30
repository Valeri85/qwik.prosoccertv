import type { QRL, Signal } from '@builder.io/qwik';
import type { MatchType } from '~/models/Match.model';

export type ModalProps = {
	match: MatchType;
	modalRef: Signal<HTMLDialogElement | undefined>;
	onModalClose: QRL<() => void | undefined>;
};
