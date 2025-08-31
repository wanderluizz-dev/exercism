/**
 * Calculates the total bird count.
 */
  
export function totalBirdCount(birdsPerDay) {

  let totalBirdsInDay = 0;

  for (let index = 0; index < birdsPerDay.length; index++) {
    totalBirdsInDay += birdsPerDay[index];
  }

  return totalBirdsInDay;
}

/**
 * Calculates the total number of birds seen in a specific week.
 */
export function birdsInWeek(birdsPerDay, week) {

  let totalBirdsInWeek = 0;

  const start = (week - 1) * 7;
  const end = week * 7;

  for (let index = start; index < end; index++) {
    totalBirdsInWeek += birdsPerDay[index];
  }

  return totalBirdsInWeek;
}

/**
 * Fixes the counting mistake by increasing the bird count
 * by one for every second day.
 */
export function fixBirdCountLog(birdsPerDay) {

  for (let index = 0; index < birdsPerDay.length; index++) {

    if (index % 2 === 0) {
      birdsPerDay[index] += 1;
    }
  }
  
}
