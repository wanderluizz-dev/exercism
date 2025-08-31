// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {

  let minutesToPrepare = 0;

  switch (name) {
    case 'Pure Strawberry Joy':
      minutesToPrepare = 0.5;
      break;

    case 'Energizer':
    case 'Green Garden':
      minutesToPrepare = 1.5;
      break;
    
    case 'Tropical Island':
      minutesToPrepare = 3;
      break;

    case 'All or Nothing':
      minutesToPrepare = 5;
      break;
  
    default:
      minutesToPrepare = 2.5;
      break;
  }

  return minutesToPrepare;
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 */

export function limesToCut(wedgesNeeded, limes) {

  let wedges = 0;      // number of wedges cut
  let limesCut = 0;    // number of limes cut

  while (limesCut < limes.length && wedges < wedgesNeeded) {
    const lime = limes[limesCut];

    if (lime === "small"){
      wedges += 6;
    } else if (lime === "medium"){
        wedges += 8;
    } else if (lime === "large"){
      wedges += 10;
    }

    limesCut++;
  }

  return limesCut;
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 */

export function remainingOrders(timeLeft, orders) {

  let index = 0;
  
  // process orders until we run out of time
  while (index < orders.length && timeLeft > 0) {
     timeLeft -= timeToMixJuice(orders[index]);
     index++;
  }
  
  // retorna os pedidos restantes
  return orders.slice(index);
}
  
