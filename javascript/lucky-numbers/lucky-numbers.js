/**
 * Calculates the sum of the two input arrays
 */
export function twoSum(array1, array2) {

  // convert each array of digits to a number
  const number1 = Number(array1.join(''));
  const number2 = Number(array2.join(''));

  return number1 + number2;
}

/**
  * Checks whether a number is a palindrome.
  */
export function luckyNumber(value) {

  // Convert the number to a string
  const stringValue = value.toString();

  // Reverse the string using split, reverse, and join
  const reversedString = stringValue.split('').reverse().join('');

  // Compare the original string with the reversed string
  return stringValue === reversedString;
}

/**
 * Determines the error message that should be shown to the user
 * for the given input value.
 */
export function errorMessage(input) {

  // if input is null, undefined, or empty string
  if (input === null || input === undefined || input === "") {
    return 'Required field';
  }

  // convert input to number
  const numberValue = Number(input);

  // if input is not a number or is 0
  if (isNaN(numberValue) || numberValue === 0) {
    return 'Must be a number besides 0';
  }

  // if input is a negative number
  if (numberValue < 0) {
    return 'Must be a positive number';
  }

  // input is valid
  return "";
}


