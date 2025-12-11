// src/lib/hashUtils.js

/**
 * Generates a SHA-256 salted hash from the given value and salt.
 * @param {string} value - The input value to hash.
 * @param {string} salt - The custom salt to append.
 * @returns {Promise<string>} The hexadecimal hash string.
 */
export async function generateSaltedHash(value, salt) {
  if (!value || !salt) {
    throw new Error('Value and salt are required');
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(value + salt);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

/**
 * Copies the given text to the clipboard.
 * @param {string} text - The text to copy.
 * @returns {Promise<void>}
 */
export async function copyToClipboard(text) {
  if (!text) {
    throw new Error('Text to copy is required');
  }
  await navigator.clipboard.writeText(text);
}