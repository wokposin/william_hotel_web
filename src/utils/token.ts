/**
 * Generate a numeric token with a specified length.
 * @param length: The number of digits (default 6).
 * @return Numeric string token (e.g., "234645")
 */
export function generateNumericToken(length: number = 6): string {
  let token: string = '';
  for (let i = 0; i < length; i++) {
    token += Math.floor(Math.random() * 10).toString();
  }
  return token;
}
