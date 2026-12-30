// Clamp an integer between a min and max (inclusive)
export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

// Get a random float between a min and max (inclusive)
export const getRandom = (min: number, max: number): number =>
  Math.random() * (max - min) + min;

// Get an array of unique characters in a string (excluding whitespace)
export const uniqueCharsInString = (str: string) => [...new Set(str.replace(/\s+/g, ""))]

// Get an array of indices of a character in a string
export const charIndicesInString = (str: string, char: string) => {
  const indices = [];
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) indices.push(i);
  }
  return indices;
}

// Replace a character in a string with another character
export const strReplaceAt = (str: string, char: string, index: number) =>
  str.slice(0, index) + char + str.slice(index + 1);
