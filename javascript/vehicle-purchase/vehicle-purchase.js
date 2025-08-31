/**
 * Determines whether or not you need a license to operate a certain kind of vehicle.
 */
export function needsLicense(kind) {

  return kind === 'car' || kind === 'truck';
}

/**
 * Helps choosing between two options by recommending the one that
 * comes first in dictionary order.
 */
export function chooseVehicle(option1, option2) {
  
  let chosen;

  if (option1 < option2) {
    chosen = option1;
  } else {
    chosen = option2;
  }

  return `${chosen} is clearly the better choice.`;
}

/**
 * Calculates an estimate for the price of a used vehicle in the dealership
 * based on the original price and the age of the vehicle.
 */
export function calculateResellPrice(originalPrice, age) {

  if (age < 3) return originalPrice * 0.8;

  if (age <= 10) return originalPrice * 0.7;

  return originalPrice * 0.5;
}
