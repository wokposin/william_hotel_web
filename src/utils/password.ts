/**
 * Generates a strong random password.
 *
 * The generated password will always contain at least:
 * - 1 uppercase letter
 * - 1 lowercase letter
 * - 1 number
 * - 1 symbol
 *
 * @param {number} [length=12] - Desired length of the password (default: 12).
 * @returns {string} A randomized password string that meets strength requirements.
 *
 * @example
 * generatePassword();      // "aQ7@kF!9mBz%"
 * generatePassword(16);    // "G3!nQ#x9YtZ8kB$v"
 */
export const generatePassword = (length: number = 12): string => {
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+[]{}|;:,.<>?";
  
  const allChars = upper + lower + numbers + symbols;

  let password = "";
  // Ensure at least one of each category
  password += upper[Math.floor(Math.random() * upper.length)];
  password += lower[Math.floor(Math.random() * lower.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];

  // Fill remaining characters
  for (let i = password.length; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  // Shuffle the string so the first 4 aren’t predictable
  return password
    .split("")
    .sort(() => 0.5 - Math.random())
    .join("");
};
