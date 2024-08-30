import { $, useSignal } from '@builder.io/qwik';

export const useModal = () => {
	const modalRef = useSignal<HTMLDialogElement>();

	const onModalClose = $(() => modalRef.value?.close());
	const onModalOpen = $(() => modalRef.value?.showModal());

	return {
		modalRef,
		onModalClose,
		onModalOpen,
	};
};
