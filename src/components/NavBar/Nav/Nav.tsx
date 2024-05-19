import { component$ } from '@builder.io/qwik';
import { NavLink } from '../NavLink/NavLink';
import type { NavProps } from './Nav.types';

export const Nav = component$<NavProps>(props => {
	const { navAriaLabel, menuList, navIcon, navClass, navMenuClass, navItemClass, navLinkClass } = props;

	return (
		<nav class={navClass} aria-label={navAriaLabel}>
			<ul class={navMenuClass} role='list'>
				{menuList.map(menuItem => (
					<li key={menuItem.id} class={navItemClass}>
						<NavLink class={navLinkClass} href={menuItem.url}>
							{navIcon}
							{menuItem.label}
						</NavLink>
					</li>
				))}
			</ul>
		</nav>
	);
});
