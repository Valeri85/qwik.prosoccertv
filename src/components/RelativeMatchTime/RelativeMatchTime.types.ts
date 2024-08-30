import type { PropsOf } from '@builder.io/qwik';
import type { MatchType } from '~/models/Match.model';

export type RelativeMatchTimeProps = PropsOf<'time'> & { timestamp: MatchType['time']['timestamp'] };
