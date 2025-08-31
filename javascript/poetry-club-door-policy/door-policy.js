/**
 * Respond with the correct character, given the line of the
 * poem, if this were said at the front door.
 */
export function frontDoorResponse(line) {
  const firstChar = line[0];
  return firstChar;
}

/**
 * Format the password for the front-door, given the response
 * letters.
 */
export function frontDoorPassword(word) {
  
  const firstLetter = word[0].toUpperCase();
  const remainingLetters = word.slice(1).toLowerCase();
  const password = firstLetter + remainingLetters;

  return password;
}

/**
 * Respond with the correct character, given the line of the
 * poem, if this were said at the back door.
 */
export function backDoorResponse(line) {

  // Remove trailing whitespace
  const trimmedLine = line.trimEnd();

  // Get last character
  const lastChar = trimmedLine[trimmedLine.length - 1];

  return lastChar;
}

/**
 * Format the password for the back door, given the response
 * letters.
 */
export function backDoorPassword(word) {

  const firstLetter = word[0].toUpperCase();
  const remainingLetters = word.slice(1).toLowerCase();
  const password = firstLetter + remainingLetters + ", please";

  return password;
}
