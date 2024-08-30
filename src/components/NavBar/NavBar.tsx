import { $, component$, useSignal, useStylesScoped$ } from '@builder.io/qwik';
import { Hamburger } from '../Hamburger/Hamburger';
import { HomeIcon } from '../Icons/Icons';
import { Nav } from './Nav/Nav';
import { NAVIGATIONS_ID, primaryNavMenu, secondaryNavMenu } from './NavBar.constants';
import styles from './NavBar.css?inline';
import { Button } from '../Button/Button';

export const NavBar = component$(() => {
	const { scopeId } = useStylesScoped$(styles);
	const expanded = useSignal(false);
	const clickHandler = $(() => (expanded.value = !expanded.value));

	return (
		<>
			<Hamburger expanded={expanded.value} clickHandler={clickHandler} />
			<div class='navigations' id={NAVIGATIONS_ID} popover='auto'>
				<Button
					class={['close', scopeId]}
					type='button'
					aria-label='Navigation'
					aria-controls={NAVIGATIONS_ID}
					popovertarget={NAVIGATIONS_ID}
					popovertargetaction='hide'
					onClick$={clickHandler}
				>
					<span>X</span>
					<span class='sr-only'>Close</span>
				</Button>
				<Nav
					navAriaLabel='primary'
					menuList={primaryNavMenu}
					navClass={['primary-nav', scopeId]}
					navMenuClass={['nav-menu', scopeId]}
					navItemClass={['nav-item', scopeId]}
					navLinkClass={['nav-link', scopeId]}
					navIconClass={['icon', scopeId]}
					navIcon={<HomeIcon class={['icon', scopeId]} />}
				/>
				<Nav
					navAriaLabel='secondary'
					menuList={secondaryNavMenu}
					navClass={['secondary-nav', scopeId]}
					navMenuClass={['nav-menu', scopeId]}
					navItemClass={['nav-item', scopeId]}
					navLinkClass={['nav-link', scopeId]}
					navIconClass={['icon', scopeId]}
					navIcon={<HomeIcon class={['icon', scopeId]} />}
				/>
			</div>
		</>
	);
});
