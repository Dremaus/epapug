import { fixtureContentSource } from '@contracts';
import { computePrice } from '../../billing/src/ledger';

export { fixtureContentSource };

export const computePriceStub = () =>
  computePrice(
    [
      { chargeType: 'SETUP', unitNetMinor: 50, units: 1 },
      { chargeType: 'SEGMENT', unitNetMinor: 72, units: 1 },
    ],
    0.23,
  );
