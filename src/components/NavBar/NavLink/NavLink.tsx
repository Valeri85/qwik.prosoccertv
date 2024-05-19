import { Slot, component$ } from '@builder.io/qwik';
import { Link, useLocation } from '@builder.io/qwik-city';
import type { NavLinkProps } from './NavLink.types';

export const NavLink = component$(({ ...props }: NavLinkProps) => {
	const location = useLocation();
	const toPathname = props.href ?? '';
	const locationPathname = location.url.pathname;

	const startSlashPosition =
		toPathname !== '/' && toPathname.startsWith('/') ? toPathname.length - 1 : toPathname.length;
	const endSlashPosition = toPathname !== '/' && toPathname.endsWith('/') ? toPathname.length - 1 : toPathname.length;

	const isActive =
		locationPathname === toPathname ||
		(locationPathname.endsWith(toPathname) &&
			(locationPathname.charAt(endSlashPosition) === '/' || locationPathname.charAt(startSlashPosition) === '/'));

	return (
		<Link {...props} class={props.class || ''} aria-current={isActive ? 'page' : undefined}>
			<Slot />
		</Link>
	);
});
