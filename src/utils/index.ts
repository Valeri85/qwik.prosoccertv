export const formatSlug = (name: string) =>
	name.replaceAll('\t', '').replaceAll('.', '').replaceAll('&', 'and').replaceAll(' ', '-').trim().toLowerCase();

export const formatDate = (date: Date): { formattedDate: string; formattedDateWithDots: string } => {
	const year = date.getFullYear();
	const month = (date.getMonth() + 1).toString().padStart(2, '0');
	const day = date.getDate().toString().padStart(2, '0');

	const formattedDate = `${year}-${month}-${day}`;
	const formattedDateWithDots = `${day}.${month}.${year.toString().slice(-2)}`;

	return { formattedDate, formattedDateWithDots };
};
