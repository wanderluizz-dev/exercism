/**
 * The day rate, given a rate per hour
 */
export function dayRate(ratePerHour) {
  const HOURS_DAY = 8;
  return ratePerHour * HOURS_DAY;
}

/**
 * Calculates the number of days in a budget, rounded down
 *
 * @param {number} budget: the total budget
 * @param {number} ratePerHour: the rate per hour
 * @returns {number} the number of days
 */
export function daysInBudget(budget, ratePerHour) {
  return Math.floor(budget / dayRate(ratePerHour));
}

/**
 * Calculates the discounted rate for large projects, rounded up
 */
export function priceWithMonthlyDiscount(ratePerHour, numDays, discount) {

  /** Number of working days in a month */
  const DAYS_PER_MONTH = 22;

  /** Daily rate based on the hourly rate */
  const dailyRateValue = dayRate(ratePerHour);

  /** Number of full months in the project */
  const fullMonths = Math.floor(numDays / DAYS_PER_MONTH);

  /** Remaining days outside the full months */
  const remainingDays = numDays % DAYS_PER_MONTH;

  /** Price for full months applying the discount */
  const priceFullMonths = fullMonths * DAYS_PER_MONTH * dailyRateValue * (1 - discount);

  /** Price for the remaining days without discount */
  const priceRemainingDays = remainingDays * dailyRateValue;

  /** Total project price rounded up */
  const totalPrice = priceFullMonths + priceRemainingDays;
  return Math.ceil(totalPrice);
}
