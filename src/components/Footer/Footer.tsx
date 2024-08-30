import { component$, useStylesScoped$ } from '@builder.io/qwik';
import { Link } from '@builder.io/qwik-city';
import { FacebookIcon, InstagramIcon, TwitterIcon } from '../Icons/Icons';
import { Section } from '../Section/Section';
import styles from './Footer.css?inline';

export const Footer = component$(() => {
	const { scopeId } = useStylesScoped$(styles);

	return (
		<footer class='footer'>
			<Section
				title='Section one'
				titleId='section-one'
				sectionClass={['section-one', scopeId]}
				titleClass={['section-title', scopeId]}
			>
				<nav>
					<ul role='list'>
						<li>
							<Link class={['link', scopeId]} href='/'>
								Home
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								Features
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								Pricing
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								FAQs
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								About
							</Link>
						</li>
					</ul>
				</nav>
			</Section>
			<Section
				title='Section two'
				titleId='section-two'
				sectionClass={['section-two', scopeId]}
				titleClass={['section-title', scopeId]}
			>
				<nav>
					<ul role='list'>
						<li>
							<Link class={['link', scopeId]} href='/'>
								Home
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								Features
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								Pricing
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								FAQs
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								About
							</Link>
						</li>
					</ul>
				</nav>
			</Section>
			<Section
				title='Section three'
				titleId='section-three'
				sectionClass={['section-three', scopeId]}
				titleClass={['section-title', scopeId]}
			>
				<nav>
					<ul role='list'>
						<li>
							<Link class={['link', scopeId]} href='/'>
								Home
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								Features
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								Pricing
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								FAQs
							</Link>
						</li>
						<li>
							<Link class={['link', scopeId]} href='#'>
								About
							</Link>
						</li>
					</ul>
				</nav>
			</Section>
			<Section
				title='Subscribe to Our Newsletter'
				titleId='subscribe'
				sectionClass={['subscription', scopeId]}
				titleClass={['section-title', scopeId]}
			>
				<form>
					<fieldset class='fieldset'>
						<legend>Monthly digest of what&apos;s new and exciting from us.</legend>
						<label class='sr-only' for='email'>
							Email Address:
						</label>
						<input
							id='email'
							type='email'
							name='email'
							placeholder='Email Address'
							required
							aria-describedby='email-error'
							autoComplete='email'
						/>
						<span id='email-error' class='error-message' hidden>
							Please enter a valid email address.
						</span>
						<button type='submit'>Subscribe</button>
					</fieldset>
				</form>
			</Section>
			<Section title='Follow us' titleId='social-icons' sectionClass={['sub-footer', scopeId]} srTitle>
				<p>
					&copy; 2024 Prosoccer TV, inc.
					<span class='rights'> All rights reserved.</span>
				</p>
				<ul class='icons' role='list'>
					<li class='icon'>
						<Link href='#' class={['link', scopeId]} aria-label='Facebook'>
							<FacebookIcon />
						</Link>
					</li>
					<li class='icon'>
						<Link href='#' class={['link', scopeId]} aria-label='Twitter'>
							<TwitterIcon />
						</Link>
					</li>
					<li class='icon'>
						<Link href='#' class={['link', scopeId]} aria-label='Instagram'>
							<InstagramIcon />
						</Link>
					</li>
				</ul>
			</Section>
		</footer>
	);
});
