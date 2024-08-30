import { component$, useStylesScoped$ } from '@builder.io/qwik';
import { MatchType } from '~/models/Match.model';
import { TvIcon } from '../Icons/Icons';
import styles from './Tvs.css?inline';
import { countriesWithTVsType } from './Tvs.model';

export const Tvs = component$<Record<string, MatchType['tvs']>>(props => {
	const { scopeId } = useStylesScoped$(styles);

	const countriesWithTVs: countriesWithTVsType = new Map();

	props.tvs.forEach(tv => {
		if (tv === null) return;

		const { country, ...tvDetails } = tv;
		const countryName = country.name;

		if (!countriesWithTVs.has(countryName)) {
			countriesWithTVs.set(countryName, {
				country,
				tvs: [],
			});
		}
		countriesWithTVs.get(countryName)?.tvs.push({ ...tvDetails, country });
	});

	return (
		<ul class='countries' role='list'>
			{Array.from(countriesWithTVs.values()).map(({ country, tvs }) => (
				<li key={country.id} class='country'>
					<h3 class='country-title'>{country.name}</h3>
					<ul role='list'>
						{tvs.map(tv => (
							<li key={tv.id} class='tv'>
								<TvIcon class={['icon', scopeId]} />
								<p class='tv-name'>{tv.name}</p>
							</li>
						))}
					</ul>
				</li>
			))}
		</ul>
	);
});
