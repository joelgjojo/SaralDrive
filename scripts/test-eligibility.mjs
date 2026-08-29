import assert from 'node:assert/strict';
import {
  availableVehicles,
  isAgeEligible,
  isVehicleAvailable,
  normalizeAgeGroup,
  sanitizeEligibilityData,
} from '../lib/eligibility.ts';

assert.equal(normalizeAgeGroup('Under 16'), 'under16');
assert.equal(isAgeEligible('under16'), false);
assert.deepEqual(availableVehicles('under16'), []);

assert.equal(isAgeEligible('16to17'), true);
assert.deepEqual(availableVehicles('16to17'), ['scooter']);
assert.equal(isVehicleAvailable('16to17', 'scooter'), true);
assert.equal(isVehicleAvailable('16to17', 'motorcycle'), false);
assert.equal(isVehicleAvailable('16to17', 'car'), false);

assert.deepEqual(availableVehicles('18plus'), ['scooter', 'motorcycle', 'car']);
assert.equal(isVehicleAvailable('18plus', 'car'), true);

assert.deepEqual(
  sanitizeEligibilityData({ age: '16–17', vehicle: 'Light motor vehicle' }),
  { age: '16to17', vehicle: '' },
);
assert.deepEqual(
  sanitizeEligibilityData({ age: '18 or above', vehicle: 'Light motor vehicle' }),
  { age: '18plus', vehicle: 'car' },
);

console.log('Eligibility regression checks passed.');
