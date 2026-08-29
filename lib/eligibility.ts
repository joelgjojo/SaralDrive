export type AgeGroup = 'under16' | '16to17' | '18plus';
export type VehicleId = 'scooter' | 'motorcycle' | 'car';

export function normalizeAgeGroup(value: string): AgeGroup | '' {
  if (value === 'under16' || value === 'Under 16') return 'under16';
  if (value === '16to17' || value === '16–17' || value === '16-17') return '16to17';
  if (value === '18plus' || value === '18 or above' || value === '18+') return '18plus';
  return '';
}

export function normalizeVehicleId(value: string): VehicleId | '' {
  if (value === 'scooter' || value === 'Motorcycle without gear') return 'scooter';
  if (value === 'motorcycle' || value === 'Motorcycle with gear') return 'motorcycle';
  if (value === 'car' || value === 'Light motor vehicle') return 'car';
  return '';
}

export function isAgeEligible(age: string): boolean {
  return normalizeAgeGroup(age) !== 'under16' && normalizeAgeGroup(age) !== '';
}

export function availableVehicles(age: string): VehicleId[] {
  switch (normalizeAgeGroup(age)) {
    case '16to17': return ['scooter'];
    case '18plus': return ['scooter', 'motorcycle', 'car'];
    default: return [];
  }
}

export function isVehicleAvailable(age: string, vehicle: string): boolean {
  const normalizedVehicle = normalizeVehicleId(vehicle);
  return normalizedVehicle !== '' && availableVehicles(age).includes(normalizedVehicle);
}

export function sanitizeEligibilityData<T extends { age: string; vehicle: string }>(data: T): T {
  const age = normalizeAgeGroup(data.age);
  const vehicle = normalizeVehicleId(data.vehicle);
  return {
    ...data,
    age,
    vehicle: isVehicleAvailable(age, vehicle) ? vehicle : '',
  };
}
